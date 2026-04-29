/* ==========================================================================
   script.js — Phuong Thao Do Portfolio
   Vanilla JS: nav scroll, reveal animation, stats counter, mobile nav, rotations
   ========================================================================== */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. NAV SCROLL EFFECT
  // --------------------------------------------------------------------------
  const nav = document.getElementById('nav');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  // --------------------------------------------------------------------------
  // 2. INTERSECTION OBSERVER — FADE-UP REVEAL
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve after reveal to save resources
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  // --------------------------------------------------------------------------
  // 3. STATS COUNTER ANIMATION
  // --------------------------------------------------------------------------
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  /**
   * Animate a number from 0 to target over `duration` ms with easeOut.
   * @param {HTMLElement} el  - The element to update
   * @param {number} target   - End value (integer)
   * @param {string} prefix   - Text prepended to number (e.g. "+")
   * @param {string} suffix   - Text appended to number (e.g. "B VND")
   * @param {number} duration - Animation duration in ms
   */
  function animateCounter(el, target, prefix, suffix, duration) {
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // easeOut cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = prefix + current + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = prefix + target + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  function startStatsAnimation() {
    if (statsAnimated) return;
    statsAnimated = true;

    statNumbers.forEach(function (el) {
      const target = parseFloat(el.dataset.target) || 0;
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      animateCounter(el, target, prefix, suffix, 1500);
    });
  }

  const statsSection = document.getElementById('stats');
  const statsObserver = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      startStatsAnimation();
      statsObserver.disconnect();
    }
  }, { threshold: 0.3 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // --------------------------------------------------------------------------
  // 4. MOBILE NAV TOGGLE — close on link click
  // --------------------------------------------------------------------------
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      // Uncheck the checkbox to close the mobile menu
      if (navToggle) {
        navToggle.checked = false;
      }
    });
  });

  // --------------------------------------------------------------------------
  // 5. RANDOM CARD ROTATIONS
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    const clientCards = document.querySelectorAll('.client-card');

    clientCards.forEach(function (card) {
      // Random float between -2 and +2 degrees
      const deg = (Math.random() * 4 - 2).toFixed(2);
      card.style.transform = 'rotate(' + deg + 'deg)';
      // Store original rotation so hover reset works cleanly
      card.dataset.rotation = deg;
    });

    // Restore individual rotation on mouse leave (hover CSS uses !important override)
    clientCards.forEach(function (card) {
      card.addEventListener('mouseleave', function () {
        const deg = card.dataset.rotation || '0';
        card.style.transform = 'rotate(' + deg + 'deg)';
      });
    });
  });

})();

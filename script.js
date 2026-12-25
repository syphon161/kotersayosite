/**
 * KOTERSAYO – Site interactions
 * - Header scroll state
 * - Mobile navigation
 * - Scroll reveal (progressive enhancement)
 * - Footer year
 */
(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  var yearEl = document.getElementById('year');

  // Footer year
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Header scroll state
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav
  function setNav(open) {
    if (!toggle || !nav) return;
    toggle.classList.toggle('active', open);
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    document.body.classList.toggle('nav-open', open);
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.contains('open');
      setNav(!isOpen);
    });

    // Close on nav link click
    nav.querySelectorAll('a[href]').forEach(function (link) {
      link.addEventListener('click', function () {
        setNav(false);
      });
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setNav(false);
        toggle.focus();
      }
    });

    // Reset on resize to desktop
    var resizeTimer;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (window.innerWidth > 980) {
          setNav(false);
          document.body.classList.remove('nav-open');
        }
      }, 100);
    });
  }

  // Smooth scroll for in-page anchors (with header offset)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      var target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      var headerH = header ? header.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.scrollY - headerH - 12;
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: Math.max(top, 0), behavior: reduce ? 'auto' : 'smooth' });
      // Update hash without jump
      history.pushState(null, '', targetId);
    });
  });

  // Scroll reveal (progressive): only hides elements when JS runs
  var revealTargets = [
    '.section-head',
    '.release-card',
    '.about-visual',
    '.about-copy',
    '.cta-inner',
    '.footer-brand'
  ];

  var elements = [];
  revealTargets.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el) {
      if (elements.indexOf(el) === -1) elements.push(el);
    });
  });

  // Don't animate things already in view on load too aggressively; small stagger
  elements.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 0.06 + 's';
  });

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(function (el) { observer.observe(el); });
  } else {
    // Fallback: show everything
    elements.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();

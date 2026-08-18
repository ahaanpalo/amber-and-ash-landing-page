/**
 * Amber & Ash — landing page interactivity
 * Kept intentionally small: a responsive nav toggle, a couple of
 * accessibility niceties, and lightweight feedback on the signup form.
 * No frameworks, no build step — plain DOM APIs only.
 */

(function () {
  'use strict';

  /* ---------------------------------------------------------------
     Responsive nav toggle
     - Opens/closes the mobile menu
     - Keeps aria-expanded in sync for screen readers
     - Closes on: backdrop click, link click, or Escape key
     --------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  const navBackdrop = document.getElementById('navBackdrop');

  function openNav() {
    primaryNav.classList.add('is-open');
    navBackdrop.classList.add('is-visible');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden'; // prevent background scroll while menu is open
  }

  function closeNav() {
    primaryNav.classList.remove('is-open');
    navBackdrop.classList.remove('is-visible');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  }

  function toggleNav() {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    isOpen ? closeNav() : openNav();
  }

  navToggle.addEventListener('click', toggleNav);
  navBackdrop.addEventListener('click', closeNav);

  // Close the menu after tapping any nav link (mobile UX expectation)
  primaryNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  // Close on Escape for keyboard users
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeNav();
  });

  // If the viewport is resized past the mobile breakpoint while the menu
  // is open, reset its state so it doesn't get stuck open on desktop.
  const mobileBreakpoint = window.matchMedia('(min-width: 861px)');
  mobileBreakpoint.addEventListener('change', function (event) {
    if (event.matches) closeNav();
  });

  /* ---------------------------------------------------------------
     Footer year — avoids a stale hard-coded copyright date
     --------------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------------
     Signup form — this is a static front-end demo with no backend,
     so we simulate a submission and give the user clear feedback
     rather than letting the browser attempt a real GET/POST.
     --------------------------------------------------------------- */
  const signupForm = document.getElementById('signupForm');
  const formStatus = document.getElementById('formStatus');

  if (signupForm) {
    signupForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const emailInput = document.getElementById('email');
      const email = emailInput.value.trim();
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!isValidEmail) {
        formStatus.textContent = 'That email doesn\u2019t look quite right \u2014 mind double-checking it?';
        formStatus.classList.add('is-error');
        emailInput.focus();
        return;
      }

      formStatus.classList.remove('is-error');
      formStatus.textContent = 'You\u2019re on the list for the next harvest box.';
      signupForm.reset();
    });
  }

  /* ---------------------------------------------------------------
     Header shadow on scroll — a small polish touch so the fixed
     header reads as "above" the page once content scrolls under it.
     --------------------------------------------------------------- */
  const header = document.getElementById('siteHeader');
  function updateHeaderShadow() {
    if (window.scrollY > 8) {
      header.style.boxShadow = '0 1px 0 rgba(35, 43, 32, 0.08)';
    } else {
      header.style.boxShadow = 'none';
    }
  }
  updateHeaderShadow();
  window.addEventListener('scroll', updateHeaderShadow, { passive: true });
})();

(function () {
  'use strict';

  /* ---------- Navbar: shadow + solid bg on scroll ---------- */
  const navbar = document.getElementById('navbar');
  function onScroll() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  function closeNav() {
    if (navLinks) navLinks.classList.remove('open');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
  }

  /* ---------- Rotating food carousel ---------- */
  const carousel = document.getElementById('foodCarousel');
  const headlines = Array.prototype.slice.call(
    document.querySelectorAll('.rotating-headline')
  );

  if (carousel && headlines.length) {
    const START_DEG = 45;
    const STEP_DEG = -90;
    const SPOT_COUNT = headlines.length;
    const INTERVAL_MS = 2000;
    let step = 0;

    function applySpot(spotIndex, angle) {
      carousel.style.transform = 'rotate(' + angle + 'deg)';
      headlines.forEach(function (el, i) {
        el.classList.toggle('active', i === spotIndex);
      });
    }

    function tick() {
      step += 1;
      const spotIndex = step % SPOT_COUNT;
      const angle = START_DEG + STEP_DEG * step;
      applySpot(spotIndex, angle);
    }

    applySpot(0, START_DEG);
    setInterval(tick, INTERVAL_MS);
  }

  /* ---------- Menu modal ---------- */
  const overlay = document.getElementById('menuOverlay');
  const closeBtn = document.getElementById('menuClose');
  const openTriggers = document.querySelectorAll('.js-menu-open');

  function openMenu() {
    if (!overlay) return;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeMenu() {
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openTriggers.forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.preventDefault();
      openMenu();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeMenu);

  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeMenu();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------- Inline links that open the menu ---------- */
  const orderBtn = document.querySelector('.nav-links .btn-order');
  if (orderBtn) {
    orderBtn.addEventListener('click', function (e) {
      if (orderBtn.getAttribute('href') === '#menu') {
        e.preventDefault();
        openMenu();
      }
    });
  }
})();
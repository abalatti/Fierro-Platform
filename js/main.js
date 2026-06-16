'use strict';

/* === NAV === */

function initNav() {
  const nav = document.querySelector('.nav');
  const hamburger = document.querySelector('.nav__hamburger');

  if (!nav || !hamburger) return;

  hamburger.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('nav--open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target) && nav.classList.contains('nav--open')) {
      nav.classList.remove('nav--open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  nav.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('nav--open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

/* === LANDING PREVIEW === */

function initPreview() {
  const container = document.getElementById('preview-grid');
  if (!container) return;

  const upcoming = fetchEvents()
    .slice()
    .sort(function (a, b) {
      return new Date(a.date) - new Date(b.date);
    })
    .slice(0, 6);

  container.innerHTML = upcoming.map(buildEventCard).join('');
}

/* === INIT === */

document.addEventListener('DOMContentLoaded', function () {
  initNav();
  initPreview();
});

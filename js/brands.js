'use strict';

document.addEventListener('DOMContentLoaded', function () {
  initContactForm();
  initSuccessModal();

  document.querySelectorAll('.js-scroll-contact').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.getElementById('contact');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});

function initContactForm() {
  var form = document.getElementById('brands-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var requiredFields = form.querySelectorAll('[required]');
    var hasError = false;

    requiredFields.forEach(function (field) {
      field.classList.remove('is-error');
      if (!field.value.trim()) {
        field.classList.add('is-error');
        hasError = true;
      }
    });

    if (hasError) return;

    openSuccessModal();
  });

  // Clear error on input
  form.querySelectorAll('[required]').forEach(function (field) {
    field.addEventListener('input', function () {
      if (field.value.trim()) field.classList.remove('is-error');
    });
    field.addEventListener('change', function () {
      if (field.value.trim()) field.classList.remove('is-error');
    });
  });
}

function initSuccessModal() {
  var modal = document.getElementById('brands-success-modal');
  var overlay = document.getElementById('brands-success-overlay');
  var closeBtn = document.getElementById('brands-success-close');

  if (!modal) return;

  if (overlay) overlay.addEventListener('click', closeSuccessModal);
  if (closeBtn) closeBtn.addEventListener('click', closeSuccessModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeSuccessModal();
    }
  });

  modal.addEventListener('keydown', function (e) {
    var focusable = Array.from(
      modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
    if (!focusable.length || e.key !== 'Tab') return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

function openSuccessModal() {
  var modal = document.getElementById('brands-success-modal');
  if (!modal) return;
  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  var closeBtn = document.getElementById('brands-success-close');
  if (closeBtn) closeBtn.focus();
}

function closeSuccessModal() {
  var modal = document.getElementById('brands-success-modal');
  if (!modal) return;
  modal.classList.remove('is-open');
  document.body.style.overflow = '';
}

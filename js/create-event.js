'use strict';

document.addEventListener('DOMContentLoaded', function () {
  initFileInput();
  initCharCounter();
  initDonationToggle();
  initBrandExclusiveToggle();
  initForm();
  initSuccessModal();
});

function initFileInput() {
  var trigger = document.getElementById('file-trigger');
  var input = document.getElementById('event-image');
  var preview = document.getElementById('file-preview');
  var previewWrap = document.getElementById('file-preview-wrap');
  var removeBtn = document.getElementById('file-remove');

  if (!trigger || !input) return;

  trigger.addEventListener('click', function () {
    input.click();
  });

  trigger.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      input.click();
    }
  });

  input.addEventListener('change', function () {
    var file = input.files[0];
    if (!file || !file.type.startsWith('image/')) return;

    var reader = new FileReader();
    reader.onload = function (e) {
      preview.src = e.target.result;
      previewWrap.classList.add('file-preview-wrap--visible');
      trigger.style.display = 'none';
    };
    reader.readAsDataURL(file);
  });

  if (removeBtn) {
    removeBtn.addEventListener('click', function () {
      input.value = '';
      preview.src = '';
      previewWrap.classList.remove('file-preview-wrap--visible');
      trigger.style.display = '';
    });
  }
}

function initCharCounter() {
  var textarea = document.getElementById('event-description');
  var counter = document.getElementById('desc-count');
  var max = 500;

  if (!textarea || !counter) return;

  function update() {
    var len = textarea.value.length;
    counter.textContent = len + ' / ' + max;
    if (len >= max * 0.9) {
      counter.classList.add('form-char-count--near');
    } else {
      counter.classList.remove('form-char-count--near');
    }
    if (len > max) {
      textarea.value = textarea.value.slice(0, max);
    }
  }

  textarea.addEventListener('input', update);
  update();
}

function initBrandExclusiveToggle() {
  var toggle = document.getElementById('brand-exclusive-toggle');
  var field = document.getElementById('brand-exclusive-field');
  var input = document.getElementById('brand-exclusive-name');

  if (!toggle || !field || !input) return;

  toggle.addEventListener('change', function () {
    if (toggle.checked) {
      field.classList.add('brand-exclusive-field--visible');
      input.setAttribute('required', '');
    } else {
      field.classList.remove('brand-exclusive-field--visible');
      input.removeAttribute('required');
      input.value = '';
      clearFieldError(input);
    }
  });
}

function initDonationToggle() {
  var toggle = document.getElementById('donation-toggle');
  var field = document.getElementById('donation-field');

  if (!toggle || !field) return;

  toggle.addEventListener('change', function () {
    if (toggle.checked) {
      field.classList.add('donation-field--visible');
    } else {
      field.classList.remove('donation-field--visible');
    }
  });
}

function initForm() {
  var form = document.getElementById('create-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var valid = validateForm(form);
    if (valid) {
      openSuccessModal();
    }
  });

  form.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(function (field) {
    field.addEventListener('input', function () {
      clearFieldError(field);
    });
    field.addEventListener('change', function () {
      clearFieldError(field);
    });
  });
}

function validateForm(form) {
  var isValid = true;

  var requiredFields = form.querySelectorAll('[required]');
  requiredFields.forEach(function (field) {
    if (!field.value.trim()) {
      showFieldError(field);
      isValid = false;
    } else {
      clearFieldError(field);
    }
  });

  return isValid;
}

function showFieldError(field) {
  field.classList.add('form-input--error', 'form-select--error', 'form-textarea--error');
  var errorEl = document.getElementById(field.id + '-error');
  if (errorEl) {
    errorEl.classList.add('form-error--visible');
  }
}

function clearFieldError(field) {
  field.classList.remove('form-input--error', 'form-select--error', 'form-textarea--error');
  var errorEl = document.getElementById(field.id + '-error');
  if (errorEl) {
    errorEl.classList.remove('form-error--visible');
  }
}

function initSuccessModal() {
  var modal = document.getElementById('success-modal');
  var overlay = document.getElementById('success-overlay');
  var closeBtn = document.getElementById('success-close');

  if (!modal) return;

  if (overlay) {
    overlay.addEventListener('click', closeSuccessModal);
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', closeSuccessModal);
  }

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
  var modal = document.getElementById('success-modal');
  if (!modal) return;
  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  var closeBtn = document.getElementById('success-close');
  if (closeBtn) closeBtn.focus();
}

function closeSuccessModal() {
  var modal = document.getElementById('success-modal');
  if (!modal) return;
  modal.classList.remove('is-open');
  document.body.style.overflow = '';
  window.location.href = 'events.html';
}

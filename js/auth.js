'use strict';

(function () {
  var STORAGE_KEY = 'fierro_mock_user';
  var modal = document.getElementById('auth-modal');
  var overlay = document.getElementById('auth-overlay');
  var closeBtn = document.getElementById('auth-close');
  var skipBtn = document.getElementById('auth-skip');
  var tabLogin = document.querySelector('[data-tab="login"]');
  var tabRegister = document.querySelector('[data-tab="register"]');
  var panelLogin = document.getElementById('auth-panel-login');
  var panelRegister = document.getElementById('auth-panel-register');
  var panelSuccess = document.getElementById('auth-panel-success');
  var formLogin = document.getElementById('form-login');
  var formRegister = document.getElementById('form-register');
  var btnIngresar = document.getElementById('btn-ingresar');

  if (!modal) return;

  var _openerEl = null;

  // ─── NAV STATE ────────────────────────────────────────────────────────────

  function getStoredUser() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function storeUser(user) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch (e) {}
  }

  function clearUser() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  function updateNavState() {
    var user = getStoredUser();
    var navLinks = document.querySelector('.nav__links');
    if (!navLinks) return;

    var existing = navLinks.querySelector('.nav__user-dropdown');
    var ingresarBtn = navLinks.querySelector('#btn-ingresar');

    if (user) {
      // Logged-in state: show dropdown
      if (ingresarBtn) ingresarBtn.style.display = 'none';
      if (!existing) {
        var dropdown = document.createElement('div');
        dropdown.className = 'nav__user-dropdown';
        dropdown.id = 'nav-user-dropdown';

        var typeLabels = { rider: 'RIDER', organizer: 'ORGANIZADOR', brand: 'MARCA' };
        var label = typeLabels[user.tipo] || 'MI PERFIL';

        dropdown.innerHTML =
          '<button class="nav__user-btn" id="nav-user-btn" aria-haspopup="true" aria-expanded="false">' +
            '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
              '<circle cx="8" cy="5" r="2.5" stroke="currentColor" stroke-width="1.2"/>' +
              '<path d="M2 13c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>' +
            '</svg>' +
            (user.nombre ? user.nombre.split(' ')[0].toUpperCase() : label) +
          '</button>' +
          '<div class="nav__user-menu" id="nav-user-menu" role="menu">' +
            '<a href="profile.html" class="nav__user-menu-link" role="menuitem">Mi perfil</a>' +
            '<button class="nav__user-menu-btn nav__user-menu-btn--logout" id="nav-logout-btn" role="menuitem">Cerrar sesion</button>' +
          '</div>';

        navLinks.appendChild(dropdown);

        var userBtn = dropdown.querySelector('#nav-user-btn');
        var userMenu = dropdown.querySelector('#nav-user-menu');
        var logoutBtn = dropdown.querySelector('#nav-logout-btn');

        userBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          var isOpen = userMenu.classList.contains('is-open');
          userMenu.classList.toggle('is-open', !isOpen);
          userBtn.setAttribute('aria-expanded', String(!isOpen));
        });

        document.addEventListener('click', function () {
          userMenu.classList.remove('is-open');
          userBtn.setAttribute('aria-expanded', 'false');
        });

        logoutBtn.addEventListener('click', function () {
          clearUser();
          updateNavState();
        });
      }
    } else {
      // Logged-out state: show Ingresar button
      if (existing) existing.remove();
      if (ingresarBtn) ingresarBtn.style.display = '';
    }
  }

  // ─── MODAL OPEN/CLOSE ─────────────────────────────────────────────────────

  function openModal(defaultTab) {
    _openerEl = document.activeElement;
    modal.removeAttribute('hidden');
    // Force reflow for transition
    modal.offsetHeight; // eslint-disable-line no-unused-expressions
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    if (defaultTab === 'register') {
      switchTab('register');
    } else {
      switchTab('login');
    }

    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';

    setTimeout(function () {
      modal.setAttribute('hidden', '');
      resetPanels();
    }, 200);

    if (_openerEl && typeof _openerEl.focus === 'function') {
      _openerEl.focus();
    }
    _openerEl = null;
  }

  function resetPanels() {
    if (panelLogin) panelLogin.removeAttribute('hidden');
    if (panelRegister) panelRegister.setAttribute('hidden', '');
    if (panelSuccess) panelSuccess.setAttribute('hidden', '');
    if (tabLogin) {
      tabLogin.classList.add('auth-tab--active');
      tabLogin.setAttribute('aria-selected', 'true');
    }
    if (tabRegister) {
      tabRegister.classList.remove('auth-tab--active');
      tabRegister.setAttribute('aria-selected', 'false');
    }
    if (formLogin) formLogin.reset();
    if (formRegister) formRegister.reset();
  }

  // ─── TABS ─────────────────────────────────────────────────────────────────

  function switchTab(tab) {
    if (tab === 'login') {
      if (panelLogin) panelLogin.removeAttribute('hidden');
      if (panelRegister) panelRegister.setAttribute('hidden', '');
      if (tabLogin) {
        tabLogin.classList.add('auth-tab--active');
        tabLogin.setAttribute('aria-selected', 'true');
      }
      if (tabRegister) {
        tabRegister.classList.remove('auth-tab--active');
        tabRegister.setAttribute('aria-selected', 'false');
      }
    } else {
      if (panelRegister) panelRegister.removeAttribute('hidden');
      if (panelLogin) panelLogin.setAttribute('hidden', '');
      if (tabRegister) {
        tabRegister.classList.add('auth-tab--active');
        tabRegister.setAttribute('aria-selected', 'true');
      }
      if (tabLogin) {
        tabLogin.classList.remove('auth-tab--active');
        tabLogin.setAttribute('aria-selected', 'false');
      }
    }
  }

  // ─── FOCUS TRAP ───────────────────────────────────────────────────────────

  function getFocusable() {
    return Array.from(
      modal.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return !el.closest('[hidden]') && el.offsetParent !== null;
    });
  }

  modal.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      return;
    }
    if (e.key !== 'Tab') return;
    var focusable = getFocusable();
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // ─── TOAST ────────────────────────────────────────────────────────────────

  function showToast(message) {
    var existing = document.getElementById('auth-toast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.id = 'auth-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.textContent = message;
    toast.style.cssText = [
      'position:fixed',
      'bottom:var(--space-xl)',
      'left:50%',
      'transform:translateX(-50%)',
      'background:var(--color-bg-secondary)',
      'border:1px solid var(--color-border)',
      'color:var(--color-text-primary)',
      'font-family:var(--font-body)',
      'font-size:var(--text-sm)',
      'padding:var(--space-sm) var(--space-lg)',
      'border-radius:2px',
      'z-index:300',
      'box-shadow:0 8px 24px rgba(0,0,0,0.4)',
      'white-space:nowrap'
    ].join(';');

    document.body.appendChild(toast);
    setTimeout(function () {
      if (toast.parentNode) toast.remove();
    }, 3500);
  }

  // ─── FORM HANDLERS ────────────────────────────────────────────────────────

  if (formLogin) {
    formLogin.addEventListener('submit', function (e) {
      e.preventDefault();
      showToast('Funcionalidad disponible en v2');
    });
  }

  if (formRegister) {
    formRegister.addEventListener('submit', function (e) {
      e.preventDefault();

      var nombre = formRegister.querySelector('#reg-nombre');
      var tipoInput = formRegister.querySelector('input[name="tipo"]:checked');
      var nombreVal = nombre ? nombre.value.trim() : '';
      var tipoVal = tipoInput ? tipoInput.value : 'rider';

      storeUser({ nombre: nombreVal, tipo: tipoVal });
      updateNavState();

      if (panelRegister) panelRegister.setAttribute('hidden', '');
      if (panelLogin) panelLogin.setAttribute('hidden', '');
      if (tabLogin) tabLogin.closest('.auth-tabs').style.display = 'none';
      if (panelSuccess) panelSuccess.removeAttribute('hidden');
    });
  }

  // ─── SKIP BUTTON ──────────────────────────────────────────────────────────

  if (skipBtn) {
    skipBtn.addEventListener('click', function () {
      // Restore tabs visibility on close
      if (tabLogin) {
        var tabsEl = tabLogin.closest('.auth-tabs');
        if (tabsEl) tabsEl.style.display = '';
      }
      closeModal();
    });
  }

  // ─── GOOGLE BUTTONS (mock) ────────────────────────────────────────────────

  modal.querySelectorAll('.auth-google').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showToast('Funcionalidad disponible en v2');
    });
  });

  // ─── FORGOT PASSWORD ──────────────────────────────────────────────────────

  var forgotLink = modal.querySelector('.auth-forgot');
  if (forgotLink) {
    forgotLink.addEventListener('click', function (e) {
      e.preventDefault();
      showToast('Funcionalidad disponible en v2');
    });
  }

  // ─── EVENT LISTENERS ──────────────────────────────────────────────────────

  if (overlay) overlay.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  if (tabLogin) {
    tabLogin.addEventListener('click', function () { switchTab('login'); });
  }
  if (tabRegister) {
    tabRegister.addEventListener('click', function () { switchTab('register'); });
  }

  if (btnIngresar) {
    btnIngresar.addEventListener('click', function () {
      openModal('login');
    });
  }

  // ─── INIT ─────────────────────────────────────────────────────────────────

  updateNavState();
})();

import { supabase } from './supabase.js'

const modal       = document.getElementById('auth-modal')
if (!modal) throw new Error('no auth-modal')

const overlay       = document.getElementById('auth-overlay')
const closeBtn      = document.getElementById('auth-close')
const skipBtn       = document.getElementById('auth-skip')
const tabLogin      = document.querySelector('[data-tab="login"]')
const tabRegister   = document.querySelector('[data-tab="register"]')
const panelLogin    = document.getElementById('auth-panel-login')
const panelRegister = document.getElementById('auth-panel-register')
const panelSuccess  = document.getElementById('auth-panel-success')
const formLogin     = document.getElementById('form-login')
const formRegister  = document.getElementById('form-register')
const btnIngresar   = document.getElementById('btn-ingresar')

let _openerEl = null

// ─── AUTH STATE ───────────────────────────────────────────────────────────────

supabase.auth.onAuthStateChange(function (event, session) {
  updateNavState(session)
  if (event === 'SIGNED_IN') {
    handlePendingAction()
  }
})

// Inicializar nav al recargar la página sin esperar el evento
supabase.auth.getSession().then(function (result) {
  updateNavState(result.data.session)
})

// ─── PENDING ACTION ───────────────────────────────────────────────────────────

function handlePendingAction() {
  var action = sessionStorage.getItem('fierro_pending_action')
  if (!action) return
  sessionStorage.removeItem('fierro_pending_action')

  if (action === 'create-event') {
    window.location.href = 'create-event.html'
  } else if (action === 'enroll') {
    document.dispatchEvent(new CustomEvent('fierro:auth-success', { detail: { action: 'enroll' } }))
  }
}

// ─── INTERCEPTAR "CREAR EVENTO" SIN LOGIN ────────────────────────────────────

document.querySelectorAll('a[href="create-event.html"]').forEach(function (link) {
  link.addEventListener('click', async function (e) {
    var result = await supabase.auth.getSession()
    if (!result.data.session) {
      e.preventDefault()
      sessionStorage.setItem('fierro_pending_action', 'create-event')
      openModal('login')
    }
  })
})

// ─── NAV STATE ────────────────────────────────────────────────────────────────

function updateNavState(session) {
  const navLinks = document.querySelector('.nav__links')
  if (!navLinks) return

  const existing    = navLinks.querySelector('.nav__user-dropdown')
  const ingresarBtn = navLinks.querySelector('#btn-ingresar')

  if (session && session.user) {
    const meta   = session.user.user_metadata || {}
    const nombre = meta.nombre || session.user.email.split('@')[0]

    if (ingresarBtn) ingresarBtn.style.display = 'none'

    if (!existing) {
      const dropdown = document.createElement('div')
      dropdown.className = 'nav__user-dropdown'
      dropdown.innerHTML =
        '<button class="nav__user-btn" id="nav-user-btn" aria-haspopup="true" aria-expanded="false">' +
          '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
            '<circle cx="8" cy="5" r="2.5" stroke="currentColor" stroke-width="1.2"/>' +
            '<path d="M2 13c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>' +
          '</svg>' +
          nombre.toUpperCase() +
        '</button>' +
        '<div class="nav__user-menu" id="nav-user-menu" role="menu">' +
          '<a href="profile.html" class="nav__user-menu-link" role="menuitem">Mi perfil</a>' +
          '<button class="nav__user-menu-btn nav__user-menu-btn--logout" id="nav-logout-btn" role="menuitem">Cerrar sesión</button>' +
        '</div>'

      navLinks.appendChild(dropdown)

      const userBtn   = dropdown.querySelector('#nav-user-btn')
      const userMenu  = dropdown.querySelector('#nav-user-menu')
      const logoutBtn = dropdown.querySelector('#nav-logout-btn')

      userBtn.addEventListener('click', function (e) {
        e.stopPropagation()
        const isOpen = userMenu.classList.contains('is-open')
        userMenu.classList.toggle('is-open', !isOpen)
        userBtn.setAttribute('aria-expanded', String(!isOpen))
      })

      document.addEventListener('click', function () {
        userMenu.classList.remove('is-open')
        userBtn.setAttribute('aria-expanded', 'false')
      })

      logoutBtn.addEventListener('click', async function () {
        await supabase.auth.signOut()
      })
    }
  } else {
    if (existing) existing.remove()
    if (ingresarBtn) ingresarBtn.style.display = ''
  }
}

// ─── MODAL OPEN/CLOSE ─────────────────────────────────────────────────────────

function openModal(defaultTab) {
  _openerEl = document.activeElement
  modal.removeAttribute('hidden')
  modal.offsetHeight
  modal.classList.add('is-open')
  document.body.style.overflow = 'hidden'
  switchTab(defaultTab === 'register' ? 'register' : 'login')
  if (closeBtn) closeBtn.focus()
}

function closeModal() {
  modal.classList.remove('is-open')
  document.body.style.overflow = ''
  setTimeout(function () {
    modal.setAttribute('hidden', '')
    resetPanels()
  }, 200)
  if (_openerEl && typeof _openerEl.focus === 'function') _openerEl.focus()
  _openerEl = null
}

function resetPanels() {
  if (panelLogin)    panelLogin.removeAttribute('hidden')
  if (panelRegister) panelRegister.setAttribute('hidden', '')
  if (panelSuccess)  panelSuccess.setAttribute('hidden', '')
  if (tabLogin) {
    tabLogin.classList.add('auth-tab--active')
    tabLogin.setAttribute('aria-selected', 'true')
    const tabsEl = tabLogin.closest('.auth-tabs')
    if (tabsEl) tabsEl.style.display = ''
  }
  if (tabRegister) {
    tabRegister.classList.remove('auth-tab--active')
    tabRegister.setAttribute('aria-selected', 'false')
  }
  if (formLogin)    formLogin.reset()
  if (formRegister) formRegister.reset()
  clearErrors()
}

// ─── TABS ─────────────────────────────────────────────────────────────────────

function switchTab(tab) {
  clearErrors()
  if (tab === 'login') {
    if (panelLogin)    panelLogin.removeAttribute('hidden')
    if (panelRegister) panelRegister.setAttribute('hidden', '')
    if (tabLogin)    { tabLogin.classList.add('auth-tab--active');       tabLogin.setAttribute('aria-selected', 'true') }
    if (tabRegister) { tabRegister.classList.remove('auth-tab--active'); tabRegister.setAttribute('aria-selected', 'false') }
  } else {
    if (panelRegister) panelRegister.removeAttribute('hidden')
    if (panelLogin)    panelLogin.setAttribute('hidden', '')
    if (tabRegister) { tabRegister.classList.add('auth-tab--active');    tabRegister.setAttribute('aria-selected', 'true') }
    if (tabLogin)    { tabLogin.classList.remove('auth-tab--active');    tabLogin.setAttribute('aria-selected', 'false') }
  }
}

// ─── ERRORES DE FORMULARIO ────────────────────────────────────────────────────

function showFormError(panel, message) {
  if (!panel) return
  let errEl = panel.querySelector('.auth-form-error')
  if (!errEl) {
    errEl = document.createElement('p')
    errEl.className = 'auth-form-error'
    errEl.setAttribute('role', 'alert')
    errEl.setAttribute('aria-live', 'assertive')
    const form = panel.querySelector('form')
    if (form) form.prepend(errEl)
    else panel.prepend(errEl)
  }
  errEl.textContent = message
}

function clearErrors() {
  modal.querySelectorAll('.auth-form-error').forEach(function (el) { el.textContent = '' })
}

// ─── FOCUS TRAP ───────────────────────────────────────────────────────────────

function getFocusable() {
  return Array.from(
    modal.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter(function (el) {
    return !el.closest('[hidden]') && el.offsetParent !== null
  })
}

modal.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') { closeModal(); return }
  if (e.key !== 'Tab') return
  const focusable = getFocusable()
  if (!focusable.length) return
  const first = focusable[0]
  const last  = focusable[focusable.length - 1]
  if (e.shiftKey) {
    if (document.activeElement === first) { e.preventDefault(); last.focus() }
  } else {
    if (document.activeElement === last)  { e.preventDefault(); first.focus() }
  }
})

// ─── TOAST ────────────────────────────────────────────────────────────────────

function showToast(message) {
  const existing = document.getElementById('auth-toast')
  if (existing) existing.remove()
  const toast = document.createElement('div')
  toast.id = 'auth-toast'
  toast.setAttribute('role', 'status')
  toast.setAttribute('aria-live', 'polite')
  toast.textContent = message
  toast.style.cssText = [
    'position:fixed', 'bottom:var(--space-xl)', 'left:50%', 'transform:translateX(-50%)',
    'background:var(--color-bg-secondary)', 'border:1px solid var(--color-border)',
    'color:var(--color-text-primary)', 'font-family:var(--font-body)', 'font-size:var(--text-sm)',
    'padding:var(--space-sm) var(--space-lg)', 'border-radius:2px', 'z-index:300',
    'box-shadow:0 8px 24px rgba(0,0,0,0.4)', 'white-space:nowrap'
  ].join(';')
  document.body.appendChild(toast)
  setTimeout(function () { if (toast.parentNode) toast.remove() }, 3500)
}

// ─── SUBMIT: LOGIN ────────────────────────────────────────────────────────────

if (formLogin) {
  formLogin.addEventListener('submit', async function (e) {
    e.preventDefault()
    clearErrors()

    const emailInput    = formLogin.querySelector('#login-email')
    const passwordInput = formLogin.querySelector('#login-password')
    const submitBtn     = formLogin.querySelector('[type="submit"]')
    const email         = emailInput    ? emailInput.value.trim() : ''
    const password      = passwordInput ? passwordInput.value     : ''

    if (!email || !password) {
      showFormError(panelLogin, 'Completá el email y la contraseña.')
      return
    }

    submitBtn.textContent = 'Ingresando...'
    submitBtn.disabled = true

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    submitBtn.textContent = 'INGRESAR'
    submitBtn.disabled = false

    if (error) {
      showFormError(panelLogin,
        error.message === 'Invalid login credentials'
          ? 'Email o contraseña incorrectos.'
          : 'No pudimos iniciar sesión. Intentá de nuevo.'
      )
      return
    }

    closeModal()
  })
}

// ─── SUBMIT: REGISTRO ─────────────────────────────────────────────────────────

if (formRegister) {
  formRegister.addEventListener('submit', async function (e) {
    e.preventDefault()
    clearErrors()

    const nombreInput   = formRegister.querySelector('#reg-nombre')
    const emailInput    = formRegister.querySelector('#reg-email')
    const passwordInput = formRegister.querySelector('#reg-password')
    const tipoInput     = formRegister.querySelector('input[name="tipo"]:checked')
    const submitBtn     = formRegister.querySelector('[type="submit"]')

    const nombreCompleto = nombreInput   ? nombreInput.value.trim()   : ''
    const email          = emailInput    ? emailInput.value.trim()    : ''
    const password       = passwordInput ? passwordInput.value        : ''
    const tipo           = tipoInput     ? tipoInput.value            : 'rider'

    if (!nombreCompleto || !email || !password) {
      showFormError(panelRegister, 'Completá nombre, email y contraseña.')
      return
    }
    if (password.length < 8) {
      showFormError(panelRegister, 'La contraseña debe tener al menos 8 caracteres.')
      return
    }

    const spaceIdx = nombreCompleto.indexOf(' ')
    const nombre   = spaceIdx >= 0 ? nombreCompleto.slice(0, spaceIdx)  : nombreCompleto
    const apellido = spaceIdx >= 0 ? nombreCompleto.slice(spaceIdx + 1) : ''

    submitBtn.textContent = 'Creando cuenta...'
    submitBtn.disabled = true

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { nombre, apellido, user_type: tipo } }
    })

    submitBtn.textContent = 'CREAR CUENTA'
    submitBtn.disabled = false

    if (error) {
      console.error('[FIERRO] signUp error:', error.message, error)
      const msg = error.message || ''
      let userMsg = 'No pudimos crear la cuenta. Intentá de nuevo.'
      if (msg.includes('already registered') || msg.includes('User already registered')) {
        userMsg = 'Ya existe una cuenta con ese email.'
      } else if (msg.includes('Password should be')) {
        userMsg = 'La contraseña no cumple los requisitos mínimos.'
      } else if (msg.includes('rate limit') || msg.includes('too many')) {
        userMsg = 'Demasiados intentos. Esperá unos minutos.'
      } else if (msg.includes('email')) {
        userMsg = 'El email no es válido o ya está en uso.'
      }
      showFormError(panelRegister, userMsg)
      return
    }

    if (panelRegister) panelRegister.setAttribute('hidden', '')
    if (panelLogin)    panelLogin.setAttribute('hidden', '')
    const tabsEl = tabLogin ? tabLogin.closest('.auth-tabs') : null
    if (tabsEl) tabsEl.style.display = 'none'
    if (panelSuccess) panelSuccess.removeAttribute('hidden')
  })
}

// ─── SKIP ─────────────────────────────────────────────────────────────────────

if (skipBtn) {
  skipBtn.addEventListener('click', function () {
    closeModal()
  })
}

// ─── GOOGLE ───────────────────────────────────────────────────────────────────

modal.querySelectorAll('.auth-google').forEach(function (btn) {
  btn.addEventListener('click', async function () {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin + '/onboarding.html' }
    })
  })
})

// ─── FORGOT PASSWORD ──────────────────────────────────────────────────────────

const forgotLink = modal.querySelector('.auth-forgot')
if (forgotLink) {
  forgotLink.addEventListener('click', async function (e) {
    e.preventDefault()
    const emailInput = formLogin ? formLogin.querySelector('#login-email') : null
    const email = emailInput ? emailInput.value.trim() : ''
    if (!email) {
      showFormError(panelLogin, 'Ingresá tu email primero, luego hacé click en ¿Olvidaste tu contraseña?')
      return
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email)
    if (error) {
      showFormError(panelLogin, 'No pudimos enviar el email. Verificá la dirección.')
    } else {
      showToast('Te mandamos un link para restablecer tu contraseña.')
    }
  })
}

// ─── LISTENERS GENERALES ──────────────────────────────────────────────────────

if (overlay)     overlay.addEventListener('click', closeModal)
if (closeBtn)    closeBtn.addEventListener('click', closeModal)
if (tabLogin)    tabLogin.addEventListener('click',    function () { switchTab('login') })
if (tabRegister) tabRegister.addEventListener('click', function () { switchTab('register') })
if (btnIngresar) btnIngresar.addEventListener('click', function () { openModal('login') })

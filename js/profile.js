import { supabase } from './supabase.js'

var mockProfile = {
  nombre: 'Martín',
  apellido: 'Rodríguez',
  apodo: 'El Fierrero',
  avatar_url: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80',
  bio: 'Motoquero desde los 18. Café racer de corazón, adventure de necesidad. Ruta 40 completa en 2023.',
  ciudad: 'Palermo',
  provincia: 'Buenos Aires',
  anios_manejando: 12,
  km_estimados: '50.000 a 100.000',
  estilos: ['Ruta larga', 'Café Racer', 'Ciudad'],
  user_type: 'rider',
  instagram_url: 'https://instagram.com',
  facebook_url: 'https://facebook.com',
  created_at: '2025-03-01T00:00:00Z',
  eventos_asistidos: 8,
  eventos_organizados: 2,
  motos: [
    {
      marca: 'Royal Enfield',
      modelo: 'Continental GT 650',
      anio: 2022,
      cilindrada: 648,
      tipo: 'Café Racer',
      apodo: 'La Reina',
      es_principal: true,
      foto: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&q=80'
    },
    {
      marca: 'Honda',
      modelo: 'XRE 300',
      anio: 2019,
      cilindrada: 292,
      tipo: 'Adventure',
      apodo: null,
      es_principal: false,
      foto: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&q=80'
    }
  ]
}

document.addEventListener('DOMContentLoaded', async function () {
  const { data: { session } } = await supabase.auth.getSession()

  if (session && session.user) {
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single()

    if (error || !profile) {
      console.error('[FIERRO] Error cargando perfil:', error)
      populateProfile(mockProfile)
    } else {
      populateProfile(profile)
    }

    var editBtn = document.getElementById('profile-edit-btn')
    if (editBtn) editBtn.removeAttribute('hidden')
  } else {
    populateProfile(mockProfile)
  }

  renderEventSections()
})

function formatMemberSince(isoString) {
  if (!isoString) return ''
  var date = new Date(isoString)
  var meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ]
  return meses[date.getMonth()] + ' ' + date.getFullYear()
}

function populateProfile(profile) {
  var nombreCompleto = ((profile.nombre || '') + ' ' + (profile.apellido || '')).trim()
  document.title = nombreCompleto + ' — FIERRO'

  var fotoBtn         = document.getElementById('profile-foto-btn')
  var fotoEl          = document.getElementById('profile-foto')
  var avatarPlaceholder = document.getElementById('profile-avatar-placeholder')
  if (profile.avatar_url) {
    if (fotoEl)  { fotoEl.src = profile.avatar_url; fotoEl.alt = nombreCompleto }
    if (fotoBtn) fotoBtn.removeAttribute('hidden')
    if (avatarPlaceholder) avatarPlaceholder.style.display = 'none'
  } else {
    if (fotoBtn) fotoBtn.setAttribute('hidden', '')
    if (avatarPlaceholder) avatarPlaceholder.style.display = ''
  }

  var nombreEl = document.getElementById('profile-nombre')
  if (nombreEl) nombreEl.textContent = nombreCompleto

  var apodoEl = document.getElementById('profile-apodo')
  if (apodoEl) apodoEl.textContent = profile.apodo ? '"' + profile.apodo + '"' : ''

  var bioEl = document.getElementById('profile-bio')
  if (bioEl) bioEl.textContent = profile.bio || ''

  var motos = Array.isArray(profile.motos) ? profile.motos : []
  var mainMoto = motos.find(function (m) { return m.es_principal }) || motos[0]
  var motoTextEl = document.getElementById('profile-moto-text')
  if (motoTextEl) motoTextEl.textContent = mainMoto ? (mainMoto.marca + ' ' + mainMoto.modelo) : ''

  var statAsistidos = document.getElementById('stat-asistidos')
  var statOrganizados = document.getElementById('stat-organizados')
  var statDesde = document.getElementById('stat-desde')
  if (statAsistidos) statAsistidos.textContent = profile.eventos_asistidos || 0
  if (statOrganizados) statOrganizados.textContent = profile.eventos_organizados || 0
  if (statDesde) statDesde.textContent = formatMemberSince(profile.created_at)

  var badgeEl = document.getElementById('profile-badge')
  if (badgeEl) {
    var badgeLabels = { rider: 'RIDER', organizer: 'ORGANIZADOR', brand: 'MARCA VERIFICADA', admin: 'ADMIN' }
    var tipo = profile.user_type || 'rider'
    badgeEl.textContent = badgeLabels[tipo] || 'RIDER'
    badgeEl.className = 'profile-badge profile-badge--' + tipo
  }

  var igLink = document.getElementById('profile-instagram')
  var fbLink = document.getElementById('profile-facebook')
  if (igLink) { if (profile.instagram_url) igLink.href = profile.instagram_url; else igLink.style.display = 'none' }
  if (fbLink) { if (profile.facebook_url) fbLink.href = profile.facebook_url; else fbLink.style.display = 'none' }

  var localidadEl = document.getElementById('profile-localidad')
  var aniosEl = document.getElementById('profile-anios')
  var kmEl = document.getElementById('profile-km')

  if (localidadEl) {
    var loc = [profile.ciudad, profile.provincia].filter(Boolean).join(', ')
    localidadEl.textContent = loc || profile.localidad || ''
  }
  if (aniosEl) aniosEl.textContent = profile.anios_manejando ? (profile.anios_manejando + ' años en moto') : ''
  if (kmEl) kmEl.textContent = profile.km_estimados ? (profile.km_estimados + ' km') : ''

  var estilos = Array.isArray(profile.estilos) ? profile.estilos : []
  var estilosEl = document.getElementById('profile-estilos')
  if (estilosEl && estilos.length) {
    estilosEl.innerHTML = estilos.map(function (e) {
      return '<span class="profile-estilo-tag">' + e + '</span>'
    }).join('')
  }

  var motosContainer = document.getElementById('profile-motos')
  if (motosContainer && motos.length) {
    motosContainer.innerHTML = motos.map(function (m) {
      var modeloLabel = m.marca + ' ' + m.modelo
      var metaParts = []
      if (m.cilindrada) metaParts.push(m.cilindrada + ' cc')
      if (m.tipo) metaParts.push(m.tipo)
      return (
        '<div class="moto-card">' +
          (m.foto ? '<div class="moto-card__image-wrap"><img class="moto-card__image" src="' + m.foto + '" alt="' + modeloLabel + '" loading="lazy"></div>' : '') +
          '<div class="moto-card__body">' +
            (m.es_principal ? '<span class="moto-card__badge">PRINCIPAL</span>' : '') +
            '<p class="moto-card__model">' + modeloLabel + '</p>' +
            '<p class="moto-card__year">' + m.anio + '</p>' +
            (metaParts.length ? '<p class="moto-card__meta">' + metaParts.join(' · ') + '</p>' : '') +
            (m.apodo ? '<p class="moto-card__apodo">"' + m.apodo + '"</p>' : '') +
          '</div>' +
        '</div>'
      )
    }).join('')
  }
}

// ── LIGHTBOX ─────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {
  var fotoBtn   = document.getElementById('profile-foto-btn')
  var lightbox  = document.getElementById('profile-lightbox')
  var lbImg     = document.getElementById('profile-lightbox-img')
  var lbOverlay = document.getElementById('profile-lightbox-overlay')
  var lbClose   = document.getElementById('profile-lightbox-close')
  if (!fotoBtn || !lightbox) return

  function openLightbox() {
    var src = document.getElementById('profile-foto').src
    if (!src) return
    lbImg.src = src
    lightbox.removeAttribute('hidden')
    document.body.style.overflow = 'hidden'
    lbClose.focus()
  }

  function closeLightbox() {
    lightbox.setAttribute('hidden', '')
    document.body.style.overflow = ''
    lbImg.src = ''
    fotoBtn.focus()
  }

  fotoBtn.addEventListener('click', openLightbox)
  if (lbOverlay) lbOverlay.addEventListener('click', closeLightbox)
  if (lbClose)   lbClose.addEventListener('click', closeLightbox)
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lightbox.hasAttribute('hidden')) closeLightbox()
  })
})

function renderEventSections() {
  var events = typeof fetchEvents === 'function' ? fetchEvents() : []

  var attended = events.slice(0, 6)
  var attendedContainer = document.getElementById('profile-events-attended')
  if (attendedContainer && typeof buildEventCard === 'function') {
    attendedContainer.innerHTML = attended.map(buildEventCard).join('')
  }

  var organized = events.slice(4, 6)
  var organizedSection = document.getElementById('profile-organized-section')
  var organizedContainer = document.getElementById('profile-events-organized')
  if (organized.length === 0 && organizedSection) {
    organizedSection.hidden = true
  } else if (organizedContainer && typeof buildEventCard === 'function') {
    organizedContainer.innerHTML = organized.map(buildEventCard).join('')
  }
}

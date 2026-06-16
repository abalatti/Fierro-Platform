'use strict';

var mockProfile = {
  id: 1,
  nombre: 'Martín',
  apellido: 'Rodríguez',
  username: '@fierrero',
  apodo: 'El Fierrero',
  foto: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80',
  bio: 'Motoquero desde los 18. Café racer de corazón, adventure de necesidad. Ruta 40 completa en 2023.',
  localidad: 'Palermo, Buenos Aires',
  anios_manejando: 12,
  km_estimados: '50.000 a 100.000',
  estilos: ['Ruta larga', 'Café Racer', 'Ciudad'],
  tipo: 'rider',
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  miembroDesde: 'Marzo 2025',
  eventosAsistidos: 8,
  eventosOrganizados: 2,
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
};

document.addEventListener('DOMContentLoaded', function () {
  populateProfile(mockProfile);
  renderEventSections();
});

function populateProfile(profile) {
  document.title = profile.nombre + ' ' + profile.apellido + ' — FIERRO';

  document.getElementById('profile-foto').src = profile.foto;
  document.getElementById('profile-foto').alt = profile.nombre + ' ' + profile.apellido;
  document.getElementById('profile-nombre').textContent = profile.nombre + ' ' + profile.apellido;
  document.getElementById('profile-apodo').textContent = '"' + profile.apodo + '"';
  document.getElementById('profile-bio').textContent = profile.bio;

  // Main moto line: show marca + modelo of primary moto
  var mainMoto = profile.motos && profile.motos.find(function (m) { return m.es_principal; });
  if (!mainMoto && profile.motos && profile.motos.length) mainMoto = profile.motos[0];
  var motoText = mainMoto ? (mainMoto.marca + ' ' + mainMoto.modelo) : '';
  document.getElementById('profile-moto-text').textContent = motoText;

  document.getElementById('stat-asistidos').textContent = profile.eventosAsistidos;
  document.getElementById('stat-organizados').textContent = profile.eventosOrganizados;
  document.getElementById('stat-desde').textContent = profile.miembroDesde;

  var badgeEl = document.getElementById('profile-badge');
  var badgeLabels = { rider: 'RIDER', club: 'CLUB VERIFICADO', marca: 'MARCA VERIFICADA', organizer: 'ORGANIZADOR' };
  badgeEl.textContent = badgeLabels[profile.tipo] || 'RIDER';
  badgeEl.className = 'profile-badge profile-badge--' + profile.tipo;

  var igLink = document.getElementById('profile-instagram');
  var fbLink = document.getElementById('profile-facebook');
  if (profile.instagram && igLink) igLink.href = profile.instagram;
  if (profile.facebook && fbLink) fbLink.href = profile.facebook;

  // New fields: localidad, anios, km
  var localidadEl = document.getElementById('profile-localidad');
  var aniosEl = document.getElementById('profile-anios');
  var kmEl = document.getElementById('profile-km');

  if (localidadEl) localidadEl.textContent = profile.localidad || '';
  if (aniosEl) aniosEl.textContent = profile.anios_manejando ? (profile.anios_manejando + ' años en moto') : '';
  if (kmEl) kmEl.textContent = profile.km_estimados ? (profile.km_estimados + ' km') : '';

  // Estilos tags
  var estilosEl = document.getElementById('profile-estilos');
  if (estilosEl && profile.estilos && profile.estilos.length) {
    estilosEl.innerHTML = profile.estilos.map(function (estilo) {
      return '<span class="profile-estilo-tag">' + estilo + '</span>';
    }).join('');
  }

  // Motos grid
  var motosContainer = document.getElementById('profile-motos');
  if (motosContainer && profile.motos) {
    motosContainer.innerHTML = profile.motos.map(function (m) {
      var modeloLabel = m.marca + ' ' + m.modelo;
      var metaParts = [];
      if (m.cilindrada) metaParts.push(m.cilindrada + ' cc');
      if (m.tipo) metaParts.push(m.tipo);

      return (
        '<div class="moto-card">' +
          '<div class="moto-card__image-wrap">' +
            '<img class="moto-card__image" src="' + m.foto + '" alt="' + modeloLabel + '" loading="lazy">' +
          '</div>' +
          '<div class="moto-card__body">' +
            (m.es_principal ? '<span class="moto-card__badge">PRINCIPAL</span>' : '') +
            '<p class="moto-card__model">' + modeloLabel + '</p>' +
            '<p class="moto-card__year">' + m.anio + '</p>' +
            (metaParts.length ? '<p class="moto-card__meta">' + metaParts.join(' · ') + '</p>' : '') +
            (m.apodo ? '<p class="moto-card__apodo">"' + m.apodo + '"</p>' : '') +
          '</div>' +
        '</div>'
      );
    }).join('');
  }
}

function renderEventSections() {
  var events = fetchEvents();

  var attended = events.slice(0, 6);
  var attendedContainer = document.getElementById('profile-events-attended');
  if (attendedContainer) {
    attendedContainer.innerHTML = attended.map(buildEventCard).join('');
  }

  var organized = events.slice(4, 6);
  var organizedSection = document.getElementById('profile-organized-section');
  var organizedContainer = document.getElementById('profile-events-organized');
  if (organized.length === 0 && organizedSection) {
    organizedSection.hidden = true;
  } else if (organizedContainer) {
    organizedContainer.innerHTML = organized.map(buildEventCard).join('');
  }
}

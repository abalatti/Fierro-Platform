import { supabase } from './supabase.js'

var _openEnroll = null

document.addEventListener('DOMContentLoaded', function () {
  var urlParts = window.location.href.split('?');
  var params = urlParts.length > 1 ? new URLSearchParams(urlParts[1]) : new URLSearchParams();
  var id = parseInt(params.get('id'));

  if (!id) {
    showNotFound();
    return;
  }

  var event = fetchEvents().find(function (e) {
    return e.id === id;
  });

  if (!event) {
    showNotFound();
    return;
  }

  populatePage(event);
  if (isEventPast(event)) {
    initFinishedState(event);
  } else {
    initEnrollModal(event);
    initWeather(event);
  }
  initShareButton(event);
});

// Cuando auth.js resuelve el login con acción pendiente 'enroll', abrimos el modal
document.addEventListener('fierro:auth-success', function (e) {
  if (e.detail && e.detail.action === 'enroll' && typeof _openEnroll === 'function') {
    _openEnroll();
  }
});

function showNotFound() {
  var notFound = document.getElementById('not-found');
  var content = document.getElementById('detail-content');
  if (notFound) notFound.hidden = false;
  if (content) content.hidden = true;
}

function populatePage(event) {
  document.title = event.name + ' — FIERRO';

  document.getElementById('hero-img').src = event.image;
  document.getElementById('hero-img').alt = event.name;
  document.getElementById('hero-tag').textContent = event.motoType;
  document.getElementById('hero-title').textContent = event.name;
  document.getElementById('hero-organizer').textContent = event.organizer;

  document.getElementById('detail-date').textContent = formatDate(event.date);
  document.getElementById('detail-location').textContent = event.location;
  document.getElementById('detail-organizer').textContent = event.organizer;
  document.getElementById('detail-type').textContent = event.motoType;
  document.getElementById('detail-description').textContent = event.description;
  document.getElementById('detail-inscriptos').textContent = event.inscriptos;
  document.getElementById('detail-meeting-address').textContent = event.meetingPoint;

  var mapSrc = 'https://maps.google.com/maps?q=' + encodeURIComponent(event.meetingPoint) + '&output=embed';
  document.getElementById('detail-map').src = mapSrc;

  var brandRow = document.getElementById('detail-brand-row');
  if (event.marcaExclusiva && brandRow) {
    document.getElementById('detail-brand-exclusive').textContent = 'Exclusivo ' + event.marcaExclusiva;
    brandRow.hidden = false;
  }

  if (event.photos && event.photos.length > 0) {
    document.getElementById('gallery-empty').hidden = true;
  }
}

function isEventPast(event) {
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(event.date + 'T00:00:00') < today;
}

function initFinishedState(event) {
  var badge = document.getElementById('detail-finished-badge');
  if (badge) badge.hidden = false;

  var enrollBtn = document.getElementById('btn-enroll');
  if (enrollBtn) {
    enrollBtn.disabled = true;
    enrollBtn.textContent = 'Evento finalizado';
  }

  var weatherEl = document.getElementById('detail-weather');
  if (weatherEl) weatherEl.hidden = true;

  var label = document.getElementById('detail-inscriptos-label');
  if (label) label.textContent = 'Asistentes totales';

  if (event.photos && event.photos.length > 0) {
    var galleryEmpty = document.getElementById('gallery-empty');
    if (galleryEmpty) galleryEmpty.hidden = true;

    var galleryGrid = document.getElementById('detail-gallery-grid');
    if (galleryGrid) {
      galleryGrid.hidden = false;
      galleryGrid.innerHTML = event.photos.map(function (url, i) {
        return '<a class="detail-gallery-item" href="' + url + '" target="_blank" rel="noopener">' +
          '<img src="' + url + '" alt="Foto ' + (i + 1) + ' del evento" loading="lazy">' +
          '</a>';
      }).join('');
    }
  }

  if (event.comments && event.comments.length > 0) {
    var commentsSection = document.getElementById('detail-comments-section');
    var commentsList = document.getElementById('detail-comments-list');

    if (commentsSection) commentsSection.hidden = false;
    if (commentsList) {
      commentsList.innerHTML = event.comments.map(function (c) {
        return '<div class="detail-comment">' +
          '<div class="detail-comment__header">' +
            '<span class="detail-comment__author">' + c.autor + '</span>' +
            '<span class="detail-comment__apodo">' + c.apodo + '</span>' +
            '<span class="detail-comment__date">' + formatDate(c.fecha) + '</span>' +
          '</div>' +
          '<p class="detail-comment__text">' + c.texto + '</p>' +
        '</div>';
      }).join('');
    }
  }
}

function initEnrollModal(event) {
  var openBtn = document.getElementById('btn-enroll');
  var modal = document.getElementById('enroll-modal');
  var overlay = document.getElementById('enroll-overlay');
  var closeBtn = document.getElementById('enroll-close');
  var form = document.getElementById('enroll-form');
  var eventNameEl = document.getElementById('enroll-event-name');

  if (!openBtn || !modal) return;

  if (eventNameEl) eventNameEl.textContent = event.name;

  function getFocusableElements() {
    return Array.from(
      modal.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function trapFocus(e) {
    var focusable = getFocusableElements();
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
  }

  function openEnroll() {
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    var firstFocusable = getFocusableElements()[0];
    if (firstFocusable) firstFocusable.focus();
    modal.addEventListener('keydown', trapFocus);
  }

  function closeEnroll() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    modal.removeEventListener('keydown', trapFocus);
    openBtn.focus();
  }

  // Exponemos openEnroll para que fierro:auth-success pueda invocarlo
  _openEnroll = openEnroll;

  // Click en INSCRIBIRME: verificar sesión primero
  openBtn.addEventListener('click', async function () {
    var result = await supabase.auth.getSession();
    if (!result.data.session) {
      // Guardar intención y abrir modal de auth
      sessionStorage.setItem('fierro_pending_action', 'enroll');
      var ingresarBtn = document.getElementById('btn-ingresar');
      if (ingresarBtn) ingresarBtn.click();
      return;
    }

    // Pre-rellenar campos del modal con datos del usuario
    var user = result.data.session.user;
    var nameEl  = document.getElementById('enroll-name');
    var emailEl = document.getElementById('enroll-email');
    var motoEl  = document.getElementById('enroll-moto');

    if (nameEl && !nameEl.value) {
      nameEl.value = (user.user_metadata && user.user_metadata.full_name) || user.email || '';
    }
    if (emailEl && !emailEl.value) {
      emailEl.value = user.email || '';
    }
    if (motoEl && !motoEl.value) {
      try {
        var profileRes = await supabase.from('profiles').select('motos').eq('id', user.id).single();
        if (profileRes.data && Array.isArray(profileRes.data.motos) && profileRes.data.motos.length > 0) {
          var principal = profileRes.data.motos.find(function (m) { return m.es_principal; }) || profileRes.data.motos[0];
          if (principal) {
            motoEl.value = ([principal.marca, principal.modelo].filter(Boolean).join(' ')).trim();
          }
        }
      } catch (err) {
        // No bloqueamos el flujo si falla el fetch de motos
      }
    }

    openEnroll();
  });

  if (overlay) overlay.addEventListener('click', closeEnroll);
  if (closeBtn) closeBtn.addEventListener('click', closeEnroll);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeEnroll();
    }
  });

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      closeEnroll();
      showToast('¡Inscripción confirmada! Te esperamos en el evento.');
      document.getElementById('detail-inscriptos').textContent =
        (parseInt(document.getElementById('detail-inscriptos').textContent, 10) + 1).toString();
    });
  }
}

function initShareButton(event) {
  var btn = document.getElementById('btn-share');
  if (!btn) return;

  btn.addEventListener('click', function () {
    var shareData = {
      title: event.name,
      text: event.description,
      url: window.location.href
    };

    if (navigator.share) {
      navigator.share(shareData).catch(function () {});
    } else {
      navigator.clipboard.writeText(window.location.href).then(function () {
        showToast('Link copiado al portapapeles.');
      }).catch(function () {
        showToast('No se pudo copiar el link.');
      });
    }
  });
}

/* === WEATHER === */

var OWM_API_KEY = '93000a3bb50ed0961ba6bad4fabed413';

function initWeather(event) {
  var container = document.getElementById('detail-weather-content');
  if (!container) return;

  var eventDate = new Date(event.date + 'T00:00:00');
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var diffDays = Math.round((eventDate - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    container.innerHTML = '<p class="detail-weather__soon">El evento ya pasó.</p>';
    return;
  }

  if (diffDays > 5) {
    container.innerHTML =
      '<p class="detail-weather__soon">El pronóstico estará disponible ' +
      (diffDays - 5) + ' días antes del evento.</p>';
    return;
  }

  var parts = event.location.split(',');
  var city = parts[0].trim();

  fetch(
    'https://api.openweathermap.org/data/2.5/forecast' +
    '?q=' + encodeURIComponent(city) +
    '&appid=' + OWM_API_KEY +
    '&units=metric&lang=es&cnt=40'
  )
    .then(function (res) { return res.json(); })
    .then(function (data) {
      if (data.cod !== '200') { renderWeatherError(container); return; }
      var forecast = closestForecast(data.list, event.date);
      renderWeather(container, forecast);
    })
    .catch(function () { renderWeatherError(container); });
}

function closestForecast(list, dateStr) {
  var target = new Date(dateStr + 'T12:00:00').getTime();
  return list.reduce(function (best, item) {
    return Math.abs(item.dt * 1000 - target) < Math.abs(best.dt * 1000 - target) ? item : best;
  });
}

function renderWeather(container, f) {
  var temp = Math.round(f.main.temp);
  var feelsLike = Math.round(f.main.feels_like);
  var desc = f.weather[0].description;
  desc = desc.charAt(0).toUpperCase() + desc.slice(1);
  var icon = f.weather[0].icon;
  var windKmh = Math.round(f.wind.speed * 3.6);
  var weatherId = f.weather[0].id;
  var alert = weatherAlert(weatherId, windKmh);

  container.innerHTML =
    '<div class="detail-weather__main">' +
      '<img src="https://openweathermap.org/img/wn/' + icon + '@2x.png"' +
           ' class="detail-weather__owm-icon" alt="' + desc + '">' +
      '<div>' +
        '<div class="detail-weather__temp">' + temp + '°C</div>' +
        '<div class="detail-weather__desc">' + desc + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="detail-weather__meta">' +
      '<div class="detail-weather__meta-item">' +
        '<span class="detail-weather__meta-label">Sensación</span>' +
        '<span class="detail-weather__meta-value">' + feelsLike + '°C</span>' +
      '</div>' +
      '<div class="detail-weather__meta-item">' +
        '<span class="detail-weather__meta-label">Viento</span>' +
        '<span class="detail-weather__meta-value">' + windKmh + ' km/h</span>' +
      '</div>' +
    '</div>' +
    (alert ? '<div class="detail-weather__alert">' + alert + '</div>' : '');
}

function weatherAlert(id, windKmh) {
  if (id >= 200 && id < 300) return 'Tormenta eléctrica. No es recomendable salir en moto.';
  if (id >= 300 && id < 400) return 'Se esperan lloviznas. Llevá el equipo impermeable.';
  if (id >= 500 && id < 600) return 'Se esperan lluvias. Llevá el equipo impermeable y manejá con precaución.';
  if (id >= 600 && id < 700) return 'Posibles nevadas o hielo en ruta. Verificá el estado del camino.';
  if (id >= 700 && id < 800) return 'Baja visibilidad en ruta. Manejá con precaución.';
  if (windKmh > 50) return 'Vientos fuertes (' + windKmh + ' km/h). Atención en autopistas y rutas.';
  if (id === 800) return 'Cielo despejado. Día ideal para rodar.';
  if (id > 800) return 'Buen tiempo para rodar.';
  return '';
}

function renderWeatherError(container) {
  container.innerHTML =
    '<p class="detail-weather__error">No pudimos cargar el clima. Revisá tu conexión.</p>';
}

function showToast(msg) {
  var toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('toast--visible');
  setTimeout(function () { toast.classList.remove('toast--visible'); }, 3000);
}

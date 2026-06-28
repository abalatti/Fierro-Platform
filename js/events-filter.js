'use strict';

/* === ESTADO === */

var currentStatus = 'proximos'; // 'proximos' | 'todos' | 'anteriores'

/* === FILTRADO === */

function getByStatus(status) {
  var all = fetchEvents();
  if (status === 'proximos')   return all.filter(function (e) { return !window.isEventPast(e); });
  if (status === 'anteriores') return all.filter(function (e) { return window.isEventPast(e); });
  return all; // 'todos'
}

function applyTextFilters(events) {
  var search   = document.getElementById('filter-search').value.trim().toLowerCase();
  var motoType = document.getElementById('filter-type').value;
  var zone     = document.getElementById('filter-zone').value;
  var month    = document.getElementById('filter-month').value;

  return events.filter(function (e) {
    if (search) {
      var hay = (e.name + ' ' + e.description + ' ' + e.organizer + ' ' + e.location).toLowerCase();
      if (hay.indexOf(search) === -1) return false;
    }
    if (motoType && e.motoType !== motoType) return false;
    if (zone     && e.zone     !== zone)     return false;
    if (month    && e.date.indexOf(month) !== 0) return false;
    return true;
  });
}

function sortByDate(events) {
  var sorted = events.slice().sort(function (a, b) {
    return new Date(a.date) - new Date(b.date);
  });
  return currentStatus === 'anteriores' ? sorted.reverse() : sorted;
}

/* === RENDER === */

function render() {
  var grid  = document.getElementById('events-grid');
  var empty = document.getElementById('events-empty');
  var countEl = document.getElementById('events-count');
  if (!grid) return;

  var statusPool = getByStatus(currentStatus);
  var filtered   = applyTextFilters(statusPool);
  var sorted     = sortByDate(filtered);

  if (countEl) {
    countEl.innerHTML = sorted.length === statusPool.length
      ? '<strong>' + statusPool.length + '</strong> eventos'
      : '<strong>' + sorted.length + '</strong> de <strong>' + statusPool.length + '</strong> eventos';
  }

  if (sorted.length === 0) {
    grid.innerHTML = '';
    grid.hidden = true;
    if (empty) empty.hidden = false;
  } else {
    grid.hidden = false;
    if (empty) empty.hidden = true;
    grid.innerHTML = sorted.map(buildEventCard).join('');
  }
}

/* === TABS === */

function initTabs() {
  var tabs = Array.from(document.querySelectorAll('.status-tab'));
  if (!tabs.length) return;

  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentStatus = btn.getAttribute('data-status');

      tabs.forEach(function (t) {
        t.classList.remove('status-tab--active');
        t.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('status-tab--active');
      btn.setAttribute('aria-selected', 'true');

      render();
    });
  });
}

/* === FILTROS DE TEXTO / ZONA / MES === */

function initFilterControls() {
  var search   = document.getElementById('filter-search');
  var type     = document.getElementById('filter-type');
  var zone     = document.getElementById('filter-zone');
  var month    = document.getElementById('filter-month');
  var clearBtn = document.getElementById('clear-filters');

  if (!search) return;

  search.addEventListener('input',  render);
  type.addEventListener('change',   render);
  zone.addEventListener('change',   render);
  month.addEventListener('change',  render);

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      search.value = '';
      type.value   = '';
      zone.value   = '';
      month.value  = '';
      render();
    });
  }
}

/* === INIT === */

document.addEventListener('DOMContentLoaded', function () {
  var monthInput = document.getElementById('filter-month');
  if (monthInput) {
    var now = new Date();
    monthInput.min = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
  }

  initTabs();
  initFilterControls();
  render();
});

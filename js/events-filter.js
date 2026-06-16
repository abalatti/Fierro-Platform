'use strict';

/* === FILTER STATE === */

var activeFilters = {
  search: '',
  motoType: '',
  zone: '',
  month: ''
};

/* === FILTER LOGIC === */

function getFilterValues() {
  return {
    search: document.getElementById('filter-search').value.trim().toLowerCase(),
    motoType: document.getElementById('filter-type').value,
    zone: document.getElementById('filter-zone').value,
    month: document.getElementById('filter-month').value
  };
}

function applyEventFilter(event, filters) {
  if (filters.search) {
    var haystack = [event.name, event.description, event.organizer, event.location]
      .join(' ')
      .toLowerCase();
    if (haystack.indexOf(filters.search) === -1) return false;
  }

  if (filters.motoType && event.motoType !== filters.motoType) return false;
  if (filters.zone && event.zone !== filters.zone) return false;
  if (filters.month && event.date.indexOf(filters.month) !== 0) return false;

  return true;
}

function filterEvents(events, filters) {
  return events.filter(function (event) {
    return applyEventFilter(event, filters);
  });
}

function sortByDate(events) {
  return events.slice().sort(function (a, b) {
    return new Date(a.date) - new Date(b.date);
  });
}

function hasActiveFilters(filters) {
  return filters.search || filters.motoType || filters.zone || filters.month;
}

/* === RENDERING === */

function updateCount(filtered, total) {
  var countEl = document.getElementById('events-count');
  if (!countEl) return;

  if (filtered === total) {
    countEl.innerHTML = '<strong>' + total + '</strong> eventos';
  } else {
    countEl.innerHTML =
      '<strong>' + filtered + '</strong> de <strong>' + total + '</strong> eventos';
  }
}

function renderEventsGrid(events) {
  var grid = document.getElementById('events-grid');
  var empty = document.getElementById('events-empty');

  if (!grid) return;

  var sorted = sortByDate(events);
  var total = fetchEvents().length;

  updateCount(sorted.length, total);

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

/* === FILTER HANDLERS === */

function applyFilters() {
  activeFilters = getFilterValues();
  var filtered = filterEvents(fetchEvents(), activeFilters);
  renderEventsGrid(filtered);
}

function clearAllFilters() {
  document.getElementById('filter-search').value = '';
  document.getElementById('filter-type').value = '';
  document.getElementById('filter-zone').value = '';
  document.getElementById('filter-month').value = '';
  applyFilters();
}

/* === INIT === */

function initFilters() {
  var searchInput = document.getElementById('filter-search');
  var typeSelect = document.getElementById('filter-type');
  var zoneSelect = document.getElementById('filter-zone');
  var monthInput = document.getElementById('filter-month');
  var clearBtn = document.getElementById('clear-filters');

  if (!searchInput) return;

  searchInput.addEventListener('input', applyFilters);
  typeSelect.addEventListener('change', applyFilters);
  zoneSelect.addEventListener('change', applyFilters);
  monthInput.addEventListener('change', applyFilters);

  if (clearBtn) {
    clearBtn.addEventListener('click', clearAllFilters);
  }

  renderEventsGrid(fetchEvents());
}

document.addEventListener('DOMContentLoaded', initFilters);

// STATARA router: hash routes for every page, and the controls that make
// them work. The site is a single index.html; each page is a hash route, so
// every page is reached by a link and the back button works.
//
//   #/                home
//   #/population      population
//   #/economy         economy (year picker)
//   #/labour          labour and poverty
//   #/prices          prices
//   #/regions         regions (search, sort, CSV download)
//   #/sources         sources and methods
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { ECONOMY_YEARS, PROVINCES } from './data.js';
import {
  economyView,
  homeView,
  labourView,
  missingView,
  populationView,
  pricesView,
  regionsView,
  sourcesView,
} from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');

// Page state that survives re-renders: the home search, the population
// chart kind, the economy year, and the regions sort and search.
const state = {
  homeQuery: '',
  chartKind: 'bar',
  economyYear: ECONOMY_YEARS[ECONOMY_YEARS.length - 1].year,
  regionsQuery: '',
  sortKey: 'population',
  sortDir: 'desc',
};

const TITLES = {
  '': 'STATARA - Indonesia in Numbers',
  population: 'Population | STATARA',
  economy: 'Economy | STATARA',
  labour: 'Labour and poverty | STATARA',
  prices: 'Prices | STATARA',
  regions: 'Regions | STATARA',
  sources: 'Sources and methods | STATARA',
};

function route() {
  const match = location.hash.match(/^#\/([a-z-]*)/);
  return match ? match[1] : '';
}

function render() {
  window.__shotReady = false;
  const page = route();
  let html;
  if (page === '') html = homeView(state.homeQuery);
  else if (page === 'population') html = populationView(state.chartKind);
  else if (page === 'economy') html = economyView(state.economyYear);
  else if (page === 'labour') html = labourView();
  else if (page === 'prices') html = pricesView();
  else if (page === 'regions') html = regionsView(state);
  else if (page === 'sources') html = sourcesView();
  else html = missingView();
  app.innerHTML = html;
  document.title = TITLES[page] || 'Not found | STATARA';
  nav.querySelectorAll('a').forEach((a) => {
    const slug = a.getAttribute('href').slice(2);
    if (slug === page) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  wireControls(page);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function downloadCsv() {
  const header = 'Province,Island,Population (millions),Share (%)\n';
  const lines = PROVINCES.map((p) => `${p.name},${p.island},${p.population.toFixed(1)},${p.share.toFixed(1)}`).join('\n');
  const blob = new Blob([header + lines + '\n'], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'indonesia-provinces-2024.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function wireControls(page) {
  if (page === '') {
    const input = document.getElementById('indicator-search');
    if (input) {
      input.addEventListener('input', () => {
        state.homeQuery = input.value;
        const pos = input.selectionStart;
        render();
        const again = document.getElementById('indicator-search');
        if (again) {
          again.focus();
          again.setSelectionRange(pos, pos);
        }
      });
    }
  }
  if (page === 'population') {
    app.querySelectorAll('[data-chart]').forEach((button) => {
      button.addEventListener('click', () => {
        state.chartKind = button.getAttribute('data-chart');
        render();
      });
    });
  }
  if (page === 'economy') {
    app.querySelectorAll('[data-year]').forEach((button) => {
      button.addEventListener('click', () => {
        state.economyYear = Number(button.getAttribute('data-year'));
        render();
      });
    });
  }
  if (page === 'regions') {
    const input = document.getElementById('province-search');
    if (input) {
      input.addEventListener('input', () => {
        state.regionsQuery = input.value;
        const pos = input.selectionStart;
        render();
        const again = document.getElementById('province-search');
        if (again) {
          again.focus();
          again.setSelectionRange(pos, pos);
        }
      });
    }
    app.querySelectorAll('[data-sort]').forEach((button) => {
      button.addEventListener('click', () => {
        const key = button.getAttribute('data-sort');
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
          state.sortKey = key;
          state.sortDir = key === 'name' || key === 'island' ? 'asc' : 'desc';
        }
        render();
      });
    });
    const download = document.getElementById('download-csv');
    if (download) download.addEventListener('click', downloadCsv);
  }
}

window.addEventListener('hashchange', render);
render();

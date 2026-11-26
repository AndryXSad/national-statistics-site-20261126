// STATARA views: the HTML of each page, built from the data in data.js.
// Every page is plain HTML with real figures; the charts come from charts.js
// and the interactive controls (year picker, chart switch, table sort and
// search) are wired up by main.js, which re-renders the page when one moves.

import { barChart, donut, lineChart, shareBars } from './charts.js';
import {
  AGE_GROUPS,
  COUNTRY,
  ECONOMY_YEARS,
  EMPLOYMENT_SECTORS,
  GDP_GROWTH_SERIES,
  GDP_SECTORS,
  HEADLINES,
  INFLATION_SERIES,
  POPULATION_SERIES,
  POVERTY_SERIES,
  PROVINCES,
  RELEASES,
  TOPICS,
  UNEMPLOYMENT_SERIES,
} from './data.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function sourceLine(source, year) {
  return `<p class="source">Source: ${esc(source)}, ${esc(year)}</p>`;
}

function kpiCard(h) {
  return `<article class="kpi"><p class="kpi-label">${esc(h.label)}</p>`
    + `<p class="kpi-value">${esc(h.value)}</p>`
    + `<p class="kpi-note">${esc(h.note)}</p>`
    + `<p class="kpi-source">Source: ${esc(h.source)}</p></article>`;
}

function topicCards() {
  return TOPICS.map((t) => `<a class="topic-card" href="#/${t.slug}">`
    + `<h3>${esc(t.title)}</h3><p>${esc(t.blurb)}</p><span class="go">Explore &rarr;</span></a>`).join('');
}

export function homeView(query) {
  const q = (query || '').trim().toLowerCase();
  const shown = q
    ? HEADLINES.filter((h) => `${h.label} ${h.value} ${h.note}`.toLowerCase().includes(q))
    : HEADLINES;
  const kpis = shown.length
    ? shown.map(kpiCard).join('')
    : '<p class="empty">No indicator matches that search. Try &ldquo;GDP&rdquo;, &ldquo;inflation&rdquo; or &ldquo;poverty&rdquo;.</p>';
  const releases = RELEASES.map((r) => `<li><time>${esc(r.date)}</time><strong>${esc(r.title)}</strong><span>${esc(r.detail)}</span></li>`).join('');
  return `
<section class="hero">
  <p class="eyebrow">${esc(COUNTRY.tagline)}</p>
  <h1>Indonesia, measured.</h1>
  <p class="lede">Population, the economy, jobs, prices and every province &mdash; the country&rsquo;s
  official statistics, explained in plain language and kept up to date.</p>
  <label class="search"><span class="visually-hidden">Search indicators</span>
  <input id="indicator-search" type="search" placeholder="Search indicators &mdash; try &ldquo;GDP&rdquo; or &ldquo;poverty&rdquo;" value="${esc(query || '')}" autocomplete="off"></label>
</section>
<section aria-label="Headline indicators">
  <div class="kpi-grid">${kpis}</div>
  ${sourceLine('BPS - Statistics Indonesia and APJII', '2019-2024')}
</section>
<section class="two-col">
  <article class="panel">
    <h2>Population is still growing</h2>
    <p>281.6 million people at mid-2024, up from 237.6 million in 2010.</p>
    ${barChart(POPULATION_SERIES, { unit: 'm', decimals: 1 })}
    ${sourceLine('BPS, mid-year population estimates', '2010-2024')}
    <p><a href="#/population">Population in detail &rarr;</a></p>
  </article>
  <article class="panel">
    <h2>Growth is back above 5%</h2>
    <p>After the 2020 contraction, real GDP has grown above 5% every year since 2022.</p>
    ${lineChart(GDP_GROWTH_SERIES, { unit: '%', decimals: 2 })}
    ${sourceLine('BPS, real GDP growth', '2019-2024')}
    <p><a href="#/economy">Economy in detail &rarr;</a></p>
  </article>
</section>
<section>
  <h2>Explore by topic</h2>
  <div class="topic-grid">${topicCards()}</div>
</section>
<section>
  <h2>Latest releases</h2>
  <ul class="releases">${releases}</ul>
</section>`;
}

export function populationView(chartKind) {
  const kind = chartKind === 'line' ? 'line' : 'bar';
  const chart = kind === 'line'
    ? lineChart(POPULATION_SERIES, { unit: 'm', decimals: 1 })
    : barChart(POPULATION_SERIES, { unit: 'm', decimals: 1 });
  const top = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 5);
  const rows = top.map((p) => `<tr><td>${esc(p.name)}</td><td>${p.population.toFixed(1)}</td><td>${p.share.toFixed(1)}%</td></tr>`).join('');
  return `
<h1>Population</h1>
<p class="lede">281.6 million people live in Indonesia (BPS mid-year estimate, 2024) &mdash;
the world&rsquo;s fourth most populous country. Java alone holds 56% of them.</p>
<section class="panel">
  <div class="panel-head"><h2>Population, 2010-2024</h2>
  <div class="switch" role="group" aria-label="Chart type">
    <button data-chart="bar" class="${kind === 'bar' ? 'active' : ''}" aria-pressed="${kind === 'bar'}">Bars</button>
    <button data-chart="line" class="${kind === 'line' ? 'active' : ''}" aria-pressed="${kind === 'line'}">Line</button>
  </div></div>
  <p>Millions of people at mid-year.</p>
  ${chart}
  ${sourceLine('BPS, mid-year population estimates', '2010-2024')}
</section>
<section class="two-col">
  <article class="panel">
    <h2>Who lives here</h2>
    <p>Two in three Indonesians are of working age; the median age is about 31.</p>
    ${donut(AGE_GROUPS)}
    ${sourceLine('BPS', '2024')}
  </article>
  <article class="panel">
    <h2>Biggest provinces</h2>
    <p>Five provinces hold more than half the country.</p>
    <table class="data-table"><thead><tr><th>Province</th><th>Population (m)</th><th>Share</th></tr></thead>
    <tbody>${rows}</tbody></table>
    ${sourceLine('BPS, mid-year estimates', '2024')}
    <p><a href="#/regions">All provinces, ranked &rarr;</a></p>
  </article>
</section>`;
}

export function economyView(year) {
  const row = ECONOMY_YEARS.find((r) => r.year === year) || ECONOMY_YEARS[ECONOMY_YEARS.length - 1];
  const buttons = ECONOMY_YEARS.map((r) => `<button data-year="${r.year}" class="${r.year === row.year ? 'active' : ''}" aria-pressed="${r.year === row.year}">${r.year}</button>`).join('');
  const surplus = (row.exports - row.imports).toFixed(1);
  const cards = [
    { label: 'GDP', value: `Rp ${row.gdp.toLocaleString('en-US')} trillion`, note: `Nominal GDP, ${row.year}` },
    { label: 'GDP growth', value: `${row.growth.toFixed(2)}%`, note: `Real growth, ${row.year}` },
    { label: 'GDP per capita', value: `Rp ${row.gdpPerCapita.toFixed(1)} million`, note: `Nominal, ${row.year}` },
    { label: 'Exports', value: `US$ ${row.exports.toFixed(1)} billion`, note: `Goods exports, ${row.year}` },
    { label: 'Imports', value: `US$ ${row.imports.toFixed(1)} billion`, note: `Goods imports, ${row.year}` },
    { label: 'Trade balance', value: `US$ ${surplus} billion`, note: `Surplus, ${row.year}` },
  ].map((c) => `<article class="kpi"><p class="kpi-label">${esc(c.label)}</p><p class="kpi-value">${esc(c.value)}</p><p class="kpi-note">${esc(c.note)}</p><p class="kpi-source">Source: BPS</p></article>`).join('');
  return `
<h1>Economy</h1>
<p class="lede">A US$1.4 trillion economy that has grown above 5% a year since 2022 &mdash;
driven by household spending, manufacturing and exports.</p>
<section class="panel">
  <div class="panel-head"><h2>Pick a year</h2>
  <div class="switch" role="group" aria-label="Year">${buttons}</div></div>
  <div class="kpi-grid">${cards}</div>
  ${sourceLine('BPS', '2022-2024')}
</section>
<section class="two-col">
  <article class="panel">
    <h2>Growth, 2019-2024</h2>
    <p>The pandemic contraction of 2020, then three years above 5%.</p>
    ${lineChart(GDP_GROWTH_SERIES, { unit: '%', decimals: 2 })}
    ${sourceLine('BPS, real GDP growth', '2019-2024')}
  </article>
  <article class="panel">
    <h2>What the economy is made of</h2>
    <p>Share of nominal GDP by industry, 2024.</p>
    ${shareBars(GDP_SECTORS)}
    ${sourceLine('BPS', '2024')}
  </article>
</section>`;
}

export function labourView() {
  return `
<h1>Labour and poverty</h1>
<p class="lede">144.6 million people are in work and unemployment is at its lowest since
2019 &mdash; but 24.1 million people still live below the poverty line.</p>
<section class="two-col">
  <article class="panel">
    <h2>Unemployment is falling</h2>
    <p>Open unemployment rate, percent of the labour force, August each year.</p>
    ${lineChart(UNEMPLOYMENT_SERIES, { unit: '%', decimals: 2 })}
    ${sourceLine('BPS, Sakernas', '2019-2024')}
  </article>
  <article class="panel">
    <h2>Poverty is falling too</h2>
    <p>Poverty rate, percent of the population, September each year.</p>
    ${lineChart(POVERTY_SERIES, { unit: '%', decimals: 2 })}
    ${sourceLine('BPS', '2019-2024')}
  </article>
</section>
<section class="panel">
  <h2>Where people work</h2>
  <p>Share of employed people by main industry, August 2024. Farming still employs
  more people than any other sector, at 28.5%.</p>
  ${shareBars(EMPLOYMENT_SECTORS)}
  ${sourceLine('BPS, Sakernas', 'August 2024')}
</section>`;
}

export function pricesView() {
  return `
<h1>Prices</h1>
<p class="lede">Prices rose just 1.57% in the year to December 2024 &mdash; the slowest
inflation in this series &mdash; after the 5.51% spike of 2022.</p>
<section class="panel">
  <h2>Inflation, 2019-2024</h2>
  <p>Consumer price inflation, percent year-on-year in December.</p>
  ${lineChart(INFLATION_SERIES, { unit: '%', decimals: 2 })}
  ${sourceLine('BPS', '2019-2024')}
</section>
<section class="two-col">
  <article class="panel">
    <h2>What moved prices in 2024</h2>
    <ul class="plain-list">
      <li><strong>Food fell back:</strong> rice and cooking-oil prices eased after the 2023 harvest shortfall.</li>
      <li><strong>Fuel stayed put:</strong> administered fuel prices were unchanged through the year.</li>
      <li><strong>Core inflation stayed low:</strong> underlying price pressure ran below 2% all year.</li>
    </ul>
  </article>
  <article class="panel">
    <h2>How to read the number</h2>
    <p>Inflation here is the change in the consumer price index over 12 months.
    The index tracks the prices of a fixed basket of goods and services in 90 cities.
    A 1.57% reading means the basket cost 1.57% more than a year earlier &mdash; not
    that every item rose by that much.</p>
    <p><a href="#/sources">Sources and methods &rarr;</a></p>
  </article>
</section>`;
}

function provinceRows(list) {
  return list.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.island)}</td>`
    + `<td>${p.population.toFixed(1)}</td><td>${p.share.toFixed(1)}%</td></tr>`).join('');
}

export function regionsView(state) {
  const q = (state.query || '').trim().toLowerCase();
  let list = PROVINCES.filter((p) => !q || `${p.name} ${p.island}`.toLowerCase().includes(q));
  const key = state.sortKey || 'population';
  const dir = state.sortDir === 'asc' ? 1 : -1;
  list = [...list].sort((a, b) => {
    if (key === 'name' || key === 'island') return dir * a[key].localeCompare(b[key]);
    return dir * (a[key] - b[key]);
  });
  const arrow = (k) => (key === k ? (dir === 1 ? ' &uarr;' : ' &darr;') : '');
  const th = (k, label) => `<th><button data-sort="${k}" aria-sort="${key === k ? (dir === 1 ? 'ascending' : 'descending') : 'none'}">${label}${arrow(k)}</button></th>`;
  const body = list.length
    ? provinceRows(list)
    : '<tr><td colspan="4" class="empty">No province matches that search.</td></tr>';
  return `
<h1>Regions</h1>
<p class="lede">Population by province, mid-year estimate 2024. Click a column heading
to sort; search to filter. Java&rsquo;s five provinces hold 56% of the country.</p>
<section class="panel">
  <div class="panel-head">
    <label class="search search-inline"><span class="visually-hidden">Search provinces</span>
    <input id="province-search" type="search" placeholder="Search a province or island" value="${esc(state.query || '')}" autocomplete="off"></label>
    <button id="download-csv" type="button">Download CSV</button>
  </div>
  <div class="table-scroll">
  <table class="data-table"><thead><tr>${th('name', 'Province')}${th('island', 'Island')}${th('population', 'Population (m)')}${th('share', 'Share')}</tr></thead>
  <tbody>${body}</tbody></table>
  </div>
  ${sourceLine('BPS, mid-year population estimates', '2024')}
  <p class="source">Showing ${list.length} of ${PROVINCES.length} provinces listed here; the full
  38-province table is published by BPS.</p>
</section>`;
}

export function sourcesView() {
  return `
<h1>Sources and methods</h1>
<p class="lede">Every figure on this site names its source and year where it appears.
This page lists them together, and explains what each one counts.</p>
<section class="panel">
  <h2>Sources</h2>
  <ul class="plain-list">
    <li><strong>BPS - Statistics Indonesia (bps.go.id)</strong> &mdash; population estimates,
    national accounts (GDP), consumer prices, the labour force survey (Sakernas) and
    the poverty statistics. All series on this site are 2019-2024 unless labelled otherwise.</li>
    <li><strong>APJII (Indonesian Internet Service Providers Association)</strong> &mdash;
    the 2024 survey of internet users: 221.6 million people online, 79.5% of the population.</li>
  </ul>
</section>
<section class="panel">
  <h2>How to read the figures</h2>
  <ul class="plain-list">
    <li><strong>Nominal GDP</strong> is measured at current prices; <strong>real growth</strong>
    removes price changes, so 5.03% means the economy produced 5.03% more in volume.</li>
    <li><strong>GDP per capita</strong> divides nominal GDP by the mid-year population.</li>
    <li><strong>Inflation</strong> is the 12-month change in the consumer price index in December.</li>
    <li><strong>Open unemployment</strong> counts people without work who are looking for it,
    as a share of the labour force, in August.</li>
    <li><strong>Poverty</strong> counts people whose spending falls below the poverty line,
    measured each March and September.</li>
  </ul>
</section>
<section class="panel">
  <h2>About this site</h2>
  <p>STATARA is an independent explainer, not affiliated with BPS or any government
  body. Figures are rounded as published; the site works entirely offline &mdash;
  nothing it shows is fetched from the network.</p>
</section>`;
}

export function missingView() {
  return `<h1>Not found</h1>
<p class="lede">There is no page at this address.</p>
<p><a href="#/">Back to the home page &rarr;</a></p>`;
}

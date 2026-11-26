// STATARA charts: small SVG charts drawn from the data, with no library.
// Each chart returns an SVG string. Bars and points carry <title> elements
// and the numbers are printed on the chart, so the chart reads without
// hovering and stays readable when it is shrunk for a screenshot.

const INK = '#12324a';
const MUTED = '#5d7285';
const ACCENT = '#0e7a5f';
const ACCENT_SOFT = '#bfe3d8';
const GRID = '#dbe4ea';

function esc(text) {
  return String(text).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

// A vertical bar chart. series: [{year, value}]. unit: shown on the axis.
export function barChart(series, { width = 640, height = 260, unit = '', decimals = 1 } = {}) {
  const padL = 52;
  const padR = 12;
  const padT = 18;
  const padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const values = series.map((d) => d.value);
  const lo = Math.min(0, ...values);
  const hi = Math.max(...values);
  const span = hi - lo || 1;
  const y = (v) => padT + innerH - ((v - lo) / span) * innerH;
  const slot = innerW / series.length;
  const barW = Math.min(44, slot * 0.62);
  const ticks = 4;
  let grid = '';
  for (let i = 0; i <= ticks; i++) {
    const v = lo + (span * i) / ticks;
    const yy = y(v);
    grid += `<line x1="${padL}" y1="${yy}" x2="${width - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${v.toFixed(decimals)}${unit}</text>`;
  }
  let bars = '';
  series.forEach((d, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    const top = y(Math.max(d.value, 0));
    const bottom = y(Math.min(d.value, 0));
    bars += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1, bottom - top).toFixed(1)}" rx="3" fill="${i === series.length - 1 ? ACCENT : '#2f6f9f'}">`
      + `<title>${d.year}: ${d.value.toFixed(decimals)}${unit}</title></rect>`
      + `<text x="${(x + barW / 2).toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${d.value.toFixed(decimals)}</text>`
      + `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${MUTED}">${d.year}</text>`;
  });
  // Zero line when the series crosses it.
  const zero = lo < 0 ? `<line x1="${padL}" y1="${y(0)}" x2="${width - padR}" y2="${y(0)}" stroke="${INK}" stroke-width="1"/>` : '';
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart">${grid}${zero}${bars}</svg>`;
}

// A line chart with a dot and a label on every point.
export function lineChart(series, { width = 640, height = 260, unit = '%', decimals = 2 } = {}) {
  const padL = 52;
  const padR = 16;
  const padT = 22;
  const padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const values = series.map((d) => d.value);
  let lo = Math.min(...values);
  let hi = Math.max(...values);
  const pad = (hi - lo) * 0.15 || 1;
  lo -= pad;
  hi += pad;
  const span = hi - lo || 1;
  const x = (i) => padL + (innerW * i) / (series.length - 1);
  const y = (v) => padT + innerH - ((v - lo) / span) * innerH;
  const ticks = 4;
  let grid = '';
  for (let i = 0; i <= ticks; i++) {
    const v = lo + (span * i) / ticks;
    const yy = y(v);
    grid += `<line x1="${padL}" y1="${yy}" x2="${width - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${v.toFixed(decimals)}${unit}</text>`;
  }
  const points = series.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  let dots = '';
  series.forEach((d, i) => {
    const above = i % 2 === 0;
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="4.5" fill="#fff" stroke="${ACCENT}" stroke-width="2.5">`
      + `<title>${d.year}: ${d.value.toFixed(decimals)}${unit}</title></circle>`
      + `<text x="${x(i).toFixed(1)}" y="${(y(d.value) + (above ? -10 : 20)).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${d.value.toFixed(decimals)}${unit}</text>`
      + `<text x="${x(i).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${MUTED}">${d.year}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart">${grid}`
    + `<polyline points="${points}" fill="none" stroke="${ACCENT}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}</svg>`;
}

// Horizontal bars for a share-of-total list (sectors, age groups).
// rows: [{label, value}] with values in percent.
export function shareBars(rows, { unit = '%' } = {}) {
  const max = Math.max(...rows.map((r) => r.value));
  return rows.map((r) => {
    const pct = ((r.value / max) * 100).toFixed(1);
    return `<div class="share-row"><span class="share-label">${esc(r.label)}</span>`
      + `<span class="share-track"><span class="share-fill" style="width:${pct}%"></span></span>`
      + `<span class="share-value">${r.value.toFixed(1)}${unit}</span></div>`;
  }).join('');
}

// A simple donut for the age structure: three arcs, drawn as stroke dashes.
export function donut(rows, { size = 220 } = {}) {
  const total = rows.reduce((sum, r) => sum + r.value, 0);
  const radius = 84;
  const circ = 2 * Math.PI * radius;
  const colors = [ACCENT, '#2f6f9f', '#e0a458'];
  let offset = 0;
  let arcs = '';
  rows.forEach((r, i) => {
    const frac = r.value / total;
    const len = frac * circ;
    arcs += `<circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="30"`
      + ` stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}">`
      + `<title>${esc(r.label)}: ${r.value.toFixed(1)}%</title></circle>`;
    offset += len;
  });
  const legend = rows.map((r, i) => `<li><span class="dot" style="background:${colors[i % colors.length]}"></span>${esc(r.label)} <strong>${r.value.toFixed(1)}%</strong></li>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Age structure donut chart">`
    + `<circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="#eef2f5" stroke-width="30"/>${arcs}`
    + `<text x="${size / 2}" y="${size / 2 - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="${INK}">68.3%</text>`
    + `<text x="${size / 2}" y="${size / 2 + 20}" text-anchor="middle" font-size="12" fill="${MUTED}">aged 15-64</text></svg>`
    + `<ul class="donut-legend">${legend}</ul></div>`;
}

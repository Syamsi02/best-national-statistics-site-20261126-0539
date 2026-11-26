// Pure-SVG chart builders. No libraries, no network: every chart is drawn
// from the data arrays as inline SVG, so the site works from static files.

const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
}

function niceMax(values) {
  const m = Math.max(...values.map((v) => Math.abs(v)));
  if (m <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(m)));
  return Math.ceil(m / pow) * pow;
}

function fmt(n, digits = 1) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

// Line chart with labelled points and a zero-safe baseline.
export function lineChart(series, opts = {}) {
  const w = opts.width ?? 760;
  const h = opts.height ?? 300;
  const padL = 52, padR = 16, padT = 18, padB = 34;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const values = series.map((d) => d.value);
  const max = niceMax(values);
  const min = Math.min(0, ...values);
  const span = max - min || 1;
  const x = (i) => padL + (i / Math.max(1, series.length - 1)) * iw;
  const y = (v) => padT + (1 - (v - min) / span) * ih;

  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts.label ?? 'Line chart' });
  const grid = [0, 0.5, 1].map((f) => min + span * f);
  for (const g of grid) {
    svg.appendChild(svgEl('line', { x1: padL, y1: y(g), x2: w - padR, y2: y(g), stroke: '#e3e8ef', 'stroke-width': 1 }));
    const t = svgEl('text', { x: padL - 8, y: y(g) + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#64748b' });
    t.textContent = fmt(g, 0);
    svg.appendChild(t);
  }
  const zeroY = y(0);
  svg.appendChild(svgEl('line', { x1: padL, y1: zeroY, x2: w - padR, y2: zeroY, stroke: '#94a3b8', 'stroke-width': 1 }));
  const pts = series.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  svg.appendChild(svgEl('polyline', { points: pts, fill: 'none', stroke: '#0f766e', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
  series.forEach((d, i) => {
    svg.appendChild(svgEl('circle', { cx: x(i), cy: y(d.value), r: 3.5, fill: '#fff', stroke: '#0f766e', 'stroke-width': 2 }));
    const t = svgEl('text', { x: x(i), y: h - 10, 'text-anchor': 'middle', 'font-size': 11, fill: '#475569' });
    t.textContent = String(d.year);
    svg.appendChild(t);
    if (i === series.length - 1 || i === 0) {
      const v = svgEl('text', { x: x(i), y: y(d.value) - 10, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#0f766e' });
      v.textContent = fmt(d.value, 1);
      svg.appendChild(v);
    }
  });
  return svg;
}

// Vertical bar chart; negative bars grow below the zero line.
export function barChart(series, opts = {}) {
  const w = opts.width ?? 760;
  const h = opts.height ?? 300;
  const padL = 52, padR = 16, padT = 24, padB = 34;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const values = series.map((d) => d.value);
  const max = niceMax(values);
  const min = Math.min(0, ...values);
  const span = max - min || 1;
  const slot = iw / series.length;
  const bw = Math.min(46, slot * 0.62);
  const x = (i) => padL + i * slot + (slot - bw) / 2;
  const y = (v) => padT + (1 - (v - min) / span) * ih;

  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': opts.label ?? 'Bar chart' });
  for (const g of [min, (min + max) / 2, max]) {
    svg.appendChild(svgEl('line', { x1: padL, y1: y(g), x2: w - padR, y2: y(g), stroke: '#e3e8ef', 'stroke-width': 1 }));
    const t = svgEl('text', { x: padL - 8, y: y(g) + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#64748b' });
    t.textContent = fmt(g, 0);
    svg.appendChild(t);
  }
  const zeroY = y(0);
  svg.appendChild(svgEl('line', { x1: padL, y1: zeroY, x2: w - padR, y2: zeroY, stroke: '#94a3b8', 'stroke-width': 1 }));
  series.forEach((d, i) => {
    const top = Math.min(y(d.value), zeroY);
    const height = Math.abs(y(d.value) - zeroY);
    const color = d.value < 0 ? '#b91c1c' : (opts.color ?? '#0f766e');
    svg.appendChild(svgEl('rect', { x: x(i), y: top, width: bw, height: Math.max(1, height), rx: 3, fill: color }));
    const t = svgEl('text', { x: x(i) + bw / 2, y: h - 10, 'text-anchor': 'middle', 'font-size': 11, fill: '#475569' });
    t.textContent = String(d.year);
    svg.appendChild(t);
    const v = svgEl('text', { x: x(i) + bw / 2, y: (d.value < 0 ? zeroY + height + 14 : top - 6), 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, fill: d.value < 0 ? '#b91c1c' : '#0f766e' });
    v.textContent = fmt(d.value, 1).replace(',0', '');
    svg.appendChild(v);
  });
  return svg;
}

// Donut chart with a centre total and a legend list beside it.
export function donutChart(items, opts = {}) {
  const size = opts.size ?? 220;
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, thick = 34;
  const total = items.reduce((s, d) => s + d.value, 0);
  const palette = ['#0f766e', '#d97706', '#2563eb', '#7c3aed', '#db2777', '#65a30d', '#0891b2', '#ea580c', '#64748b'];
  const wrap = document.createElement('div');
  wrap.className = 'donut-wrap';
  const svg = svgEl('svg', { viewBox: `0 0 ${size} ${size}`, role: 'img', 'aria-label': opts.label ?? 'Donut chart', width: size, height: size });
  let angle = -Math.PI / 2;
  items.forEach((d, i) => {
    const frac = d.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const p = (a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    const path = svgEl('path', {
      d: `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`,
      fill: 'none', stroke: palette[i % palette.length], 'stroke-width': thick,
    });
    svg.appendChild(path);
  });
  const c1 = svgEl('text', { x: cx, y: cy - 2, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 800, fill: '#0f172a' });
  c1.textContent = opts.center ?? `${fmt(total, 1)}%`;
  const c2 = svgEl('text', { x: cx, y: cy + 18, 'text-anchor': 'middle', 'font-size': 11, fill: '#64748b' });
  c2.textContent = opts.centerSub ?? 'total';
  svg.appendChild(c1);
  svg.appendChild(c2);
  wrap.appendChild(svg);
  const legend = document.createElement('ul');
  legend.className = 'legend';
  items.forEach((d, i) => {
    const li = document.createElement('li');
    const sw = document.createElement('span');
    sw.className = 'swatch';
    sw.style.background = palette[i % palette.length];
    li.appendChild(sw);
    const txt = document.createElement('span');
    txt.textContent = `${d.label} — ${fmt(d.value, 1)}%`;
    li.appendChild(txt);
    legend.appendChild(li);
  });
  wrap.appendChild(legend);
  return wrap;
}

// Horizontal bar list, best for ranked categories (provinces, sectors).
export function rankBars(items, opts = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'rank-bars';
  const max = Math.max(...items.map((d) => d.value));
  for (const d of items) {
    const row = document.createElement('div');
    row.className = 'rank-row';
    const lab = document.createElement('span');
    lab.className = 'rank-label';
    lab.textContent = d.label;
    const track = document.createElement('span');
    track.className = 'rank-track';
    const fill = document.createElement('span');
    fill.className = 'rank-fill';
    fill.style.width = `${(d.value / max) * 100}%`;
    track.appendChild(fill);
    const val = document.createElement('span');
    val.className = 'rank-value';
    val.textContent = opts.format ? opts.format(d.value) : fmt(d.value, 1);
    row.append(lab, track, val);
    wrap.appendChild(row);
  }
  return wrap;
}

// Small, precise SVG charts. No library: every mark is drawn from the data passed in.
import { s, h } from './util.js';

const niceRange = (vals, pad = 5) => {
  if (!vals.length) return [0, 100];
  let lo = Math.floor((Math.min(...vals) - pad) / 10) * 10, hi = Math.ceil((Math.max(...vals) + pad) / 10) * 10;
  lo = Math.max(0, lo); hi = Math.min(100, Math.max(hi, lo + 20));
  if (hi - lo < 40) lo = Math.max(0, hi - 40);
  return [lo, hi];
};

// points: [{label, value|null, title?}]
export function lineChart(points, { height = 220, width = 520, unit = '%', range = null, every = 1, empty = 'No results yet' } = {}) {
  const vals = points.map((p) => p.value).filter((v) => v != null);
  const [lo, hi] = range || niceRange(vals);
  const m = { l: 40, r: 14, t: 12, b: 28 }, W = width - m.l - m.r, H = height - m.t - m.b;
  const x = (i) => m.l + (points.length === 1 ? W / 2 : (i / (points.length - 1)) * W), y = (v) => m.t + H - ((v - lo) / (hi - lo)) * H;
  const svg = s('svg', { viewBox: `0 0 ${width} ${height}`, class: 'chart', role: 'img', 'aria-label': vals.length ? `Line chart, ${vals.length} data points, latest ${Math.round(vals[vals.length - 1])}${unit}` : empty });
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = lo + ((hi - lo) * i) / ticks;
    svg.append(s('line', { x1: m.l, x2: width - m.r, y1: y(v), y2: y(v), class: 'grid' }), s('text', { x: m.l - 8, y: y(v) + 3.5, class: 'tick', 'text-anchor': 'end' }, `${Math.round(v)}${unit}`));
  }
  points.forEach((p, i) => { if (i % every === 0 || i === points.length - 1) svg.append(s('text', { x: x(i), y: height - 8, class: 'tick', 'text-anchor': 'middle' }, p.label)); });
  if (!vals.length) { svg.append(s('text', { x: m.l + W / 2, y: m.t + H / 2, class: 'empty', 'text-anchor': 'middle' }, empty)); return svg; }
  // contiguous segments; gaps (null) are bridged with a dashed line so no value is implied
  const segs = []; let cur = [];
  points.forEach((p, i) => { if (p.value == null) { if (cur.length) segs.push(cur); cur = []; } else cur.push([x(i), y(p.value)]); });
  if (cur.length) segs.push(cur);
  for (let i = 0; i < segs.length; i++) {
    const g = segs[i];
    if (g.length > 1) {
      svg.append(s('path', { d: `M${g[0][0]},${m.t + H} ` + g.map((q) => `L${q[0]},${q[1]}`).join(' ') + ` L${g[g.length - 1][0]},${m.t + H} Z`, class: 'area' }));
      svg.append(s('path', { d: 'M' + g.map((q) => q.join(',')).join(' L'), class: 'line' }));
    }
    if (i < segs.length - 1) { const a = g[g.length - 1], b = segs[i + 1][0]; svg.append(s('path', { d: `M${a.join(',')} L${b.join(',')}`, class: 'line gap' })); }
  }
  points.forEach((p, i) => { if (p.value != null) svg.append(s('circle', { cx: x(i), cy: y(p.value), r: 3.2, class: 'dot' }, s('title', null, `${p.title || p.label}: ${Math.round(p.value)}${unit}`))); });
  return svg;
}

// axes: [{label, value|null}] with values on 0..100
export function radar(axes, { size = 300 } = {}) {
  const cx = size / 2 + 60, cy = size / 2 + 6, R = size * 0.33, n = axes.length;
  const pt = (i, f) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [cx + Math.cos(a) * R * f, cy + Math.sin(a) * R * f]; };
  const svg = s('svg', { viewBox: `0 0 ${size + 120} ${size + 12}`, class: 'chart radar', role: 'img', 'aria-label': 'Radar chart: ' + axes.map((a) => `${a.label} ${a.value == null ? 'no data' : Math.round(a.value) + '%'}`).join(', ') });
  for (const f of [1 / 3, 2 / 3, 1]) svg.append(s('polygon', { points: axes.map((_, i) => pt(i, f).join(',')).join(' '), class: 'grid' }));
  axes.forEach((a, i) => {
    const [x, y] = pt(i, 1), [lx, ly] = pt(i, 1.26);
    svg.append(s('line', { x1: cx, y1: cy, x2: x, y2: y, class: 'grid' }));
    const anchor = Math.abs(lx - cx) < 8 ? 'middle' : lx > cx ? 'start' : 'end';
    const words = a.label.split(' '), t = s('text', { x: lx, y: ly - (words.length - 1) * 7 + 4, class: 'axis', 'text-anchor': anchor });
    words.forEach((w, k) => t.append(s('tspan', { x: lx, dy: k ? 16 : 0 }, w)));
    t.append(s('title', null, a.value == null ? 'No data yet' : `${Math.round(a.value)}%`));
    svg.append(t);
  });
  const have = axes.filter((a) => a.value != null);
  if (have.length) {
    const ps = axes.map((a, i) => pt(i, Math.max(0.04, (a.value ?? 0) / 100)));
    svg.append(s('polygon', { points: ps.map((p) => p.join(',')).join(' '), class: 'shape' }));
    axes.forEach((a, i) => { if (a.value != null) svg.append(s('circle', { cx: ps[i][0], cy: ps[i][1], r: 3.2, class: 'dot' }, s('title', null, `${a.label}: ${Math.round(a.value)}%`))); });
  }
  return svg;
}

export function sparkline(values, { width = 120, height = 28, range = null, step = false } = {}) {
  const svg = s('svg', { viewBox: `0 0 ${width} ${height}`, class: 'spark', 'aria-hidden': 'true' });
  const v = values.filter((x) => x != null);
  if (v.length < 2) { svg.append(s('line', { x1: 2, x2: width - 2, y1: height / 2, y2: height / 2, class: 'grid' })); return svg; }
  let [lo, hi] = range || [Math.min(...v), Math.max(...v)];
  if (hi === lo) { hi += 1; lo -= 1; }
  const x = (i) => 3 + (i / (v.length - 1)) * (width - 6), y = (q) => height - 4 - ((q - lo) / (hi - lo)) * (height - 8);
  let d = `M${x(0)},${y(v[0])}`;
  for (let i = 1; i < v.length; i++) d += step ? ` H${x(i)} V${y(v[i])}` : ` L${x(i)},${y(v[i])}`;
  svg.append(s('path', { d, class: 'line' }), s('circle', { cx: x(v.length - 1), cy: y(v[v.length - 1]), r: 2.4, class: 'dot' }));
  return svg;
}

// cells: [{day, secs, trained}] oldest→newest, rendered as week columns (Monday first)
export function heatmap(cells, { cell = 12, gap = 3, labels = true } = {}) {
  const first = new Date(cells[0].day + 'T12:00'), offset = (first.getDay() + 6) % 7;
  const weeks = Math.ceil((cells.length + offset) / 7), top = labels ? 16 : 0, left = labels ? 22 : 0;
  const svg = s('svg', { viewBox: `0 0 ${left + weeks * (cell + gap)} ${top + 7 * (cell + gap)}`, class: 'heat', role: 'img', 'aria-label': `Calendar heatmap: ${cells.filter((c) => c.trained).length} training days of ${cells.length}` });
  if (labels) ['M', '', 'W', '', 'F', '', ''].forEach((t, i) => t && svg.append(s('text', { x: 0, y: top + i * (cell + gap) + cell - 2, class: 'tick' }, t)));
  let lastMonth = -1;
  cells.forEach((c, i) => {
    const k = i + offset, wk = Math.floor(k / 7), dow = k % 7, d = new Date(c.day + 'T12:00');
    if (labels && d.getMonth() !== lastMonth && dow === 0) { lastMonth = d.getMonth(); svg.append(s('text', { x: left + wk * (cell + gap), y: 10, class: 'tick' }, d.toLocaleDateString('en-US', { month: 'short' }))); }
    const mins = c.secs / 60, lvl = mins <= 0 ? 0 : mins < 10 ? 1 : mins < 20 ? 2 : mins < 30 ? 3 : 4;
    svg.append(s('rect', { x: left + wk * (cell + gap), y: top + dow * (cell + gap), width: cell, height: cell, rx: 2, class: `h${lvl}` },
      s('title', null, `${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}: ${mins ? Math.round(mins) + ' min' : 'no training'}`)));
  });
  return svg;
}

// Tiny inline icons (stroke only), keyed by name.
const ICONS = {
  today: 'M4 11 12 4l8 7v9H4z', practice: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', analytics: 'M5 20v-6M12 20V9M19 20V4',
  knowledge: 'M12 6c-2-1.3-4.5-2-8-2v14c3.5 0 6 .7 8 2 2-1.300 4.500-2 8-2V4c-3.500 0-6 .7-8 2zM12 6v14', history: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  settings: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900 7 7M17 17l2.100 2.100M19.100 4.900 17 7M7 17l-2.100 2.100',
  sudoku: 'M4 4h16v16H4zM4 9.300h16M4 14.700h16M9.300 4v16M14.700 4v16', crossword: 'M15 4l5 5L9 20H4v-5zM13 6l5 5',
  math: 'M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16v0',
  chess: 'M8 21h9M9 18c0-4 4-5 4-8l-3 1-2-1 3-5c4 0 6 3 6 7 0 2-1 4-1 6',
  recall: 'M12 3 3 8l9 5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5', thinking: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.500c.700.700 1 1.500 1 2.500h6c0-1 .300-1.800 1-2.500A6 6 0 0 0 12 3z',
  challenge: 'M17 6V5H7l6 7-6 7h10v-1',
  play: 'M7 4l13 8-13 8z', pause: 'M7 4v16M17 4v16', check: 'M5 12.500l4.500 4.500L19 7.500', close: 'M5 5l14 14M19 5 5 19', skip: 'M5 5l9 7-9 7zM18 5v14', plus: 'M12 5v14M5 12h14',
  leaf: 'M5 21c0-9 4-15 15-17 0 10-4 15-12 15M5 21c2-6 5-10 10-13',
};
export function icon(name, size = 20) {
  return s('svg', { viewBox: '0 0 24 24', width: size, height: size, class: `icon icon-${name}`, 'aria-hidden': 'true', fill: name === 'play' ? 'currentColor' : 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
    s('path', { d: ICONS[name].replace(/(\d)\.(\d)00/g, '$1.$2') }));
}
export { h };

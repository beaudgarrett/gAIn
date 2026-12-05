// DOM, RNG, date and text helpers shared across the app.

export function h(tag, attrs, ...kids) {
  const svgNs = h.svg;
  const el = svgNs ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'class') el.setAttribute('class', v);
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') { for (const [p, x] of Object.entries(v)) p.startsWith('--') ? el.style.setProperty(p, x) : (el.style[p] = x); }
    else if (!svgNs && k in el && k !== 'list' && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  add(el, kids);
  return el;
}
function add(el, kids) {
  for (const k of kids) {
    if (k == null || k === false) continue;
    if (Array.isArray(k)) add(el, k);
    else el.append(k instanceof Node ? k : document.createTextNode(String(k)));
  }
}
export function s(tag, attrs, ...kids) { h.svg = true; try { return h(tag, attrs, ...kids); } finally { h.svg = false; } }
export const put = (el, ...kids) => { clear(el); add(el, kids); return el; };
export const clear = (el) => { while (el.firstChild) el.firstChild.remove(); return el; };

// ---- deterministic randomness ----
export function hash(str) {
  let x = 2166136261;
  for (let i = 0; i < str.length; i++) { x ^= str.charCodeAt(i); x = Math.imul(x, 16777619); }
  return x >>> 0;
}
export function rng(seed) {
  let a = (typeof seed === 'string' ? hash(seed) : seed) >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (lo, hi) => lo + Math.floor(next() * (hi - lo + 1));
  const pick = (arr) => arr[Math.floor(next() * arr.length)];
  const shuffle = (arr) => {
    const o = arr.slice();
    for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    return o;
  };
  const weighted = (items, w) => {
    const tot = w.reduce((x, y) => x + y, 0);
    let r = next() * tot;
    for (let i = 0; i < items.length; i++) { r -= w[i]; if (r <= 0) return items[i]; }
    return items[items.length - 1];
  };
  return { next, int, pick, shuffle, weighted };
}

// ---- dates (local calendar days as YYYY-MM-DD) ----
const p2 = (n) => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
export const parseDay = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
export const addDays = (k, n) => { const d = parseDay(k); d.setDate(d.getDate() + n); return dayKey(d); };
export const dayDiff = (a, b) => Math.round((parseDay(b) - parseDay(a)) / 864e5);
export const weekStart = (k) => { const d = parseDay(k); return addDays(k, -((d.getDay() + 6) % 7)); }; // Monday
export const fmtDate = (k, opts = { weekday: 'long', month: 'long', day: 'numeric' }) => parseDay(k).toLocaleDateString('en-US', opts);
export const today = () => dayKey();

export function fmtClock(secs) {
  secs = Math.max(0, Math.round(secs));
  return `${Math.floor(secs / 60)}:${p2(secs % 60)}`;
}
export function fmtDuration(secs) {
  if (secs < 60) return `${Math.round(secs)}s`;
  if (secs < 3600) return `${Math.round(secs / 60)} min`;
  return `${(secs / 3600).toFixed(1)} h`;
}
export const pct = (x, d = 0) => (x == null || isNaN(x) ? '—' : `${(x).toFixed(d)}%`);
export const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
export const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

// ---- text matching ----
export const norm = (t) => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9.\-/ ]+/g, ' ').replace(/\b(the|a|an)\b/g, ' ').replace(/\s+/g, ' ').trim();
export function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m || !n) return m + n;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
// Typed-answer match: exact after normalisation, or a small typo budget for longer words.
// Numbers must match exactly (no fuzzy matching of digits).
export function answerMatches(input, accepted) {
  const x = norm(input);
  if (!x) return false;
  return accepted.some((a) => {
    const y = norm(a);
    if (x === y) return true;
    if (/\d/.test(y) || /\d/.test(x)) return x.replace(/[ ,]/g, '') === y.replace(/[ ,]/g, '');
    const budget = y.length >= 9 ? 2 : y.length >= 5 ? 1 : 0;
    if (budget && lev(x, y) <= budget) return true;
    // allow the surname / key term alone when the accepted answer is a multi-word name containing it
    return false;
  });
}

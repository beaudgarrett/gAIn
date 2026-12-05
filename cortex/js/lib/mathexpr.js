// A small, safe evaluator for typed mathematical answers: 5/12, pi/4, sqrt(2), ln 2, e^2, 7!, 2pi, C(10,3) …
// No eval: a tokenizer and a recursive-descent parser over a fixed set of functions and constants.

const FUNCS = {
  sqrt: Math.sqrt, cbrt: Math.cbrt, ln: Math.log, log: Math.log, log10: Math.log10, log2: Math.log2, exp: Math.exp,
  sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
  sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, abs: Math.abs, floor: Math.floor, ceil: Math.ceil,
};
const FUNCS2 = { binom: binom, choose: binom, c: binom, ncr: binom };
const CONSTS = { pi: Math.PI, e: Math.E, phi: (1 + Math.sqrt(5)) / 2, tau: 2 * Math.PI };

function factorial(n) {
  if (n < 0 || !Number.isInteger(n) || n > 170) throw new Error('factorial needs a small non-negative integer');
  let r = 1; for (let i = 2; i <= n; i++) r *= i; return r;
}
function binom(n, k) {
  if (!Number.isInteger(n) || !Number.isInteger(k)) throw new Error('binomial needs integers');
  if (k < 0 || k > n) return 0;
  k = Math.min(k, n - k); let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
}

function tokenize(src) {
  let pre = src; for (let i = 0; i < 6; i++) pre = pre.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '(($1)/($2))');
  const s = pre.toLowerCase().replace(/[−–—]/g, '-').replace(/[×·⋅]/g, '*').replace(/÷/g, '/').replace(/π/g, ' pi ').replace(/√/g, ' sqrt ').replace(/\*\*/g, '^')
    .replace(/\\(frac|left|right|,|;|!)/g, ' ').replace(/[{}]/g, (c) => (c === '{' ? '(' : ')')).replace(/\\/g, ' ');
  const out = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9.]/.test(c)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; const n = Number(s.slice(i, j)); if (Number.isNaN(n)) throw new Error('bad number'); out.push({ t: 'num', v: n }); i = j; continue; }
    if (/[a-z]/.test(c)) { let j = i; while (j < s.length && /[a-z0-9]/.test(s[j])) j++; out.push({ t: 'id', v: s.slice(i, j) }); i = j; continue; }
    if ('+-*/^()!,'.includes(c)) { out.push({ t: c }); i++; continue; }
    throw new Error(`unexpected “${c}”`);
  }
  return out;
}

export function evaluate(src) {
  const tk = tokenize(String(src).replace(/^\s*[a-z]\s*=\s*/i, '').replace(/%\s*$/, '/100'));
  let p = 0;
  const peek = () => tk[p], eat = (t) => { if (!tk[p] || tk[p].t !== t) throw new Error(`expected “${t}”`); return tk[p++]; };
  const startsValue = (x) => x && (x.t === 'num' || x.t === 'id' || x.t === '(');
  function expr() { let v = term(); while (peek() && (peek().t === '+' || peek().t === '-')) v = tk[p++].t === '+' ? v + term() : v - term(); return v; }
  function term() {
    let v = unary();
    for (;;) {
      const x = peek();
      if (x && x.t === '*') { p++; v *= unary(); } else if (x && x.t === '/') { p++; v /= unary(); } else if (startsValue(x)) v *= unary();   // implicit multiplication: 2pi, 3(4+1)
      else return v;
    }
  }
  function unary() { if (peek() && peek().t === '-') { p++; return -unary(); } if (peek() && peek().t === '+') { p++; return unary(); } return power(); }
  function power() { const b = postfix(); if (peek() && peek().t === '^') { p++; return b ** unary(); } return b; }
  function postfix() { let v = primary(); while (peek() && peek().t === '!') { p++; v = factorial(v); } return v; }
  function primary() {
    const x = tk[p++];
    if (!x) throw new Error('incomplete expression');
    if (x.t === 'num') return x.v;
    if (x.t === '(') { const v = expr(); eat(')'); return v; }
    if (x.t === 'id') {
      if (x.v in FUNCS2) { eat('('); const a = expr(); eat(','); const b = expr(); eat(')'); return FUNCS2[x.v](a, b); }
      if (x.v in FUNCS) { if (peek() && peek().t === '(') { p++; const v = expr(); eat(')'); return FUNCS[x.v](v); } return FUNCS[x.v](unary()); }   // “ln 2”
      if (x.v in CONSTS) return CONSTS[x.v];
      throw new Error(`unknown name “${x.v}”`);
    }
    throw new Error(`unexpected “${x.t}”`);
  }
  if (!tk.length) throw new Error('empty');
  const v = expr();
  if (p < tk.length) throw new Error('could not read the whole expression');
  if (!Number.isFinite(v)) throw new Error('not a finite number');
  return v;
}

export function tryEvaluate(src) { try { return { ok: true, value: evaluate(src) }; } catch (e) { return { ok: false, error: e.message }; } }

// Integers must match exactly; other values to four significant decimal places (or the problem's own tolerance).
export function close(v, target, tol) {
  if (tol != null) return Math.abs(v - target) <= tol;
  if (Number.isInteger(target)) return Math.abs(v - target) < 1e-9;
  return Math.abs(v - target) <= 5e-4 * Math.max(1, Math.abs(target));
}
export function splitList(src) {
  const parts = []; let depth = 0, cur = '';
  for (const ch of String(src)) { if (ch === '(') depth++; if (ch === ')') depth--; if ((ch === ',' || ch === ';') && depth === 0) { parts.push(cur); cur = ''; } else cur += ch; }
  parts.push(cur);
  return parts.map((x) => x.trim()).filter(Boolean);
}

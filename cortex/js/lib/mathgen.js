// Mental-arithmetic problem generation and typed-answer checking.
// Every problem is produced by a deterministic generator with a computed answer — nothing is looked up.

export const CATS = ['mult', 'div', 'pct', 'est', 'frac', 'alg', 'prob'];
export const CAT_NAMES = { mult: 'Multiplication', div: 'Division', pct: 'Percentages', est: 'Estimation', frac: 'Fractions', alg: 'Algebra', prob: 'Probability' };
export const MAX_LEVEL = 6;
const TARGET = { mult: 4, div: 5, pct: 6, est: 8, frac: 10, alg: 8, prob: 11 };
export const targetSecs = (cat, level) => TARGET[cat] + 2.5 * level;

const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const fracStr = (n, d) => { const g = gcd(n, d) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? `${n}` : `${n}/${d}`; };
const exact = (text, answer, extra = {}) => ({ text, answer, tol: 1e-9, show: String(answer), ...extra });
const fr = (text, n, d) => ({ text, answer: n / d, tol: 0.0026, show: fracStr(n, d), hint: 'fraction or decimal' });

const GEN = {
  mult(R, L) {
    let a, b;
    if (L <= 1) { a = R.int(2, 9); b = R.int(2, 12); }
    else if (L === 2) { a = R.int(12, 49); b = R.int(3, 9); }
    else if (L === 3) { const k = R.int(0, 2); if (k === 0) { a = R.int(13, 99); b = 11; } else if (k === 1) { a = R.int(6, 24) * 2; b = 25; } else { a = R.int(51, 99); b = R.int(6, 9); } }
    else if (L === 4) { a = R.int(11, 19); b = R.int(11, 19); }
    else if (L === 5) { a = R.int(21, 69); b = R.int(12, 39); }
    else if (R.next() < 0.5) { a = R.int(101, 399); b = R.int(6, 9); } else { a = b = R.int(31, 99); }
    return exact(`${a} × ${b}`, a * b);
  },
  div(R, L) {
    if (L >= 6) { const b = R.pick([4, 8]), q = R.int(6, 60), rem = R.pick([b / 2, b / 4, (3 * b) / 4]); return exact(`${b * q + rem} ÷ ${b}`, q + rem / b); }
    const [b, q] = L <= 1 ? [R.int(2, 12), R.int(2, 12)] : L === 2 ? [R.int(3, 9), R.int(12, 40)] : L === 3 ? [R.int(3, 9), R.int(41, 160)]
      : L === 4 ? [R.int(11, 25), R.int(6, 30)] : [R.int(12, 49), R.int(21, 99)];
    return exact(`${b * q} ÷ ${b}`, q);
  },
  pct(R, L) {
    if (L <= 1) { const p = R.pick([10, 25, 50]), n = R.int(2, 20) * 20; return exact(`${p}% of ${n}`, (p * n) / 100); }
    if (L === 2) { const p = R.pick([5, 20, 30, 40, 60, 75]), n = R.int(2, 25) * 20; return exact(`${p}% of ${n}`, (p * n) / 100); }
    if (L === 3) { const p = R.pick([15, 35, 45, 65, 85, 12, 8, 16]), n = p % 5 ? R.int(2, 16) * 25 : R.int(3, 30) * 20; return exact(`${p}% of ${n}`, (p * n) / 100); }
    if (L === 4) { const b = R.pick([40, 60, 80, 120, 200, 240, 400]), p = R.int(1, 19) * 5; return exact(`${(p * b) / 100} is what percent of ${b}?`, p, { unit: '%' }); }
    if (L === 5) { const a = R.int(2, 20) * 20, p = R.pick([-40, -30, -25, -20, -15, -10, 10, 15, 20, 25, 30, 40, 50, 75]); return exact(`A value moves from ${a} to ${a * (1 + p / 100)}. Percent change?`, p, { unit: '%', hint: 'use − for a decrease' }); }
    const o = R.int(2, 20) * 20, p = R.pick([10, 20, 25, 50, -20, -25, -50]);
    return exact(`After a ${Math.abs(p)}% ${p > 0 ? 'increase' : 'decrease'} a value is ${o * (1 + p / 100)}. What was it originally?`, o);
  },
  est(R, L) {
    const mk = (text, answer, tolPct) => ({ text: `Estimate ${text}`, answer, tol: Math.abs(answer) * tolPct, show: `≈ ${Number(answer.toPrecision(4))}`, hint: `within ${Math.round(tolPct * 100)}%`, est: true });
    if (L <= 1) { const a = R.int(21, 99), b = R.int(21, 99); return mk(`${a} × ${b}`, a * b, 0.1); }
    if (L === 2) { const a = R.int(101, 989), b = R.int(21, 99); return mk(`${a} × ${b}`, a * b, 0.1); }
    if (L === 3) { let n; do n = R.int(20, 400); while (Number.isInteger(Math.sqrt(n))); return mk(`√${n}`, Math.sqrt(n), 0.05); }
    if (L === 4) { const a = R.int(1200, 9800), b = R.int(13, 97); return mk(`${a} ÷ ${b}`, a / b, 0.05); }
    if (L === 5) { const a = R.int(111, 989), b = R.int(111, 989); return mk(`${a} × ${b}`, a * b, 0.05); }
    const p = R.int(11, 89), n = R.int(1200, 9800); return mk(`${p}% of ${n}`, (p * n) / 100, 0.03);
  },
  frac(R, L) {
    const small = [2, 3, 4, 5, 6, 8], pick = () => { const d = R.pick(small); return [R.int(1, d - 1), d]; };
    if (L <= 1) { const d = R.int(3, 12), a = R.int(1, d - 1), b = R.int(1, d - 1); return fr(`${a}/${d} + ${b}/${d}`, a + b, d); }
    const [a, b] = pick(); let [c, d] = pick();
    if (L === 2) {
      while (d === b) [c, d] = pick();
      const minus = R.next() < 0.5 && a * d !== c * b;
      const big = a * d > c * b;
      return minus ? (big ? fr(`${a}/${b} − ${c}/${d}`, a * d - c * b, b * d) : fr(`${c}/${d} − ${a}/${b}`, c * b - a * d, b * d)) : fr(`${a}/${b} + ${c}/${d}`, a * d + c * b, b * d);
    }
    if (L === 3) return fr(`${a}/${b} × ${c}/${d}`, a * c, b * d);
    if (L === 4) return fr(`${a}/${b} ÷ ${c}/${d}`, a * d, b * c);
    const [e, f] = pick();
    if (L === 5) return fr(`${a}/${b} + ${c}/${d} − ${e}/${f}`, a * d * f + c * b * f - e * b * d, b * d * f);
    return fr(`(${a}/${b} + ${c}/${d}) × ${e}/${f}`, (a * d + c * b) * e, b * d * f);
  },
  alg(R, L) {
    const x = L >= 5 ? R.int(-9, 12) || 3 : R.int(2, 12), wrap = (t) => `Solve for x:  ${t}`.replace(/\+ -/g, '− ').replace(/-/g, '−');
    const out = (t) => exact(wrap(t), x, { hint: 'x =' });
    if (L <= 1) { const a = R.int(3, 30); return out(`x + ${a} = ${x + a}`); }
    if (L === 2) { const a = R.int(3, 12); return out(`${a}x = ${a * x}`); }
    if (L === 3) { const a = R.int(2, 9), b = R.int(1, 20); return out(`${a}x + ${b} = ${a * x + b}`); }
    if (L === 4) { const c = R.int(2, 6), a = c + R.int(1, 5), b = R.int(1, 15); return out(`${a}x + ${b} = ${c}x + ${(a - c) * x + b}`); }
    if (L === 5) { const a = R.int(2, 9), b = R.int(1, 9); return out(`${a}(x + ${b}) = ${a * (x + b)}`); }
    const a = R.int(3, 9), c = R.int(2, a - 1), d = R.int(1, 6), b = (a - c) * x + c * d; return out(`${a}x − ${b} = ${c}(x − ${d})`.replace('− -', '+ '));
  },
  prob(R, L) {
    const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
    if (L <= 1) { const k = R.int(2, 6); return fr(`A fair die is rolled. Probability the result is at least ${k}?`, 7 - k, 6); }
    if (L === 2) { const n = R.int(2, 3), k = R.int(0, n); return fr(`${n} fair coins are flipped. Probability of exactly ${k} head${k === 1 ? '' : 's'}?`, C(n, k), 2 ** n); }
    if (L === 3) { const s = R.int(3, 11); return fr(`Two dice are rolled. Probability the sum is ${s}?`, 6 - Math.abs(7 - s), 36); }
    if (L === 4) { const r = R.int(2, 6), b = R.int(2, 6); return fr(`A bag holds ${r} red and ${b} blue marbles. Two are drawn without replacement. Probability both are red?`, r * (r - 1), (r + b) * (r + b - 1)); }
    if (L === 5) {
      if (R.next() < 0.5) { const n = R.int(2, 3); return fr(`A die is rolled ${n} times. Probability of at least one six?`, 6 ** n - 5 ** n, 6 ** n); }
      const n = R.int(3, 5); return fr(`A coin is flipped ${n} times. Probability of at least one head?`, 2 ** n - 1, 2 ** n);
    }
    const n = R.int(4, 6), k = R.int(1, n - 1); return fr(`A coin is flipped ${n} times. Probability of exactly ${k} heads?`, C(n, k), 2 ** n);
  },
};

export function makeProblem(R, cat, level) {
  const L = Math.max(1, Math.min(MAX_LEVEL, Math.round(level)));
  return { cat, level: L, ...GEN[cat](R, L) };
}

// Accepts integers, decimals, a/b fractions, mixed numbers ("1 1/2"), a leading "x =" and a trailing %.
export function parseAnswer(str) {
  let t = String(str).trim().toLowerCase().replace(/−/g, '-').replace(/,/g, '').replace(/^x\s*=\s*/, '').replace(/%$/, '').replace(/^≈\s*/, '').trim();
  if (!t) return null;
  let m = t.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (m) return +m[3] ? (Math.abs(+m[1]) + +m[2] / +m[3]) * (m[1].startsWith('-') ? -1 : 1) : null;
  m = t.match(/^(-?\d*\.?\d+)\s*\/\s*(\d*\.?\d+)$/);
  if (m) return +m[2] ? +m[1] / +m[2] : null;
  if (/^-?(\d+\.?\d*|\.\d+)$/.test(t)) return parseFloat(t);
  return null;
}
export function check(problem, input) {
  const v = parseAnswer(input);
  if (v == null) return { valid: false, ok: false };
  return { valid: true, ok: Math.abs(v - problem.answer) <= problem.tol + 1e-12, value: v };
}

// ---- adaptive category state ----
export function ensureState(m) {
  m.cats ||= {};
  for (const c of CATS) m.cats[c] ||= { level: 1, run: 0, n: 0, ok: 0, recent: [] };
  m.unlocked ||= 4;
  return m;
}
export const unlockedCats = (m) => CATS.slice(0, m.unlocked);
export const overallLevel = (m) => { const u = unlockedCats(m); return u.reduce((x, c) => x + m.cats[c].level, 0) / u.length; };

// Weaker categories (lower recent accuracy) are drawn more often.
export function pickCategory(R, m, last) {
  const cats = unlockedCats(m).filter((c) => c !== last || m.unlocked === 1);
  const w = cats.map((c) => { const r = m.cats[c].recent; const acc = r.length ? r.reduce((x, y) => x + y, 0) / r.length : 0.7; return 1 + (1 - acc) * 2; });
  return R.weighted(cats, w);
}

// Promotion needs three consecutive correct answers inside the target time; two consecutive errors demote.
export function applyOutcome(m, cat, ok, secs) {
  const c = m.cats[cat];
  c.n++; if (ok) c.ok++;
  c.recent.push(ok ? 1 : 0); if (c.recent.length > 12) c.recent.shift();
  const fast = secs <= targetSecs(cat, c.level);
  if (ok && fast) c.run = Math.max(1, c.run + 1);
  else if (ok) c.run = Math.max(0, c.run);
  else c.run = Math.min(-1, c.run - 1);
  let change = 0;
  if (c.run >= 3 && c.level < MAX_LEVEL) { c.level++; c.run = 0; change = 1; }
  else if (c.run <= -2 && c.level > 1) { c.level--; c.run = 0; change = -1; }
  let unlocked = null;
  if (m.unlocked < CATS.length && overallLevel(m) >= 2 + (m.unlocked - 4) * 0.4) { unlocked = CATS[m.unlocked]; m.unlocked++; }
  return { change, unlocked };
}

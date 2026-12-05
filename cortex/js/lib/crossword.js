// Deterministic mini-crossword construction. Words are interlocked on a small grid and the result
// is validated: every run of two or more letters (across or down) must be exactly one placed entry,
// the grid must be a single connected component, and every word must cross at least one other.
import { rng } from './util.js';

export const LEVEL_SPEC = {
  1: { words: 6, t3: 0, t2: 2, maxLen: 6 },
  2: { words: 7, t3: 1, t2: 3, maxLen: 7 },
  3: { words: 8, t3: 2, t2: 3, maxLen: 7 },
  4: { words: 9, t3: 3, t2: 4, maxLen: 8 },
  5: { words: 10, t3: 4, t2: 4, maxLen: 8 },
};
const SIZE = 13;

function tryBuild(R, pool, want) {
  const grid = new Map(), placed = [];
  const key = (r, c) => r * 64 + c;
  const at = (r, c) => grid.get(key(r, c));
  const canPlace = (w, r, c, dir) => {
    const dr = dir === 'd' ? 1 : 0, dc = dir === 'a' ? 1 : 0;
    if (r < 0 || c < 0 || r + dr * (w.length - 1) >= SIZE || c + dc * (w.length - 1) >= SIZE) return -1;
    if (at(r - dr, c - dc) || at(r + dr * w.length, c + dc * w.length)) return -1;
    let cross = 0;
    for (let i = 0; i < w.length; i++) {
      const rr = r + dr * i, cc = c + dc * i, ch = at(rr, cc);
      if (ch) { if (ch !== w[i]) return -1; cross++; }
      else if (at(rr - dc, cc - dr) || at(rr + dc, cc + dr)) return -1; // would create an unintended neighbour run
    }
    // an overlapping cell must belong to a perpendicular word, never extend a parallel one
    for (const p of placed) if (p.dir === dir) {
      for (let i = 0; i < w.length; i++) for (let j = 0; j < p.word.length; j++) {
        if (r + dr * i === p.r + (p.dir === 'd' ? j : 0) && c + dc * i === p.c + (p.dir === 'a' ? j : 0)) return -1;
      }
    }
    return cross;
  };
  const put = (entry, r, c, dir) => {
    for (let i = 0; i < entry[0].length; i++) grid.set(key(r + (dir === 'd' ? i : 0), c + (dir === 'a' ? i : 0)), entry[0][i]);
    placed.push({ word: entry[0], clue: entry[1], tier: entry[2], subject: entry[3], r, c, dir });
  };
  const first = pool[0];
  put(first, Math.floor(SIZE / 2), Math.floor((SIZE - first[0].length) / 2), 'a');
  for (const entry of pool.slice(1)) {
    if (placed.length >= want) break;
    const w = entry[0];
    let best = null;
    for (const p of placed) {
      const dir = p.dir === 'a' ? 'd' : 'a';
      for (let j = 0; j < p.word.length; j++) for (let i = 0; i < w.length; i++) {
        if (w[i] !== p.word[j]) continue;
        const pr = p.r + (p.dir === 'd' ? j : 0), pc = p.c + (p.dir === 'a' ? j : 0);
        const r = dir === 'd' ? pr - i : pr, c = dir === 'a' ? pc - i : pc;
        const cross = canPlace(w, r, c, dir);
        if (cross < 1) continue;
        const score = cross * 10 + R.next();
        if (!best || score > best.score) best = { r, c, dir, score };
      }
    }
    if (best) put(entry, best.r, best.c, best.dir);
  }
  return placed;
}

function finalize(placed) {
  const minR = Math.min(...placed.map((p) => p.r)), minC = Math.min(...placed.map((p) => p.c));
  const words = placed.map((p) => ({ ...p, r: p.r - minR, c: p.c - minC }));
  const rows = Math.max(...words.map((p) => p.r + (p.dir === 'd' ? p.word.length : 1)));
  const cols = Math.max(...words.map((p) => p.c + (p.dir === 'a' ? p.word.length : 1)));
  const cells = Array.from({ length: rows }, () => new Array(cols).fill(null));
  for (const w of words) for (let i = 0; i < w.word.length; i++) cells[w.r + (w.dir === 'd' ? i : 0)][w.c + (w.dir === 'a' ? i : 0)] = w.word[i];
  let n = 0;
  const nums = {};
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (words.some((w) => w.r === r && w.c === c)) nums[`${r},${c}`] = ++n;
  }
  for (const w of words) w.num = nums[`${w.r},${w.c}`];
  words.sort((a, b) => a.num - b.num || (a.dir < b.dir ? -1 : 1));
  return { rows, cols, cells, words };
}

// Independent validation of a finished puzzle. Returns a list of problems (empty when valid).
export function validate(pz, dictionary) {
  const errs = [], { rows, cols, cells, words } = pz;
  const runs = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (!cells[r][c]) continue;
    if ((c === 0 || !cells[r][c - 1]) && c + 1 < cols && cells[r][c + 1]) { let s = '', k = c; while (k < cols && cells[r][k]) s += cells[r][k++]; runs.push(`a:${r}:${c}:${s}`); }
    if ((r === 0 || !cells[r - 1][c]) && r + 1 < rows && cells[r + 1][c]) { let s = '', k = r; while (k < rows && cells[k][c]) s += cells[k++][c]; runs.push(`d:${r}:${c}:${s}`); }
  }
  const entries = words.map((w) => `${w.dir}:${w.r}:${w.c}:${w.word}`);
  for (const run of runs) if (!entries.includes(run)) errs.push(`unclued run ${run}`);
  for (const e of entries) if (!runs.includes(e)) errs.push(`entry not on grid ${e}`);
  if (new Set(words.map((w) => w.word)).size !== words.length) errs.push('duplicate word');
  if (dictionary) for (const w of words) if (!dictionary.has(w.word)) errs.push(`unknown word ${w.word}`);
  for (const w of words) {
    if (!w.clue || w.clue.toUpperCase().includes(w.word)) errs.push(`bad clue for ${w.word}`);
    let crossings = 0;
    for (let i = 0; i < w.word.length; i++) {
      const r = w.r + (w.dir === 'd' ? i : 0), c = w.c + (w.dir === 'a' ? i : 0);
      if (words.some((o) => o !== w && o.dir !== w.dir && (o.dir === 'a' ? o.r === r && c >= o.c && c < o.c + o.word.length : o.c === c && r >= o.r && r < o.r + o.word.length))) crossings++;
    }
    if (!crossings) errs.push(`${w.word} is not crossed`);
  }
  // connectivity
  const start = words[0], seen = new Set([`${start.r},${start.c}`]), stack = [[start.r, start.c]];
  while (stack.length) {
    const [r, c] = stack.pop();
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const rr = r + dr, cc = c + dc;
      if (rr >= 0 && cc >= 0 && rr < rows && cc < cols && cells[rr][cc] && !seen.has(`${rr},${cc}`)) { seen.add(`${rr},${cc}`); stack.push([rr, cc]); }
    }
  }
  if (seen.size !== cells.flat().filter(Boolean).length) errs.push('grid is not connected');
  return errs;
}

// Builds the puzzle for a seed and level. `avoid` is a set of recently used answers; `known` is the set of
// tier-3 words the solver has already met, so new vocabulary is introduced steadily rather than repeated.
export function generate(seed, level, bank, { avoid = new Set(), known = new Set() } = {}) {
  const spec = LEVEL_SPEC[level] || LEVEL_SPEC[3];
  const dictionary = new Set(bank.map((w) => w[0]));
  let best = null;
  for (let attempt = 0; attempt < 60; attempt++) {
    const R = rng(`xw:${seed}:${level}:${attempt}`);
    const usable = bank.filter((w) => w[0].length <= spec.maxLen && (attempt > 40 || !avoid.has(w[0])));
    const tier = (t) => R.shuffle(usable.filter((w) => w[2] === t));
    const t3 = tier(3).sort((a, b) => known.has(a[0]) - known.has(b[0])).slice(0, spec.t3 * 3);
    const t2 = tier(2).slice(0, spec.t2 * 3), t1 = tier(1).slice(0, spec.words * 4);
    // long anchor word first, then the harder vocabulary so it is sure to be placed, then fillers
    const anchor = [...t1, ...t2].filter((w) => w[0].length >= 5).slice(0, 1);
    const pool = [...anchor, ...R.shuffle([...t3.slice(0, spec.t3 + 1), ...t2.slice(0, spec.t2 + 1)]), ...R.shuffle([...t1, ...t2.slice(spec.t2 + 1), ...t3.slice(spec.t3 + 1)])]
      .filter((w, i, a) => a.findIndex((x) => x[0] === w[0]) === i);
    if (!pool.length) continue;
    const placed = tryBuild(R, pool, spec.words);
    if (placed.length < Math.min(spec.words, 5)) continue;
    const pz = finalize(placed);
    if (validate(pz, dictionary).length) continue;
    const letters = pz.cells.flat().filter(Boolean).length, sum = placed.reduce((n, p) => n + p.word.length, 0);
    const subjects = new Set(placed.map((p) => p.subject)).size;
    const quality = placed.length * 100 + (sum - letters) * 12 + subjects * 4 - pz.rows * pz.cols * 0.4 - Math.abs(pz.rows - pz.cols) * 3
      - Math.abs(placed.filter((p) => p.tier === 3).length - spec.t3) * 25;
    if (!best || quality > best.quality) best = { ...pz, quality };
    if (placed.length === spec.words && attempt >= 14) break;
  }
  if (!best) throw new Error('crossword generation failed');
  delete best.quality;
  return { ...best, level };
}

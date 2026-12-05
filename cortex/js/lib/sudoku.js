// Sudoku generation with guaranteed unique solutions.
import { rng } from './util.js';

const PEERS = (() => {
  const out = [];
  for (let i = 0; i < 81; i++) {
    const r = Math.floor(i / 9), c = i % 9, set = new Set();
    for (let k = 0; k < 9; k++) { set.add(r * 9 + k); set.add(k * 9 + c); }
    const br = r - (r % 3), bc = c - (c % 3);
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) set.add((br + a) * 9 + bc + b);
    set.delete(i);
    out.push([...set]);
  }
  return out;
})();
const UNITS = (() => {
  const u = [];
  for (let k = 0; k < 9; k++) {
    u.push(Array.from({ length: 9 }, (_, j) => k * 9 + j));
    u.push(Array.from({ length: 9 }, (_, j) => j * 9 + k));
    u.push(Array.from({ length: 9 }, (_, j) => (3 * Math.floor(k / 3) + Math.floor(j / 3)) * 9 + 3 * (k % 3) + (j % 3)));
  }
  return u;
})();
export { PEERS };

const candidates = (g, i) => {
  let mask = 0x3fe;
  for (const p of PEERS[i]) mask &= ~(1 << g[p]);
  return mask;
};
const bits = (m) => { const o = []; for (let d = 1; d <= 9; d++) if (m & (1 << d)) o.push(d); return o; };

// Counts solutions up to `limit` (most-constrained-cell backtracking).
export function countSolutions(grid, limit = 2) {
  const g = grid.slice();
  let n = 0;
  const go = () => {
    let best = -1, bm = 0, bc = 10;
    for (let i = 0; i < 81; i++) {
      if (g[i]) continue;
      const m = candidates(g, i), c = bits(m).length;
      if (c === 0) return;
      if (c < bc) { bc = c; best = i; bm = m; if (c === 1) break; }
    }
    if (best < 0) { n++; return; }
    for (const d of bits(bm)) { g[best] = d; go(); if (n >= limit) break; }
    g[best] = 0;
  };
  go();
  return n;
}

// True if the puzzle falls to naked and hidden singles alone (no guessing, no advanced techniques).
export function solvableBySingles(grid) {
  const g = grid.slice();
  for (let progress = true; progress;) {
    progress = false;
    for (let i = 0; i < 81; i++) {
      if (g[i]) continue;
      const b = bits(candidates(g, i));
      if (b.length === 0) return false;
      if (b.length === 1) { g[i] = b[0]; progress = true; }
    }
    for (const unit of UNITS) for (let d = 1; d <= 9; d++) {
      if (unit.some((i) => g[i] === d)) continue;
      const spots = unit.filter((i) => !g[i] && (candidates(g, i) & (1 << d)));
      if (spots.length === 0) return false;
      if (spots.length === 1) { g[spots[0]] = d; progress = true; }
    }
  }
  return g.every(Boolean);
}

function fullGrid(R) {
  const g = new Array(81).fill(0);
  const go = (i) => {
    if (i === 81) return true;
    for (const d of R.shuffle(bits(candidates(g, i)))) { g[i] = d; if (go(i + 1)) return true; }
    g[i] = 0;
    return false;
  };
  go(0);
  return g;
}

// level 1..6 → target number of givens; levels 1–3 are restricted to singles-only logic.
export const LEVELS = { 1: 46, 2: 40, 3: 36, 4: 32, 5: 29, 6: 26 };
export const LEVEL_NAMES = { 1: 'Gentle', 2: 'Easy', 3: 'Moderate', 4: 'Hard', 5: 'Expert', 6: 'Master' };

export function generate(seed, level) {
  const R = rng(`sudoku:${seed}:${level}`), target = LEVELS[level] || 36, singlesOnly = level <= 3;
  const solution = fullGrid(R), puzzle = solution.slice();
  let clues = 81;
  for (const i of R.shuffle([...Array(81).keys()])) {
    if (clues <= target) break;
    const j = 80 - i; // remove in rotationally symmetric pairs for a balanced look
    const keep = [puzzle[i], puzzle[j]];
    if (!puzzle[i]) continue;
    puzzle[i] = 0; puzzle[j] = 0;
    const removed = i === j ? 1 : 2;
    const ok = singlesOnly ? solvableBySingles(puzzle) : countSolutions(puzzle, 2) === 1;
    if (ok && clues - removed >= target - 1) clues -= removed;
    else { puzzle[i] = keep[0]; puzzle[j] = keep[1]; }
  }
  return { puzzle, solution, clues, level };
}

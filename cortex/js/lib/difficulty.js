// Adaptive difficulty. Each exercise keeps its own state and moves independently.
// Difficulty never rises just because a session was completed: promotion requires repeated,
// demonstrated proficiency; sustained struggle or a long layoff eases the level back down.
import { S } from '../store.js';
import { dayDiff } from './util.js';
import { ensureState, overallLevel } from './mathgen.js';
import { retention } from './srs.js';
import { DISCIPLINES } from './disciplines.js';

export const MAX = { sudoku: 6, crossword: 5, thinking: 3 };
const NEED_UP = { sudoku: 2, crossword: 2, thinking: 3 }, NEED_DOWN = 2, LAYOFF_DAYS = 10;

export function currentLevel(ex) {
  const L = S.levels[ex];
  if (ex === 'math') return +overallLevel(ensureState(L)).toFixed(2);
  if (ex === 'chess') return L.rating;
  if (ex === 'recall') return L.newPerDay;
  if (ex === 'challenge') { const v = DISCIPLINES.map((d) => (L.disc && L.disc[d] ? L.disc[d].level : 1)); return +(v.reduce((a, b) => a + b, 0) / v.length).toFixed(2); }
  return L.level;
}
export function levelLabel(ex, v = currentLevel(ex)) {
  if (ex === 'chess') return `Rating ${Math.round(v)}`;
  if (ex === 'recall') return `${v} new / day`;
  if (ex === 'math') return `Level ${Number(v).toFixed(1)}`;
  if (ex === 'challenge') return `Level ${Number(v).toFixed(1)} of 4`;
  return `Level ${v} of ${MAX[ex]}`;
}

// A long gap since the last attempt eases the stepped exercises by one level (consistency matters).
export function applyLayoff(ex, day) {
  const L = S.levels[ex];
  if (!(ex in MAX)) return;
  const last = [...S.results].reverse().find((r) => r.ex === ex);
  if (last && dayDiff(last.day, day) >= LAYOFF_DAYS && L.level > 1 && L.layoffApplied !== last.day) {
    L.level -= 1; L.up = 0; L.down = 0; L.layoffApplied = last.day;
    L.log.push({ day, level: L.level, why: 'layoff' });
  }
}

// Called once per recorded result. `adaptive` is false for practice at a manually chosen level.
export function adapt(result, adaptive = true) {
  const { ex, day } = result, L = S.levels[ex];
  let note = null;
  if (ex in MAX && adaptive) {
    if (result.proficient) { L.up++; L.down = 0; } else if (result.struggled) { L.down++; L.up = 0; } else { L.up = 0; L.down = 0; }
    if (L.up >= NEED_UP[ex] && L.level < MAX[ex]) { L.level++; L.up = 0; note = 'up'; }
    else if (L.down >= NEED_DOWN && L.level > 1) { L.level--; L.down = 0; note = 'down'; }
  }
  if (ex === 'recall') {
    const r = retention(S.recall.cards, null, 0);
    if (r.n >= 12) L.newPerDay = r.rate >= 0.9 ? 3 : r.rate < 0.75 ? 1 : 2;
  }
  const v = currentLevel(ex), last = L.log[L.log.length - 1];
  if (last && last.day === day) last.level = v; else L.log.push({ day, level: v });
  if (L.log.length > 800) L.log.splice(0, L.log.length - 800);
  return note;
}

// Elo update for a single chess puzzle. Returns the rating change.
export function chessOutcome(puzzleRating, solved) {
  const L = S.levels.chess;
  const expected = 1 / (1 + 10 ** ((puzzleRating - L.rating) / 400));
  const k = L.played < 20 ? 40 : 20;
  const delta = Math.round(k * ((solved ? 1 : 0) - expected));
  L.rating = Math.max(400, Math.min(2600, L.rating + delta));
  L.played++;
  return delta;
}

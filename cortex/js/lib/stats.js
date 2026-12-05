// Analytics derived purely from recorded exercise results. Nothing here is estimated or invented:
// if there is no data for a period, the value is null and the UI shows a gap.
import { S, EXERCISES, META } from '../store.js';
import { today, addDays, dayDiff, weekStart, mean, parseDay } from './util.js';
import { retention } from './srs.js';
import { DISCIPLINES, DISC_NAMES } from './disciplines.js';

export const MIN_DAY_SECS = 600; // a day counts as a training day at ≥10 active minutes, or a completed daily session

export function byDay() {
  const map = new Map();
  for (const r of S.results) {
    let d = map.get(r.day);
    if (!d) map.set(r.day, (d = { day: r.day, results: [], secs: 0 }));
    d.results.push(r); d.secs += r.secs;
  }
  for (const d of map.values()) {
    const per = EXERCISES.map((e) => mean(d.results.filter((r) => r.ex === e).map((r) => r.score))).filter((x) => x != null);
    d.score = mean(per);
    d.trained = d.secs >= MIN_DAY_SECS || !!(S.sessions[d.day] && S.sessions[d.day].finishedAt);
  }
  return map;
}
export const trainedDays = (days = byDay()) => [...days.values()].filter((d) => d.trained).map((d) => d.day).sort();

export function streak(days = byDay()) {
  const set = new Set(trainedDays(days));
  let d = today(), n = 0;
  if (!set.has(d)) d = addDays(d, -1);
  while (set.has(d)) { n++; d = addDays(d, -1); }
  return n;
}
export function longestStreak(days = byDay()) {
  let best = 0, run = 0, prev = null;
  for (const d of trainedDays(days)) { run = prev && dayDiff(prev, d) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = d; }
  return best;
}
export const totalSecs = () => S.results.reduce((x, r) => x + r.secs, 0);

// Share of the last n days (or of the days since first use, if fewer) that were training days.
export function consistency(n = 28, days = byDay()) {
  const first = S.results.length ? S.results.reduce((m, r) => (r.day < m ? r.day : m), today()) : null;
  if (!first) return null;
  const span = Math.min(n, dayDiff(first, today()) + 1), set = new Set(trainedDays(days));
  let hit = 0;
  for (let i = 0; i < span; i++) if (set.has(addDays(today(), -i))) hit++;
  return (hit / span) * 100;
}

export function dailySeries(n, days = byDay()) {
  return Array.from({ length: n }, (_, i) => {
    const day = addDays(today(), i - n + 1), d = days.get(day);
    return { day, value: d ? d.score : null, secs: d ? d.secs : 0, trained: !!(d && d.trained) };
  });
}

export function domainScores(window = 10) {
  return EXERCISES.map((ex) => {
    const rs = S.results.filter((r) => r.ex === ex).slice(-window);
    return { ex, label: META[ex].domain, value: mean(rs.map((r) => r.score)), n: rs.length };
  });
}

// period: 'day' | 'week' | 'month' | 'year'
export function aggregate(period, days = byDay()) {
  const keyOf = { day: (d) => d, week: (d) => weekStart(d), month: (d) => d.slice(0, 7), year: (d) => d.slice(0, 4) }[period];
  const groups = new Map();
  for (const d of days.values()) {
    const k = keyOf(d.day);
    const g = groups.get(k) || groups.set(k, { key: k, scores: [], secs: 0, days: 0 }).get(k);
    if (d.score != null) g.scores.push(d.score);
    g.secs += d.secs; if (d.trained) g.days++;
  }
  // continuous axis so that missing periods appear as gaps
  const t = today(), slots = [];
  if (period === 'day') for (let i = 13; i >= 0; i--) slots.push(addDays(t, -i));
  if (period === 'week') for (let i = 11; i >= 0; i--) slots.push(addDays(weekStart(t), -7 * i));
  if (period === 'month') { const d = parseDay(t); for (let i = 11; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); slots.push(`${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`); } }
  if (period === 'year') { const ys = [...groups.keys()].sort(); const y0 = +(ys[0] || t.slice(0, 4)), y1 = +t.slice(0, 4); for (let y = Math.min(y0, y1 - 2); y <= y1; y++) slots.push(String(y)); }
  const label = (k) => period === 'day' ? parseDay(k).toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2) + ' ' + +k.slice(8)
    : period === 'week' ? parseDay(k).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      : period === 'month' ? new Date(+k.slice(0, 4), +k.slice(5) - 1, 1).toLocaleDateString('en-US', { month: 'short' }) : k;
  return slots.map((k) => { const g = groups.get(k); return { key: k, label: label(k), value: g ? mean(g.scores) : null, secs: g ? g.secs : 0, days: g ? g.days : 0 }; });
}

// Baseline = the first seven calendar days on which any training was recorded.
export function baseline() {
  const allDays = [...new Set(S.results.map((r) => r.day))].sort();
  const base = allDays.slice(0, 7), established = allDays.length >= 7;
  const recent = allDays.slice(7).slice(-7);
  const avg = (set, ex) => { const perDay = set.map((d) => mean(S.results.filter((r) => r.day === d && (!ex || r.ex === ex)).map((r) => r.score))).filter((x) => x != null); return mean(perDay); };
  const overall = (set) => mean(EXERCISES.map((e) => avg(set, e)).filter((x) => x != null));
  return {
    established, daysLogged: allDays.length, baseDays: base,
    overall: { base: established ? overall(base) : null, now: recent.length ? overall(recent) : null },
    perExercise: EXERCISES.map((ex) => ({ ex, base: established ? avg(base, ex) : null, now: recent.length ? avg(recent, ex) : null })),
    recentDays: recent.length,
  };
}

export const RESPONSE_UNIT = { sudoku: 'per cell', crossword: 'per word', math: 'per problem', chess: 'per puzzle', recall: 'per answer', thinking: 'per problem', challenge: 'per problem' };

export function exerciseSummary(ex) {
  const rs = S.results.filter((r) => r.ex === ex);
  const last = rs.slice(-30);
  const ms = rs.slice(-10).map((r) => r.avgMs).filter((x) => x != null);
  return {
    ex, n: rs.length,
    scores: last.map((r) => r.score),
    accuracy: mean(rs.slice(-10).map((r) => r.accuracy).filter((x) => x != null)),
    avgMs: mean(ms),
    best: rs.length ? Math.max(...rs.map((r) => r.score)) : null,
    levelLog: S.levels[ex].log.slice(-60).map((l) => l.level),
  };
}

export function memoryStats() {
  const cards = S.recall.cards, list = Object.values(cards), t = today();
  return {
    learned: list.length,
    overall: retention(cards),
    last30: retention(cards, addDays(t, -30)),
    mature: retention(cards, null, 7),
    young: (() => { let ok = 0, n = 0; for (const c of list) for (const [, r, iv] of c.history) if ((iv || 0) < 7) { n++; ok += r; } return n ? { rate: ok / n, n } : { rate: null, n: 0 }; })(),
    dueToday: list.filter((c) => c.due <= t).length,
    dueWeek: list.filter((c) => c.due > t && c.due <= addDays(t, 7)).length,
    matureCount: list.filter((c) => c.interval >= 21).length,
    avgInterval: mean(list.map((c) => c.interval)),
  };
}

export function records() {
  const out = [], days = byDay();
  const sud = S.results.filter((r) => r.ex === 'sudoku' && r.completed);
  if (sud.length) { const b = sud.reduce((a, r) => (r.secs < a.secs ? r : a)); out.push({ label: 'Fastest Sudoku solve', value: `${Math.floor(b.secs / 60)}:${String(Math.round(b.secs % 60)).padStart(2, '0')}`, note: `Level ${b.level}`, day: b.day }); }
  const xw = S.results.filter((r) => r.ex === 'crossword' && r.completed);
  if (xw.length) { const b = xw.reduce((a, r) => (r.secs < a.secs ? r : a)); out.push({ label: 'Fastest crossword', value: `${Math.floor(b.secs / 60)}:${String(Math.round(b.secs % 60)).padStart(2, '0')}`, note: `Level ${b.level}`, day: b.day }); }
  const m = S.results.filter((r) => r.ex === 'math' && r.detail && r.detail.bestRun);
  if (m.length) { const b = m.reduce((a, r) => (r.detail.bestRun > a.detail.bestRun ? r : a)); out.push({ label: 'Longest arithmetic run', value: `${b.detail.bestRun} correct`, note: 'consecutive answers', day: b.day }); }
  const mm = S.results.filter((r) => r.ex === 'math' && r.items >= 5);
  if (mm.length) { const b = mm.reduce((a, r) => (r.correct > a.correct ? r : a)); out.push({ label: 'Most problems solved in a sitting', value: `${b.correct}`, note: `${Math.round(b.secs / 60)} min`, day: b.day }); }
  const peak = S.levels.chess.log.reduce((a, l) => (l.level > (a ? a.level : 0) ? l : a), null);
  if (peak && S.levels.chess.played) out.push({ label: 'Peak puzzle rating', value: `${peak.level}`, note: 'chess tactics', day: peak.day });
  const th = S.results.filter((r) => r.ex === 'thinking');
  if (th.length) { const b = th.reduce((a, r) => (r.score > a.score ? r : a)); out.push({ label: 'Best reasoning score', value: `${b.score}%`, note: 'critical thinking', day: b.day }); }
  const ls = longestStreak(days);
  if (ls) out.push({ label: 'Longest training streak', value: `${ls} day${ls === 1 ? '' : 's'}`, note: '' });
  const bestDay = [...days.values()].filter((d) => d.score != null && d.results.length >= 4).reduce((a, d) => (!a || d.score > a.score ? d : a), null);
  if (bestDay) out.push({ label: 'Best overall day', value: `${Math.round(bestDay.score)}%`, note: 'average across exercises', day: bestDay.day });
  const maxIv = Object.values(S.recall.cards).reduce((a, c) => Math.max(a, c.interval), 0);
  if (maxIv >= 3) out.push({ label: 'Longest retention interval', value: `${maxIv} days`, note: 'active recall' });
  return out;
}

export function weekReport(start) {
  const end = addDays(start, 6), prevStart = addDays(start, -7);
  const inRange = (a, b) => S.results.filter((r) => r.day >= a && r.day <= b);
  const cur = inRange(start, end), prev = inRange(prevStart, addDays(start, -1)), days = byDay();
  const sum = (rs) => ({
    secs: rs.reduce((x, r) => x + r.secs, 0),
    score: mean(EXERCISES.map((e) => mean(rs.filter((r) => r.ex === e).map((r) => r.score))).filter((x) => x != null)),
    per: EXERCISES.map((ex) => ({ ex, score: mean(rs.filter((r) => r.ex === ex).map((r) => r.score)), n: rs.filter((r) => r.ex === ex).length })),
  });
  const trained = (a) => Array.from({ length: 7 }, (_, i) => addDays(a, i)).filter((d) => days.get(d) && days.get(d).trained).length;
  const c = sum(cur), p = sum(prev);
  const ranked = c.per.filter((x) => x.score != null).sort((a, b) => b.score - a.score);
  const levelMoves = EXERCISES.map((ex) => {
    const log = S.levels[ex].log, before = [...log].reverse().find((l) => l.day < start), after = [...log].reverse().find((l) => l.day <= end);
    return before && after && before.level !== after.level ? { ex, from: before.level, to: after.level } : null;
  }).filter(Boolean);
  return { start, end, cur: c, prev: p, days: trained(start), prevDays: trained(prevStart), strongest: ranked[0] || null, weakest: ranked.length > 1 ? ranked[ranked.length - 1] : null, levelMoves, count: cur.length };
}

// Mathematical proficiency by discipline, straight from the challenge attempt history.
export function mathProficiency() {
  const H = (S.challenge && S.challenge.history) || [], disc = (S.levels.challenge && S.levels.challenge.disc) || {};
  return DISCIPLINES.map((d) => {
    const hh = H.filter((x) => x.d === d), n = hh.length, avg = (f) => (n ? hh.reduce((s, x) => s + f(x), 0) / n : null);
    return { d, name: DISC_NAMES[d], n, accuracy: avg((x) => x.ok), hints: avg((x) => x.hints), secs: avg((x) => x.secs), score: avg((x) => x.score), level: disc[d] ? disc[d].level : 1, recent: hh.slice(-8).map((x) => x.score) };
  });
}
export const challengeRevisits = () => ((S.challenge && S.challenge.struggles) || []).length;

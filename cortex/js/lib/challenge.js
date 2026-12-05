// Mathematical Challenge: problem selection, grading and per-discipline adaptivity.
import { S } from '../store.js';
import { rng, today, addDays, answerMatches } from './util.js';
import { tryEvaluate, close, splitList } from './mathexpr.js';
import { detectRubric } from './reasoning.js';
import { PROBLEMS } from '../data/challenge/index.js';

import { DISCIPLINES, DISC_NAMES } from './disciplines.js';
export { DISCIPLINES, DISC_NAMES };
export const MAX_LEVEL = 4;
export const LEVEL_NAMES = { 1: 'Undergraduate I', 2: 'Undergraduate II', 3: 'Advanced', 4: 'Competition' };
const REVISIT_EVERY = 4, REVISIT_AFTER_DAYS = 3;

export function ensure() {
  const L = (S.levels.challenge ||= { disc: {}, log: [] });
  L.disc ||= {}; L.log ||= [];
  for (const d of DISCIPLINES) L.disc[d] ||= { level: 1, up: 0, down: 0 };
  S.challenge ||= { history: [], struggles: [] };
  S.challenge.history ||= []; S.challenge.struggles ||= [];
  return L;
}
export const overallLevel = () => { const L = ensure(); return DISCIPLINES.reduce((n, d) => n + L.disc[d].level, 0) / DISCIPLINES.length; };
export const byId = (id) => PROBLEMS.find((p) => p.id === id);

// Chooses the day's problem. Disciplines rotate (least recently practised first); every few challenges an
// earlier difficulty is revisited through a fresh problem on the same concept where one exists.
export function pick(seed, exclude = []) {
  const L = ensure(), H = S.challenge.history, R = rng(`challenge:${seed}:${exclude.length}`), day = today();
  const lastSeen = {}; H.forEach((h, i) => { lastSeen[h.id] = i; });
  const fresh = (p) => !(p.id in lastSeen) && !exclude.includes(p.id);

  const due = S.challenge.struggles.filter((s) => s.day <= addDays(day, -REVISIT_AFTER_DAYS));
  if (due.length && H.length % REVISIT_EVERY === REVISIT_EVERY - 1) {
    const s = due[0];
    const sameConcept = PROBLEMS.filter((p) => fresh(p) && p.concept === s.concept && p.id !== s.id);
    const again = byId(s.id);
    const chosen = sameConcept.length ? R.pick(sameConcept) : again && !exclude.includes(s.id) && s.day <= addDays(day, -14) ? again : null;
    if (chosen) return { problem: chosen, revisit: true };
  }

  const lastDisc = {}; H.forEach((h, i) => { lastDisc[h.d] = i; });
  const order = R.shuffle(DISCIPLINES).sort((a, b) => (lastDisc[a] ?? -1) - (lastDisc[b] ?? -1));
  for (const d of order) {
    const lvl = L.disc[d].level, pool = PROBLEMS.filter((p) => p.d === d && fresh(p));
    if (!pool.length) continue;
    const cost = (p) => (p.level <= lvl ? lvl - p.level : (p.level - lvl) * 1.5);
    const best = Math.min(...pool.map(cost));
    return { problem: R.pick(pool.filter((p) => cost(p) === best)), revisit: false };
  }
  // every problem has been seen: return to the least recently attempted one in the due discipline
  const d = order[0], pool = PROBLEMS.filter((p) => p.d === d && !exclude.includes(p.id)).sort((a, b) => lastSeen[a.id] - lastSeen[b.id]);
  return { problem: pool[0] || PROBLEMS[0], revisit: true };
}

// Grades a submission. Returns { correct, credit 0..1, note, parsed?, hits? }.
export function grade(problem, answerText, reasoning = '') {
  const a = problem.answer, given = String(answerText || '').trim();
  if (a.kind === 'proof') {
    const hits = detectRubric(reasoning, a.rubric), credit = hits.filter(Boolean).length / hits.length;
    return { correct: credit >= 0.75, credit, hits, note: 'Proofs are assessed against the steps of a model argument.' };
  }
  if (!given) return { correct: false, credit: 0, note: 'No answer was submitted.' };
  if (a.kind === 'text') {
    const ok = answerMatches(given, a.accept) || a.accept.some((x) => new RegExp(`(^|[^a-z])${x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`, 'i').test(given));
    return { correct: ok, credit: ok ? 1 : 0, note: ok ? 'Your answer matches.' : 'Your answer does not match.' };
  }
  if (a.kind === 'set') {
    const parts = splitList(given).map((x) => tryEvaluate(x));
    if (parts.some((x) => !x.ok)) return { correct: false, credit: 0, note: 'Part of your answer could not be read as a number.' };
    const left = a.values.slice(); let ok = parts.length === left.length;
    for (const x of parts) { const i = left.findIndex((v) => close(x.value, v, a.tol)); if (i < 0) ok = false; else left.splice(i, 1); }
    return { correct: ok, credit: ok ? 1 : 0, parsed: parts.map((x) => x.value), note: ok ? 'All values match.' : 'The list of values does not match.' };
  }
  const r = tryEvaluate(given);
  if (!r.ok) return { correct: false, credit: 0, unreadable: true, note: `Your answer could not be read as a number (${r.error}).` };
  const ok = close(r.value, a.value, a.tol);
  return { correct: ok, credit: ok ? 1 : 0, parsed: r.value, note: ok ? 'Your value matches.' : 'Your value does not match.' };
}

export function scoreOf({ correct, credit, hints, proof }) {
  if (proof) return Math.round(credit * 100 * (1 - 0.1 * hints));
  return correct ? Math.max(40, 100 - 15 * hints) : 0;
}

// Records one attempt and adapts the discipline's level. Promotion needs two consecutive solves with at most
// one hint; two consecutive misses ease the level. Misses and heavily hinted solves are queued for revisiting.
export function recordOutcome(problem, { correct, credit, hints, secs, revisit = false, adaptive = true }) {
  const L = ensure(), D = L.disc[problem.d], day = today(), proof = problem.answer.kind === 'proof';
  const score = scoreOf({ correct, credit, hints, proof });
  S.challenge.history.push({ id: problem.id, d: problem.d, concept: problem.concept, level: problem.level, day, ok: correct ? 1 : 0, hints, secs: Math.round(secs), score, revisit: revisit ? 1 : 0 });
  let change = 0;
  if (adaptive) {
    if (correct && hints <= 1) { D.up++; D.down = 0; } else if (!correct) { D.down++; D.up = 0; } else { D.up = 0; D.down = 0; }
    if (D.up >= 2 && D.level < MAX_LEVEL) { D.level++; D.up = 0; change = 1; }
    else if (D.down >= 2 && D.level > 1) { D.level--; D.down = 0; change = -1; }
  }
  const struggled = !correct || hints >= 2;
  S.challenge.struggles = S.challenge.struggles.filter((s) => !(correct && hints <= 1 && (s.concept === problem.concept || s.id === problem.id)) && s.id !== problem.id);
  if (struggled) S.challenge.struggles.push({ id: problem.id, d: problem.d, concept: problem.concept, day });
  return { score, change, level: D.level, struggled };
}

// Deterministic evaluation of written reasoning. No answer-matching shortcuts: the score reflects
// which reasoning steps the response covers (rubric), how it is structured, and — where a problem
// has a verifiable answer — how close the conclusion is.
import { answerMatches } from './util.js';

const CONNECTIVES = ['because', 'therefore', 'thus', 'hence', 'so ', 'since', 'assum', 'suppose', 'if ', 'then', 'implies', 'however', 'but ', 'although',
  'which means', 'it follows', 'given', 'on the other hand', 'for example', 'e.g', 'roughly', 'about', 'approximately', 'estimate', '≈', '~'];

export function detectRubric(text, rubric) {
  const t = ` ${text.toLowerCase()} `;
  return rubric.map((pt) => pt.keys.some((k) => k.length >= 3 && t.includes(k.toLowerCase())));
}

export function structure(text) {
  const t = ` ${text.toLowerCase()} `;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const sentences = text.split(/[.!?\n]+/).filter((x) => x.trim().split(/\s+/).length >= 3).length;
  const links = CONNECTIVES.filter((c) => t.includes(c)).length;
  const numbers = (text.match(/\d[\d,.]*/g) || []).length;
  return { words, sentences, links, numbers };
}

export function parseNumber(str) {
  if (str == null) return null;
  let t = String(str).toLowerCase().replace(/[,$\s]/g, '').replace(/×10\^?|x10\^?|\*10\^/g, 'e');
  const frac = t.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (frac) return +frac[1] / +frac[2];
  const m = t.match(/^(-?\d*\.?\d+(?:e-?\d+)?)(%|k|thousand|m|mm|million|b|bn|billion|t|trillion)?/);
  if (!m) return null;
  const mult = { '%': 0.01, k: 1e3, thousand: 1e3, m: 1e6, mm: 1e6, million: 1e6, b: 1e9, bn: 1e9, billion: 1e9, t: 1e12, trillion: 1e12 }[m[2]] || 1;
  const v = parseFloat(m[1]) * mult;
  return isFinite(v) ? v : null;
}

// Returns credit 0..1 (or null when the problem has no checkable answer) plus a human-readable note.
export function gradeAnswer(problem, given) {
  const a = problem.answer;
  if (!a) return { credit: null, note: 'Open question — there is no single correct answer.' };
  if (given == null || !String(given).trim()) return { credit: 0, note: 'No final answer given.' };
  if (a.kind === 'text') {
    const ok = answerMatches(given, a.accept) || a.accept.some((x) => String(given).toLowerCase().includes(x.toLowerCase()));
    return { credit: ok ? 1 : 0, note: ok ? 'Conclusion matches.' : `Expected: ${a.accept[0]}.` };
  }
  const v = parseNumber(given);
  if (v == null) return { credit: 0, note: 'Could not read a number from your answer.' };
  if (problem.type === 'fermi') {
    if (v <= 0) return { credit: 0, note: 'Estimate must be positive.' };
    const off = Math.abs(Math.log10(v / a.value));
    const credit = off <= 0.5 ? 1 : off <= 1 ? 0.6 : off <= 1.5 ? 0.25 : 0;
    const note = off <= 0.5 ? 'Within a factor of ~3 of the reference estimate.' : off <= 1 ? 'Within one order of magnitude.' : `Off by about ${off.toFixed(1)} orders of magnitude.`;
    return { credit, note, off };
  }
  let ok = Math.abs(v - a.value) <= (a.tol ?? 1e-9);
  if (!ok && a.value > 0 && a.value <= 1 && Math.abs(v / 100 - a.value) <= (a.tol ?? 1e-9) && /%/.test(String(given))) ok = true;
  return { credit: ok ? 1 : 0, note: ok ? 'Conclusion is correct.' : 'Conclusion does not match.' };
}

// hits: boolean[] per rubric point (auto-detected, then optionally corrected by the user).
export function score(problem, text, hits, answerCredit) {
  const st = structure(text);
  const rubric = hits.filter(Boolean).length / hits.length;
  const struct = Math.min(1, (Math.min(st.sentences, 3) / 3) * 0.4 + (Math.min(st.links, 3) / 3) * 0.4 + (Math.min(st.words, 40) / 40) * 0.2);
  const total = answerCredit == null ? rubric * 0.8 + struct * 0.2 : rubric * 0.6 + answerCredit * 0.25 + struct * 0.15;
  return { score: Math.round(total * 100), rubric, struct, st };
}

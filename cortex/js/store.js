// Persistent local state. Everything the app knows lives in one JSON document in localStorage.
import { today } from './lib/util.js';

const KEY = 'cortex.v1';
export const EXERCISES = ['sudoku', 'crossword', 'math', 'chess', 'recall', 'thinking', 'challenge'];
export const META = {
  sudoku: { name: 'Sudoku', focus: 'Logical reasoning, pattern recognition', domain: 'Logical Reasoning', mins: 7 },
  crossword: { name: 'Crossword', focus: 'Verbal intelligence, memory retrieval', domain: 'Verbal Reasoning', mins: 5 },
  math: { name: 'Mental Mathematics', focus: 'Numerical fluency, estimation, problem solving', domain: 'Numerical Fluency', mins: 5 },
  chess: { name: 'Chess Puzzles', focus: 'Strategic thinking, visualization', domain: 'Strategic Thinking', mins: 5 },
  recall: { name: 'Active Recall', focus: 'Long-term memory, knowledge retention', domain: 'Memory Retention', mins: 4 },
  thinking: { name: 'Critical Thinking', focus: 'Analysis, logic, and structured reasoning', domain: 'Critical Thinking', mins: 4 },
  challenge: { name: 'Mathematical Challenge', focus: 'Deep problem solving, abstraction, proof', domain: 'Mathematical Reasoning', mins: 15 },
};

const fresh = () => ({
  v: 1,
  created: today(),
  settings: {
    durations: Object.fromEntries(EXERCISES.map((e) => [e, META[e].mins])),
    theme: 'system',
    reminder: { on: false, time: '07:00', lastShown: null },
  },
  levels: {
    sudoku: { level: 2, up: 0, down: 0, log: [] },
    crossword: { level: 1, up: 0, down: 0, log: [] },
    thinking: { level: 1, up: 0, down: 0, log: [] },
    math: { cats: {}, log: [] },
    chess: { rating: 1000, played: 0, log: [] },
    recall: { newPerDay: 2, log: [] },
    challenge: { disc: {}, log: [] },
  },
  results: [],
  sessions: {},
  recall: { cards: {}, custom: [] },
  chess: { seen: [] },
  thinking: { seen: {} },
  challenge: { history: [], struggles: [] },
  crossword: { vocab: {}, used: [] },
  unfinished: {},
});

function merge(base, data) {
  for (const k of Object.keys(base)) {
    if (data[k] === undefined) continue;
    if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && data[k] && typeof data[k] === 'object' && !Array.isArray(data[k])) {
      base[k] = { ...merge(base[k], data[k]), ...Object.fromEntries(Object.entries(data[k]).filter(([kk]) => !(kk in base[k]))) };
    } else base[k] = data[k];
  }
  return base;
}

export let S = fresh();
const listeners = new Set();
let timer = null;

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) S = merge(fresh(), JSON.parse(raw));
  } catch (e) { console.warn('Cortex: could not read saved data', e); }
  return S;
}
export function saveNow() {
  clearTimeout(timer); timer = null;
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.warn('Cortex: could not save', e); }
}
export function save() { if (!timer) timer = setTimeout(saveNow, 250); }
export function changed() { save(); listeners.forEach((f) => f()); }
export const subscribe = (f) => { listeners.add(f); return () => listeners.delete(f); };

export function exportJSON() { return JSON.stringify({ app: 'cortex', exported: new Date().toISOString(), data: S }, null, 2); }
export function importJSON(text) {
  const obj = JSON.parse(text);
  const data = obj && obj.app === 'cortex' ? obj.data : obj;
  if (!data || !Array.isArray(data.results) || !data.settings) throw new Error('This file is not a Cortex export.');
  S = merge(fresh(), data);
  saveNow(); listeners.forEach((f) => f());
}
export function resetAll() { S = fresh(); saveNow(); listeners.forEach((f) => f()); }

export function exportCSV() {
  const cols = ['day', 'time', 'exercise', 'mode', 'seconds', 'level', 'score', 'accuracy', 'items', 'correct', 'avg_response_s', 'summary'];
  const esc = (v) => (v == null ? '' : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v);
  const rows = S.results.map((r) => [r.day, new Date(r.ts).toISOString(), r.ex, r.mode, Math.round(r.secs), r.level, r.score, r.accuracy == null ? '' : r.accuracy.toFixed(3),
    r.items, r.correct, r.avgMs == null ? '' : (r.avgMs / 1000).toFixed(2), r.summary].map(esc).join(','));
  return [cols.join(','), ...rows].join('\n');
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', saveNow);
  document.addEventListener('visibilitychange', () => { if (document.hidden) saveNow(); });
}

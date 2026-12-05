// Training mode: a distraction-free runner that times each exercise, moves through the daily
// sequence automatically, and persists everything so an interrupted session resumes where it stopped.
import { h, put, clear, today, fmtClock } from './lib/util.js';
import { icon } from './lib/charts.js';
import { S, EXERCISES, META, changed, save, saveNow } from './store.js';
import { adapt, applyLayoff, currentLevel, levelLabel, MAX } from './lib/difficulty.js';
import * as sudoku from './ex/sudoku.js';
import * as crossword from './ex/crossword.js';
import * as math from './ex/math.js';
import * as chess from './ex/chess.js';
import * as recall from './ex/recall.js';
import * as thinking from './ex/thinking.js';
import * as challenge from './ex/challenge.js';
import { DailySummary } from './summary.js';

const MODULES = { sudoku, crossword, math, chess, recall, thinking, challenge };
const AUTO_ADVANCE = 8;
let active = null;

export function ensureToday() {
  const day = today();
  if (!S.sessions[day]) {
    for (const ex of Object.keys(MAX)) applyLayoff(ex, day);
    S.sessions[day] = {
      day, startedAt: null, finishedAt: null, idx: 0,
      steps: EXERCISES.map((ex) => ({ ex, status: 'pending', elapsed: 0, allotted: Math.round(S.settings.durations[ex] * 60), level: ex in MAX ? S.levels[ex].level : null, seed: `${day}:${ex}`, saved: null })),
    };
    save();
  }
  // a session created before a new exercise existed gains the missing step, unless it is already closed
  const s = S.sessions[day];
  if (!s.finishedAt) for (const ex of EXERCISES) if (!s.steps.some((x) => x.ex === ex)) s.steps.push({ ex, status: 'pending', elapsed: 0, allotted: Math.round(S.settings.durations[ex] * 60), level: ex in MAX ? S.levels[ex].level : null, seed: `${day}:${ex}`, saved: null });
  return s;
}
// Durations can be changed until an exercise has been started.
export function syncDurations() {
  const s = S.sessions[today()];
  if (s) for (const st of s.steps) if (st.status === 'pending' && !st.elapsed) st.allotted = Math.round(S.settings.durations[st.ex] * 60);
}
export const sessionProgress = (s = ensureToday()) => ({
  done: s.steps.filter((x) => x.status === 'done' || x.status === 'skipped').length, total: s.steps.length,
  remaining: s.steps.filter((x) => x.status === 'pending' || x.status === 'active').reduce((n, x) => n + Math.max(0, x.allotted - x.elapsed), 0),
  started: s.steps.some((x) => x.elapsed > 0 || x.status !== 'pending'), finished: !!s.finishedAt,
});

export function startDaily(startIdx = null) {
  const s = ensureToday();
  if (s.finishedAt) return;
  if (startIdx != null && ['pending', 'active'].includes(s.steps[startIdx].status)) s.idx = startIdx;
  else { const i = s.steps.findIndex((x) => x.status === 'pending' || x.status === 'active'); if (i < 0) { s.finishedAt = Date.now(); changed(); return; } s.idx = i; }
  s.startedAt ||= Date.now();
  open({ kind: 'daily', session: s });
}
export function startPractice(ex, { level = null, resume = false } = {}) {
  const u = resume ? S.unfinished[ex] : null;
  const step = { ex, status: 'pending', elapsed: u ? u.elapsed || 0 : 0, allotted: null, level: u ? u.level : level ?? (ex in MAX ? S.levels[ex].level : null), seed: u ? u.seed : `practice:${Date.now()}`, saved: u ? u.saved : null, manual: level != null };
  open({ kind: 'practice', session: { steps: [step], idx: 0 } });
}
export const isTraining = () => !!active;

function open(run) {
  if (active) return;
  const root = h('div', { class: 'trainer', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Training session' });
  const title = h('div', { class: 'tr-title' }), dots = h('div', { class: 'tr-dots', 'aria-hidden': 'true' }), clock = h('div', { class: 'tr-clock', role: 'timer' });
  const pauseBtn = h('button', { class: 'btn quiet', onclick: () => setPaused(!paused) }, 'Pause');
  const extendBtn = h('button', { class: 'btn quiet', title: 'Add one minute to this exercise', onclick: () => { step().allotted += 60; tick(0); save(); } }, '+1 min');
  const skipBtn = h('button', { class: 'btn quiet', onclick: () => finalize('skip') }, run.kind === 'daily' ? 'Skip' : 'Finish');
  const exitBtn = h('button', { class: 'btn quiet', onclick: exit, title: 'Leave training; your progress is kept' }, 'Exit');
  const stage = h('main', { class: 'tr-stage' }), veil = h('div', { class: 'tr-veil', hidden: true });
  const bar = h('div', { class: 'tr-bar' }, h('i'));
  root.append(h('header', { class: 'tr-head' }, h('div', { class: 'tr-left' }, title, dots), clock, h('div', { class: 'tr-actions' }, pauseBtn, run.kind === 'daily' ? extendBtn : null, skipBtn, exitBtn)), bar, stage, veil);
  document.body.append(root); document.body.classList.add('training');

  let inst = null, paused = false, between = false, reviewing = false, lastT = performance.now(), auto = null;
  const s = run.session, step = () => s.steps[s.idx];
  const loop = setInterval(() => { const now = performance.now(), dt = (now - lastT) / 1000; lastT = now; if (!paused && !between && inst) tick(Math.min(dt, 1.5)); }, 200);
  const onVis = () => { if (document.hidden && inst && !between) setPaused(true); };
  const onKey = (e) => { if (e.key === 'Escape' && inst && !between) { e.preventDefault(); setPaused(!paused); } };
  document.addEventListener('visibilitychange', onVis); document.addEventListener('keydown', onKey);
  active = { close };

  function tick(dt) {
    const st = step(); st.elapsed += dt;
    if (run.kind === 'daily') {
      const left = st.allotted - st.elapsed;
      clock.textContent = fmtClock(Math.ceil(Math.max(0, left))); clock.classList.toggle('low', left <= 30);
      bar.firstChild.style.width = `${Math.min(100, (st.elapsed / st.allotted) * 100)}%`;
      if (left <= 0) timeUp();
    } else clock.textContent = fmtClock(st.elapsed);
    if (Math.floor(st.elapsed) % 5 === 0 && dt) persist();
  }
  function persist() { const st = step(); if (inst) st.saved = inst.snapshot(); save(); }
  function setPaused(p) {
    paused = p; inst && inst.setPaused && inst.setPaused(p); lastT = performance.now();
    pauseBtn.textContent = p ? 'Resume' : 'Pause'; root.classList.toggle('paused', p);
    clear(veil); veil.hidden = !p;
    if (p) { const b = h('button', { class: 'btn', onclick: () => setPaused(false) }, 'Resume'); veil.append(h('div', { class: 'tr-card' }, h('h2', null, 'Paused'), h('p', null, 'The clock is stopped and your work is saved.'), b)); b.focus(); persist(); }
    else inst && inst.focus();
  }
  function mount() {
    const st = step(), m = META[st.ex];
    between = false; reviewing = false; skipBtn.textContent = run.kind === 'daily' ? 'Skip' : 'Finish'; st.status = 'active'; lastT = performance.now();
    title.textContent = run.kind === 'daily' ? m.name : `${m.name} · practice`;
    clear(dots); if (run.kind === 'daily') s.steps.forEach((x, i) => dots.append(h('i', { class: i === s.idx ? 'cur' : x.status === 'done' ? 'done' : x.status === 'skipped' ? 'skip' : '' })));
    [pauseBtn, extendBtn, skipBtn].forEach((b) => (b.disabled = false));
    inst = MODULES[st.ex].create({
      mode: run.kind, seed: st.seed, level: st.level, saved: st.saved, adaptive: !st.manual,
      elapsed: () => st.elapsed, onChange: () => { st.saved = inst ? inst.snapshot() : st.saved; save(); },
      onComplete: () => setTimeout(() => inst && (!between || reviewing) && finalize(reviewing ? 'time' : 'complete'), reviewing ? 0 : 700),
    });
    put(stage, inst.el); window.__cortexInst = inst; tick(0); inst.focus(); save();
  }
  function record(reason) {
    const st = step(), res = inst.result(st.elapsed);
    let note = null, result = null;
    if (res) {
      result = { id: Date.now(), ex: st.ex, day: today(), ts: Date.now(), mode: run.kind, secs: Math.round(st.elapsed), ...res };
      S.results.push(result); note = adapt(result, !st.manual);
    }
    if (inst.unfinished && inst.unfinished()) S.unfinished[st.ex] = { seed: st.seed, level: st.level, saved: inst.snapshot(), day: today(), elapsed: 0 };
    else if (S.unfinished[st.ex] && S.unfinished[st.ex].seed === st.seed) delete S.unfinished[st.ex];
    st.status = res ? 'done' : 'skipped'; st.saved = null; st.resultId = result && result.id; st.reason = reason;
    inst.destroy(); inst = null;
    return { result, note };
  }
  function interstitial(node) { between = true; [pauseBtn, extendBtn, skipBtn].forEach((b) => (b.disabled = true)); put(stage, node); node.querySelector('.btn')?.focus(); }
  function timeUp() {
    // Time is up: hold the work on screen-state, offer an extension, otherwise move on automatically.
    between = true; const st = step(), m = META[st.ex];
    if (inst.timeUp && inst.timeUp()) {   // the exercise shows its own review (e.g. the worked solution) before moving on
      reviewing = true; clock.textContent = 'Time'; persist();
      pauseBtn.disabled = extendBtn.disabled = true; skipBtn.textContent = 'Continue'; skipBtn.disabled = false; return;
    }
    let left = AUTO_ADVANCE;
    const count = h('span', null, left), go = h('button', { class: 'btn', onclick: () => { clearInterval(auto); finalize('time'); } }, 'Continue');
    const more = h('button', { class: 'btn quiet', onclick: () => { clearInterval(auto); st.allotted = st.elapsed + 120; clear(veil); veil.hidden = true; between = false; lastT = performance.now(); inst.focus(); } }, 'Extend by 2 minutes');
    put(veil, h('div', { class: 'tr-card' }, h('p', { class: 'eyebrow' }, m.name), h('h2', null, 'Time'), h('p', null, 'Moving on in ', count, ' s. Unfinished work is kept.'), h('div', { class: 'row' }, go, more)));
    veil.hidden = false; go.focus();
    auto = setInterval(() => { if (document.hidden) return; count.textContent = --left; if (left <= 0) { clearInterval(auto); finalize('time'); } }, 1000);
  }
  function finalize(reason) {
    if (!inst) return;
    clearInterval(auto); clear(veil); veil.hidden = true; paused = false; root.classList.remove('paused'); pauseBtn.textContent = 'Pause';
    const st = step(), m = META[st.ex], { result, note } = record(reason);
    changed(); saveNow();
    const lines = h('div', { class: 'tr-result' });
    if (result) {
      lines.append(h('div', { class: 'big' }, result.score, h('small', null, '%')), h('p', null, result.summary),
        note ? h('p', { class: 'note' }, note === 'up' ? `Proficiency demonstrated — ${m.name} moves to ${levelLabel(st.ex)}.` : `${m.name} eases to ${levelLabel(st.ex)} to stay productive.`) : null,
        S.unfinished[st.ex] && S.unfinished[st.ex].seed === st.seed ? h('p', { class: 'note' }, 'This puzzle is saved — finish it any time from Practice.') : null);
    } else lines.append(h('p', null, 'Skipped — nothing recorded.'));
    if (run.kind === 'practice') {
      const again = h('button', { class: 'btn', onclick: () => { s.steps[0] = { ...st, status: 'pending', elapsed: 0, saved: null, seed: `practice:${Date.now()}`, level: st.manual ? st.level : (st.ex in MAX ? S.levels[st.ex].level : null) }; mount(); } }, 'Go again');
      return interstitial(h('div', { class: 'tr-card' }, h('p', { class: 'eyebrow' }, `${m.name} · practice`), h('h2', null, reason === 'complete' ? 'Complete' : 'Finished'), lines, h('div', { class: 'row' }, again, h('button', { class: 'btn quiet', onclick: close }, 'Close'))));
    }
    const nextIdx = s.steps.findIndex((x, i) => i > s.idx && x.status === 'pending'), wrap = nextIdx < 0 ? s.steps.findIndex((x) => x.status === 'pending') : nextIdx;
    if (wrap < 0) { s.finishedAt = Date.now(); changed(); saveNow(); return summary(); }
    const nx = s.steps[wrap], nm = META[nx.ex];
    let left = AUTO_ADVANCE;
    const count = h('span', null, left);
    const go = () => { clearInterval(auto); s.idx = wrap; mount(); };
    const btn = h('button', { class: 'btn', onclick: go }, 'Continue');
    interstitial(h('div', { class: 'tr-card' }, h('p', { class: 'eyebrow' }, m.name), h('h2', null, reason === 'complete' ? 'Complete' : reason === 'time' ? 'Time' : 'Moving on'), lines,
      h('div', { class: 'tr-next' }, h('span', null, 'Next'), h('b', null, nm.name), h('span', null, `${Math.round(nx.allotted / 60)} min · ${nm.focus}`)),
      h('div', { class: 'row' }, btn, h('span', { class: 'hint' }, 'Starting in ', count, ' s'))));
    title.textContent = 'Daily session'; clock.textContent = '';
    auto = setInterval(() => { if (document.hidden) return; count.textContent = --left; if (left <= 0) go(); }, 1000);
  }
  function summary() {
    title.textContent = 'Daily session'; clock.textContent = ''; clear(dots); bar.firstChild.style.width = '100%';
    interstitial(h('div', { class: 'tr-card wide' }, h('p', { class: 'eyebrow' }, 'Session complete'), h('h2', null, 'Today’s cognitive performance'),
      DailySummary(today()), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: close }, 'Return to dashboard'))));
  }
  function exit() {
    clearInterval(auto);
    if (inst) { const st = step(); st.saved = inst.snapshot(); if (run.kind === 'practice') { const r = record('exit'); void r; changed(); } inst && inst.destroy(); inst = null; }
    close();
  }
  function close() {
    clearInterval(loop); clearInterval(auto); document.removeEventListener('visibilitychange', onVis); document.removeEventListener('keydown', onKey);
    root.remove(); document.body.classList.remove('training'); active = null; changed(); saveNow();
  }
  mount();
}

import { h, clear, rng } from '../lib/util.js';
import { S } from '../store.js';
import * as M from '../lib/mathgen.js';

export function create(ctx) {
  const m = M.ensureState(S.levels.math);
  const st = ctx.saved || { n: 0, correct: 0, run: 0, bestRun: 0, ms: 0, cats: {}, retry: [], last: null };
  let prob = null, startedAt = 0, locked = false, paused = false, pausedAt = 0, timer = null;

  const catEl = h('p', { class: 'eyebrow' }), text = h('div', { class: 'math-problem', 'aria-live': 'polite' });
  const input = h('input', { class: 'math-input', type: 'text', inputmode: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, 'aria-label': 'Your answer' });
  const hint = h('p', { class: 'hint' }), fb = h('div', { class: 'math-feedback', 'aria-live': 'assertive' }), status = h('div', { class: 'ex-stats' });
  const form = h('form', { class: 'math-form', onsubmit: (e) => { e.preventDefault(); submit(); } }, input, h('button', { class: 'btn', type: 'submit' }, 'Enter'));
  const el = h('div', { class: 'ex ex-math' }, h('div', { class: 'ex-head' }, catEl, status), h('div', { class: 'math-stage' }, text, form, hint, fb));

  function next() {
    locked = false; clearTimeout(timer);
    const R = rng(`${ctx.seed}:math:${st.n}:${st.retry.length}`);
    let cat, level;
    const due = st.retry.findIndex((r) => r.at <= st.n);
    if (due >= 0) { ({ cat, level } = st.retry.splice(due, 1)[0]); }   // a missed problem type returns a few items later
    else { cat = M.pickCategory(R, m, st.last); level = m.cats[cat].level; }
    prob = M.makeProblem(R, cat, level); st.last = cat;
    catEl.textContent = `${M.CAT_NAMES[cat]} · level ${prob.level}`;
    text.textContent = prob.text; hint.textContent = prob.hint ? `Answer ${prob.hint.startsWith('x') ? 'with the value of x' : prob.hint.startsWith('within') ? prob.hint : 'as a ' + prob.hint}` : ' ';
    if (prob.hint && prob.hint.startsWith('use')) hint.textContent = prob.hint[0].toUpperCase() + prob.hint.slice(1);
    input.value = ''; input.disabled = false; clear(fb); fb.className = 'math-feedback';
    startedAt = performance.now(); input.focus({ preventScroll: true }); paint();
  }
  function submit() {
    if (paused) return;
    if (locked) return next();
    const res = M.check(prob, input.value);
    if (!res.valid) { fb.className = 'math-feedback note'; fb.textContent = input.value.trim() ? 'Enter a number, decimal or fraction.' : ''; return; }
    const ms = performance.now() - startedAt; locked = true; input.disabled = true;
    st.n++; st.ms += ms; if (res.ok) st.correct++;
    st.run = res.ok ? st.run + 1 : 0; st.bestRun = Math.max(st.bestRun, st.run);
    const c = (st.cats[prob.cat] ||= [0, 0]); c[0]++; if (res.ok) c[1]++;
    const out = ctx.adaptive ? M.applyOutcome(m, prob.cat, res.ok, ms / 1000) : {};
    if (!res.ok) st.retry.push({ cat: prob.cat, level: prob.level, at: st.n + 3 });
    fb.className = 'math-feedback ' + (res.ok ? 'ok' : 'bad');
    clear(fb).append(res.ok ? h('span', null, prob.est ? `Close enough — exact value ${prob.show.replace('≈ ', '')}` : 'Correct') : h('span', null, 'Answer: ', h('b', null, prob.show + (prob.unit || ''))),
      out.unlocked ? h('em', null, ` · New topic unlocked: ${M.CAT_NAMES[out.unlocked]}`) : out.change ? h('em', null, out.change > 0 ? ` · ${M.CAT_NAMES[prob.cat]} moves up to level ${m.cats[prob.cat].level}` : ` · ${M.CAT_NAMES[prob.cat]} eases to level ${m.cats[prob.cat].level}`) : null);
    paint(); ctx.onChange();
    timer = setTimeout(next, res.ok ? 650 : 2200);
    el.focus();
  }
  function paint() {
    clear(status).append(h('span', null, h('b', null, `${st.correct}/${st.n}`), ' correct'), h('span', null, h('b', null, st.run), ' in a row'),
      h('span', null, h('b', null, st.n ? (st.ms / st.n / 1000).toFixed(1) + 's' : '—'), ' avg'));
  }
  el.tabIndex = -1;
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && locked && e.target !== input) { e.preventDefault(); next(); } });
  next();

  return {
    el,
    focus: () => input.focus({ preventScroll: true }),
    setPaused(p) { if (p && !paused) pausedAt = performance.now(); if (!p && paused) startedAt += performance.now() - pausedAt; paused = p; },
    snapshot: () => st,
    unfinished: () => false,
    result() {
      clearTimeout(timer);
      if (!st.n) return null;
      const accuracy = st.correct / st.n;
      return {
        level: +M.overallLevel(m).toFixed(2), items: st.n, correct: st.correct, accuracy, completed: true, score: Math.round(accuracy * 100), avgMs: st.ms / st.n,
        proficient: accuracy >= 0.85 && st.n >= 8, struggled: accuracy < 0.5,
        summary: `${st.correct} of ${st.n} correct, ${(st.ms / st.n / 1000).toFixed(1)}s average`,
        detail: { bestRun: st.bestRun, cats: st.cats },
      };
    },
    destroy() { clearTimeout(timer); },
    _debug: () => ({ prob, locked }),
  };
}

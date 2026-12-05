import { h, clear, rng, today } from '../lib/util.js';
import { S } from '../store.js';
import { PROBLEMS } from '../data/thinking.js';
import * as RZ from '../lib/reasoning.js';

export const TYPE_NAMES = { fermi: 'Fermi estimation', logic: 'Logical deduction', probability: 'Probability & statistics', thought: 'Thought experiment', fallacy: 'Flawed argument' };
const MIN_WORDS = 20;

// Unseen problems first, at or just below the current level, rotating through the five problem types.
export function pickProblem(R, level, exclude = []) {
  const seen = S.thinking.seen;
  const lastType = Object.entries(seen).sort((a, b) => (a[1] < b[1] ? 1 : -1)).slice(0, 2).map(([id]) => PROBLEMS.find((p) => p.id === id)?.type);
  const rank = (p) => (seen[p.id] ? 100 + Object.values(seen).filter((d) => d > seen[p.id]).length * -0.01 + (seen[p.id] > '0' ? 1 : 0) : 0) + Math.abs(p.level - level) * 10 + (p.level > level ? 15 : 0) + (lastType.includes(p.type) ? 4 : 0) + (exclude.includes(p.id) ? 1000 : 0) + R.next();
  const unseen = PROBLEMS.filter((p) => !seen[p.id]);
  const pool = unseen.length ? PROBLEMS : PROBLEMS.slice().sort((a, b) => (seen[a.id] < seen[b.id] ? -1 : 1)).slice(0, 20);  // once exhausted, the least recently seen return
  return pool.map((p) => [rank(p), p]).sort((a, b) => a[0] - b[0])[0][1];
}

export function create(ctx) {
  const st = ctx.saved || { scores: [], credits: [], ms: 0, done: [], draft: null };
  let prob = null, startedAt = 0, paused = false, pausedAt = 0, phase = 'write', ta = null, ans = null;
  const body = h('div', { class: 'think-stage' }), status = h('div', { class: 'ex-stats' }), eyebrow = h('p', { class: 'eyebrow' });
  const el = h('div', { class: 'ex ex-thinking' }, h('div', { class: 'ex-head' }, eyebrow, status), body);

  function load() {
    prob = st.draft ? PROBLEMS.find((p) => p.id === st.draft.id) : null;
    if (!prob) { prob = pickProblem(rng(`${ctx.seed}:think:${st.done.length}`), ctx.level, st.done); st.draft = { id: prob.id, text: '', answer: '' }; }
    phase = 'write';
    eyebrow.textContent = `${TYPE_NAMES[prob.type]} · level ${prob.level}`;
    const count = h('span', { class: 'hint' });
    ta = h('textarea', { class: 'think-text', rows: 7, placeholder: 'Write out your reasoning step by step before you see the explanation…', 'aria-label': 'Your reasoning' }, st.draft.text);
    const a = prob.answer, label = !a ? null : prob.type === 'fermi' ? `Your estimate${a.unit ? ` (${a.unit})` : ''}` : prob.type === 'fallacy' ? 'Name the flaw or bias' : 'Your conclusion';
    ans = a ? h('input', { class: 'think-answer', type: 'text', autocomplete: 'off', value: st.draft.answer, 'aria-label': label, placeholder: prob.type === 'fermi' ? 'e.g. 250,000 or 2.5e5' : '' }) : null;
    const submitBtn = h('button', { class: 'btn', onclick: submit }, 'Submit reasoning');
    const upd = () => { const w = ta.value.trim().split(/\s+/).filter(Boolean).length; count.textContent = w < MIN_WORDS ? `${w} of at least ${MIN_WORDS} words` : `${w} words`; submitBtn.disabled = w < MIN_WORDS; st.draft.text = ta.value; if (ans) st.draft.answer = ans.value; ctx.onChange(); };
    ta.addEventListener('input', upd); ans && ans.addEventListener('input', upd);
    clear(body).append(h('article', { class: 'think-card' }, h('h3', null, prob.title), h('p', { class: 'think-prompt' }, prob.prompt), ta,
      h('div', { class: 'think-foot' }, ans ? h('label', { class: 'field' }, h('span', null, label), ans) : h('span'), h('div', { class: 'row' }, count, submitBtn))));
    upd(); startedAt = performance.now(); paintStats();
  }
  function evaluate() {
    const text = st.draft.text, given = st.draft.answer;
    const hits = RZ.detectRubric(text, prob.rubric), g = RZ.gradeAnswer(prob, given);
    return { text, given, hits, g };
  }
  function submit() {
    const { text, given, hits, g } = evaluate(), ms = performance.now() - startedAt;
    phase = 'review';
    const idx = st.scores.length; st.scores.push(0); st.credits.push(g.credit); st.ms += ms; st.done.push(prob.id); S.thinking.seen[prob.id] = today() + ':' + String(Date.now()).slice(-6);
    const scoreEl = h('div', { class: 'think-score' }), list = h('ul', { class: 'rubric' });
    const rescore = () => {
      const r = RZ.score(prob, text, hits, g.credit); st.scores[idx] = r.score;
      clear(scoreEl).append(h('b', null, r.score), h('span', null, 'reasoning score'),
        h('small', null, `${hits.filter(Boolean).length} of ${hits.length} reasoning steps · ${r.st.words} words, ${r.st.sentences} sentence${r.st.sentences === 1 ? '' : 's'}${g.credit != null ? ` · conclusion ${Math.round(g.credit * 100)}%` : ''}`));
      paintStats(); ctx.onChange();
    };
    prob.rubric.forEach((pt, i) => {
      const cb = h('input', { type: 'checkbox', checked: hits[i], onchange: () => { hits[i] = cb.checked; rescore(); } });
      list.append(h('li', null, h('label', null, cb, h('span', null, pt.label))));
    });
    const next = h('button', { class: 'btn', onclick: () => { st.draft = null; load(); } }, 'Next problem');
    clear(body).append(h('article', { class: 'think-card review' }, h('h3', null, prob.title), scoreEl,
      h('div', { class: 'think-cols' },
        h('div', null, h('h4', null, 'Reasoning steps detected'), list, h('p', { class: 'hint' }, 'Detection is automatic and imperfect. Tick or untick each step honestly — the score follows your correction.')),
        h('div', null, h('h4', null, prob.answer ? 'Conclusion' : 'Position'),
          h('p', { class: 'verdict ' + (g.credit == null ? '' : g.credit >= 0.6 ? 'ok' : 'bad') }, g.note),
          prob.answer ? h('p', { class: 'answer' }, prob.type === 'fermi' ? 'Reference estimate: ' : 'Answer: ', h('b', null, prob.answer.kind === 'number' ? `${Number(prob.answer.value).toLocaleString('en-US', { maximumFractionDigits: 4 })}${prob.answer.unit ? ' ' + prob.answer.unit : ''}` : prob.answer.accept[0]), given ? h('span', { class: 'yours' }, ` · you: ${given}`) : null) : null,
          h('h4', null, 'Model reasoning'), h('p', { class: 'explanation' }, prob.explanation))),
      h('details', null, h('summary', null, 'Your response'), h('p', { class: 'yours-text' }, text)), h('div', { class: 'row end' }, next)));
    rescore(); st.draft = { id: null }; next.focus({ preventScroll: true });
  }
  function paintStats() {
    const m = st.scores.length ? Math.round(st.scores.reduce((a, b) => a + b, 0) / st.scores.length) : null;
    clear(status).append(h('span', null, h('b', null, st.scores.length), st.scores.length === 1 ? ' problem' : ' problems'), h('span', null, h('b', null, m == null ? '—' : m), ' avg score'));
  }
  load();

  return {
    el, focus() { (ta && phase === 'write' ? ta : el.querySelector('button.btn'))?.focus({ preventScroll: true }); },
    setPaused(p) { if (p && !paused) pausedAt = performance.now(); if (!p && paused) startedAt += performance.now() - pausedAt; paused = p; },
    snapshot: () => st, unfinished: () => false,
    result() {
      // a sufficiently developed draft is scored as written when time runs out
      if (phase === 'write' && st.draft && st.draft.id && st.draft.text.trim().split(/\s+/).filter(Boolean).length >= MIN_WORDS) {
        const { text, hits, g } = evaluate();
        st.scores.push(RZ.score(prob, text, hits, g.credit).score); st.credits.push(g.credit); st.ms += performance.now() - startedAt; st.done.push(prob.id); S.thinking.seen[prob.id] = today(); st.draft = null;
      }
      if (!st.scores.length) return null;
      const score = Math.round(st.scores.reduce((a, b) => a + b, 0) / st.scores.length), cr = st.credits.filter((c) => c != null);
      return {
        level: ctx.level, items: st.scores.length, correct: cr.filter((c) => c >= 0.6).length, accuracy: cr.length ? cr.reduce((a, b) => a + b, 0) / cr.length : null, completed: true, score, avgMs: st.ms / st.scores.length,
        proficient: score >= 75, struggled: score < 35,
        summary: `${st.scores.length} problem${st.scores.length === 1 ? '' : 's'}, reasoning score ${score}`,
        detail: { problems: st.done.slice(), scores: st.scores.slice() },
      };
    },
    destroy() {},
    _debug: () => ({ prob }),
  };
}

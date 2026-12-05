import { h, clear, rng, today, answerMatches } from '../lib/util.js';
import { S } from '../store.js';
import { CARDS } from '../data/knowledge.js';
import * as srs from '../lib/srs.js';

export const DOMAINS = ['mathematics', 'science', 'history', 'philosophy', 'economics', 'technology'];
export const allCards = () => [...CARDS, ...S.recall.custom];
export const cardById = (id) => allCards().find((c) => c.id === id);

// New concepts rotate across domains so that each receives equal attention over time.
export function nextNewCards(n, exclude = new Set()) {
  const known = S.recall.cards, out = [], pool = allCards().filter((c) => !known[c.id] && !exclude.has(c.id));
  const count = Object.fromEntries(DOMAINS.map((d) => [d, 0]));
  for (const id of Object.keys(known)) { const c = cardById(id); if (c && c.d in count) count[c.d]++; }
  const custom = pool.filter((c) => !DOMAINS.includes(c.d));
  while (out.length < n) {
    if (custom.length) { out.push(custom.shift()); continue; }   // the learner's own concepts come first
    const d = DOMAINS.filter((x) => pool.some((c) => c.d === x && !out.includes(c))).sort((a, b) => count[a] - count[b])[0];
    if (!d) break;
    out.push(pool.find((c) => c.d === d && !out.includes(c))); count[d]++;
  }
  return out;
}

export function create(ctx) {
  const day = today(), R = rng(ctx.seed + ':recall');
  const st = ctx.saved || { n: 0, correct: 0, ms: 0, reviewed: [], introduced: [], checked: [], cram: 0, lapsed: [] };
  let cur = null, startedAt = 0, paused = false, pausedAt = 0, finished = false;

  function nextItem() {
    const cards = S.recall.cards;
    const due = Object.keys(cards).filter((id) => srs.isDue(cards[id], day) && !st.reviewed.includes(id) && cards[id].introduced !== day && cardById(id)).sort((a, b) => (cards[a].due < cards[b].due ? -1 : 1));
    if (due.length) return { kind: 'review', card: cardById(due[0]) };
    const budget = ctx.mode === 'daily' ? S.levels.recall.newPerDay : 2 + Math.floor(st.cram / 6);
    if (st.introduced.length < budget) { const [c] = nextNewCards(1); if (c) return { kind: 'intro', card: c }; }
    const toCheck = st.introduced.filter((id) => !st.checked.includes(id));
    if (toCheck.length) return { kind: 'check', card: cardById(toCheck[0]) };
    if (ctx.mode === 'practice') {     // free review: does not move the schedule
      const pool = Object.keys(cards).filter((id) => cardById(id) && id !== (cur && cur.card.id));
      if (pool.length) return { kind: 'cram', card: cardById(R.pick(pool)) };
    }
    return null;
  }

  const body = h('div', { class: 'recall-stage' }), status = h('div', { class: 'ex-stats' }), eyebrow = h('p', { class: 'eyebrow' });
  const el = h('div', { class: 'ex ex-recall' }, h('div', { class: 'ex-head' }, eyebrow, status), body);

  function show() {
    cur = nextItem(); paintStats();
    if (!cur) { finished = true; eyebrow.textContent = 'Active recall'; clear(body).append(h('div', { class: 'recall-card' }, h('h3', null, 'Nothing more is due today'), h('p', null, 'Every scheduled review is complete. Concepts return at widening intervals as you demonstrate retention.'))); ctx.onComplete(); return; }
    const c = cur.card;
    if (cur.kind === 'intro') {
      eyebrow.textContent = `New concept · ${c.d}`;
      const go = h('button', { class: 'btn', onclick: () => { S.recall.cards[c.id] = srs.newCardState(day); st.introduced.push(c.id); ctx.onChange(); show(); } }, 'I have read this');
      clear(body).append(h('article', { class: 'recall-card' }, h('h3', null, c.t), h('p', { class: 'recall-body' }, c.b), h('p', { class: 'hint' }, 'Read it closely. You will be asked to recall it shortly, then again at increasing intervals.'), go));
      go.focus({ preventScroll: true });
      return;
    }
    const sched = S.recall.cards[c.id];
    eyebrow.textContent = cur.kind === 'review' ? `Review · ${c.d} · last interval ${sched.interval || 0} day${sched.interval === 1 ? '' : 's'}` : cur.kind === 'check' ? `First recall · ${c.d}` : `Free review · ${c.d}`;
    const input = h('input', { class: 'recall-input', type: 'text', autocomplete: 'off', spellcheck: false, 'aria-label': 'Your answer', placeholder: 'Type your answer' });
    const form = h('form', { onsubmit: (e) => { e.preventDefault(); grade(input.value); } }, input, h('button', { class: 'btn', type: 'submit' }, 'Check'));
    clear(body).append(h('article', { class: 'recall-card' }, h('h3', { class: 'recall-q' }, c.q), form, h('button', { class: 'link', onclick: () => grade('') }, 'I don’t remember')));
    startedAt = performance.now(); input.focus({ preventScroll: true });
  }
  function grade(text) {
    const c = cur.card, ms = performance.now() - startedAt;
    let ok = answerMatches(text, c.a);
    const verdict = h('p', { class: 'verdict' }), flip = h('button', { class: 'link' });
    const paintVerdict = () => { verdict.className = 'verdict ' + (ok ? 'ok' : 'bad'); verdict.textContent = ok ? 'Correct' : text.trim() ? 'Not quite' : 'Not recalled'; flip.textContent = ok ? 'Actually, I got it wrong' : 'My answer was right'; };
    flip.onclick = () => { ok = !ok; paintVerdict(); cont.focus(); };
    const cont = h('button', { class: 'btn', onclick: () => commit(ok, ms) }, 'Continue');
    paintVerdict();
    clear(body).append(h('article', { class: 'recall-card' }, h('p', { class: 'recall-q small' }, c.q), verdict,
      text.trim() ? h('p', { class: 'yours' }, 'You wrote: ', h('span', null, text)) : null,
      h('p', { class: 'answer' }, 'Answer: ', h('b', null, c.a[0])), h('p', { class: 'recall-body' }, c.b), h('div', { class: 'row' }, cont, flip)));
    cont.focus({ preventScroll: true });
  }
  function commit(ok, ms) {
    const c = cur.card, sched = S.recall.cards[c.id];
    st.n++; st.ms += ms; if (ok) st.correct++;
    if (cur.kind === 'review') { srs.review(sched, ok, day, ms < 8000); st.reviewed.push(c.id); if (!ok) st.lapsed.push(c.id); }
    else if (cur.kind === 'check') { st.checked.push(c.id); if (!ok) st.lapsed.push(c.id); }
    else { st.cram++; if (!ok && sched) { sched.due = day < sched.due ? srs.newCardState(day).due : sched.due; } }
    ctx.onChange(); show();
  }
  function paintStats() {
    const due = Object.values(S.recall.cards).filter((c) => srs.isDue(c, day) && c.introduced !== day).length - 0;
    clear(status).append(h('span', null, h('b', null, `${st.correct}/${st.n}`), ' recalled'), h('span', null, h('b', null, Math.max(0, due)), ' due'), h('span', null, h('b', null, Object.keys(S.recall.cards).length), ' in library'));
  }
  show();

  return {
    el, focus() { el.querySelector('input,button.btn')?.focus({ preventScroll: true }); },
    setPaused(p) { if (p && !paused) pausedAt = performance.now(); if (!p && paused) startedAt += performance.now() - pausedAt; paused = p; },
    snapshot: () => st, unfinished: () => false,
    result() {
      if (!st.n) return null;
      const accuracy = st.n ? st.correct / st.n : null;
      return {
        level: S.levels.recall.newPerDay, items: st.n, correct: st.correct, accuracy, completed: finished, score: st.n ? Math.round(accuracy * 100) : null, avgMs: st.n ? st.ms / st.n : null,
        summary: `${st.reviewed.length} reviewed, ${st.introduced.length} new concept${st.introduced.length === 1 ? '' : 's'}${st.n ? `, ${st.correct}/${st.n} recalled` : ''}`,
        detail: { reviewed: st.reviewed, introduced: st.introduced, lapsed: st.lapsed },
      };
    },
    destroy() {},
    _debug: () => ({ cur }),
  };
}

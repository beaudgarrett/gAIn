import { h, put, clear, fmtClock } from '../lib/util.js';
import { S } from '../store.js';
import * as CH from '../lib/challenge.js';
import { tryEvaluate, splitList } from '../lib/mathexpr.js';
import { renderMath, texOnly, loadKatex } from '../lib/tex.js';

const MIN_PROOF_WORDS = 30, MAX_POINTS = 24000;
const tex = (tag, cls, text) => renderMath(h(tag, { class: cls }), text);

// ── Scratchpad: a ruled notebook page for handwriting (pen, touch or mouse) plus a typed sheet with live LaTeX ──
function scratchpad(saved, onChange) {
  const st = saved || { strokes: [], notes: '', mode: 'ink', pages: 1 };
  let tool = 'pen', cur = null, w = 0, hgt = 0, locked = false;
  const canvas = h('canvas', { class: 'pad-canvas', 'aria-label': 'Handwriting scratchpad' }), ctx = canvas.getContext('2d');
  const sheet = h('div', { class: 'pad-sheet' }, canvas);
  const notes = h('textarea', { class: 'pad-notes', spellcheck: false, placeholder: 'Type working here. Wrap LaTeX in $…$ to see it typeset below, e.g. $\\int_0^1 x^2\\,dx = \\frac13$', 'aria-label': 'Typed scratch work' }, st.notes);
  const preview = h('div', { class: 'pad-preview', 'aria-live': 'off' });
  const typed = h('div', { class: 'pad-typed' }, notes, preview);
  const toolBtn = (name, label) => h('button', { class: 'btn quiet sm', 'data-tool': name, onclick: () => { tool = name; paintTools(); } }, label);
  const inkTools = h('div', { class: 'pad-tools' }, toolBtn('pen', 'Pen'), toolBtn('eraser', 'Eraser'),
    h('button', { class: 'btn quiet sm', onclick: () => { st.strokes.pop(); draw(); onChange(); } }, 'Undo'),
    h('button', { class: 'btn quiet sm', onclick: () => { if (st.strokes.length && confirm('Clear the whole page?')) { st.strokes = []; draw(); onChange(); } } }, 'Clear'),
    h('button', { class: 'btn quiet sm', title: 'Add more writing space', onclick: () => { st.pages = Math.min(6, st.pages + 1); size(); onChange(); } }, 'More space'));
  const tabs = h('div', { class: 'seg' }, ...[['ink', 'Handwritten'], ['typed', 'Typed']].map(([k, l]) => h('button', { 'data-mode': k, onclick: () => { st.mode = k; paintTools(); size(); onChange(); } }, l)));
  const el = h('section', { class: 'pad', 'aria-label': 'Scratchpad' }, h('header', { class: 'pad-head' }, h('span', { class: 'eyebrow' }, 'Scratchpad'), tabs, inkTools), sheet, typed);

  function paintTools() {
    tabs.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.mode === st.mode));
    inkTools.querySelectorAll('[data-tool]').forEach((b) => b.classList.toggle('on', b.dataset.tool === tool));
    inkTools.hidden = st.mode !== 'ink'; sheet.hidden = st.mode !== 'ink'; typed.hidden = st.mode !== 'typed';
    canvas.classList.toggle('erasing', tool === 'eraser');
  }
  function size() {
    if (st.mode !== 'ink') return;
    const r = sheet.getBoundingClientRect(); if (!r.width) return;
    w = r.width; hgt = Math.max(440, Math.round(Math.min(window.innerHeight * 0.66, 720))) * st.pages;
    const dpr = window.devicePixelRatio || 1;
    canvas.style.height = `${hgt}px`; canvas.width = Math.round(w * dpr); canvas.height = Math.round(hgt * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw();
  }
  // strokes are stored relative to the page width so they survive a resize
  function draw() {
    ctx.clearRect(0, 0, w, hgt);
    ctx.strokeStyle = getComputedStyle(el).getPropertyValue('--ink').trim() || '#23221e'; ctx.lineWidth = 1.7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const s of st.strokes) {
      if (!s.length) continue;
      ctx.beginPath(); ctx.moveTo(s[0][0] * w, s[0][1] * w);
      if (s.length === 1) ctx.lineTo(s[0][0] * w + 0.1, s[0][1] * w);
      for (let i = 1; i < s.length - 1; i++) { const mx = ((s[i][0] + s[i + 1][0]) / 2) * w, my = ((s[i][1] + s[i + 1][1]) / 2) * w; ctx.quadraticCurveTo(s[i][0] * w, s[i][1] * w, mx, my); }
      if (s.length > 1) ctx.lineTo(s[s.length - 1][0] * w, s[s.length - 1][1] * w);
      ctx.stroke();
    }
  }
  const at = (e) => { const r = canvas.getBoundingClientRect(); return [+((e.clientX - r.left) / w).toFixed(4), +((e.clientY - r.top) / w).toFixed(4)]; };
  function erase(pt) {
    const before = st.strokes.length, rad = 14 / w;
    st.strokes = st.strokes.filter((s) => !s.some((q) => Math.hypot(q[0] - pt[0], q[1] - pt[1]) < rad));
    if (st.strokes.length !== before) draw();
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (locked || (e.pointerType === 'mouse' && e.button !== 0)) return;
    e.preventDefault(); canvas.setPointerCapture(e.pointerId);
    if (tool === 'eraser') { cur = 'erase'; erase(at(e)); return; }
    cur = [at(e)]; st.strokes.push(cur); draw();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!cur) return;
    const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    if (cur === 'erase') { erase(at(e)); return; }
    for (const ev of events.length ? events : [e]) { const pt = at(ev), last = cur[cur.length - 1]; if (Math.hypot(pt[0] - last[0], pt[1] - last[1]) * w >= 1.2) cur.push(pt); }
    draw();
  });
  const end = () => {
    if (!cur) return; cur = null;
    let total = st.strokes.reduce((n, s) => n + s.length, 0);
    while (total > MAX_POINTS && st.strokes.length > 1) total -= st.strokes.shift().length;   // keep storage bounded
    onChange();
  };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
  let pv = null;
  notes.addEventListener('input', () => { st.notes = notes.value; onChange(); clearTimeout(pv); pv = setTimeout(showPreview, 250); });
  function showPreview() { preview.hidden = !/\$[^$]+\$/.test(st.notes); if (!preview.hidden) renderMath(preview, st.notes); }
  const ro = new ResizeObserver(() => size()); ro.observe(sheet);
  paintTools(); showPreview();
  return { el, state: st, used: () => st.strokes.length > 0 || st.notes.trim().length > 0, lock() { locked = true; notes.readOnly = true; }, destroy() { ro.disconnect(); clearTimeout(pv); }, size };
}

export function create(ctx) {
  CH.ensure(); loadKatex();
  const st = ctx.saved || { attempts: [], cur: null, done: [] };
  let prob = null, pad = null, phase = 'work', pending = null, startElapsed = 0, timedOut = false;
  const page = h('div', { class: 'ch-page' }), padHost = h('div', { class: 'ch-pad' }), status = h('div', { class: 'ex-stats' }), eyebrow = h('p', { class: 'eyebrow' });
  const el = h('div', { class: 'ex ex-challenge' }, h('div', { class: 'ex-head' }, eyebrow, status), h('div', { class: 'ch-layout' }, page, padHost));
  const elapsedHere = () => Math.max(0, ctx.elapsed() - startElapsed) + (st.cur ? st.cur.carry || 0 : 0);

  function load() {
    if (st.cur && CH.byId(st.cur.id)) prob = CH.byId(st.cur.id);
    else {
      const pk = CH.pick(ctx.seed, st.done);
      if (!pk.problem) return bankOut();
      prob = pk.problem; st.cur = { id: prob.id, hints: 0, answer: '', reasoning: '', revisit: pk.revisit, carry: 0, pad: null };
    }
    phase = 'work'; pending = null; startElapsed = ctx.elapsed();
    if (pad) pad.destroy();
    pad = scratchpad(st.cur.pad, () => { st.cur.pad = pad.state; ctx.onChange(); });
    st.cur.pad = pad.state; put(padHost, pad.el); requestAnimationFrame(() => pad.size());
    work(); paintStats();
  }

  // Every problem has been used. Problems never repeat, so there is nothing further to set.
  function bankOut() {
    prob = null; st.cur = null; pending = null; phase = 'out';
    if (pad) { pad.destroy(); pad = null; }
    clear(padHost); padHost.hidden = true; eyebrow.textContent = 'Mathematical Challenge';
    put(page, h('article', { class: 'ch-card ch-out' }, h('h3', null, 'Problem bank out'),
      h('div', { class: 'row end' }, h('button', { class: 'btn', onclick: () => ctx.onComplete() }, 'Continue'))));
    paintStats();
  }

  function work() {
    const a = prob.answer, proof = a.kind === 'proof', c = st.cur;
    eyebrow.textContent = `${CH.DISC_NAMES[prob.d]} · ${CH.LEVEL_NAMES[prob.level]}${c.revisit ? ' · revisiting an earlier difficulty' : ''}`;
    const hintList = h('ol', { class: 'ch-hints' }), hintBtn = h('button', { class: 'btn quiet' }), hintNote = h('span', { class: 'hint' });
    const paintHints = () => {
      clear(hintList); prob.hints.slice(0, c.hints).forEach((t) => hintList.append(tex('li', '', t)));
      hintBtn.textContent = c.hints === 0 ? 'Request a hint' : c.hints < prob.hints.length ? 'Request another hint' : 'No further hints';
      hintBtn.disabled = c.hints >= prob.hints.length;
      hintNote.textContent = c.hints ? `${c.hints} of ${prob.hints.length} hints used` : 'Hints stay hidden until you ask. Each one lowers the score for this problem.';
    };
    hintBtn.onclick = () => { c.hints++; paintHints(); paintStats(); ctx.onChange(); };
    const parsed = h('span', { class: 'ch-parsed', 'aria-live': 'polite' });
    const label = proof ? null : a.kind === 'set' ? 'Your answer — values separated by commas' : a.kind === 'text' ? 'Your answer' : 'Your answer — exact form or decimal';
    const ans = proof ? null : h('input', { class: 'ch-answer', type: 'text', autocomplete: 'off', spellcheck: false, value: c.answer, 'aria-label': label, placeholder: a.kind === 'number' ? 'e.g.  pi/4   sqrt(2)   5/12   0.7854' : a.kind === 'set' ? 'e.g.  -1, 2, 3' : '' });
    const why = h('textarea', { class: 'ch-reasoning', rows: proof ? 9 : 4, 'aria-label': proof ? 'Your proof' : 'Your reasoning', placeholder: proof ? 'Write your argument in full sentences. You may use $…$ for mathematics.' : 'Outline how you reached your answer (recommended).' }, c.reasoning);
    const count = h('span', { class: 'hint' }), submit = h('button', { class: 'btn', onclick: () => finishProblem(false) }, proof ? 'Submit proof' : 'Submit answer');
    const upd = () => {
      c.reasoning = why.value; if (ans) c.answer = ans.value;
      const words = why.value.trim().split(/\s+/).filter(Boolean).length;
      if (proof) { count.textContent = words < MIN_PROOF_WORDS ? `${words} of at least ${MIN_PROOF_WORDS} words` : `${words} words`; submit.disabled = words < MIN_PROOF_WORDS; }
      else {
        submit.disabled = !ans.value.trim(); parsed.className = 'ch-parsed';
        if (!ans.value.trim() || a.kind === 'text') parsed.textContent = '';
        else {
          const vals = (a.kind === 'set' ? splitList(ans.value) : [ans.value]).map(tryEvaluate);
          if (vals.every((v) => v.ok)) parsed.textContent = 'read as ' + vals.map((v) => Number(v.value.toPrecision(8))).join(', ');
          else { parsed.textContent = 'not yet a readable number'; parsed.classList.add('warn'); }
        }
      }
      ctx.onChange();
    };
    why.addEventListener('input', upd); ans && ans.addEventListener('input', upd);
    ans && ans.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !submit.disabled) finishProblem(false); });
    put(page, h('article', { class: 'ch-card' }, h('h3', null, prob.title), tex('div', 'ch-statement', prob.statement),
      h('div', { class: 'ch-block' }, h('div', { class: 'row' }, hintBtn, hintNote), hintList),
      h('div', { class: 'ch-block' }, ans ? h('label', { class: 'field' }, h('span', null, label), ans, parsed) : null,
        h('label', { class: 'field' }, h('span', null, proof ? 'Your proof' : 'Reasoning'), why),
        h('div', { class: 'row end' }, proof ? count : null, h('button', { class: 'link', onclick: () => { if (confirm('Reveal the full solution? This counts as not solved.')) finishProblem(true); } }, 'I am stuck — show the solution'), submit))));
    paintHints(); upd();
  }

  // Grades what is on the page and moves to the solution. The outcome is committed when the review is left,
  // so an honest correction (equivalent form, proof steps) is reflected in the record.
  function finishProblem(gaveUp, auto = false) {
    if (phase !== 'work') return;
    const c = st.cur, proof = prob.answer.kind === 'proof';
    const g = gaveUp ? { correct: false, credit: 0, note: 'Solution revealed without an answer.', hits: proof ? prob.answer.rubric.map(() => false) : undefined } : CH.grade(prob, c.answer, c.reasoning);
    pending = { prob, hints: c.hints, secs: elapsedHere(), revisit: c.revisit, correct: g.correct, credit: g.credit, hits: g.hits, gaveUp, auto, answer: c.answer, reasoning: c.reasoning };
    phase = 'review'; pad.lock(); review(g);
  }
  function commit() {
    if (!pending) return null;
    const p = pending; pending = null;
    if (p.hits) { p.credit = p.hits.filter(Boolean).length / p.hits.length; p.correct = p.credit >= 0.75; }
    const out = CH.recordOutcome(p.prob, { correct: p.correct, credit: p.credit, hints: p.hints, secs: p.secs, revisit: p.revisit, adaptive: ctx.adaptive });
    st.attempts.push({ id: p.prob.id, d: p.prob.d, ok: p.correct ? 1 : 0, hints: p.hints, secs: Math.round(p.secs), score: out.score, change: out.change });
    st.done.push(p.prob.id); st.cur = null; paintStats(); ctx.onChange();
    return out;
  }
  function review(g) {
    const p = pending, a = prob.answer, proof = a.kind === 'proof';
    eyebrow.textContent = `${CH.DISC_NAMES[prob.d]} · ${CH.LEVEL_NAMES[prob.level]} · ${prob.concept}`;
    const verdict = h('p', { class: 'verdict' }), scoreEl = h('div', { class: 'ch-score' }), flip = h('button', { class: 'link' });
    const paint = () => {
      if (p.hits) { p.credit = p.hits.filter(Boolean).length / p.hits.length; p.correct = p.credit >= 0.75; }
      verdict.className = 'verdict ' + (p.correct ? 'ok' : 'bad'); paintStats();
      verdict.textContent = p.correct ? (proof ? 'A complete argument' : 'Correct') : p.auto ? 'Time — not yet solved' : p.gaveUp ? 'Solution revealed' : proof ? 'The argument has gaps' : 'Not correct';
      put(scoreEl, h('b', null, CH.scoreOf({ correct: p.correct, credit: p.credit, hints: p.hints, proof })), h('span', null, `${fmtClock(p.secs)} · ${p.hints} hint${p.hints === 1 ? '' : 's'}`));
      flip.textContent = p.correct ? 'On reflection, my answer was wrong' : 'My answer is equivalent to this';
    };
    flip.onclick = () => { p.correct = !p.correct; p.credit = p.correct ? 1 : 0; paint(); };
    let rubric = null;
    if (proof) {
      rubric = h('ul', { class: 'rubric' });
      a.rubric.forEach((pt, i) => { const cb = h('input', { type: 'checkbox', checked: p.hits[i], onchange: () => { p.hits[i] = cb.checked; paint(); } }); rubric.append(h('li', null, h('label', null, cb, h('span', null, pt.label)))); });
    }
    const steps = h('ol', { class: 'ch-solution' }); prob.solution.forEach((t) => steps.append(tex('li', '', t)));
    const alts = (prob.alternatives || []).map((x) => h('div', { class: 'ch-alt' }, h('h5', null, x.title), tex('p', '', x.text)));
    const more = h('button', { class: 'btn quiet', onclick: () => { commit(); load(); } }, 'Another challenge');
    const fin = h('button', { class: 'btn', onclick: () => { commit(); ctx.onComplete(); } }, ctx.mode === 'daily' ? 'Finish the session' : 'Finish');
    put(page, h('article', { class: 'ch-card review' }, h('h3', null, prob.title), tex('div', 'ch-statement small', prob.statement),
      h('div', { class: 'ch-result' }, h('div', null, verdict, h('p', { class: 'meta' }, g.note)), scoreEl),
      proof ? h('div', { class: 'ch-block' }, h('h4', null, 'Steps of the argument found in your proof'), rubric, h('p', { class: 'hint' }, 'Detection is automatic and imperfect. Compare your proof with the model below and tick only the steps you genuinely made.'))
        : h('div', { class: 'ch-block ch-answers' }, h('div', null, h('h4', null, 'Your answer'), h('p', { class: 'ch-given' }, p.answer.trim() || '—', g.parsed != null && !Array.isArray(g.parsed) ? h('small', null, ` = ${Number(g.parsed.toPrecision(8))}`) : null)),
          h('div', null, h('h4', null, 'Answer'), texOnly(h('p', { class: 'ch-correct' }), prob.answerTex || '')), p.gaveUp && !p.answer.trim() ? null : flip),
      h('div', { class: 'ch-block' }, h('h4', null, 'Solution'), steps),
      alts.length ? h('div', { class: 'ch-block' }, h('h4', null, alts.length > 1 ? 'Other approaches' : 'Another approach'), ...alts) : null,
      p.reasoning.trim() && !proof ? h('details', null, h('summary', null, 'Your reasoning'), tex('p', 'yours-text', p.reasoning)) : null,
      proof && p.reasoning.trim() ? h('details', { open: true }, h('summary', null, 'Your proof'), tex('p', 'yours-text', p.reasoning)) : null,
      h('div', { class: 'row end' }, timedOut ? h('span', { class: 'hint' }, 'Take the time you need with the solution, then continue.') : more, fin)));
    paint(); page.scrollIntoView({ block: 'start' }); el.closest('.tr-stage')?.scrollTo({ top: 0 });
  }
  function paintStats() {
    // A problem under review is counted as it currently stands, before it is committed.
    const n = st.attempts.length + (pending ? 1 : 0), ok = st.attempts.filter((x) => x.ok).length + (pending && pending.correct ? 1 : 0);
    const hintsUsed = st.attempts.reduce((s, x) => s + x.hints, 0) + (st.cur ? st.cur.hints : 0);
    put(status, h('span', null, h('b', null, `${ok}/${n}`), ' solved'), h('span', null, h('b', null, hintsUsed), hintsUsed === 1 ? ' hint' : ' hints'), h('span', null, h('b', null, CH.overallLevel().toFixed(1)), ' level'));
  }
  const engaged = () => st.cur && (st.cur.hints > 0 || st.cur.answer.trim() || st.cur.reasoning.trim() || (pad && pad.used()));
  load();

  return {
    el, focus() { el.querySelector('.ch-answer, .ch-reasoning')?.focus({ preventScroll: true }); },
    setPaused() {},
    snapshot() { if (st.cur && phase === 'work') st.cur.carry = elapsedHere(), startElapsed = ctx.elapsed(); return phase === 'work' ? st : { ...st, cur: null }; },
    unfinished: () => false,
    // Called by the session runner when the clock reaches zero: show the solution instead of moving straight on.
    timeUp() { if (phase === 'out') return false; if (phase !== 'work') { timedOut = true; return true; } timedOut = true; finishProblem(false, true); if (!pending.answer.trim() && prob.answer.kind !== 'proof') pending.gaveUp = true; return true; },
    result() {
      if (phase === 'work' && engaged()) { finishProblem(false, true); }
      commit();
      const A = st.attempts; if (!A.length) return null;
      const ok = A.filter((x) => x.ok).length, score = Math.round(A.reduce((s, x) => s + x.score, 0) / A.length), hints = A.reduce((s, x) => s + x.hints, 0), last = A[A.length - 1];
      return {
        level: +CH.overallLevel().toFixed(2), items: A.length, correct: ok, accuracy: ok / A.length, completed: ok === A.length, score, avgMs: (A.reduce((s, x) => s + x.secs, 0) / A.length) * 1000,
        summary: A.length === 1 ? `${CH.DISC_NAMES[last.d]}: ${last.ok ? 'solved' : 'not solved'} in ${fmtClock(last.secs)}, ${hints} hint${hints === 1 ? '' : 's'}` : `${ok} of ${A.length} solved, ${hints} hint${hints === 1 ? '' : 's'}`,
        detail: { attempts: A.slice(), hints },
      };
    },
    destroy() { pad && pad.destroy(); },
    _debug: () => ({ prob, phase, cur: st.cur }),
  };
}

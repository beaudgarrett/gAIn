import { h, clear } from '../lib/util.js';
import { generate, PEERS, LEVEL_NAMES } from '../lib/sudoku.js';

export function create(ctx) {
  const { puzzle, solution } = generate(ctx.seed, ctx.level);
  const st = ctx.saved || { values: puzzle.slice(), notes: new Array(81).fill(0), mistakes: 0, sel: puzzle.indexOf(0), pencil: false, undo: [] };
  const empties = puzzle.filter((v) => !v).length;
  let done = false;
  const correctCount = () => st.values.reduce((n, v, i) => n + (!puzzle[i] && v === solution[i] ? 1 : 0), 0);

  const cells = [], grid = h('div', { class: 'sdk-grid', role: 'grid', 'aria-label': 'Sudoku grid', tabindex: 0 });
  for (let i = 0; i < 81; i++) {
    const c = h('button', { class: 'sdk-cell', role: 'gridcell', tabindex: -1, onclick: () => { st.sel = i; paint(); grid.focus(); } });
    cells.push(c); grid.append(c);
  }
  const status = h('div', { class: 'ex-stats' });
  const pad = h('div', { class: 'sdk-pad' });
  const padBtns = [];
  for (let d = 1; d <= 9; d++) { const b = h('button', { class: 'key', onclick: () => { enter(d); grid.focus(); } }, h('span', null, d), h('small')); padBtns.push(b); pad.append(b); }
  const pencilBtn = h('button', { class: 'btn quiet', 'aria-pressed': 'false', title: 'Toggle pencil marks (N)', onclick: () => { st.pencil = !st.pencil; paint(); grid.focus(); } }, 'Pencil');
  const tools = h('div', { class: 'sdk-tools' }, pencilBtn,
    h('button', { class: 'btn quiet', title: 'Erase cell (Backspace)', onclick: () => { erase(); grid.focus(); } }, 'Erase'),
    h('button', { class: 'btn quiet', title: 'Undo (Ctrl+Z)', onclick: () => { undo(); grid.focus(); } }, 'Undo'));
  const el = h('div', { class: 'ex ex-sudoku' },
    h('div', { class: 'ex-head' }, h('p', { class: 'eyebrow' }, `${LEVEL_NAMES[ctx.level]} · level ${ctx.level}`), status),
    h('div', { class: 'sdk-layout' }, grid, h('div', { class: 'sdk-side' }, pad, tools,
      h('p', { class: 'hint' }, 'Arrow keys move · 1–9 enter · N toggles pencil · Shift+digit adds a mark'))));

  function push() { st.undo.push([st.sel, st.values[st.sel], st.notes[st.sel]]); if (st.undo.length > 200) st.undo.shift(); }
  function enter(d, forcePencil = false) {
    const i = st.sel;
    if (done || i < 0 || puzzle[i] || st.values[i] === solution[i]) return;
    push();
    if (st.pencil || forcePencil) { st.values[i] = 0; st.notes[i] ^= 1 << d; }
    else if (st.values[i] === d) st.values[i] = 0;
    else {
      st.values[i] = d; st.notes[i] = 0;
      if (d === solution[i]) for (const p of PEERS[i]) st.notes[p] &= ~(1 << d);
      else st.mistakes++;
    }
    after();
  }
  function erase() { const i = st.sel; if (done || i < 0 || puzzle[i] || st.values[i] === solution[i]) return; push(); st.values[i] = 0; st.notes[i] = 0; after(); }
  function undo() { const u = st.undo.pop(); if (!u || done) return; const [i, v, n] = u; if (st.values[i] === solution[i] && !puzzle[i]) return; st.sel = i; st.values[i] = v === solution[i] ? v : v; st.notes[i] = n; after(); }
  function after() {
    paint(); ctx.onChange();
    if (!done && correctCount() === empties) { done = true; el.classList.add('solved'); ctx.onComplete(); }
  }
  function paint() {
    const sel = st.sel, sv = sel >= 0 ? st.values[sel] : 0, peers = sel >= 0 ? new Set(PEERS[sel]) : new Set();
    for (let i = 0; i < 81; i++) {
      const c = cells[i], v = st.values[i], given = !!puzzle[i], wrong = v && !given && v !== solution[i];
      c.className = 'sdk-cell' + (given ? ' given' : '') + (i === sel ? ' sel' : peers.has(i) ? ' peer' : '') + (v && v === sv && i !== sel ? ' same' : '') + (wrong ? ' wrong' : '')
        + (i % 9 === 2 || i % 9 === 5 ? ' br' : '') + (Math.floor(i / 9) === 2 || Math.floor(i / 9) === 5 ? ' bb' : '');
      c.setAttribute('aria-label', `Row ${Math.floor(i / 9) + 1}, column ${(i % 9) + 1}: ${v || 'empty'}${given ? ' (given)' : ''}${wrong ? ' (incorrect)' : ''}`);
      clear(c);
      if (v) c.textContent = v;
      else if (st.notes[i]) { const n = h('span', { class: 'notes' }); for (let d = 1; d <= 9; d++) n.append(h('i', null, st.notes[i] & (1 << d) ? d : '')); c.append(n); }
    }
    for (let d = 1; d <= 9; d++) {
      const left = 9 - st.values.filter((v, i) => v === d && v === solution[i]).length;
      padBtns[d - 1].disabled = left === 0; padBtns[d - 1].lastChild.textContent = left || '';
    }
    pencilBtn.setAttribute('aria-pressed', st.pencil); pencilBtn.classList.toggle('on', st.pencil);
    clear(status).append(h('span', null, h('b', null, `${correctCount()}/${empties}`), ' cells'), h('span', null, h('b', null, st.mistakes), st.mistakes === 1 ? ' mistake' : ' mistakes'));
  }
  grid.addEventListener('keydown', (e) => {
    const k = e.key;
    if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'z') { undo(); e.preventDefault(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const move = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 }[k];
    if (move) {
      const r = Math.floor(st.sel / 9), c = st.sel % 9;
      if (k === 'ArrowLeft' && c === 0 || k === 'ArrowRight' && c === 8 || k === 'ArrowUp' && r === 0 || k === 'ArrowDown' && r === 8) return e.preventDefault();
      st.sel += move; paint(); e.preventDefault();
    } else if (/^Digit[1-9]$/.test(e.code) || /^Numpad[1-9]$/.test(e.code)) { enter(+e.code.slice(-1), e.shiftKey); e.preventDefault(); }
    else if (k === 'Backspace' || k === 'Delete' || k === '0') { erase(); e.preventDefault(); }
    else if (k.toLowerCase() === 'n' || k.toLowerCase() === 'p') { st.pencil = !st.pencil; paint(); }
  });
  paint();

  return {
    el,
    focus: () => grid.focus(),
    snapshot: () => (done ? null : st),
    unfinished: () => !done && correctCount() > 0,
    result(secs) {
      const correct = correctCount();
      if (!correct && !st.mistakes) return null;
      const completion = correct / empties, accuracy = correct / (correct + st.mistakes);
      return {
        level: ctx.level, items: correct + st.mistakes, correct, accuracy, completed: done,
        score: Math.round(100 * completion * Math.max(0.5, 1 - 0.04 * st.mistakes)),
        avgMs: correct ? (secs * 1000) / correct : null,
        proficient: done && st.mistakes <= 2, struggled: completion < 0.5 || st.mistakes >= 8,
        summary: done ? `Solved with ${st.mistakes} mistake${st.mistakes === 1 ? '' : 's'}` : `${Math.round(completion * 100)}% filled, ${st.mistakes} mistake${st.mistakes === 1 ? '' : 's'}`,
        detail: { mistakes: st.mistakes, completion, clues: 81 - empties },
      };
    },
    destroy() {},
    _debug: () => ({ solution, puzzle, st }),
  };
}

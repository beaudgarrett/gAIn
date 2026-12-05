import { h, clear, today } from '../lib/util.js';
import { generate } from '../lib/crossword.js';
import { WORDS } from '../data/words.js';
import { S } from '../store.js';

export function create(ctx) {
  // The word list is fixed when the puzzle is first built so a resumed session sees the same grid.
  const fresh = !ctx.saved;
  const opts = fresh ? { avoid: new Set(S.crossword.used), known: new Set(Object.keys(S.crossword.vocab)) } : ctx.saved.opts;
  const pz = generate(ctx.seed, ctx.level, WORDS, { avoid: new Set(opts.avoid), known: new Set(opts.known) });
  const st = ctx.saved || { opts: { avoid: [...opts.avoid], known: [...opts.known] }, fill: {}, revealed: {}, checks: 0, cur: 0, wordTimes: [] };
  if (fresh) { S.crossword.used = [...S.crossword.used, ...pz.words.map((w) => w.word)].slice(-70); }
  const { rows, cols, cells, words } = pz, key = (r, c) => `${r},${c}`;
  const total = cells.flat().filter(Boolean).length;
  let done = false, pos = 0, flagged = new Set(), solvedWords = new Set();
  const cellsOf = (w) => Array.from({ length: w.word.length }, (_, i) => [w.r + (w.dir === 'd' ? i : 0), w.c + (w.dir === 'a' ? i : 0)]);
  const wordOk = (w) => cellsOf(w).every(([r, c], i) => st.fill[key(r, c)] === w.word[i]);
  words.forEach((w, i) => { if (wordOk(w)) solvedWords.add(i); });

  const input = h('input', { class: 'xw-input', type: 'text', autocapitalize: 'characters', autocomplete: 'off', autocorrect: 'off', spellcheck: false, 'aria-label': 'Crossword letter entry' });
  const grid = h('div', { class: 'xw-grid', style: { '--cols': cols, '--rows': rows } });
  const cellEls = {};
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (!cells[r][c]) { grid.append(h('div', { class: 'xw-block' })); continue; }
    const num = words.find((w) => w.r === r && w.c === c);
    const el = h('div', { class: 'xw-cell', onclick: () => clickCell(r, c) }, num ? h('small', null, num.num) : null, h('span'));
    cellEls[key(r, c)] = el; grid.append(el);
  }
  const clueBar = h('div', { class: 'xw-current', 'aria-live': 'polite' });
  const lists = { a: h('ol', { class: 'xw-clues' }), d: h('ol', { class: 'xw-clues' }) }, clueEls = [];
  words.forEach((w, i) => { const li = h('li', { onclick: () => { select(i, 0); } }, h('b', null, w.num), h('span', null, w.clue), h('em', null, `(${w.word.length})`)); clueEls.push(li); lists[w.dir].append(li); });
  const status = h('div', { class: 'ex-stats' });
  const el = h('div', { class: 'ex ex-crossword' },
    h('div', { class: 'ex-head' }, h('p', { class: 'eyebrow' }, `Mini crossword · level ${ctx.level}`), status),
    h('div', { class: 'xw-layout' },
      h('div', { class: 'xw-board' }, clueBar, grid, input,
        h('div', { class: 'xw-tools' },
          h('button', { class: 'btn quiet', onclick: check }, 'Check letters'),
          h('button', { class: 'btn quiet', onclick: reveal }, 'Reveal word'))),
      h('div', { class: 'xw-lists' }, h('div', null, h('h4', null, 'Across'), lists.a), h('div', null, h('h4', null, 'Down'), lists.d))),
    h('p', { class: 'hint' }, 'Type to fill · arrows move · Space switches direction · Tab jumps to the next clue'));

  function select(i, p = null) {
    st.cur = i;
    const cs = cellsOf(words[i]);
    if (p == null) { p = cs.findIndex(([r, c]) => !st.fill[key(r, c)]); if (p < 0) p = 0; }
    pos = Math.min(p, cs.length - 1); paint(); input.focus({ preventScroll: true });
  }
  function clickCell(r, c) {
    const here = words.map((w, i) => [w, i]).filter(([w]) => cellsOf(w).some(([rr, cc]) => rr === r && cc === c));
    const [cr, cc] = cellsOf(words[st.cur])[pos];
    let pickd = here.find(([, i]) => i === st.cur) && !(cr === r && cc === c) ? here.find(([, i]) => i === st.cur) : here.find(([, i]) => i !== st.cur) || here[0];
    if (cr === r && cc === c && here.length > 1) pickd = here.find(([, i]) => i !== st.cur);
    const [w, i] = pickd;
    select(i, cellsOf(w).findIndex(([rr, c2]) => rr === r && c2 === c));
  }
  function type(ch) {
    if (done) return;
    const w = words[st.cur], cs = cellsOf(w), [r, c] = cs[pos], k = key(r, c);
    if (!st.revealed[k]) { st.fill[k] = ch; flagged.delete(k); }
    words.forEach((x, i) => { if (!solvedWords.has(i) && wordOk(x)) { solvedWords.add(i); st.wordTimes.push(ctx.elapsed()); } else if (solvedWords.has(i) && !wordOk(x)) solvedWords.delete(i); });
    if (pos < cs.length - 1) pos++;
    else if (wordOk(w)) { const nxt = nextOpen(st.cur); if (nxt != null) return finish(() => select(nxt)); }
    finish(paint);
  }
  function finish(fn) {
    ctx.onChange();
    if (Object.keys(cellEls).every((k) => st.fill[k] === letterAt(k))) { done = true; paint(); el.classList.add('solved'); ctx.onComplete(); return; }
    fn();
  }
  const letterAt = (k) => { const [r, c] = k.split(',').map(Number); return cells[r][c]; };
  function nextOpen(from, dirn = 1) { for (let n = 1; n <= words.length; n++) { const i = (from + dirn * n + words.length * 2) % words.length; if (!wordOk(words[i])) return i; } return null; }
  function back() {
    if (done) return;
    const cs = cellsOf(words[st.cur]); let [r, c] = cs[pos], k = key(r, c);
    if (!st.fill[k] && pos > 0) { pos--; [r, c] = cs[pos]; k = key(r, c); }
    if (!st.revealed[k]) delete st.fill[k];
    flagged.delete(k); ctx.onChange(); paint();
  }
  function check() {
    if (done) return;
    st.checks++; flagged = new Set(Object.keys(cellEls).filter((k) => st.fill[k] && st.fill[k] !== letterAt(k)));
    ctx.onChange(); paint(); input.focus({ preventScroll: true });
  }
  function reveal() {
    if (done) return;
    for (const [r, c] of cellsOf(words[st.cur])) { const k = key(r, c); if (st.fill[k] !== cells[r][c]) { st.fill[k] = cells[r][c]; st.revealed[k] = 1; } }
    solvedWords.add(st.cur);
    finish(() => { const n = nextOpen(st.cur); n != null ? select(n) : paint(); });
  }
  function paint() {
    const active = new Set(cellsOf(words[st.cur]).map(([r, c]) => key(r, c))), [ar, ac] = cellsOf(words[st.cur])[pos];
    for (const [k, c] of Object.entries(cellEls)) {
      c.className = 'xw-cell' + (active.has(k) ? ' word' : '') + (k === key(ar, ac) ? ' sel' : '') + (flagged.has(k) ? ' wrong' : '') + (st.revealed[k] ? ' revealed' : '');
      c.lastChild.textContent = st.fill[k] || '';
    }
    const w = words[st.cur];
    clear(clueBar).append(h('b', null, `${w.num} ${w.dir === 'a' ? 'Across' : 'Down'}`), h('span', null, w.clue));
    clueEls.forEach((li, i) => { li.classList.toggle('active', i === st.cur); li.classList.toggle('done', wordOk(words[i])); });
    const filled = Object.keys(cellEls).filter((k) => st.fill[k]).length;
    clear(status).append(h('span', null, h('b', null, `${words.filter(wordOk).length}/${words.length}`), ' words'), h('span', null, h('b', null, `${filled}/${total}`), ' letters'));
  }
  input.addEventListener('beforeinput', (e) => {
    e.preventDefault();
    if (e.inputType && e.inputType.startsWith('delete')) return back();
    for (const ch of (e.data || '').toUpperCase()) if (ch >= 'A' && ch <= 'Z') type(ch);
  });
  input.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const w = words[st.cur], k = e.key;
    const arrow = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[k];
    if (arrow) {
      e.preventDefault();
      const [r, c] = cellsOf(w)[pos], rr = r + arrow[0], cc = c + arrow[1];
      if (rr < 0 || cc < 0 || rr >= rows || cc >= cols || !cells[rr][cc]) return;
      const along = (arrow[0] ? 'd' : 'a') === w.dir;
      if (along) { pos += arrow[0] + arrow[1]; paint(); } else {
        const wantDir = arrow[0] ? 'd' : 'a';
        const cand = words.map((x, i) => [x, i]).filter(([x]) => cellsOf(x).some(([a, b]) => a === rr && b === cc));
        const [x, i] = cand.find(([x]) => x.dir === wantDir) || cand[0];
        select(i, cellsOf(x).findIndex(([a, b]) => a === rr && b === cc));
      }
    } else if (k === ' ' || k === 'Enter') {
      e.preventDefault();
      const [r, c] = cellsOf(w)[pos];
      const other = words.findIndex((x, i) => i !== st.cur && cellsOf(x).some(([a, b]) => a === r && b === c));
      if (other >= 0) select(other, cellsOf(words[other]).findIndex(([a, b]) => a === r && b === c));
    } else if (k === 'Tab') { e.preventDefault(); const n = nextOpen(st.cur, e.shiftKey ? -1 : 1); if (n != null) select(n); }
    else if (k === 'Backspace' || k === 'Delete') { e.preventDefault(); back(); }
  });
  select(Math.min(st.cur, words.length - 1));

  return {
    el,
    focus: () => input.focus({ preventScroll: true }),
    snapshot: () => (done ? null : st),
    unfinished: () => !done && Object.keys(st.fill).length > 0,
    result(secs) {
      const keys = Object.keys(cellEls), filled = keys.filter((k) => st.fill[k] && !st.revealed[k]);
      if (!filled.length && !Object.keys(st.revealed).length) return null;
      const own = filled.filter((k) => st.fill[k] === letterAt(k)).length, revealed = Object.keys(st.revealed).length;
      const solved = words.filter(wordOk);
      for (const w of solved) if (w.tier >= 2) S.crossword.vocab[w.word] ||= { day: today(), clue: w.clue, tier: w.tier, subject: w.subject };
      const frac = own / total;
      return {
        level: ctx.level, items: filled.length, correct: own, accuracy: filled.length ? own / filled.length : 0, completed: done,
        score: Math.max(0, Math.round(100 * frac - 2 * st.checks)),
        avgMs: solved.length ? (secs * 1000) / solved.length : null,
        proficient: done && revealed === 0 && st.checks <= 1, struggled: frac < 0.4,
        summary: done ? (revealed ? `Completed with ${revealed} revealed letter${revealed === 1 ? '' : 's'}` : 'Completed unaided') : `${solved.length} of ${words.length} words`,
        detail: { words: words.map((w) => w.word), checks: st.checks, revealed, newVocab: words.filter((w) => w.tier === 3).map((w) => w.word) },
      };
    },
    destroy() {},
    _debug: () => ({ pz, st }),
  };
}

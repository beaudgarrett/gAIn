import { h, s, put, clear, rng } from '../lib/util.js';
import { S } from '../store.js';
import { PUZZLES } from '../data/puzzles.js';
import * as C from '../lib/chess.js';
import { chessOutcome } from '../lib/difficulty.js';

const pieceEl = (p) => s('svg', { class: 'piece', viewBox: '0 0 40 40', 'aria-hidden': 'true' }, s('use', { href: `#${p === p.toUpperCase() ? 'w' : 'b'}${p.toLowerCase()}` }));
// The piece artwork is inlined once so that <use> references resolve in every browser, online or off.
let spriteReady = null;
function loadSprite() {
  spriteReady ||= fetch('img/pieces.svg').then((r) => r.text()).then((txt) => {
    const holder = document.createElement('div');
    holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    holder.setAttribute('aria-hidden', 'true');
    holder.innerHTML = txt.slice(txt.indexOf('<svg'));
    document.body.append(holder);
  }).catch(() => { spriteReady = null; });
  return spriteReady;
}
const NAMES = { k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' };
const THEME = { fork: 'Fork', pin: 'Pin', skewer: 'Skewer', sacrifice: 'Sacrifice', discoveredAttack: 'Discovered attack', doubleCheck: 'Double check', deflection: 'Deflection', attraction: 'Attraction',
  hangingPiece: 'Hanging piece', trappedPiece: 'Trapped piece', backRankMate: 'Back-rank mate', smotheredMate: 'Smothered mate', mateIn1: 'Mate in one', mateIn2: 'Mate in two', mateIn3: 'Mate in three',
  clearance: 'Clearance', interference: 'Interference', xRayAttack: 'X-ray', zugzwang: 'Zugzwang', quietMove: 'Quiet move', intermezzo: 'Intermezzo', promotion: 'Promotion', capturingDefender: 'Removing the defender', exposedKing: 'Exposed king' };
// Puzzles are drawn a little below the solver's rating so that a clean solve rate of roughly two in three marks the right level.
const OFFSET = 120;

export function pickPuzzle(R, rating, seen) {
  const target = rating - OFFSET, seenSet = new Set(seen);
  let pool = [];
  for (let win = 60; win <= 2000 && pool.length < 6; win += 60) pool = PUZZLES.filter((p) => { const f = p.split('|'); return !seenSet.has(f[0]) && Math.abs(+f[3] - target) <= win; });
  if (!pool.length) { seen.length = 0; pool = PUZZLES; }
  const [id, fen, moves, r, themes] = R.pick(pool).split('|');
  return { id, fen, moves: moves.split(' '), rating: +r, themes: themes.split(' ') };
}

export function create(ctx) {
  const st = ctx.saved || { n: 0, solved: 0, ms: 0, delta: 0, log: [] };
  let pz, pos, step, failed, sel = null, flip = false, last = null, busy = true, startedAt = 0, hintSq = null, timers = [], paused = false, pausedAt = 0, over = false;
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  const board = h('div', { class: 'chess-board', role: 'grid', 'aria-label': 'Chess board' });
  const prompt = h('div', { class: 'chess-prompt', 'aria-live': 'polite' }), status = h('div', { class: 'ex-stats' }), eyebrow = h('p', { class: 'eyebrow' });
  const hintBtn = h('button', { class: 'btn quiet', onclick: hint }, 'Hint'), solBtn = h('button', { class: 'btn quiet', onclick: showSolution }, 'Show solution'), nextBtn = h('button', { class: 'btn', onclick: () => load() }, 'Next puzzle');
  const promo = h('div', { class: 'chess-promo', hidden: true });
  const el = h('div', { class: 'ex ex-chess' }, h('div', { class: 'ex-head' }, eyebrow, status),
    h('div', { class: 'chess-layout' }, h('div', { class: 'chess-wrap' }, board, promo), h('div', { class: 'chess-side' }, prompt, h('div', { class: 'chess-tools' }, hintBtn, solBtn, nextBtn),
      h('p', { class: 'hint' }, 'Select a piece, then its destination — or drag. Only the strongest move is accepted.'))));

  function load() {
    timers.forEach(clearTimeout); timers = [];
    const R = rng(`${ctx.seed}:chess:${st.n}:${S.chess.seen.length}`);
    pz = pickPuzzle(R, S.levels.chess.rating, S.chess.seen);
    pos = C.parseFen(pz.fen); step = 0; failed = false; sel = null; last = null; hintSq = null; busy = true; over = false;
    flip = pos.turn === 'w'; // the solver plays the side that moves second
    eyebrow.textContent = `Puzzle ${st.n + 1} · rated ${pz.rating}`;
    nextBtn.hidden = true; hintBtn.disabled = solBtn.disabled = false;
    say(`${flip ? 'Black' : 'White'} to move`, 'Watch the opponent’s move, then find the best reply.');
    paint();
    later(() => { play(pz.moves[0]); step = 1; busy = false; startedAt = performance.now(); say(`${flip ? 'Black' : 'White'} to move`, 'Find the best move.'); paint(); }, 650);
  }
  function say(title, sub, cls = '') { prompt.className = 'chess-prompt ' + cls; put(prompt, h('h3', null, title), h('p', null, sub)); }
  function play(u) { const m = C.findUci(pos, u); const s = C.san(pos, m); last = [m.from, m.to]; pos = C.make(pos, m); return s; }

  function tryMove(from, to, promoPiece) {
    const cands = C.legalMoves(pos).filter((m) => m.from === from && m.to === to);
    if (!cands.length) return false;
    if (cands.length > 1 && !promoPiece) { askPromo(from, to); return true; }
    const m = cands.find((x) => !x.promo || x.promo === promoPiece), u = C.uci(m), after = C.make(pos, m);
    const right = u === pz.moves[step] || C.status(after).mate;
    sel = null; hintSq = null;
    if (!right) {
      const first = !failed; failed = true;
      if (first) finishPuzzle(false, true);
      say('Not the strongest move', 'Try again, ask for a hint, or view the solution.', 'bad');
      board.classList.remove('shake'); void board.offsetWidth; board.classList.add('shake'); paint(); return true;
    }
    last = [m.from, m.to]; pos = after; step++; paint();
    if (step >= pz.moves.length || C.status(pos).mate) return solved(), true;
    busy = true; say('Correct', 'Keep going…', 'ok');
    later(() => { play(pz.moves[step]); step++; busy = false; say(`${flip ? 'Black' : 'White'} to move`, 'Find the next move.'); paint(); }, 500);
    return true;
  }
  function solved() {
    busy = true; over = true;
    if (!failed) finishPuzzle(true);
    const names = pz.themes.map((t) => THEME[t]).filter(Boolean).join(' · ');
    say(failed ? 'Solved after a correction' : 'Solved', names, 'ok');
    hintBtn.disabled = solBtn.disabled = true; nextBtn.hidden = false; paint();
    if (!failed) later(load, 1500);
  }
  // counted once per puzzle: a wrong first attempt, a hint or a revealed solution scores as a miss
  function finishPuzzle(ok, stillPlaying = false) {
    if (pz.counted) return; pz.counted = true;
    const ms = performance.now() - startedAt;
    st.n++; st.ms += ms; if (ok) st.solved++;
    const d = ctx.adaptive ? chessOutcome(pz.rating, ok) : 0; st.delta += d;
    st.log.push([pz.id, pz.rating, ok ? 1 : 0, Math.round(ms / 1000)]);
    S.chess.seen.push(pz.id); if (S.chess.seen.length > PUZZLES.length - 50) S.chess.seen.splice(0, 400);
    ctx.onChange(); if (!stillPlaying) paint();
  }
  function hint() { if (busy || over) return; if (!failed) { failed = true; finishPuzzle(false, true); } hintSq = C.sq(pz.moves[step].slice(0, 2)); say('Hint', `Look at the ${NAMES[pos.b[hintSq].toLowerCase()]} on ${C.sqName(hintSq)}.`); paint(); }
  function showSolution() {
    if (busy || over) return;
    if (!failed) { failed = true; finishPuzzle(false, true); }
    busy = true; over = true; hintBtn.disabled = solBtn.disabled = true; sel = null;
    const line = [];
    const go = () => {
      if (step >= pz.moves.length) { say('Solution', line.join('  '), ''); nextBtn.hidden = false; return; }
      line.push(play(pz.moves[step])); step++; paint(); say('Solution', line.join('  ')); later(go, 800);
    };
    go();
  }
  function askPromo(from, to) {
    clear(promo); promo.hidden = false;
    for (const p of 'qrbn') promo.append(h('button', { class: 'btn quiet', 'aria-label': `Promote to ${NAMES[p]}`, onclick: () => { promo.hidden = true; tryMove(from, to, p); } }, pieceEl(pos.turn === 'w' ? p.toUpperCase() : p)));
  }
  function paint() {
    clear(board);
    const targets = sel != null ? C.legalMoves(pos).filter((m) => m.from === sel).map((m) => m.to) : [];
    const chk = C.inCheck(pos) ? C.kingSquare(pos.b, pos.turn) : -1;
    for (let k = 0; k < 64; k++) {
      const i = flip ? 63 - k : k, r = i >> 3, c = i & 7, p = pos.b[i];
      const cell = h('button', {
        class: 'sq ' + ((r + c) % 2 ? 'dark' : 'light') + (i === sel ? ' sel' : '') + (last && last.includes(i) ? ' last' : '') + (targets.includes(i) ? (p ? ' cap' : ' tgt') : '') + (i === chk ? ' check' : '') + (i === hintSq ? ' hinted' : ''),
        'data-sq': i, 'aria-label': `${C.sqName(i)}${p ? ` ${C.colorOf(p) === 'w' ? 'white' : 'black'} ${NAMES[p.toLowerCase()]}` : ''}`,
      }, p ? pieceEl(p) : null,
      (flip ? c === 7 : c === 0) ? h('i', { class: 'rank' }, 8 - r) : null, (flip ? r === 0 : r === 7) ? h('i', { class: 'file' }, C.FILES[c]) : null);
      board.append(cell);
    }
    put(status, h('span', null, h('b', null, `${st.solved}/${st.n}`), ' solved'), h('span', null, h('b', null, S.levels.chess.rating), ' rating'),
      st.delta ? h('span', { class: st.delta > 0 ? 'up' : 'down' }, h('b', null, (st.delta > 0 ? '+' : '') + st.delta), ' today') : null);
  }
  const sqOf = (e) => { const t = document.elementFromPoint(e.clientX, e.clientY); const b = t && t.closest('.sq'); return b && board.contains(b) ? +b.dataset.sq : null; };
  let downSq = null;
  board.addEventListener('pointerdown', (e) => {
    if (busy || paused) return;
    const i = sqOf(e); if (i == null) return;
    const p = pos.b[i]; downSq = null;
    if (sel != null && sel !== i && tryMove(sel, i)) return;
    if (p && C.colorOf(p) === pos.turn) { sel = sel === i ? null : i; downSq = i; paint(); } else { sel = null; paint(); }
  });
  board.addEventListener('pointerup', (e) => { if (busy || downSq == null) return; const i = sqOf(e); if (i != null && i !== downSq) { sel = downSq; tryMove(downSq, i) || paint(); } downSq = null; });
  board.addEventListener('keydown', (e) => {   // keyboard: Enter/Space on a focused square acts as a click
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const b = e.target.closest('.sq'); if (!b || busy) return; e.preventDefault();
    const i = +b.dataset.sq, p = pos.b[i];
    if (sel != null && sel !== i && tryMove(sel, i)) return;
    sel = p && C.colorOf(p) === pos.turn ? i : null; paint(); board.querySelector(`[data-sq="${i}"]`)?.focus();
  });
  loadSprite(); load();

  return {
    el,
    focus() {},
    setPaused(p) { if (p && !paused) pausedAt = performance.now(); if (!p && paused) startedAt += performance.now() - pausedAt; paused = p; },
    snapshot: () => st,
    unfinished: () => false,
    result() {
      timers.forEach(clearTimeout);
      if (!st.n) return null;
      const accuracy = st.solved / st.n;
      return {
        level: S.levels.chess.rating, items: st.n, correct: st.solved, accuracy, completed: true, score: Math.round(accuracy * 100), avgMs: st.ms / st.n,
        summary: `${st.solved} of ${st.n} solved cleanly · rating ${S.levels.chess.rating} (${st.delta >= 0 ? '+' : ''}${st.delta})`,
        detail: { delta: st.delta, puzzles: st.log },
      };
    },
    destroy() { timers.forEach(clearTimeout); },
    _debug: () => ({ pz, step, pos }),
  };
}

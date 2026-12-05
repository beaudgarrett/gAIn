// Compact, complete chess rules engine: legal move generation (castling, en passant,
// promotion), check / checkmate / stalemate detection and SAN output.
// Board index 0 = a8 … 63 = h1. Verified against standard perft counts (see tests).

export const FILES = 'abcdefgh';
export const sq = (n) => (8 - +n[1]) * 8 + FILES.indexOf(n[0]);
export const sqName = (i) => FILES[i & 7] + (8 - (i >> 3));
export const colorOf = (p) => (p === p.toUpperCase() ? 'w' : 'b');

export function parseFen(fen) {
  const [pos, turn, castle, ep, half, full] = fen.trim().split(/\s+/);
  const b = new Array(64).fill(null);
  let i = 0;
  for (const c of pos) {
    if (c === '/') continue;
    if (c >= '1' && c <= '8') i += +c;
    else b[i++] = c;
  }
  return {
    b, turn: turn || 'w', castle: !castle || castle === '-' ? '' : castle,
    ep: ep && ep !== '-' ? sq(ep) : -1, half: +half || 0, full: +full || 1,
  };
}

export function toFen(st) {
  let s = '';
  for (let r = 0; r < 8; r++) {
    let e = 0;
    for (let c = 0; c < 8; c++) {
      const p = st.b[r * 8 + c];
      if (!p) e++;
      else { if (e) { s += e; e = 0; } s += p; }
    }
    if (e) s += e;
    if (r < 7) s += '/';
  }
  return `${s} ${st.turn} ${st.castle || '-'} ${st.ep >= 0 ? sqName(st.ep) : '-'} ${st.half} ${st.full}`;
}

const KNIGHT = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
const DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const ORTH = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const ALL = [...DIAG, ...ORTH];
const on = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

export function attacked(b, s, by) {
  const r = s >> 3, c = s & 7, w = by === 'w';
  const pr = w ? r + 1 : r - 1;
  for (const dc of [-1, 1]) if (on(pr, c + dc) && b[pr * 8 + c + dc] === (w ? 'P' : 'p')) return true;
  for (const [dr, dc] of KNIGHT) if (on(r + dr, c + dc) && b[(r + dr) * 8 + c + dc] === (w ? 'N' : 'n')) return true;
  for (const [dr, dc] of ALL) if (on(r + dr, c + dc) && b[(r + dr) * 8 + c + dc] === (w ? 'K' : 'k')) return true;
  for (let d = 0; d < 8; d++) {
    const [dr, dc] = ALL[d];
    let rr = r + dr, cc = c + dc;
    while (on(rr, cc)) {
      const p = b[rr * 8 + cc];
      if (p) {
        if (colorOf(p) === by) {
          const t = p.toLowerCase();
          if (t === 'q' || (d < 4 ? t === 'b' : t === 'r')) return true;
        }
        break;
      }
      rr += dr; cc += dc;
    }
  }
  return false;
}

export function kingSquare(b, color) { return b.indexOf(color === 'w' ? 'K' : 'k'); }
export function inCheck(st, color = st.turn) {
  const k = kingSquare(st.b, color);
  return k >= 0 && attacked(st.b, k, color === 'w' ? 'b' : 'w');
}

function pseudo(st) {
  const { b, turn } = st, out = [], w = turn === 'w', enemy = w ? 'b' : 'w';
  for (let s = 0; s < 64; s++) {
    const p = b[s];
    if (!p || colorOf(p) !== turn) continue;
    const r = s >> 3, c = s & 7, t = p.toLowerCase();
    if (t === 'p') {
      const dir = w ? -1 : 1, start = w ? 6 : 1, last = w ? 0 : 7;
      const push = (to, extra) => {
        if ((to >> 3) === last) for (const promo of 'qrbn') out.push({ from: s, to, promo, ...extra });
        else out.push({ from: s, to, ...extra });
      };
      if (on(r + dir, c) && !b[(r + dir) * 8 + c]) {
        push((r + dir) * 8 + c);
        if (r === start && !b[(r + 2 * dir) * 8 + c]) out.push({ from: s, to: (r + 2 * dir) * 8 + c });
      }
      for (const dc of [-1, 1]) {
        if (!on(r + dir, c + dc)) continue;
        const to = (r + dir) * 8 + c + dc, q = b[to];
        if (q && colorOf(q) === enemy) push(to, { capture: true });
        else if (to === st.ep && !q) out.push({ from: s, to, capture: true, ep: true });
      }
    } else if (t === 'n' || t === 'k') {
      for (const [dr, dc] of t === 'n' ? KNIGHT : ALL) {
        if (!on(r + dr, c + dc)) continue;
        const to = (r + dr) * 8 + c + dc, q = b[to];
        if (!q) out.push({ from: s, to });
        else if (colorOf(q) === enemy) out.push({ from: s, to, capture: true });
      }
      if (t === 'k') {
        const home = w ? 60 : 4;
        if (s === home && !attacked(b, home, enemy)) {
          if (st.castle.includes(w ? 'K' : 'k') && !b[home + 1] && !b[home + 2] && b[home + 3] === (w ? 'R' : 'r')
            && !attacked(b, home + 1, enemy) && !attacked(b, home + 2, enemy)) out.push({ from: s, to: home + 2, castle: true });
          if (st.castle.includes(w ? 'Q' : 'q') && !b[home - 1] && !b[home - 2] && !b[home - 3] && b[home - 4] === (w ? 'R' : 'r')
            && !attacked(b, home - 1, enemy) && !attacked(b, home - 2, enemy)) out.push({ from: s, to: home - 2, castle: true });
        }
      }
    } else {
      const dirs = t === 'b' ? DIAG : t === 'r' ? ORTH : ALL;
      for (const [dr, dc] of dirs) {
        let rr = r + dr, cc = c + dc;
        while (on(rr, cc)) {
          const to = rr * 8 + cc, q = b[to];
          if (!q) out.push({ from: s, to });
          else { if (colorOf(q) === enemy) out.push({ from: s, to, capture: true }); break; }
          rr += dr; cc += dc;
        }
      }
    }
  }
  return out;
}

export function make(st, m) {
  const b = st.b.slice(), p = b[m.from], w = st.turn === 'w', t = p.toLowerCase();
  let castle = st.castle, ep = -1;
  const capture = !!b[m.to] || m.ep;
  b[m.from] = null;
  if (t === 'p' && m.to === st.ep && st.ep >= 0 && (m.from & 7) !== (m.to & 7) && !b[m.to]) b[(m.from >> 3) * 8 + (m.to & 7)] = null;
  b[m.to] = m.promo ? (w ? m.promo.toUpperCase() : m.promo.toLowerCase()) : p;
  if (t === 'k') {
    if (m.to - m.from === 2) { b[m.to - 1] = b[m.to + 1]; b[m.to + 1] = null; }
    if (m.to - m.from === -2) { b[m.to + 1] = b[m.to - 2]; b[m.to - 2] = null; }
    castle = castle.replace(w ? /[KQ]/g : /[kq]/g, '');
  }
  if (t === 'p' && Math.abs(m.to - m.from) === 16) ep = (m.from + m.to) / 2;
  for (const [s, f] of [[56, 'Q'], [63, 'K'], [0, 'q'], [7, 'k']]) if (m.from === s || m.to === s) castle = castle.replace(f, '');
  return { b, turn: w ? 'b' : 'w', castle, ep, half: t === 'p' || capture ? 0 : st.half + 1, full: st.full + (w ? 0 : 1) };
}

export function legalMoves(st) {
  const me = st.turn, enemy = me === 'w' ? 'b' : 'w';
  return pseudo(st).filter((m) => {
    const n = make(st, m);
    return !attacked(n.b, kingSquare(n.b, me), enemy);
  });
}

export function status(st) {
  const moves = legalMoves(st), check = inCheck(st);
  return { check, mate: check && !moves.length, stalemate: !check && !moves.length, moves };
}

export const uci = (m) => sqName(m.from) + sqName(m.to) + (m.promo || '');
export function findUci(st, u) { return legalMoves(st).find((m) => uci(m) === u) || null; }

export function san(st, m) {
  const p = st.b[m.from], t = p.toUpperCase();
  let s;
  if (t === 'K' && Math.abs(m.to - m.from) === 2) s = m.to > m.from ? 'O-O' : 'O-O-O';
  else {
    const cap = !!st.b[m.to] || (t === 'P' && (m.from & 7) !== (m.to & 7));
    if (t === 'P') s = (cap ? FILES[m.from & 7] + 'x' : '') + sqName(m.to) + (m.promo ? '=' + m.promo.toUpperCase() : '');
    else {
      const others = legalMoves(st).filter((o) => o.to === m.to && o.from !== m.from && st.b[o.from] === p);
      let dis = '';
      if (others.length) {
        if (!others.some((o) => (o.from & 7) === (m.from & 7))) dis = FILES[m.from & 7];
        else if (!others.some((o) => (o.from >> 3) === (m.from >> 3))) dis = String(8 - (m.from >> 3));
        else dis = sqName(m.from);
      }
      s = t + dis + (cap ? 'x' : '') + sqName(m.to);
    }
  }
  const n = make(st, m), stt = status(n);
  return s + (stt.mate ? '#' : stt.check ? '+' : '');
}

export function perft(st, d) {
  if (d === 0) return 1;
  let n = 0;
  for (const m of legalMoves(st)) n += perft(make(st, m), d - 1);
  return n;
}

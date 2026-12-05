import test from 'node:test';
import assert from 'node:assert/strict';
import { parseFen, toFen, perft, legalMoves, make, findUci, san, status } from '../../js/lib/chess.js';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
test('perft: start position', () => {
  const s = parseFen(START);
  assert.equal(perft(s, 1), 20); assert.equal(perft(s, 2), 400); assert.equal(perft(s, 3), 8902); assert.equal(perft(s, 4), 197281);
});
test('perft: kiwipete (castling, pins, en passant)', () => {
  const s = parseFen('r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1');
  assert.equal(perft(s, 1), 48); assert.equal(perft(s, 2), 2039); assert.equal(perft(s, 3), 97862);
});
test('perft: en passant / promotion positions', () => {
  assert.equal(perft(parseFen('8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1'), 4), 43238);
  assert.equal(perft(parseFen('r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1'), 3), 9467);
  assert.equal(perft(parseFen('rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8'), 3), 62379);
});
test('fen round trip and SAN', () => {
  assert.equal(toFen(parseFen(START)), START);
  let s = parseFen(START);
  for (const [u, expect] of [['e2e4', 'e4'], ['e7e5', 'e5'], ['g1f3', 'Nf3'], ['b8c6', 'Nc6'], ['f1c4', 'Bc4'], ['g8f6', 'Nf6'], ['e1g1', 'O-O']]) {
    const m = findUci(s, u); assert.ok(m, u); assert.equal(san(s, m), expect); s = make(s, m);
  }
  const mate = parseFen('6k1/5ppp/8/8/8/8/8/R3K3 w Q - 0 1');
  const m = findUci(mate, 'a1a8'); assert.equal(san(mate, m), 'Ra8#'); assert.ok(status(make(mate, m)).mate);
});

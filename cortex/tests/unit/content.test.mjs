import test from 'node:test';
import assert from 'node:assert/strict';
import { WORDS } from '../../js/data/words.js';
import { CARDS } from '../../js/data/knowledge.js';
import { PUZZLES } from '../../js/data/puzzles.js';
import * as xw from '../../js/lib/crossword.js';
import { parseFen, findUci, make, status } from '../../js/lib/chess.js';

test('crossword: 120 daily puzzles per level build and validate', () => {
  const dict = new Set(WORDS.map((w) => w[0]));
  for (let level = 1; level <= 5; level++) for (let d = 0; d < 120; d++) {
    const pz = xw.generate(`day-${d}`, level, WORDS);
    assert.deepEqual(xw.validate(pz, dict), []);
    assert.ok(pz.words.length >= 5, `level ${level} day ${d}: ${pz.words.length} words`);
    assert.deepEqual(xw.generate(`day-${d}`, level, WORDS).words.map((w) => w.word), pz.words.map((w) => w.word));
  }
});
test('crossword validator rejects broken grids', () => {
  const pz = xw.generate('v', 3, WORDS);
  const bad = structuredClone(pz); bad.cells[bad.words[0].r][bad.words[0].c] = 'Q';
  assert.ok(xw.validate(bad).length > 0);
});
test('chess: every bundled puzzle line is legal; mate puzzles end in mate', () => {
  assert.ok(PUZZLES.length > 1000);
  for (const line of PUZZLES) {
    const [id, fen, moves, , themes] = line.split('|');
    let st = parseFen(fen);
    for (const u of moves.split(' ')) { const m = findUci(st, u); assert.ok(m, `${id} ${u}`); st = make(st, m); }
    if (/mateIn|Mate/.test(themes)) assert.ok(status(st).mate, id);
  }
});
test('knowledge cards are well formed', () => {
  assert.equal(new Set(CARDS.map((c) => c.id)).size, CARDS.length);
  for (const c of CARDS) { assert.ok(c.t && c.b && c.q && c.a.length, c.id); assert.ok(!c.q.toLowerCase().includes(c.a[0].toLowerCase()), c.id); }
});

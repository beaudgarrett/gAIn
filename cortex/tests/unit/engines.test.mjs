import test from 'node:test';
import assert from 'node:assert/strict';
import { rng, answerMatches, addDays } from '../../js/lib/util.js';
import * as sudoku from '../../js/lib/sudoku.js';
import * as math from '../../js/lib/mathgen.js';
import * as srs from '../../js/lib/srs.js';

test('sudoku: unique solution at every level, deterministic per seed', () => {
  for (let level = 1; level <= 6; level++) for (const seed of ['2026-01-01', '2026-06-15', 'x']) {
    const p = sudoku.generate(seed, level);
    assert.equal(sudoku.countSolutions(p.puzzle, 2), 1, `level ${level} seed ${seed}`);
    p.puzzle.forEach((v, i) => v && assert.equal(v, p.solution[i]));
    assert.ok(p.clues <= sudoku.LEVELS[level] + 6, `level ${level} has ${p.clues} clues`);
    if (level <= 3) assert.ok(sudoku.solvableBySingles(p.puzzle));
    assert.deepEqual(sudoku.generate(seed, level).puzzle, p.puzzle);
  }
});

test('math: answers verified numerically, parser round-trips displayed answers', () => {
  const R = rng('math-test');
  for (const cat of math.CATS) for (let L = 1; L <= 6; L++) for (let i = 0; i < 200; i++) {
    const p = math.makeProblem(R, cat, L);
    assert.ok(Number.isFinite(p.answer), `${cat} L${L} ${p.text}`);
    assert.ok(math.check(p, p.show.replace('≈ ', '')).ok, `${cat} L${L}: ${p.text} → ${p.show}`);
    if (!p.est) assert.ok(!math.check(p, String(p.answer + 1)).ok);
    if (cat === 'prob') assert.ok(p.answer >= 0 && p.answer <= 1, p.text);
    if (cat === 'alg') { // substitute x back into the printed equation
      const eq = p.text.replace('Solve for x:', '').replace(/−/g, '-').replace(/(\d)\(/g, '$1*(').replace(/(\d)x/g, '$1*x');
      const [l, r] = eq.split('=').map((side) => Function('x', `return ${side}`)(p.answer));
      assert.equal(l, r, p.text);
    }
    if (cat === 'mult' || cat === 'div') { const [a, op, b] = p.text.split(' '); assert.equal(op === '×' ? a * b : a / b, p.answer); }
  }
});
test('math: answer parser', () => {
  assert.equal(math.parseAnswer('3/4'), 0.75); assert.equal(math.parseAnswer('1 1/2'), 1.5); assert.equal(math.parseAnswer('x = -4'), -4);
  assert.equal(math.parseAnswer('12.5%'), 12.5); assert.equal(math.parseAnswer('1,200'), 1200); assert.equal(math.parseAnswer('abc'), null); assert.equal(math.parseAnswer('1/0'), null);
});
test('math: promotion needs repeated fast accuracy; errors demote', () => {
  const m = math.ensureState({});
  math.applyOutcome(m, 'mult', true, 2); math.applyOutcome(m, 'mult', true, 2);
  assert.equal(m.cats.mult.level, 1);
  math.applyOutcome(m, 'mult', true, 60); // correct but slow: no promotion
  assert.equal(m.cats.mult.level, 1);
  math.applyOutcome(m, 'mult', true, 2);
  assert.equal(m.cats.mult.level, 2);
  math.applyOutcome(m, 'mult', false, 2); math.applyOutcome(m, 'mult', false, 2);
  assert.equal(m.cats.mult.level, 1);
});

test('srs: intervals expand on success and reset on lapse', () => {
  const c = srs.newCardState('2026-01-01');
  assert.equal(c.due, '2026-01-02');
  srs.review(c, true, '2026-01-02'); assert.equal(c.interval, 1);
  srs.review(c, true, c.due); assert.equal(c.interval, 3);
  srs.review(c, true, c.due); assert.ok(c.interval >= 7);
  const before = c.interval;
  srs.review(c, true, c.due); assert.ok(c.interval > before);
  srs.review(c, false, c.due); assert.equal(c.interval, 1); assert.equal(c.lapses, 1);
  assert.equal(c.due, addDays(c.history.at(-1)[0], 1));
  assert.equal(srs.retention({ c }).n, 5);
});

test('typed answers: tolerant of case, articles and small typos, strict on numbers', () => {
  assert.ok(answerMatches('the Mitochondria', ['mitochondria']));
  assert.ok(answerMatches('mitocondria', ['mitochondria']));
  assert.ok(!answerMatches('1790', ['1789']));
  assert.ok(answerMatches('1,789', ['1789']));
  assert.ok(!answerMatches('cat', ['car']));
});

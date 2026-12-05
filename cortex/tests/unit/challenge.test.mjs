import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate, tryEvaluate, close, splitList } from '../../js/lib/mathexpr.js';
import { splitTex } from '../../js/lib/tex.js';
import katex from '../../vendor/katex/katex.mjs';
import { PROBLEMS } from '../../js/data/challenge/index.js';
import { S } from '../../js/store.js';
import * as CH from '../../js/lib/challenge.js';
import { DISCIPLINES } from '../../js/lib/disciplines.js';
import { addDays, today } from '../../js/lib/util.js';

test('answer evaluator: exact forms, implicit multiplication, LaTeX fractions, rejection of junk', () => {
  const eq = (s, v) => assert.ok(Math.abs(evaluate(s) - v) < 1e-9, `${s} → ${evaluate(s)}`);
  eq('pi/4', Math.PI / 4); eq('2π', 2 * Math.PI); eq('sqrt(2)/2', Math.SQRT1_2); eq('ln 2', Math.LN2); eq('e^2', Math.E ** 2); eq('7!', 5040);
  eq('C(11,3)', 165); eq('1-(5/6)^4', 1 - (5 / 6) ** 4); eq('-3^2', -9); eq('2^-1', 0.5); eq('\\frac{\\pi}{4}', Math.PI / 4); eq('x = 3(4+1)', 15); eq('50%', 0.5);
  for (const bad of ['', 'alert(1)', '2+', 'foo', '1/0', '(2', 'constructor']) assert.equal(tryEvaluate(bad).ok, false, bad);
  assert.ok(close(0.3333, 1 / 3)); assert.ok(!close(0.34, 1 / 3)); assert.ok(!close(165.2, 165)); assert.ok(close(165, 165));
  assert.deepEqual(splitList('1, C(4,2); 3'), ['1', 'C(4,2)', '3']);
});

test('problem bank: structure, levels, and every LaTeX fragment typesets', () => {
  assert.equal(new Set(PROBLEMS.map((p) => p.id)).size, PROBLEMS.length);
  for (const d of DISCIPLINES) {
    const ps = PROBLEMS.filter((p) => p.d === d);
    assert.ok(ps.length >= 15, `${d} has ${ps.length}`);
    for (let L = 1; L <= 4; L++) assert.ok(ps.some((p) => p.level === L), `${d} level ${L}`);
  }
  for (const p of PROBLEMS) {
    assert.ok(DISCIPLINES.includes(p.d) && p.level >= 1 && p.level <= 4 && p.title && p.concept, p.id);
    assert.equal(p.hints.length, 3, p.id); assert.ok(p.solution.length >= 3, p.id);
    assert.ok(!p.statement.toLowerCase().includes(p.concept.toLowerCase()), `${p.id} statement names its technique`);
    const strings = [p.statement, ...p.hints, ...p.solution, ...(p.alternatives || []).map((a) => a.text)];
    for (const s of strings) for (const part of splitTex(s)) if (part.tex) katex.renderToString(part.tex, { throwOnError: true, displayMode: part.display, strict: 'ignore' });
    const a = p.answer;
    if (a.kind === 'number') assert.ok(Number.isFinite(a.value), p.id);
    else if (a.kind === 'set') assert.ok(a.values.length && a.values.every(Number.isFinite), p.id);
    else if (a.kind === 'text') assert.ok(a.accept.length, p.id);
    else if (a.kind === 'proof') assert.ok(a.rubric.length >= 3 && a.rubric.every((r) => r.label && r.keys.some((k) => k.length >= 3)), p.id);
    else assert.fail(`${p.id}: unknown answer kind`);
    if (a.kind !== 'proof') { assert.ok(p.answerTex, p.id); katex.renderToString(p.answerTex, { throwOnError: true, strict: 'ignore' }); }
  }
});

test('grading: the stated answer is accepted in each kind, a wrong one is not', () => {
  for (const p of PROBLEMS) {
    const a = p.answer;
    if (a.kind === 'number') { assert.ok(CH.grade(p, String(a.value)).correct, p.id); assert.ok(!CH.grade(p, String(a.value + 1)).correct, p.id); }
    if (a.kind === 'set') { assert.ok(CH.grade(p, [...a.values].reverse().join(', ')).correct, p.id); assert.ok(!CH.grade(p, a.values.slice(1).join(',') || '999983').correct, p.id); }
    if (a.kind === 'text') { assert.ok(CH.grade(p, a.accept[0]).correct, p.id); assert.ok(!CH.grade(p, 'zzzz').correct, p.id); }
    if (a.kind === 'proof') { assert.equal(CH.grade(p, '', 'nothing relevant here').correct, false, p.id); }
  }
  const any = PROBLEMS.find((p) => p.answer.kind === 'number');
  assert.equal(CH.grade(any, 'not a number').unreadable, true);
});

test('selection and adaptivity: rotation, no repeats, promotion, easing, revisiting', () => {
  CH.ensure();
  const seenDisc = [], seenIds = new Set();
  for (let i = 0; i < 7; i++) {
    const { problem } = CH.pick(`day${i}`);
    assert.equal(problem.level, 1, 'starts at undergraduate level'); assert.ok(!seenIds.has(problem.id));
    seenIds.add(problem.id); seenDisc.push(problem.d);
    CH.recordOutcome(problem, { correct: true, credit: 1, hints: 0, secs: 500 });
  }
  assert.equal(new Set(seenDisc).size, 7, 'all seven disciplines are visited before any repeats');
  assert.ok(Object.values(S.levels.challenge.disc).every((d) => d.level === 1), 'one solve is not enough to raise difficulty');
  // a second clean solve in the same discipline promotes it; hinted solves do not
  const d0 = seenDisc[0];
  const second = PROBLEMS.find((p) => p.d === d0 && !seenIds.has(p.id));
  CH.recordOutcome(second, { correct: true, credit: 1, hints: 0, secs: 400 });
  assert.equal(S.levels.challenge.disc[d0].level, 2);
  const d1 = seenDisc[1], p1 = PROBLEMS.filter((p) => p.d === d1 && !seenIds.has(p.id));
  CH.recordOutcome(p1[0], { correct: true, credit: 1, hints: 3, secs: 800 });
  assert.equal(S.levels.challenge.disc[d1].level, 1, 'a heavily hinted solve does not promote');
  assert.ok(S.challenge.struggles.some((s) => s.id === p1[0].id), 'and is queued for revisiting');
  // two misses ease the level
  const more = PROBLEMS.filter((p) => p.d === d0 && !seenIds.has(p.id) && p.id !== second.id);
  CH.recordOutcome(more[0], { correct: false, credit: 0, hints: 1, secs: 900 }); CH.recordOutcome(more[1], { correct: false, credit: 0, hints: 0, secs: 900 });
  assert.equal(S.levels.challenge.disc[d0].level, 1);
  assert.equal(CH.scoreOf({ correct: true, hints: 2 }), 70); assert.equal(CH.scoreOf({ correct: false, hints: 0 }), 0);
  // struggles older than a few days come back on the revisit cadence
  S.challenge.struggles.forEach((s) => { s.day = addDays(today(), -20); });
  let revisited = false;
  for (let i = 0; i < 6 && !revisited; i++) { const pk = CH.pick(`later${i}`); revisited = pk.revisit; if (!revisited) CH.recordOutcome(pk.problem, { correct: true, credit: 1, hints: 0, secs: 300 }); }
  assert.ok(revisited, 'a struggled concept is revisited');
  // problems never repeat: once every one has been used the bank is out
  const used = new Set(S.challenge.history.map((x) => x.id));
  for (let i = 0; i < PROBLEMS.length + 5; i++) {
    const pk = CH.pick(`drain${i}`); if (!pk.problem) break;
    assert.ok(!used.has(pk.problem.id), `${pk.problem.id} was offered twice`); used.add(pk.problem.id);
    CH.recordOutcome(pk.problem, { correct: i % 3 > 0, credit: 1, hints: 0, secs: 300 });
  }
  assert.equal(used.size, PROBLEMS.length, 'every problem is used exactly once');
  assert.equal(CH.pick('after').problem, null, 'then the bank is out');
});

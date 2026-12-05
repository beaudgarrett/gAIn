// End-to-end test: plays a complete daily session in a real browser, then checks persistence,
// resume, day rollover, spaced repetition, every screen, and offline start-up.
// Run with: npm run test:e2e   (needs Playwright with Chromium available)
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');

const PORT = 4391, URL_ = `http://localhost:${PORT}/`;
const server = spawn('node', ['tools/serve.mjs'], { env: { ...process.env, PORT }, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 700));
const browser = await chromium.launch();
const errors = [];
let passed = 0;
const step = async (name, fn) => { try { await fn(); passed++; console.log(`  ok  ${name}`); } catch (e) { console.log(`FAIL  ${name}\n      ${e.message.split('\n').join('\n      ')}`); process.exitCode = 1; } };
const newPage = async (ctx) => { const p = await ctx.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => m.type() === 'error' && errors.push(m.text())); return p; };
const dbg = (p) => p.evaluate(() => { const d = window.__cortexInst._debug(); return JSON.parse(JSON.stringify(d)); });
const data = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('cortex.v1')));
const sqSel = (name) => `[data-sq="${(8 - +name[1]) * 8 + 'abcdefgh'.indexOf(name[0])}"]`;

try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 950 } });
  const p = await newPage(ctx);
  await p.goto(URL_);
  // shorten the last exercise so the time-out path is exercised quickly
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('cortex.v1') || 'null'); });
  await p.waitForSelector('.stack-row');

  await step('dashboard shows greeting, seven exercises and empty metrics', async () => {
    assert.equal(await p.locator('.stack-row').count(), 7);
    assert.match(await p.locator('.hero h1').innerText(), /^Good (morning|afternoon|evening)\.$/);
    assert.match(await p.locator('.cta').innerText(), /Begin Daily Session\s*·\s*45 min/);
    assert.equal((await p.locator('.trio b').first().innerText()).trim(), '0');
  });

  await step('custom duration applies to today’s session', async () => {
    await p.evaluate(() => { location.hash = '#/settings'; });
    await p.waitForSelector('.stepper');
    await p.locator('.stepper').nth(5).locator('button').first().click();   // critical thinking 4 → 3
    assert.match(await p.locator('.panel-head .meta').first().innerText(), /44 min/);
    await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('cortex.v1')); });
    await p.evaluate(() => { location.hash = '#/today'; });
    await p.waitForSelector('.cta');
    assert.match(await p.locator('.cta').innerText(), /44 min/);
  });

  // make the final exercise very short to test automatic time-out without waiting minutes
  await p.evaluate(async () => { const m = await import('./js/store.js'); const d = Object.values(m.S.sessions)[0]; d.steps[5].allotted = 14; m.saveNow(); });

  await step('sudoku: mistakes, pencil marks, undo, keyboard entry, completion', async () => {
    await p.locator('button.cta').click();
    await p.waitForSelector('.sdk-grid');
    assert.match(await p.locator('.tr-clock').innerText(), /^(7:00|6:5\d)$/);
    const { solution, puzzle } = await dbg(p);
    assert.equal(solution.length, 81);
    const empties = puzzle.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
    const first = empties[0], wrong = (solution[first] % 9) + 1;
    await p.locator('.sdk-cell').nth(first).click();
    await p.keyboard.press(`Digit${wrong}`);
    assert.ok(await p.locator('.sdk-cell.wrong').count() === 1, 'wrong digit is flagged');
    assert.match(await p.locator('.ex-stats').innerText(), /1 mistake/);
    await p.keyboard.press('Backspace');
    await p.keyboard.press('n'); await p.keyboard.press('Digit3'); await p.keyboard.press('Digit5');
    assert.equal(await p.locator('.sdk-cell').nth(first).locator('.notes').count(), 1, 'pencil marks shown');
    await p.keyboard.press('Control+z');
    await p.keyboard.press('n');
    for (const i of empties) { await p.locator('.sdk-cell').nth(i).click(); await p.keyboard.press(`Digit${solution[i]}`); }
    await p.waitForSelector('.tr-card h2');
    assert.equal(await p.locator('.tr-card h2').innerText(), 'Complete');
    assert.match(await p.locator('.tr-result').innerText(), /Solved with 1 mistake/);
    assert.match(await p.locator('.tr-next').innerText(), /Crossword/);
  });

  await step('crossword: navigation, check, completion', async () => {
    await p.locator('.tr-card .btn').first().click();
    await p.waitForSelector('.xw-grid');
    const { pz } = await dbg(p);
    assert.ok(pz.words.length >= 5);
    // a deliberate wrong letter is flagged by Check
    await p.locator('.xw-clues li').first().click();
    await p.keyboard.type('Q');
    await p.getByRole('button', { name: 'Check letters' }).click();
    const firstWord = [...pz.words].sort((a, b) => (a.dir === b.dir ? a.num - b.num : a.dir < b.dir ? -1 : 1))[0];
    if (firstWord.word[0] !== 'Q') assert.equal(await p.locator('.xw-cell.wrong').count(), 1);
    const order = [...pz.words.filter((w) => w.dir === 'a'), ...pz.words.filter((w) => w.dir === 'd')];
    for (let i = 0; i < order.length; i++) {
      if (await p.locator('.tr-card h2').count()) break;
      await p.locator('.xw-clues li').nth(i).click();
      // clicking a clue jumps to its first empty cell; refill the whole word from the start
      await p.evaluate(() => {});
      const w = order[i];
      const cellIndex = await p.evaluate(({ w, pz }) => { let n = -1; for (let r = 0; r < pz.rows; r++) for (let c = 0; c < pz.cols; c++) { if (pz.cells[r][c]) n++; if (r === w.r && c === w.c) return n; } }, { w, pz });
      await p.locator('.xw-cell').nth(cellIndex).click();
      if (!(await p.locator('.xw-clues li').nth(i).evaluate((el) => el.classList.contains('active')))) await p.locator('.xw-cell').nth(cellIndex).click();
      await p.keyboard.type(w.word, { delay: 5 });
    }
    await p.waitForSelector('.tr-card h2');
    assert.equal(await p.locator('.tr-card h2').innerText(), 'Complete');
    assert.match(await p.locator('.tr-result').innerText(), /Completed/);
  });

  await step('mental mathematics: typed answers, wrong answer feedback, skip', async () => {
    await p.locator('.tr-card .btn').first().click();
    await p.waitForSelector('.math-input');
    for (let i = 0; i < 7; i++) {
      await p.waitForFunction(() => !window.__cortexInst._debug().locked);
      const { prob } = await dbg(p);
      const good = prob.show.replace('≈ ', '');
      if (i === 2) { await p.fill('.math-input', 'abc'); await p.keyboard.press('Enter'); assert.match(await p.locator('.math-feedback').innerText(), /Enter a number/); }
      await p.fill('.math-input', i === 3 ? String(prob.answer + 1000) : good);
      await p.keyboard.press('Enter');
      const fb = await p.locator('.math-feedback').innerText();
      if (i === 3) assert.match(fb, /Answer:/); else assert.match(fb, /Correct|Close enough/);
    }
    assert.match(await p.locator('.ex-stats').innerText(), /6\/7 correct/);
    await p.getByRole('button', { name: 'Skip' }).click();
    await p.waitForSelector('.tr-card h2');
    assert.match(await p.locator('.tr-result').innerText(), /6 of 7 correct/);
    assert.match(await p.locator('.tr-result .big').innerText(), /86/);
  });

  await step('chess: wrong move rejected, correct line accepted, rating updates, pause/resume', async () => {
    await p.locator('.tr-card .btn').first().click();
    await p.waitForSelector('.chess-board');
    const solve = async (blunderFirst) => {
      await p.waitForFunction(() => window.__cortexInst._debug().step === 1);
      const { pz } = await dbg(p);
      if (blunderFirst) {
        const bad = await p.evaluate(async (expected) => { const C = await import('./js/lib/chess.js'); const { pos } = window.__cortexInst._debug();
          const m = C.legalMoves(pos).find((x) => C.uci(x) !== expected && !x.promo && !C.status(C.make(pos, x)).mate); return [C.sqName(m.from), C.sqName(m.to)]; }, pz.moves[1]);
        await p.locator(sqSel(bad[0])).click(); await p.locator(sqSel(bad[1])).click();
        assert.match(await p.locator('.chess-prompt').innerText(), /Not the strongest move/);
      }
      for (let i = 1; i < pz.moves.length; i += 2) {
        await p.waitForFunction((n) => window.__cortexInst._debug().step === n, i);
        const u = pz.moves[i];
        await p.locator(sqSel(u.slice(0, 2))).click();
        assert.ok(await p.locator('.sq.tgt, .sq.cap').count() > 0, 'legal targets are shown');
        await p.locator(sqSel(u.slice(2, 4))).click();
        if (u[4]) await p.locator('.chess-promo button').nth('qrbn'.indexOf(u[4])).click();
      }
      await p.waitForFunction(() => /Solved/.test(document.querySelector('.chess-prompt').innerText));
      return pz;
    };
    const r0 = (await data(p)).levels.chess.rating;
    const first = await solve(false);
    await p.waitForFunction((id) => window.__cortexInst._debug().pz.id !== id, first.id);
    const r1 = await p.evaluate(async () => (await import('./js/store.js')).S.levels.chess.rating);
    assert.ok(r1 > r0, `rating rose after a clean solve (${r0} → ${r1})`);
    await solve(true);
    const r2 = await p.evaluate(async () => (await import('./js/store.js')).S.levels.chess.rating);
    assert.ok(r2 < r1, `rating fell after a miss (${r1} → ${r2})`);
    assert.match(await p.locator('.ex-stats').innerText(), /1\/2 solved/);
    // pause stops the clock
    await p.getByRole('button', { name: 'Pause' }).click();
    const t1 = await p.locator('.tr-clock').innerText(); await p.waitForTimeout(1300);
    assert.equal(await p.locator('.tr-clock').innerText(), t1, 'clock is frozen while paused');
    await p.locator('.tr-veil .btn').click();
    await p.getByRole('button', { name: '+1 min' }).click();
    assert.match(await p.locator('.tr-clock').innerText(), /^[45]:\d\d$/);
    await p.getByRole('button', { name: 'Skip' }).click();
    await p.waitForSelector('.tr-card h2');
  });

  await step('active recall: new concepts are taught, then recalled by typing', async () => {
    await p.locator('.tr-card .btn').first().click();
    await p.waitForSelector('.recall-card');
    for (let i = 0; i < 2; i++) { assert.match(await p.locator('.ex-head .eyebrow').innerText(), /NEW CONCEPT/i); await p.getByRole('button', { name: 'I have read this' }).click(); }
    for (let i = 0; i < 2; i++) {
      await p.waitForSelector('.recall-input');
      const { cur } = await dbg(p);
      await p.fill('.recall-input', i === 0 ? cur.card.a[0] : 'definitely wrong');
      await p.keyboard.press('Enter');
      assert.match(await p.locator('.verdict').innerText(), i === 0 ? /Correct/ : /Not quite/);
      await p.getByRole('button', { name: 'Continue' }).click();
    }
    await p.waitForSelector('.tr-card h2');
    assert.match(await p.locator('.tr-result').innerText(), /2 new concepts, 1\/2 recalled/);
  });

  await step('critical thinking: reasoning required, rubric scoring, automatic time-out and session summary', async () => {
    await p.locator('.tr-card .btn').first().click();
    await p.waitForSelector('.think-text');
    assert.ok(await p.getByRole('button', { name: 'Submit reasoning' }).isDisabled(), 'cannot submit without reasoning');
    const { prob } = await dbg(p);
    const text = `I assume the following because each step matters. ${prob.rubric.map((r) => `Therefore I consider ${r.keys.find((k) => k.length >= 3)} carefully here.`).join(' ')} So my conclusion follows from these estimates.`;
    await p.fill('.think-text', text);
    await p.getByRole('button', { name: 'Submit reasoning' }).click();
    await p.waitForSelector('.think-score');
    const s1 = +(await p.locator('.think-score b').innerText());
    assert.ok(s1 >= 60, `rubric coverage is rewarded (score ${s1})`);
    await p.locator('.rubric input').first().uncheck();
    const s2 = +(await p.locator('.think-score b').innerText());
    assert.ok(s2 < s1, 'unticking a reasoning step lowers the score');
    // the 14-second allotment now expires → automatic transition to the summary
    await p.waitForSelector('.tr-veil .tr-card', { timeout: 20000 });
    assert.equal(await p.locator('.tr-veil h2').innerText(), 'Time');
    await p.waitForSelector('.tr-next', { timeout: 15000 });
    assert.match(await p.locator('.tr-next').innerText(), /Mathematical Challenge/);
  });

  await step('mathematical challenge: LaTeX, hints on request, scratchpad, graded answer, worked solution', async () => {
    await p.locator('.tr-card .btn').first().click();
    await p.waitForSelector('.ch-card');
    assert.match(await p.locator('.tr-clock').innerText(), /^(15:00|14:5\d)$/);
    const { prob } = await dbg(p);
    await p.waitForSelector('.ch-statement');
    if (/\$/.test(prob.statement)) await p.waitForSelector('.ch-statement .katex');
    assert.equal(await p.locator('.ch-hints li').count(), 0, 'no hint is shown until requested');
    assert.ok(!(await p.locator('.ex-head .eyebrow').innerText()).toLowerCase().includes(prob.concept.toLowerCase()), 'technique is not revealed upfront');
    await p.getByRole('button', { name: 'Request a hint' }).click();
    assert.equal(await p.locator('.ch-hints li').count(), 1);
    // handwriting on the scratchpad
    const box = await p.locator('.pad-canvas').boundingBox();
    await p.mouse.move(box.x + 60, box.y + 60); await p.mouse.down(); await p.mouse.move(box.x + 180, box.y + 120, { steps: 8 }); await p.mouse.move(box.x + 260, box.y + 70, { steps: 8 }); await p.mouse.up();
    const inked = await p.evaluate(() => { const c = document.querySelector('.pad-canvas'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; });
    assert.ok(inked, 'strokes are drawn on the canvas');
    await p.getByRole('button', { name: 'Typed' }).click();
    await p.fill('.pad-notes', 'Let $I = \\int_0^1 x\\,dx = \\frac12$');
    await p.waitForSelector('.pad-preview .katex');
    await p.getByRole('button', { name: 'Handwritten' }).click();
    const a = prob.answer;
    if (a.kind === 'proof') await p.fill('.ch-reasoning', a.rubric.map((r) => `Here I ${r.keys.find((k) => k.length >= 3)} and justify the step carefully in full.`).join(' ') + ' Therefore the claim follows and the proof is complete as required by the statement above.');
    else {
      await p.fill('.ch-answer', 'definitely ( not');
      if (a.kind !== 'text') assert.match(await p.locator('.ch-parsed').innerText(), /not yet a readable/i);
      await p.fill('.ch-answer', a.kind === 'number' ? String(a.value) : a.kind === 'set' ? a.values.join(', ') : a.accept[0]);
      await p.fill('.ch-reasoning', 'Worked on the scratchpad.');
    }
    await p.getByRole('button', { name: /Submit (answer|proof)/ }).click();
    await p.waitForSelector('.ch-card.review');
    assert.match(await p.locator('.ch-card.review .verdict').innerText(), /Correct|A complete argument/);
    assert.equal(await p.locator('.ch-score b').innerText(), a.kind === 'proof' ? '90' : '85');   // one hint used
    assert.equal(await p.locator('.ch-solution li').count(), prob.solution.length);
    assert.ok((await p.locator('.ex-head .eyebrow').innerText()).toLowerCase().includes(prob.concept.toLowerCase()), 'concept is named after submission');
    await p.getByRole('button', { name: 'Finish the session' }).click();
    await p.waitForSelector('.daily-summary');
    assert.equal(await p.locator('.sum-rows li').count(), 7);
    assert.match(await p.locator('.daily-summary').innerText(), /LONG-TERM/i);
    assert.doesNotMatch(await p.locator('.daily-summary .sum-lines').innerText(), /IQ/);
    await p.getByRole('button', { name: 'Return to dashboard' }).click();
  });

  await step('results persist: dashboard, streak, radar and reload', async () => {
    await p.waitForSelector('.cta.done');
    assert.equal(await p.locator('.box.on').count(), 7);
    assert.match(await p.locator('.today .daily-summary').innerText(), /mean score across 7 exercises/);
    assert.equal((await p.locator('.trio b').first().innerText()).trim(), '1');
    const d = await data(p);
    assert.equal(d.results.length, 7); assert.equal(d.challenge.history.length, 1); assert.ok(d.sessions[Object.keys(d.sessions)[0]].finishedAt);
    assert.deepEqual(d.results.map((r) => r.ex), ['sudoku', 'crossword', 'math', 'chess', 'recall', 'thinking', 'challenge']);
    for (const r of d.results) assert.ok(r.score >= 0 && r.score <= 100 && r.secs >= 0, JSON.stringify(r));
    await p.reload(); await p.waitForSelector('.cta.done');
    assert.equal(await p.locator('.box.on').count(), 7);
    assert.equal(await p.locator('.radar .dot').count(), 7);
  });

  await step('every screen renders with real data', async () => {
    for (const [route, sel] of [['analytics', '.ex-table'], ['knowledge', '.cards li'], ['history', '.hist-row'], ['settings', '.settings-list'], ['practice', '.practice-row']]) {
      await p.evaluate((r) => { location.hash = '#/' + r; }, route); await p.waitForSelector(sel);
    }
    await p.evaluate(() => { location.hash = '#/analytics'; }); await p.waitForSelector('.ex-table');
    assert.match(await p.locator('.analytics').innerText(), /Day 1 of 7/);
    assert.match(await p.locator('.analytics').innerText(), /Mathematical proficiency/);
    for (const t of ['Weekly', 'Monthly', 'Yearly']) { await p.getByRole('tab', { name: t }).click(); await p.waitForSelector('.analytics .chart'); }
    await p.evaluate(() => { location.hash = '#/history'; }); await p.locator('.hist-row').first().click();
    assert.equal(await p.locator('.history table tbody tr').count(), 7);
    await p.evaluate(() => { location.hash = '#/knowledge'; }); await p.waitForSelector('.cards li');
    assert.equal(await p.locator('.cards li').count(), 2);
  });

  await step('practice mode: unfinished puzzle is saved and resumed', async () => {
    await p.evaluate(() => { location.hash = '#/practice'; }); await p.waitForSelector('.practice-row');
    await p.locator('.practice-row').first().getByRole('button', { name: 'Practice' }).click();
    await p.waitForSelector('.sdk-grid');
    const { solution, puzzle } = await dbg(p);
    const empties = puzzle.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0).slice(0, 4);
    for (const i of empties) { await p.locator('.sdk-cell').nth(i).click(); await p.keyboard.press(`Digit${solution[i]}`); }
    await p.getByRole('button', { name: 'Exit' }).click();
    await p.waitForSelector('.practice-row');
    await p.getByRole('button', { name: /Resume unfinished/ }).click();
    await p.waitForSelector('.sdk-grid');
    assert.match(await p.locator('.ex-stats').innerText(), /^4\//);
    await p.getByRole('button', { name: 'Exit' }).click();
  });

  await step('settings: dark theme, export', async () => {
    await p.evaluate(() => { location.hash = '#/settings'; }); await p.waitForSelector('.settings-list');
    await p.getByRole('button', { name: 'Dark' }).click();
    assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'dark');
    const [dl] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'Export CSV' }).click()]);
    assert.match(dl.suggestedFilename(), /cortex-history-.*\.csv/);
    await p.getByRole('button', { name: 'Light' }).click();
  });

  await step('next day: fresh session, spaced reviews fall due, intervals grow', async () => {
    // move every stored date one day into the past, as if the session above happened yesterday
    await p.evaluate(async () => {
      const m = await import('./js/store.js'), u = await import('./js/lib/util.js'), S = m.S, back = (d) => u.addDays(d, -1);
      S.results.forEach((r) => { r.day = back(r.day); r.ts -= 864e5; });
      S.sessions = Object.fromEntries(Object.entries(S.sessions).map(([k, v]) => [back(k), { ...v, day: back(k), steps: v.steps.map((s) => ({ ...s, seed: s.seed.replace(k, back(k)) })) }]));
      for (const c of Object.values(S.recall.cards)) { c.introduced = back(c.introduced); c.due = back(c.due); }
      for (const L of Object.values(S.levels)) L.log.forEach((l) => { l.day = back(l.day); });
      S.created = back(S.created); m.saveNow();
    });
    await p.reload(); await p.evaluate(() => { location.hash = '#/today'; }); await p.waitForSelector('button.cta');
    assert.match(await p.locator('.cta').innerText(), /Begin Daily Session/);
    assert.equal(await p.locator('.box.on').count(), 0);
    await p.locator('.stack-row').nth(4).click();           // jump straight to Active Recall
    await p.waitForSelector('.recall-input');
    assert.match(await p.locator('.ex-head .eyebrow').innerText(), /REVIEW/i);
    const { cur } = await dbg(p);
    await p.fill('.recall-input', cur.card.a[0]); await p.keyboard.press('Enter');
    await p.getByRole('button', { name: 'Continue' }).click();
    const card = (await p.evaluate(async () => (await import('./js/store.js')).S.recall.cards))[cur.card.id];
    assert.equal(card.interval, 1); assert.equal(card.reps, 1); assert.equal(card.history.length, 1);
    await p.getByRole('button', { name: 'Exit' }).click();
    await p.waitForSelector('button.cta');
    assert.match(await p.locator('.cta').innerText(), /Resume Daily Session/);
    // resuming restores the half-finished recall exercise
    await p.reload(); await p.waitForSelector('button.cta'); await p.locator('button.cta').click();
    await p.waitForSelector('.trainer');
    await p.getByRole('button', { name: 'Exit' }).click();
  });

  await step('mathematical challenge: when time runs out the solution is shown before moving on', async () => {
    await p.evaluate(async () => { const m = await import('./js/store.js'), u = await import('./js/lib/util.js'); m.S.sessions[u.today()].steps[6].allotted = 4; m.saveNow(); });
    await p.reload(); await p.waitForSelector('.stack-row');
    await p.locator('.stack-row').nth(6).click();
    await p.waitForSelector('.ch-card');
    const first = (await dbg(p)).prob.id;
    await p.fill('.ch-reasoning', 'Some partial thinking.');
    await p.waitForSelector('.ch-card.review', { timeout: 12000 });
    assert.equal(await p.locator('.tr-clock').innerText(), 'Time');
    assert.match(await p.locator('.ch-card.review .verdict').innerText(), /Time — not yet solved/);
    assert.ok(await p.locator('.ch-solution li').count() >= 3);
    await p.locator('.tr-actions').getByRole('button', { name: 'Continue' }).click();
    await p.waitForSelector('.tr-card h2');
    const st = await p.evaluate(async () => (await import('./js/store.js')).S.challenge);
    assert.equal(st.history.length, 2); assert.equal(st.history[1].ok, 0); assert.equal(st.history[1].id, first);
    assert.ok(st.struggles.some((s) => s.id === first), 'the missed problem is queued for revisiting');
    assert.notEqual(st.history[0].d, st.history[1].d, 'disciplines rotate from day to day');
    await p.getByRole('button', { name: 'Exit' }).click().catch(() => {});
    await p.evaluate(() => document.querySelector('.trainer') && document.querySelector('.tr-actions button:last-child').click());
  });

  await step('works offline after first load (service worker)', async () => {
    await p.evaluate(() => navigator.serviceWorker.ready);
    await p.waitForTimeout(1500);
    await ctx.setOffline(true);
    await p.reload(); await p.waitForSelector('.stack-row');
    assert.equal(await p.locator('.stack-row').count(), 7);
    await ctx.setOffline(false);
  });

  await step('mobile layout: no horizontal overflow, bottom navigation', async () => {
    const m = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const q = await newPage(m); await q.goto(URL_); await q.waitForSelector('.stack-row');
    for (const r of ['today', 'practice', 'settings']) {
      await q.evaluate((x) => { location.hash = '#/' + x; }, r); await q.waitForTimeout(150);
      assert.ok(await q.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${r} fits the viewport`);
    }
    await q.evaluate(() => { location.hash = '#/today'; }); await q.locator('button.cta').click(); await q.waitForSelector('.sdk-grid');
    assert.ok(await q.evaluate(() => document.querySelector('.trainer').scrollWidth <= window.innerWidth + 1), 'training mode fits the viewport');
    await m.close();
  });

  await step('mathematical challenge: an exhausted bank says so and never repeats a problem', async () => {
    const c2 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const q = await newPage(c2); await q.goto(URL_); await q.waitForSelector('.stack-row');
    await q.evaluate(async () => { const m = await import('./js/store.js'), d = await import('./js/data/challenge/index.js'); m.S.challenge.history = d.PROBLEMS.map((x) => ({ id: x.id, d: x.d, ok: 1, day: '2026-01-01' })); m.saveNow(); });
    await q.reload(); await q.waitForSelector('.stack-row');
    await q.locator('.stack-row').nth(6).click();
    await q.waitForSelector('.ch-out');
    assert.equal(await q.locator('.ch-out h3').innerText(), 'Problem bank out');
    assert.equal(await q.locator('.ch-statement').count(), 0);
    await c2.close();
  });

  await step('no console or page errors', async () => { assert.deepEqual(errors, []); });
} finally {
  await browser.close(); server.kill();
  console.log(`\n${passed} steps passed${process.exitCode ? ' — FAILURES above' : ''}`);
}

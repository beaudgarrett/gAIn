# Cortex

A personal cognitive training app: a structured 45-minute morning routine of seven exercises, each
playable in the app, with adaptive difficulty and analytics computed only from your own results.

| Exercise | Default | What it is |
|---|---|---|
| Sudoku | 7 min | Procedurally generated, uniquely solvable grids; pencil marks, undo, full keyboard control |
| Crossword | 5 min | A generated and validated mini crossword from a 781-entry clue bank |
| Mental Mathematics | 5 min | Typed answers: multiplication, division, percentages, estimation, fractions, algebra, probability |
| Chess Puzzles | 5 min | 1,345 tactical positions with a built-in rules engine and a puzzle rating |
| Active Recall | 4 min | 192 concepts across six fields on a spaced-repetition schedule, plus your own |
| Critical Thinking | 4 min | Fermi problems, deduction, probability, thought experiments and flawed arguments; written reasoning scored against a rubric |
| Mathematical Challenge | 15 min | One demanding problem a day across seven disciplines, typeset in LaTeX, with a notebook scratchpad, hints on request and a full worked solution |

## Run it

No build step and no dependencies. It is a static site that needs to be served over HTTP
(ES modules and the service worker do not work from `file://`).

```sh
cd cortex
npm start            # http://localhost:4173
```

Any static host works (GitHub Pages, Vercel, Netlify, `python3 -m http.server`). Once loaded it
works offline and can be installed from the browser as an app.

## Tests

```sh
npm test             # unit tests: chess perft, sudoku uniqueness, maths answers, crossword validity, scheduling
npm run test:e2e     # plays a full session in Chromium (needs Playwright installed)
```

## How it works

- **Daily session** — seeded by the calendar date, so the day's content is stable across reloads
  and new every morning. Training mode times each exercise, moves on automatically, and saves
  continuously; pause, skip, extend and exit-and-resume are all supported.
- **Adaptive difficulty** (`js/lib/difficulty.js`, `js/lib/mathgen.js`) — every exercise adapts on
  its own. Levels rise only after repeated proficient results, fall after sustained difficulty,
  and ease after a long break. Maths adapts per topic on accuracy and response time and re-asks
  missed problem types; chess uses an Elo rating; recall uses SM-2-style intervals.
- **Mathematical Challenge** (`js/lib/challenge.js`, `js/ex/challenge.js`) — 126 problems rotating through
  calculus, linear algebra, probability and statistics, discrete mathematics, logic and proof, algebra and
  number theory, and unconventional reasoning. Each discipline starts at undergraduate level and adapts
  separately; missed or heavily hinted concepts are queued and revisited through a different problem on the same concept. Answers are typed in exact form
  (`pi/4`, `sqrt(2)`, `5/12`) and checked numerically by a small parser; proofs are assessed against the
  steps of a model argument, which you can correct. The session ends with a daily summary of strengths,
  weaknesses and long-term progress.
- **Analytics** (`js/lib/stats.js`) — all figures derive from recorded results. A personal
  baseline is the mean of the first seven training days. No IQ or neurological claims.
- **Storage** — one JSON document in `localStorage`. Settings → Your data exports JSON or CSV.

## Content sources

- Chess puzzles are sampled from the [Lichess open puzzle database](https://database.lichess.org/#puzzles)
  (CC0) by `tools/build-puzzles.mjs`, and every line is re-verified by the engine in `js/lib/chess.js`.
- Crossword clues, knowledge cards and reasoning problems were written for this app
  (`js/data/`). They were checked structurally and by spot review, not against a reference work;
  corrections are a one-line edit.
- Chess piece artwork: the Wikimedia Commons standard set by Cburnett and Rfc1394 (CC BY-SA 3.0), via the
  cm-chessboard sprite (`img/pieces.svg`, licence text inside the file).
- Challenge problems were written for this app; numeric answers were verified computationally by their
  authors, and every LaTeX fragment is checked by the unit tests. Mathematics is typeset with a bundled
  copy of [KaTeX](https://katex.org) (MIT, `vendor/katex/`).
- Fonts: Source Serif 4 and Inter (SIL Open Font License), bundled for offline use.

## Known limits

- Morning notifications only fire while the app is open or running in the background; there is
  no server to push them. Settings offers a daily calendar event as a dependable alternative.
- Written reasoning is scored by rubric coverage and structure, with your own correction of the
  detected steps. It does not understand the argument the way a human marker would.
- The challenge bank is finite (126 problems, about four months of daily use). Problems never
  repeat: once all have been used the section shows “Problem bank out”.
- Data lives in one browser. Use the JSON export to move between devices.

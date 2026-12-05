import { h, s, clear, today, addDays, fmtDate, fmtDuration, pct, mean, weekStart, parseDay, dayDiff } from './lib/util.js';
import { lineChart, radar, sparkline, heatmap, icon } from './lib/charts.js';
import { S, EXERCISES, META, changed, exportJSON, exportCSV, importJSON, resetAll } from './store.js';
import * as stats from './lib/stats.js';
import { currentLevel, levelLabel, MAX } from './lib/difficulty.js';
import { ensureToday, sessionProgress, startDaily, startPractice, syncDurations } from './session.js';
import { allCards, cardById, DOMAINS } from './ex/recall.js';
import { LEVEL_NAMES } from './lib/sudoku.js';
import { CAT_NAMES, ensureState, unlockedCats } from './lib/mathgen.js';
import { TYPE_NAMES } from './ex/thinking.js';
import { DailySummary } from './summary.js';

const ui = { perfRange: 7, period: 'day', weekOffset: 0, kTab: 'library', kDomain: 'all', kQuery: '', histOpen: null };
const panel = (title, right, ...body) => h('section', { class: 'panel' }, title ? h('header', { class: 'panel-head' }, h('h2', null, title), right || null) : null, ...body);
const empty = (text) => h('p', { class: 'empty' }, text);
const delta = (a, b) => (a == null || b == null ? h('span', { class: 'delta' }, '—') : h('span', { class: 'delta ' + (b - a >= 0.5 ? 'up' : b - a <= -0.5 ? 'down' : '') }, `${b - a >= 0 ? '+' : '−'}${Math.abs(b - a).toFixed(1)}`));
const fmtMs = (ms) => (ms == null ? '—' : ms >= 60000 ? `${(ms / 60000).toFixed(1)} min` : `${(ms / 1000).toFixed(1)} s`);
function download(name, text, type = 'application/json') { const a = h('a', { href: URL.createObjectURL(new Blob([text], { type })), download: name }); document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }

function landscape() {
  return s('svg', { class: 'landscape', viewBox: '0 0 800 260', preserveAspectRatio: 'xMaxYMax slice', 'aria-hidden': 'true' },
    s('circle', { cx: 560, cy: 96, r: 34, class: 'sun' }),
    s('path', { class: 'hill h1', d: 'M0 190 C90 150 160 120 250 140 C330 158 380 100 470 96 C560 92 610 140 700 128 C750 122 780 130 800 136 V260 H0Z' }),
    s('path', { class: 'hill h2', d: 'M0 214 C100 190 170 168 260 176 C350 184 410 150 500 150 C590 150 660 186 800 164 V260 H0Z' }),
    s('path', { class: 'hill h3', d: 'M0 236 C120 214 220 204 330 212 C440 220 520 190 620 194 C700 197 760 210 800 204 V260 H0Z' }),
    s('path', { class: 'hill h4', d: 'M0 252 C140 236 300 232 430 240 C560 248 680 226 800 234 V260 H0Z' }));
}

// ───────────────────────── Today ─────────────────────────
export function Today() {
  const sess = ensureToday(), prog = sessionProgress(sess), days = stats.byDay(), hr = new Date().getHours();
  const part = hr < 12 ? 'morning' : hr < 18 ? 'afternoon' : 'evening';
  const total = sess.steps.reduce((n, x) => n + x.allotted, 0);
  const cta = prog.finished ? h('div', { class: 'cta done' }, icon('check', 18), 'Today’s session is complete')
    : h('button', { class: 'cta', onclick: () => startDaily() }, icon('play', 16), prog.started ? 'Resume Daily Session' : 'Begin Daily Session', h('span', { class: 'sep' }, '·'), `${Math.max(1, Math.round((prog.started ? prog.remaining : total) / 60))} min${prog.started ? ' left' : ''}`);
  const hero = h('header', { class: 'hero' }, landscape(), h('div', { class: 'hero-text' }, h('p', { class: 'date' }, fmtDate(today())), h('h1', null, `Good ${part}.`),
    h('p', { class: 'lede' }, prog.finished ? 'Training complete. Come back tomorrow for a fresh session.' : prog.started ? 'Your session is waiting where you left it.' : 'Time for your daily cognitive training.'), cta));

  const list = h('ol', { class: 'stack' });
  sess.steps.forEach((st, i) => {
    const m = META[st.ex], r = S.results.find((q) => q.id === st.resultId), fin = st.status === 'done' || st.status === 'skipped';
    list.append(h('li', { class: st.status }, h('button', { class: 'stack-row', disabled: fin || prog.finished, onclick: () => startDaily(i), 'aria-label': `${m.name}, ${Math.round(st.allotted / 60)} minutes${fin ? ', ' + st.status : ''}` },
      h('span', { class: 'tile' }, icon(st.ex, 30)), h('span', { class: 'what' }, h('b', null, m.name), h('small', null, r ? r.summary : st.status === 'skipped' ? 'Skipped' : m.focus)),
      h('span', { class: 'mins' }, r ? `${r.score}%` : `${Math.round(st.allotted / 60)} min`), h('span', { class: 'box' + (st.status === 'done' ? ' on' : st.status === 'skipped' ? ' skip' : ''), 'aria-hidden': 'true' }, st.status === 'done' ? icon('check', 14) : null))));
  });
  const stack = h('section', { class: 'panel stack-panel' }, h('header', { class: 'panel-head' }, h('h2', { class: 'serif-lg' }, 'Today’s Cognitive Stack'), h('span', { class: 'meta' }, `${Math.round(total / 60)} min total`)),
    h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': prog.total, 'aria-valuenow': prog.done, 'aria-label': 'Session progress' }, h('i', { style: { width: `${(prog.done / prog.total) * 100}%` } })),
    h('p', { class: 'progress-label' }, `${prog.done} of ${prog.total} complete`), list);
  const recap = prog.finished ? panel('Today’s summary', null, DailySummary(today(), { compact: true })) : null;

  const cons = stats.consistency(28, days);
  const trio = h('section', { class: 'panel trio' },
    h('div', null, h('b', null, stats.streak(days)), h('span', null, 'Day Streak')),
    h('div', null, h('b', null, (stats.totalSecs() / 3600).toFixed(1), h('small', null, ' h')), h('span', null, 'Total Training')),
    h('div', null, h('b', null, cons == null ? '—' : `${Math.round(cons)}%`), h('span', null, 'Consistency')));
  const sel = h('select', { class: 'select', 'aria-label': 'Performance range', onchange: () => { ui.perfRange = +sel.value; changed(); } }, h('option', { value: 7, selected: ui.perfRange === 7 }, 'Last 7 Days'), h('option', { value: 30, selected: ui.perfRange === 30 }, 'Last 30 Days'));
  const series = stats.dailySeries(ui.perfRange, days).map((d) => ({ label: ui.perfRange === 7 ? parseDay(d.day).toLocaleDateString('en-US', { weekday: 'short' }) : String(+d.day.slice(8)), title: fmtDate(d.day, { month: 'short', day: 'numeric' }), value: d.value }));
  const perf = panel('Your Performance', sel, lineChart(series, { every: ui.perfRange === 7 ? 1 : 5, empty: 'Complete an exercise to begin your record' }));
  const dom = stats.domainScores();
  const domains = panel('Cognitive Domains', null, radar(dom), dom.some((d) => d.value != null) ? null : empty('Each axis fills in from your own results.'));
  return h('div', { class: 'view today' }, hero, h('div', { class: 'today-grid' }, h('div', { class: 'main-col' }, stack, recap), h('div', { class: 'side-col' }, trio, perf, domains)));
}

// ───────────────────────── Practice ─────────────────────────
export function Practice() {
  const rows = EXERCISES.map((ex) => {
    const m = META[ex], u = S.unfinished[ex], sm = stats.exerciseSummary(ex);
    let levelSel = null;
    if (ex in MAX) {
      levelSel = h('select', { class: 'select', 'aria-label': `${m.name} level` }, h('option', { value: '' }, `Adaptive (level ${S.levels[ex].level})`),
        Array.from({ length: MAX[ex] }, (_, i) => h('option', { value: i + 1 }, `Level ${i + 1}${ex === 'sudoku' ? ' · ' + LEVEL_NAMES[i + 1] : ''}`)));
    }
    return h('li', { class: 'practice-row' }, h('span', { class: 'tile' }, icon(ex, 26)),
      h('div', { class: 'what' }, h('b', null, m.name), h('small', null, `${m.focus} · ${levelLabel(ex)}${sm.n ? ` · ${sm.n} session${sm.n === 1 ? '' : 's'}` : ''}`)),
      h('div', { class: 'actions' }, u ? h('button', { class: 'btn quiet', onclick: () => startPractice(ex, { resume: true }) }, `Resume unfinished${u.day === today() ? '' : ' (' + fmtDate(u.day, { month: 'short', day: 'numeric' }) + ')'}`) : null, levelSel,
        h('button', { class: 'btn', onclick: () => startPractice(ex, { level: levelSel && levelSel.value ? +levelSel.value : null }) }, 'Practice')));
  });
  return h('div', { class: 'view' }, h('header', { class: 'view-head' }, h('h1', null, 'Practice'), h('p', { class: 'lede' }, 'Unlimited, untimed work on any exercise. Adaptive practice counts toward your difficulty level; a manually chosen level does not.')),
    panel(null, null, h('ul', { class: 'practice-list' }, rows)));
}

// ───────────────────────── Analytics ─────────────────────────
export function Analytics() {
  const days = stats.byDay();
  if (!S.results.length) return h('div', { class: 'view' }, h('header', { class: 'view-head' }, h('h1', null, 'Analytics'), h('p', { class: 'lede' }, 'Every figure on this page is computed from exercises you have actually completed.')), panel(null, null, empty('No results yet. Complete your first session and your record begins here.')));
  const tabs = h('div', { class: 'seg', role: 'tablist' }, [['day', 'Daily'], ['week', 'Weekly'], ['month', 'Monthly'], ['year', 'Yearly']].map(([k, l]) => h('button', { role: 'tab', 'aria-selected': ui.period === k, class: ui.period === k ? 'on' : '', onclick: () => { ui.period = k; changed(); } }, l)));
  const agg = stats.aggregate(ui.period, days);
  const perf = panel('Performance', tabs, lineChart(agg.map((a) => ({ label: a.label, value: a.value })), { width: 900, height: 250, every: ui.period === 'day' ? 2 : ui.period === 'week' ? 2 : 1 }),
    h('p', { class: 'caption' }, 'Mean exercise score per period. Dashed spans mark periods without training — no values are interpolated.'));

  const b = stats.baseline();
  const baseTbl = h('table', { class: 'table' }, h('thead', null, h('tr', null, h('th', null, 'Domain'), h('th', { class: 'num' }, 'Baseline'), h('th', { class: 'num' }, 'Recent'), h('th', { class: 'num' }, 'Change'))),
    h('tbody', null, b.perExercise.map((e) => h('tr', null, h('td', null, META[e.ex].domain), h('td', { class: 'num' }, pct(e.base)), h('td', { class: 'num' }, pct(e.now)), h('td', { class: 'num' }, delta(e.base, e.now)))),
      h('tr', { class: 'total' }, h('td', null, 'Overall'), h('td', { class: 'num' }, pct(b.overall.base)), h('td', { class: 'num' }, pct(b.overall.now)), h('td', { class: 'num' }, delta(b.overall.base, b.overall.now)))));
  const base = panel('Baseline & improvement', h('span', { class: 'meta' }, b.established ? `Baseline: ${fmtDate(b.baseDays[0], { month: 'short', day: 'numeric' })} – ${fmtDate(b.baseDays[6], { month: 'short', day: 'numeric' })}` : `Day ${b.daysLogged} of 7`),
    b.established ? [baseTbl, h('p', { class: 'caption' }, b.recentDays ? `Recent = your last ${b.recentDays} training day${b.recentDays === 1 ? '' : 's'} after the baseline week. Scores are comparable only within an exercise, and harder levels can lower a score while ability rises.` : 'Baseline established. Improvement appears after your next training day.')]
      : [h('div', { class: 'progress' }, h('i', { style: { width: `${(b.daysLogged / 7) * 100}%` } })), h('p', { class: 'caption' }, `Your personal baseline is the average of your first seven training days. ${7 - b.daysLogged} more to go; nothing is compared until then.`)]);

  const ex = h('table', { class: 'table ex-table' }, h('thead', null, h('tr', null, h('th', null, 'Exercise'), h('th', null, 'Score trend'), h('th', { class: 'num' }, 'Accuracy'), h('th', { class: 'num' }, 'Avg response'), h('th', null, 'Difficulty'), h('th', { class: 'num' }, 'Now'))),
    h('tbody', null, EXERCISES.map((e) => { const m = stats.exerciseSummary(e); return h('tr', null, h('td', null, h('b', null, META[e].name), h('small', null, `${m.n} result${m.n === 1 ? '' : 's'}`)),
      h('td', null, sparkline(m.scores, { range: [0, 100] })), h('td', { class: 'num' }, m.accuracy == null ? '—' : pct(m.accuracy * 100)), h('td', { class: 'num' }, fmtMs(m.avgMs), h('small', null, stats.RESPONSE_UNIT[e])),
      h('td', null, sparkline(m.levelLog, { step: true })), h('td', { class: 'num' }, levelLabel(e).replace('Level ', 'L').replace(' of ', '/'))); })));
  const byEx = panel('By exercise', h('span', { class: 'meta' }, 'last 30 results'), h('div', { class: 'scroll-x' }, ex),
    h('p', { class: 'caption' }, 'Accuracy and response time average your ten most recent results. Difficulty rises only after repeated proficient results and falls after sustained difficulty or a long break.'));

  const dom = stats.domainScores().filter((d) => d.value != null).sort((a, c) => c.value - a.value);
  const sw = panel('Strongest & weakest', null, dom.length < 2 ? empty('Train at least two exercises to compare domains.') : h('ul', { class: 'bars' }, dom.map((d, i) => h('li', { class: i === 0 ? 'top' : i === dom.length - 1 ? 'low' : '' }, h('span', null, d.label), h('div', { class: 'bar' }, h('i', { style: { width: `${d.value}%` } })), h('b', null, pct(d.value))))),
    dom.length >= 2 ? h('p', { class: 'caption' }, `Strongest: ${dom[0].label}. Most room to grow: ${dom[dom.length - 1].label}. Mean of the last ten results in each.`) : null);

  const mp = stats.mathProficiency(), rev = stats.challengeRevisits();
  const maths = panel('Mathematical proficiency', h('span', { class: 'meta' }, `${mp.reduce((n, x) => n + x.n, 0)} challenge${mp.reduce((n, x) => n + x.n, 0) === 1 ? '' : 's'} attempted`),
    h('div', { class: 'scroll-x' }, h('table', { class: 'table' }, h('thead', null, h('tr', null, h('th', null, 'Discipline'), h('th', { class: 'num' }, 'Attempts'), h('th', { class: 'num' }, 'Solved'), h('th', { class: 'num' }, 'Hints / problem'), h('th', { class: 'num' }, 'Avg time'), h('th', null, 'Recent scores'), h('th', { class: 'num' }, 'Level'))),
      h('tbody', null, mp.map((x) => h('tr', null, h('td', null, x.name), h('td', { class: 'num' }, x.n), h('td', { class: 'num' }, x.accuracy == null ? '—' : pct(x.accuracy * 100)), h('td', { class: 'num' }, x.hints == null ? '—' : x.hints.toFixed(1)),
        h('td', { class: 'num' }, x.secs == null ? '—' : `${Math.floor(x.secs / 60)}:${String(Math.round(x.secs % 60)).padStart(2, '0')}`), h('td', null, sparkline(x.recent, { range: [0, 100] })), h('td', { class: 'num' }, `${x.level} / 4`)))))),
    h('p', { class: 'caption' }, `Each discipline starts at undergraduate level and adapts separately: two consecutive solves with at most one hint raise it, two consecutive misses ease it. ${rev ? `${rev} concept${rev === 1 ? ' is' : 's are'} queued to be revisited.` : 'No concepts are currently queued for revisiting.'}`));

  const mem = stats.memoryStats(), fmtR = (r) => (r.rate == null ? '—' : `${Math.round(r.rate * 100)}%`);
  const memory = panel('Memory retention', h('span', { class: 'meta' }, `${mem.learned} concept${mem.learned === 1 ? '' : 's'} learned`), h('dl', { class: 'facts' },
    h('div', null, h('dt', null, 'Overall retention'), h('dd', null, fmtR(mem.overall)), h('small', null, `${mem.overall.n} scheduled reviews`)),
    h('div', null, h('dt', null, 'Last 30 days'), h('dd', null, fmtR(mem.last30)), h('small', null, `${mem.last30.n} reviews`)),
    h('div', null, h('dt', null, 'Intervals ≥ 7 days'), h('dd', null, fmtR(mem.mature)), h('small', null, `${mem.mature.n} reviews`)),
    h('div', null, h('dt', null, 'Intervals < 7 days'), h('dd', null, fmtR(mem.young)), h('small', null, `${mem.young.n} reviews`)),
    h('div', null, h('dt', null, 'Due today'), h('dd', null, mem.dueToday), h('small', null, `${mem.dueWeek} more this week`)),
    h('div', null, h('dt', null, 'Mean interval'), h('dd', null, mem.avgInterval == null ? '—' : `${mem.avgInterval.toFixed(1)} d`), h('small', null, `${mem.matureCount} at 3+ weeks`))),
    h('p', { class: 'caption' }, 'Retention is the share of scheduled reviews answered correctly. First exposure on the day a concept is introduced is excluded.'));

  const cells = stats.dailySeries(52 * 7 + ((parseDay(today()).getDay() + 6) % 7) + 1, days);
  const c28 = stats.consistency(28, days), c90 = stats.consistency(90, days);
  const cal = panel('Training consistency', h('span', { class: 'meta' }, `${stats.trainedDays(days).length} training day${stats.trainedDays(days).length === 1 ? '' : 's'}`),
    h('div', { class: 'scroll-x' }, heatmap(cells)), h('div', { class: 'legend' }, h('span', null, 'Less'), ...[0, 1, 2, 3, 4].map((n) => h('i', { class: 'h' + n })), h('span', null, '30+ min')),
    h('dl', { class: 'facts three' }, h('div', null, h('dt', null, 'Current streak'), h('dd', null, `${stats.streak(days)} d`)), h('div', null, h('dt', null, '28-day consistency'), h('dd', null, pct(c28))), h('div', null, h('dt', null, '90-day consistency'), h('dd', null, pct(c90)))),
    h('p', { class: 'caption' }, 'A training day is one with a completed daily session or at least ten active minutes.'));

  const rec = stats.records();
  const recs = panel('Personal records', null, rec.length ? h('ul', { class: 'records' }, rec.map((r) => h('li', null, h('span', null, r.label), h('b', null, r.value), h('small', null, [r.note, r.day ? fmtDate(r.day, { month: 'short', day: 'numeric', year: 'numeric' }) : ''].filter(Boolean).join(' · '))))) : empty('Records appear as you set them.'));

  const ws = addDays(weekStart(today()), -7 * ui.weekOffset), w = stats.weekReport(ws);
  const nav = h('div', { class: 'row' }, h('button', { class: 'btn quiet sm', 'aria-label': 'Previous week', onclick: () => { ui.weekOffset++; changed(); } }, '←'), h('span', { class: 'meta' }, `${fmtDate(w.start, { month: 'short', day: 'numeric' })} – ${fmtDate(w.end, { month: 'short', day: 'numeric' })}`),
    h('button', { class: 'btn quiet sm', 'aria-label': 'Next week', disabled: ui.weekOffset === 0, onclick: () => { ui.weekOffset--; changed(); } }, '→'));
  const weekly = panel('Weekly report', nav, w.count ? [h('dl', { class: 'facts three' },
    h('div', null, h('dt', null, 'Training days'), h('dd', null, `${w.days} / 7`), h('small', null, `previous week ${w.prevDays}`)),
    h('div', null, h('dt', null, 'Time trained'), h('dd', null, fmtDuration(w.cur.secs)), h('small', null, `previous week ${w.prev.secs ? fmtDuration(w.prev.secs) : '—'}`)),
    h('div', null, h('dt', null, 'Mean score'), h('dd', null, pct(w.cur.score)), h('small', null, 'vs previous ', delta(w.prev.score, w.cur.score)))),
  h('table', { class: 'table' }, h('thead', null, h('tr', null, h('th', null, 'Exercise'), h('th', { class: 'num' }, 'Results'), h('th', { class: 'num' }, 'Score'), h('th', { class: 'num' }, 'vs previous week'))),
    h('tbody', null, w.cur.per.map((p, i) => h('tr', null, h('td', null, META[p.ex].name), h('td', { class: 'num' }, p.n), h('td', { class: 'num' }, pct(p.score)), h('td', { class: 'num' }, delta(w.prev.per[i].score, p.score)))))),
  h('p', { class: 'caption' }, [w.strongest ? `Strongest this week: ${META[w.strongest.ex].name} (${pct(w.strongest.score)}).` : '', w.weakest ? ` Focus area: ${META[w.weakest.ex].name} (${pct(w.weakest.score)}).` : '',
    w.levelMoves.length ? ' Difficulty changes: ' + w.levelMoves.map((m) => `${META[m.ex].name} ${m.from} → ${m.to}`).join(', ') + '.' : ' No difficulty changes.'].join('')),
  h('div', { class: 'row end' }, h('button', { class: 'btn quiet', onclick: () => download(`cortex-week-${w.start}.txt`, weekText(w), 'text/plain') }, 'Download report'))] : empty('No training recorded in this week.'));

  return h('div', { class: 'view analytics' }, h('header', { class: 'view-head' }, h('h1', null, 'Analytics'), h('p', { class: 'lede' }, 'Every figure here is computed from exercises you have completed. Cortex does not estimate IQ or any neurological measure.')),
    perf, h('div', { class: 'grid-2' }, base, sw), byEx, maths, h('div', { class: 'grid-2' }, memory, recs), cal, weekly);
}
function weekText(w) {
  const L = [`CORTEX — WEEKLY REPORT`, `${fmtDate(w.start, { month: 'long', day: 'numeric', year: 'numeric' })} to ${fmtDate(w.end, { month: 'long', day: 'numeric', year: 'numeric' })}`, '',
    `Training days:  ${w.days} of 7 (previous week ${w.prevDays})`, `Time trained:   ${fmtDuration(w.cur.secs)}`, `Mean score:     ${pct(w.cur.score)}${w.prev.score != null && w.cur.score != null ? ` (${w.cur.score - w.prev.score >= 0 ? '+' : ''}${(w.cur.score - w.prev.score).toFixed(1)} vs previous week)` : ''}`, '', 'By exercise:'];
  w.cur.per.forEach((p) => L.push(`  ${META[p.ex].name.padEnd(20)} ${String(p.n).padStart(2)} result(s)   ${pct(p.score)}`));
  if (w.strongest) L.push('', `Strongest: ${META[w.strongest.ex].name}`); if (w.weakest) L.push(`Focus area: ${META[w.weakest.ex].name}`);
  if (w.levelMoves.length) L.push('', 'Difficulty changes: ' + w.levelMoves.map((m) => `${META[m.ex].name} ${m.from} → ${m.to}`).join(', '));
  L.push('', 'All figures are derived from recorded exercise results.');
  return L.join('\n');
}

// ───────────────────────── Knowledge ─────────────────────────
export function Knowledge() {
  const t = today(), cards = S.recall.cards, total = allCards().length;
  const tabs = h('div', { class: 'seg' }, [['library', 'Concepts'], ['vocab', 'Vocabulary'], ['add', 'Add your own']].map(([k, l]) => h('button', { class: ui.kTab === k ? 'on' : '', onclick: () => { ui.kTab = k; changed(); } }, l)));
  let body;
  if (ui.kTab === 'library') {
    const q = ui.kQuery.toLowerCase();
    const items = Object.keys(cards).map((id) => ({ c: cardById(id), sc: cards[id] })).filter((x) => x.c && (ui.kDomain === 'all' || x.c.d === ui.kDomain) && (!q || (x.c.t + ' ' + x.c.b + ' ' + x.c.a[0]).toLowerCase().includes(q))).sort((a, b) => (a.sc.due < b.sc.due ? -1 : 1));
    const search = h('input', { class: 'input', type: 'search', placeholder: 'Search your library', value: ui.kQuery, 'aria-label': 'Search concepts' });
    search.addEventListener('change', () => { ui.kQuery = search.value; changed(); });
    const domSel = h('select', { class: 'select', 'aria-label': 'Filter by field', onchange: () => { ui.kDomain = domSel.value; changed(); } }, h('option', { value: 'all' }, 'All fields'), [...DOMAINS, 'personal'].map((d) => h('option', { value: d, selected: ui.kDomain === d }, d[0].toUpperCase() + d.slice(1))));
    body = [h('div', { class: 'toolbar' }, search, domSel, h('span', { class: 'meta' }, `${Object.keys(cards).length} learned · ${total - Object.keys(cards).length} still to come`)),
      items.length ? h('ul', { class: 'cards' }, items.map(({ c, sc }) => { const n = sc.history.length, ok = sc.history.filter((x) => x[1]).length;
        return h('li', null, h('details', null, h('summary', null, h('span', { class: 'tag' }, c.d), h('b', null, c.t), h('span', { class: 'meta' }, sc.due <= t ? 'Due now' : `Due in ${dayDiff(t, sc.due)} d`)),
          h('p', null, c.b), h('p', { class: 'qa' }, h('em', null, c.q), ' — ', h('b', null, c.a[0])),
          h('p', { class: 'caption' }, `Learned ${fmtDate(sc.introduced, { month: 'short', day: 'numeric', year: 'numeric' })} · interval ${sc.interval} d · ${n ? `${ok}/${n} reviews recalled` : 'not yet reviewed'}${sc.lapses ? ` · ${sc.lapses} lapse${sc.lapses === 1 ? '' : 's'}` : ''}`))); }))
        : empty(Object.keys(cards).length ? 'Nothing matches that search.' : 'Your library is empty. Active Recall introduces new concepts each day and they are kept here permanently.')];
  } else if (ui.kTab === 'vocab') {
    const v = Object.entries(S.crossword.vocab).sort((a, b) => (a[1].day < b[1].day ? 1 : -1));
    body = [h('p', { class: 'caption' }, 'Less common words you have solved in crosswords. Harder vocabulary is introduced as your crossword level rises.'),
      v.length ? h('ul', { class: 'vocab' }, v.map(([w, d]) => h('li', null, h('b', null, w.toLowerCase()), h('span', null, d.clue), h('small', null, fmtDate(d.day, { month: 'short', day: 'numeric' }))))) : empty('Solve crosswords to build your vocabulary list.')];
  } else {
    const f = { t: h('input', { class: 'input', required: true, maxlength: 60 }), b: h('textarea', { class: 'input', rows: 3, required: true }), q: h('input', { class: 'input', required: true }), a: h('input', { class: 'input', required: true, placeholder: 'Separate accepted answers with a semicolon' }) };
    const lab = (text, el) => h('label', { class: 'field' }, h('span', null, text), el);
    const form = h('form', { class: 'form', onsubmit: (e) => { e.preventDefault();
      S.recall.custom.push({ id: `own-${Date.now()}`, d: 'personal', t: f.t.value.trim(), b: f.b.value.trim(), q: f.q.value.trim(), a: f.a.value.split(';').map((x) => x.trim()).filter(Boolean) }); changed(); } },
      lab('Concept', f.t), lab('What to remember', f.b), lab('Recall question', f.q), lab('Answer', f.a), h('div', { class: 'row end' }, h('button', { class: 'btn', type: 'submit' }, 'Add to library')));
    body = [h('p', { class: 'caption' }, 'Your own concepts enter the same spaced-repetition schedule and are introduced ahead of the built-in curriculum.'), form,
      S.recall.custom.length ? h('ul', { class: 'vocab' }, S.recall.custom.map((c) => h('li', null, h('b', null, c.t), h('span', null, c.q), h('button', { class: 'link', onclick: () => { S.recall.custom = S.recall.custom.filter((x) => x.id !== c.id); delete S.recall.cards[c.id]; changed(); } }, 'Remove')))) : null];
  }
  return h('div', { class: 'view' }, h('header', { class: 'view-head' }, h('h1', null, 'Knowledge'), h('p', { class: 'lede' }, 'Everything you have learned, and when each idea will next be tested.')), panel(null, null, h('div', { class: 'panel-tabs' }, tabs), ...body));
}

// ───────────────────────── History ─────────────────────────
export function History() {
  const days = [...stats.byDay().values()].sort((a, b) => (a.day < b.day ? 1 : -1));
  const list = days.slice(0, 120).map((d) => {
    const open = ui.histOpen === d.day, sess = S.sessions[d.day];
    return h('li', { class: open ? 'open' : '' }, h('button', { class: 'hist-row', 'aria-expanded': open, onclick: () => { ui.histOpen = open ? null : d.day; changed(); } },
      h('span', { class: 'when' }, h('b', null, fmtDate(d.day, { weekday: 'short', month: 'short', day: 'numeric' })), h('small', null, d.day.slice(0, 4))),
      h('span', { class: 'chips' }, EXERCISES.map((ex) => { const r = d.results.filter((x) => x.ex === ex); return h('i', { class: r.length ? 'on' : '', title: `${META[ex].name}${r.length ? ': ' + Math.round(mean(r.map((x) => x.score))) + '%' : ': not trained'}` }, icon(ex, 15)); })),
      h('span', { class: 'meta' }, fmtDuration(d.secs)), h('span', { class: 'score' }, pct(d.score)), h('span', { class: 'meta' }, sess && sess.finishedAt ? 'Session complete' : d.results.some((r) => r.mode === 'daily') ? 'Partial session' : 'Practice')),
    open ? h('div', { class: 'scroll-x' }, h('table', { class: 'table' }, h('thead', null, h('tr', null, h('th', null, 'Exercise'), h('th', null, 'Outcome'), h('th', { class: 'num' }, 'Score'), h('th', { class: 'num' }, 'Accuracy'), h('th', { class: 'num' }, 'Time'), h('th', { class: 'num' }, 'Level'), h('th', null, 'Mode'))),
      h('tbody', null, d.results.map((r) => h('tr', null, h('td', null, META[r.ex].name), h('td', null, r.summary), h('td', { class: 'num' }, `${r.score}%`), h('td', { class: 'num' }, r.accuracy == null ? '—' : pct(r.accuracy * 100)), h('td', { class: 'num' }, fmtDuration(r.secs)), h('td', { class: 'num' }, r.level ?? '—'), h('td', null, r.mode)))))) : null);
  });
  return h('div', { class: 'view' }, h('header', { class: 'view-head' }, h('h1', null, 'History'), h('p', { class: 'lede' }, 'A complete record of every session. Select a day to review it.')),
    panel(null, null, days.length ? h('ul', { class: 'history' }, list) : empty('No sessions yet.')));
}

// ───────────────────────── Settings ─────────────────────────
let installEvt = null;
if (typeof window !== 'undefined') window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; changed(); });

export function Settings() {
  const d = S.settings.durations, total = EXERCISES.reduce((n, e) => n + d[e], 0);
  const durRows = EXERCISES.map((ex) => { const out = h('output', null, `${d[ex]} min`);
    const set = (v) => { d[ex] = Math.max(1, Math.min(30, v)); syncDurations(); changed(); };
    return h('li', null, h('span', null, META[ex].name), h('div', { class: 'stepper' }, h('button', { class: 'btn quiet sm', 'aria-label': `Less time for ${META[ex].name}`, onclick: () => set(d[ex] - 1) }, '−'), out, h('button', { class: 'btn quiet sm', 'aria-label': `More time for ${META[ex].name}`, onclick: () => set(d[ex] + 1) }, '+'))); });
  const durations = panel('Exercise durations', h('span', { class: 'meta' }, `${total} min total`), h('ul', { class: 'settings-list' }, durRows),
    h('div', { class: 'row end' }, total !== 45 ? h('button', { class: 'btn quiet', onclick: () => { EXERCISES.forEach((e) => (d[e] = META[e].mins)); syncDurations(); changed(); } }, 'Restore the 45-minute default') : h('span', { class: 'meta' }, 'Default routine')),
    h('p', { class: 'caption' }, 'Changes apply to exercises not yet started today.'));

  const themeSeg = h('div', { class: 'seg' }, [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']].map(([k, l]) => h('button', { class: S.settings.theme === k ? 'on' : '', 'aria-pressed': S.settings.theme === k, onclick: () => { S.settings.theme = k; changed(); } }, l)));
  const appearance = panel('Appearance', null, h('ul', { class: 'settings-list' }, h('li', null, h('span', null, 'Theme'), themeSeg)));

  const r = S.settings.reminder, perm = 'Notification' in window ? Notification.permission : 'unsupported';
  const time = h('input', { class: 'input', type: 'time', value: r.time, 'aria-label': 'Reminder time', onchange: () => { r.time = time.value || '07:00'; changed(); } });
  const toggle = h('button', { class: 'switch' + (r.on ? ' on' : ''), role: 'switch', 'aria-checked': r.on, 'aria-label': 'Morning reminder', onclick: async () => {
    if (!r.on && perm === 'default') await Notification.requestPermission();
    r.on = !r.on; changed(); } }, h('i'));
  const ics = () => { const [hh, mm] = r.time.split(':'), dt = today().replace(/-/g, '');
    download('cortex-reminder.ics', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Cortex//EN', 'BEGIN:VEVENT', `UID:cortex-daily-${Date.now()}@cortex`, `DTSTAMP:${dt}T000000Z`, `DTSTART:${dt}T${hh}${mm}00`, 'DURATION:PT30M', 'RRULE:FREQ=DAILY', 'SUMMARY:Cortex — daily cognitive training', `URL:${location.origin}${location.pathname}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Time for your daily cognitive training', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'), 'text/calendar'); };
  const reminder = panel('Morning reminder', null, h('ul', { class: 'settings-list' }, h('li', null, h('span', null, 'Remind me to train'), toggle), h('li', null, h('span', null, 'Time'), time),
    h('li', null, h('span', null, 'Calendar event'), h('button', { class: 'btn quiet', onclick: ics }, 'Add a daily calendar reminder'))),
    h('p', { class: 'caption' }, perm === 'denied' ? 'Notifications are blocked for this site in your browser settings.' : perm === 'unsupported' ? 'This browser does not support notifications; use the calendar reminder instead.'
      : 'Cortex has no server, so a notification can only appear while the app is open or installed and running in the background. The calendar reminder works regardless.'));

  const file = h('input', { type: 'file', accept: 'application/json,.json', hidden: true, onchange: async () => { const f = file.files[0]; if (!f) return;
    try { if (confirm('Importing replaces all data currently stored in this browser. Continue?')) importJSON(await f.text()); } catch (e) { alert(e.message); } file.value = ''; } });
  const data = panel('Your data', h('span', { class: 'meta' }, `${S.results.length} results stored on this device`), h('ul', { class: 'settings-list' },
    h('li', null, h('span', null, 'Full backup', h('small', null, 'Everything: results, schedule, settings')), h('button', { class: 'btn quiet', onclick: () => download(`cortex-backup-${today()}.json`, exportJSON()) }, 'Export JSON')),
    h('li', null, h('span', null, 'Performance history', h('small', null, 'One row per result, for spreadsheets')), h('button', { class: 'btn quiet', onclick: () => download(`cortex-history-${today()}.csv`, exportCSV(), 'text/csv') }, 'Export CSV')),
    h('li', null, h('span', null, 'Restore from backup'), h('button', { class: 'btn quiet', onclick: () => file.click() }, 'Import JSON'), file),
    h('li', null, h('span', null, 'Erase everything'), h('button', { class: 'btn quiet danger', onclick: () => { if (confirm('Permanently erase all Cortex data on this device? This cannot be undone.')) resetAll(); } }, 'Reset'))),
    h('p', { class: 'caption' }, 'All data stays in this browser’s local storage. Nothing is sent anywhere. Export a backup before clearing browser data or moving devices.'));

  const standalone = matchMedia('(display-mode: standalone)').matches;
  const app = panel('Install', null, h('ul', { class: 'settings-list' }, h('li', null, h('span', null, 'Cortex as an app', h('small', null, standalone ? 'Installed and running standalone' : 'Works offline once loaded')),
    installEvt ? h('button', { class: 'btn', onclick: async () => { installEvt.prompt(); await installEvt.userChoice; installEvt = null; changed(); } }, 'Install') : h('span', { class: 'meta' }, standalone ? 'Installed' : 'Use your browser’s “Install” or “Add to Home Screen”'))));
  const about = panel('About the measurements', null, h('p', { class: 'caption' }, 'Scores are percentages derived directly from what you did: cells filled, letters placed, answers given, puzzles solved, concepts recalled and reasoning steps covered. Chess puzzles come from the Lichess open puzzle database (CC0) and are re-verified by Cortex’s own rules engine. Critical-thinking responses are scored against a published rubric that you can correct. Cortex does not produce IQ scores or neurological claims.'));
  return h('div', { class: 'view settings' }, h('header', { class: 'view-head' }, h('h1', null, 'Settings')), durations, h('div', { class: 'grid-2' }, appearance, app), reminder, data, about);
}

// ───────────────────────── Sidebar widget ─────────────────────────
export function MiniMonth() {
  const days = stats.byDay(), t = today(), end = addDays(weekStart(t), 6), cells = [];
  for (let i = 27; i >= 0; i--) { const day = addDays(end, -i), d = days.get(day); const mins = d ? d.secs / 60 : 0; cells.push(h('i', { class: 'h' + (day > t ? 'f' : mins <= 0 ? 0 : mins < 10 ? 1 : mins < 20 ? 2 : mins < 30 ? 3 : 4), title: `${fmtDate(day, { month: 'short', day: 'numeric' })}: ${mins ? Math.round(mins) + ' min' : 'no training'}` })); }
  const c = stats.consistency(28, days);
  return h('div', { class: 'mini' }, h('div', { class: 'mini-grid' }, ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((x) => h('span', null, x)), cells), h('div', { class: 'mini-foot' }, h('span', null, '28-day consistency'), h('b', null, c == null ? '—' : `${Math.round(c)}%`)));
}
void [currentLevel, CAT_NAMES, ensureState, unlockedCats, TYPE_NAMES];

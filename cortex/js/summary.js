// The end-of-session daily summary: strengths, weaknesses and long-term progress, all computed from
// recorded results. It reports performance on these exercises only and makes no claim about intelligence.
import { h, mean, fmtDuration } from './lib/util.js';
import { S, EXERCISES, META } from './store.js';
import * as stats from './lib/stats.js';
import { levelLabel } from './lib/difficulty.js';
import { DISC_NAMES } from './lib/disciplines.js';

export function dailySummary(day) {
  const todays = S.results.filter((r) => r.day === day);
  const rows = EXERCISES.map((ex) => {
    const mine = todays.filter((r) => r.ex === ex), score = mean(mine.map((r) => r.score));
    const prior = S.results.filter((r) => r.ex === ex && r.day < day).slice(-14), usual = prior.length >= 3 ? mean(prior.map((r) => r.score)) : null;
    const log = S.levels[ex].log, at = log.filter((l) => l.day === day).pop(), before = [...log].reverse().find((l) => l.day < day);
    const moved = at && before && at.level !== before.level ? (at.level > before.level ? 'up' : 'down') : null;
    return { ex, name: META[ex].name, domain: META[ex].domain, score, usual, delta: score != null && usual != null ? score - usual : null, moved, summary: mine.length ? mine[mine.length - 1].summary : null };
  });
  const done = rows.filter((r) => r.score != null), ranked = [...done].sort((a, b) => b.score - a.score);
  const days = stats.byDay(), b = stats.baseline();
  const ch = (S.challenge?.history || []).filter((x) => x.day === day);
  return {
    day, rows, overall: mean(done.map((r) => r.score)), secs: todays.reduce((n, r) => n + r.secs, 0),
    strengths: ranked.slice(0, 2).filter((r) => r.score >= 60), weakest: ranked.length > 2 ? ranked.slice(-2).reverse().filter((r) => r.score < 85) : [],
    above: done.filter((r) => r.delta != null && r.delta >= 8), below: done.filter((r) => r.delta != null && r.delta <= -8),
    moved: rows.filter((r) => r.moved), streak: stats.streak(days), hours: stats.totalSecs() / 3600, baseline: b, challenge: ch,
  };
}

const list = (items) => items.map((r) => r.domain).join(' and ');
export function summaryLines(s) {
  const L = [];
  if (s.strengths.length) L.push(['Strengths', `${list(s.strengths)} — ${s.strengths.map((r) => `${Math.round(r.score)}%`).join(' and ')} today.`]);
  if (s.weakest.length) L.push(['Needs work', `${list(s.weakest)} — ${s.weakest.map((r) => `${Math.round(r.score)}%`).join(' and ')} today.`]);
  if (s.above.length || s.below.length) L.push(['Against your recent form', [s.above.length ? `${s.above.map((r) => r.name).join(', ')} above your 14-result average` : '', s.below.length ? `${s.below.map((r) => r.name).join(', ')} below it` : ''].filter(Boolean).join('; ') + '.']);
  if (s.challenge.length) L.push(['Mathematical challenge', s.challenge.map((c) => `${DISC_NAMES[c.d]} (${c.concept}): ${c.ok ? 'solved' : 'not solved'}${c.hints ? ` with ${c.hints} hint${c.hints === 1 ? '' : 's'}` : ''}`).join('; ') + '.' + (s.challenge.some((c) => !c.ok || c.hints >= 2) ? ' This idea will return in a later session.' : '')]);
  if (s.moved.length) L.push(['Difficulty', s.moved.map((r) => `${r.name} ${r.moved === 'up' ? 'moves up' : 'eases'} to ${levelLabel(r.ex).toLowerCase()}`).join('; ') + '.']);
  const b = s.baseline;
  L.push(['Long-term', [`${s.streak}-day streak, ${s.hours.toFixed(1)} hours trained in total`,
    b.established && b.overall.now != null && b.overall.base != null ? `mean score ${Math.round(b.overall.now)}% over your recent days against a first-week baseline of ${Math.round(b.overall.base)}% (${b.overall.now - b.overall.base >= 0 ? '+' : '−'}${Math.abs(b.overall.now - b.overall.base).toFixed(1)})`
      : b.established ? 'baseline week complete; comparisons begin with your next session' : `baseline being established (day ${b.daysLogged} of 7)`].join('; ') + '.']);
  return L;
}

export function DailySummary(day, { compact = false } = {}) {
  const s = dailySummary(day);
  if (!s.rows.some((r) => r.score != null)) return h('p', { class: 'empty' }, 'No exercises were recorded.');
  const table = h('ul', { class: 'sum-rows' }, s.rows.map((r) => h('li', { class: r.score == null ? 'skipped' : '' }, h('span', null, r.name), h('em', null, r.summary || 'Skipped'),
    h('small', { class: r.delta == null ? '' : r.delta >= 0.5 ? 'up' : r.delta <= -0.5 ? 'down' : '' }, r.delta == null ? '' : `${r.delta >= 0 ? '+' : '−'}${Math.abs(r.delta).toFixed(0)} vs usual`), h('b', null, r.score == null ? '—' : `${Math.round(r.score)}%`))));
  return h('div', { class: 'daily-summary' + (compact ? ' compact' : '') },
    h('div', { class: 'sum-head' }, h('b', null, `${Math.round(s.overall)}%`), h('span', null, `${((n) => (n === 1 ? 'score from 1 exercise' : `mean score across ${n} exercises`))(s.rows.filter((r) => r.score != null).length)} · ${fmtDuration(s.secs)} of training`)),
    compact ? null : table,
    h('dl', { class: 'sum-lines' }, summaryLines(s).map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v)))),
    h('p', { class: 'caption' }, 'These figures describe your performance on these exercises. They are not a measure of intelligence, and day-to-day variation is normal.'));
}

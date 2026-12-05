// Spaced repetition scheduling (SM-2 family). Intervals grow with demonstrated retention and
// collapse on a lapse; the ease factor tracks how hard each individual concept is for this learner.
import { addDays, dayDiff } from './util.js';

export function newCardState(day) { return { introduced: day, due: addDays(day, 1), interval: 0, ease: 2.5, reps: 0, lapses: 0, history: [] }; }

export function review(card, ok, day, fast = false) {
  const overdue = Math.max(0, dayDiff(card.due, day));
  card.history.push([day, ok ? 1 : 0, card.interval]);
  if (ok) {
    card.reps += 1;
    if (card.reps === 1) card.interval = 1;
    else if (card.reps === 2) card.interval = 3;
    else card.interval = Math.max(card.interval + 1, Math.round((card.interval + overdue / 2) * card.ease));
    card.ease = Math.min(2.8, card.ease + (fast ? 0.05 : 0.02));
  } else {
    card.lapses += 1; card.reps = 0; card.interval = 1;
    card.ease = Math.max(1.3, card.ease - 0.2);
  }
  card.interval = Math.min(card.interval, 365);
  card.due = addDays(day, card.interval);
  return card;
}

export const isDue = (card, day) => card.due <= day;

// Retention = share of scheduled reviews answered correctly (first exposure excluded).
export function retention(cards, sinceDay = null, minInterval = 0) {
  let ok = 0, n = 0;
  for (const c of Object.values(cards)) for (const [d, r, iv] of c.history) {
    if (sinceDay && d < sinceDay) continue;
    if ((iv || 0) < minInterval) continue;
    n++; ok += r;
  }
  return n ? { rate: ok / n, n } : { rate: null, n: 0 };
}

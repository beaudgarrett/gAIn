import { h, clear, today } from './lib/util.js';
import { icon } from './lib/charts.js';
import { S, load, subscribe, save } from './store.js';
import * as V from './views.js';
import { isTraining, ensureToday, sessionProgress } from './session.js';

const ROUTES = [['today', 'Today', V.Today], ['practice', 'Practice', V.Practice], ['analytics', 'Analytics', V.Analytics], ['knowledge', 'Knowledge', V.Knowledge], ['history', 'History', V.History], ['settings', 'Settings', V.Settings]];
load();

const main = h('main', { class: 'main', id: 'main', tabindex: -1 }), nav = h('nav', { class: 'nav', 'aria-label': 'Primary' }), mini = h('div');
const shell = h('div', { class: 'shell' }, h('a', { class: 'skip', href: '#main' }, 'Skip to content'),
  h('aside', { class: 'sidebar' }, h('a', { class: 'brand', href: '#/today' }, icon('leaf', 30), h('span', null, 'Cortex')), nav, mini), main);
document.getElementById('app').replaceWith(shell);

const route = () => (ROUTES.find((r) => r[0] === location.hash.replace('#/', '')) || ROUTES[0]);
function applyTheme() {
  const t = S.settings.theme, dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name=theme-color]').content = dark ? '#161714' : '#f7f3ea';
}
let lastRoute = null, lastDay = today();
function render() {
  applyTheme();
  if (isTraining()) return;                     // the dashboard re-renders when training closes
  const [id, , View] = route(), keepScroll = lastRoute === id ? main.scrollTop || window.scrollY : 0;
  const active = document.activeElement, refocus = active && active.matches('input[type=search]');
  clear(nav).append(...ROUTES.map(([k, label]) => h('a', { href: `#/${k}`, class: k === id ? 'on' : '', 'aria-current': k === id ? 'page' : null }, icon(k, 22), h('span', null, label))));
  clear(mini).append(V.MiniMonth());
  clear(main).append(View());
  document.title = id === 'today' ? 'Cortex' : `${ROUTES.find((r) => r[0] === id)[1]} · Cortex`;
  if (lastRoute === id) window.scrollTo(0, keepScroll); else { window.scrollTo(0, 0); }
  if (refocus) main.querySelector('input[type=search]')?.focus();
  lastRoute = id;
}
subscribe(render);
window.addEventListener('hashchange', render);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', render);
render();

// A new day brings a new session, even if the app stayed open overnight.
setInterval(() => {
  if (today() !== lastDay && !isTraining()) { lastDay = today(); render(); }
  const r = S.settings.reminder, now = new Date(), hm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  if (r.on && r.lastShown !== today() && hm >= r.time && 'Notification' in window && Notification.permission === 'granted') {
    r.lastShown = today(); save();
    const p = sessionProgress(ensureToday());
    if (!p.finished && !isTraining() && (document.hidden || !p.started)) {
      const opts = { body: 'Your 30-minute cognitive session is ready.', icon: 'icons/icon-192.png', tag: 'cortex-daily' };
      navigator.serviceWorker?.ready.then((reg) => reg.showNotification('Cortex', opts)).catch(() => new Notification('Cortex', opts));
    }
  }
}, 30000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && today() !== lastDay && !isTraining()) { lastDay = today(); render(); } });

if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});

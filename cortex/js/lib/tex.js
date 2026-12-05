// LaTeX rendering with a locally bundled KaTeX (loaded on demand so the dashboard starts fast).
let katex = null, loading = null;
export function loadKatex() {
  loading ||= (async () => {
    if (!document.querySelector('link[data-katex]')) {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'vendor/katex/katex.min.css'; l.dataset.katex = '1'; document.head.append(l);
    }
    katex = (await import('../../vendor/katex/katex.mjs')).default;
    return katex;
  })();
  return loading;
}
export function splitTex(text) {
  const parts = [], re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g; let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index) });
    parts.push(m[1] != null ? { tex: m[1], display: true } : { tex: m[2], display: false });
    last = re.lastIndex;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}
// Fills `el` with prose and typeset mathematics. `text` uses $…$ and $$…$$ delimiters.
export function renderMath(el, text) {
  el.textContent = '';
  const pending = [];
  for (const p of splitTex(text)) {
    if (p.text != null) { el.append(p.text); continue; }
    const span = document.createElement(p.display ? 'div' : 'span');
    span.className = p.display ? 'tex-display' : 'tex-inline'; span.textContent = p.tex;
    el.append(span); pending.push([span, p]);
  }
  const paint = (k) => { for (const [span, p] of pending) { try { k.render(p.tex, span, { displayMode: p.display, throwOnError: false, strict: 'ignore' }); } catch { /* leave the source text */ } } };
  if (katex) paint(katex); else if (pending.length) loadKatex().then(paint).catch(() => {});
  return el;
}
export const texOnly = (el, tex, display = false) => renderMath(el, display ? `$$${tex}$$` : `$${tex}$`);

// Small DOM helpers shared by the views. No framework.

/** h('div.card#x', { onclick, title, dataset: {...} }, ...children) */
export function h(tag, attrs = null, ...children) {
  const [, name = 'div', rest = ''] = /^([a-z0-9-]*)(.*)$/i.exec(tag);
  const el = document.createElement(name || 'div');
  for (const m of rest.matchAll(/([.#])([A-Za-z0-9_-]+)/g)) {
    if (m[1] === '.') el.classList.add(m[2]); else el.id = m[2];
  }
  if (attrs && (typeof attrs !== 'object' || attrs instanceof Node || Array.isArray(attrs))) { children.unshift(attrs); attrs = null; }
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(Infinity)) {
    if (c === null || c === undefined || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') noAutofill(el);
  return el;
}

/** Plain text fields never show password-manager icons. */
export function noAutofill(el) {
  el.setAttribute('autocomplete', 'off');
  el.setAttribute('data-1p-ignore', '');
  el.setAttribute('data-lpignore', 'true');
  el.setAttribute('data-bwignore', 'true');
  el.setAttribute('data-form-type', 'other');
  return el;
}

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** Replace an element's children. */
export function fill(el, ...children) { el.replaceChildren(); for (const c of children.flat(Infinity)) if (c) el.append(c instanceof Node ? c : document.createTextNode(String(c))); return el; }

/** The one-line status at the top (never grows the header; full text in the title). */
export function status(text, kind = '') {
  const el = $('#status');
  if (!el) return;
  el.textContent = text;
  el.title = text;
  el.className = kind;
}

/**
 * An inline two-click confirm on a button (no native dialogs): the first click arms it, a second click within 4 s
 * runs it. Returns the button.
 */
export function confirmButton(label, armedLabel, run, cls = '') {
  let armed = false, timer = null;
  const b = h('button' + (cls ? '.' + cls : ''), { type: 'button' }, label);
  b.addEventListener('click', () => {
    if (!armed) {
      armed = true; b.textContent = armedLabel; b.classList.add('armed');
      timer = setTimeout(() => { armed = false; b.textContent = label; b.classList.remove('armed'); }, 4000);
      return;
    }
    clearTimeout(timer); armed = false; b.textContent = label; b.classList.remove('armed');
    run();
  });
  return b;
}

export function download(name, text, type = 'application/json') {
  const a = h('a', { href: URL.createObjectURL(new Blob([text], { type })), download: name });
  document.body.append(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const t = h('textarea', { style: { position: 'fixed', left: '-9999px' } }, text);
    document.body.append(t); t.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    t.remove();
    return ok;
  }
}

export const pct = (v) => `${Math.round(v * 100)}%`;
export const fmt = (v) => (typeof v === 'number' ? (Math.abs(v) < 1e-9 ? '0' : v.toFixed(2)) : typeof v === 'boolean' ? (v ? 'on' : 'off') : String(v ?? ''));

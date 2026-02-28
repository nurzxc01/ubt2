/* global window, document */
(function () {
  'use strict';

  const UI = {};

  UI.$ = (sel, root) => (root || document).querySelector(sel);
  UI.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  UI.escapeHTML = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');

  UI.on = (el, evt, fn, opts) => el && el.addEventListener(evt, fn, opts);
  UI.off = (el, evt, fn, opts) => el && el.removeEventListener(evt, fn, opts);

  UI.clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  UI.nowISODate = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${dd}`;
  };

  UI.formatTime = (sec) => {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  };

  UI.randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  UI.shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  UI.toast = (title, subtitle, tone) => {
    const wrap = UI.$('#toasts');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'toast';
    const toneIcon =
      tone === 'success' ? '✅' : tone === 'danger' ? '⛔' : tone === 'warn' ? '⚠️' : 'ℹ️';
    el.innerHTML = `
      <div class="toast-title">${toneIcon} ${UI.escapeHTML(title || 'Готово')}</div>
      ${subtitle ? `<div class="toast-sub muted xs">${UI.escapeHTML(subtitle)}</div>` : ''}
    `;
    wrap.appendChild(el);

    const ttl = 3600;
    setTimeout(() => {
      el.style.transition = '200ms ease';
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
    }, ttl - 250);
    setTimeout(() => el.remove(), ttl);
  };

  UI.modal = (function () {
    const overlay = () => UI.$('#modal-overlay');
    const closeBtn = () => UI.$('#modal-close');

    const setHidden = (isHidden) => {
      const ov = overlay();
      if (!ov) return;
      ov.classList.toggle('hidden', isHidden);
      ov.setAttribute('aria-hidden', isHidden ? 'true' : 'false');
      document.body.style.overflow = isHidden ? 'hidden' : 'hidden';
    };

    let escHandler = null;

    const open = () => {
      setHidden(false);
      const first = UI.$('#setup-name') || UI.$('#setup-grade') || UI.$('#setup-plan');
      if (first) first.focus();
      escHandler = (e) => {
        if (e.key === 'Escape') close();
      };
      document.addEventListener('keydown', escHandler);
    };
    const close = () => {
      setHidden(true);
      if (escHandler) document.removeEventListener('keydown', escHandler);
      escHandler = null;
      try {
        document.dispatchEvent(new CustomEvent('ent:modalclosed'));
      } catch {
        // ignore
      }
    };

    UI.on(document, 'click', (e) => {
      const ov = overlay();
      if (!ov || ov.classList.contains('hidden')) return;
      if (e.target === ov) close();
    });
    UI.on(document, 'click', (e) => {
      const btn = closeBtn();
      if (btn && e.target === btn) close();
    });

    return { open, close };
  })();

  window.ENT_UI = UI;
})();


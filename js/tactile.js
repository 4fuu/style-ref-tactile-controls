/* ==========================================================================
   Tactile UI — documentation helpers
   Copy buttons, light HTML highlighting, the pointer glint on glass buttons
   and sidebar scroll-spy. Button styles live in css/tactile.css.
   ========================================================================== */

(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* — Copy buttons -------------------------------------------------------- */

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      /* fall through */
    }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  document.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-copy-code]');
    if (!button) return;
    const code = button.closest('.code')?.querySelector('pre code');
    if (!code) return;
    const ok = await copyText(code.textContent.trim());
    button.textContent = ok ? 'Copied' : 'Press Ctrl+C';
    button.dataset.copied = ok ? 'true' : 'false';
    window.setTimeout(() => {
      button.textContent = 'Copy';
      delete button.dataset.copied;
    }, 1600);
  });

  /* — Pointer glint on glass buttons -------------------------------------- */

  document.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch') return;
      const button = event.target.closest('.tac-btn');
      if (!button) return;
      const rect = button.getBoundingClientRect();
      button.style.setProperty('--mx', (((event.clientX - rect.left) / rect.width) * 100).toFixed(1) + '%');
      button.style.setProperty('--my', (((event.clientY - rect.top) / rect.height) * 100).toFixed(1) + '%');
    },
    { passive: true }
  );

  /* — Sidebar scroll-spy --------------------------------------------------- */

  const navLinks = $$('.sidebar .nav-link');
  const sidebar = $('.sidebar');
  const targets = navLinks.map((link) => document.getElementById(link.getAttribute('href').slice(1))).filter(Boolean);
  let ticking = false;
  let lastActive = '';

  function spy() {
    ticking = false;
    if (!targets.length) return;
    const line = window.innerWidth <= 960 ? 132 : 96;
    let current = targets[0].id;
    targets.forEach((section) => {
      if (section.getBoundingClientRect().top <= line) current = section.id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = targets[targets.length - 1].id;
    }
    const changed = current !== lastActive;
    lastActive = current;
    navLinks.forEach((link) => {
      const on = link.getAttribute('href') === '#' + current;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      if (on && changed && sidebar && window.innerWidth <= 960) {
        const linkRect = link.getBoundingClientRect();
        const barRect = sidebar.getBoundingClientRect();
        if (linkRect.left < barRect.left + 12) {
          sidebar.scrollLeft += linkRect.left - barRect.left - 12;
        } else if (linkRect.right > barRect.right - 12) {
          sidebar.scrollLeft += linkRect.right - barRect.right + 12;
        }
      }
    });
  }

  function requestSpy() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(spy);
  }

  window.addEventListener('scroll', requestSpy, { passive: true });
  window.addEventListener('resize', requestSpy);
  spy();

  /* — Light HTML highlighting ---------------------------------------------- */

  function tokenizeHTML(source) {
    const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const span = (cls, text) => '<span class="' + cls + '">' + escape(text) + '</span>';

    const paintTag = (tag) => {
      const match = /^(<\/?)([a-zA-Z][\w-]*)([\s\S]*?)(\/?>)$/.exec(tag);
      if (!match) return span('tk-punc', tag);
      let paintedAttrs = '';
      let cursor = 0;
      const attrPattern = /(\s+)([\w:-]+)(?:=("[^"]*"|'[^']*'))?/g;
      let found;
      while ((found = attrPattern.exec(match[3]))) {
        paintedAttrs += escape(match[3].slice(cursor, found.index));
        paintedAttrs += escape(found[1]) + span('tk-attr', found[2]);
        if (found[3]) paintedAttrs += span('tk-punc', '=') + span('tk-str', found[3]);
        cursor = found.index + found[0].length;
      }
      paintedAttrs += escape(match[3].slice(cursor));
      return span('tk-punc', match[1]) + span('tk-tag', match[2]) + paintedAttrs + span('tk-punc', match[4]);
    };

    let out = '';
    let index = 0;
    while (index < source.length) {
      const lt = source.indexOf('<', index);
      if (lt === -1) {
        out += escape(source.slice(index));
        break;
      }
      if (lt > index) out += escape(source.slice(index, lt));
      if (source.startsWith('<!--', lt)) {
        const end = source.indexOf('-->', lt + 4);
        const stop = end === -1 ? source.length : end + 3;
        out += span('tk-com', source.slice(lt, stop));
        index = stop;
        continue;
      }
      const gt = source.indexOf('>', lt + 1);
      const stop = gt === -1 ? source.length : gt + 1;
      out += paintTag(source.slice(lt, stop));
      index = stop;
    }
    return out;
  }

  $$('code[data-lang="html"]').forEach((code) => {
    if (code.dataset.highlighted === 'true') return;
    code.innerHTML = tokenizeHTML(code.textContent.replace(/\s+$/, ''));
    code.dataset.highlighted = 'true';
  });
})();

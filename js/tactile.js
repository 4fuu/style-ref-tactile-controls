/* ==========================================================================
   Tactile UI — site and component behaviours
   Vanilla JS, no dependencies. Every interactive control is a native button,
   input, select or textarea so keyboard behaviour and focus come for free.
   ========================================================================== */

(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  /* Icon sprite ----------------------------------------------------------- */

  const ICONS = {
    'i-arrow-up': '<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/>',
    'i-arrow-right': '<path d="M5 12h14M12.5 5.5 19 12l-6.5 6.5"/>',
    'i-arrow-left': '<path d="M19 12H5M11.5 5.5 5 12l6.5 6.5"/>',
    'i-chevron-right': '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
    'i-chevron-left': '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
    'i-plus': '<path d="M12 5v14M5 12h14"/>',
    'i-minus': '<path d="M5 12h14"/>',
    'i-check': '<path d="M5 12.5 10 17.5 19 7"/>',
    'i-x': '<path d="M6 6l12 12M18 6 6 18"/>',
    'i-search': '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    'i-copy': '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    'i-info': '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.6v.2"/>',
    'i-alert': '<path d="M12 4 21 19.5H3z"/><path d="M12 10v4.5"/><path d="M12 17.2v.2"/>',
    'i-layers': '<path d="M12 4 3.5 8.5 12 13l8.5-4.5z"/><path d="M3.5 12.5 12 17l8.5-4.5"/><path d="M3.5 16.5 12 21l8.5-4.5"/>',
    'i-grid': '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    'i-layout': '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16M10 10v9"/>',
    'i-sliders': '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>',
    'i-trash': '<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 12.5h9l1-12.5M10 11v5M14 11v5"/>',
    'i-download': '<path d="M12 4v11M7.5 11.5 12 16l4.5-4.5M5 19.5h14"/>',
    'i-undo': '<path d="M9 7 4.5 11.5 9 16M4.5 11.5H14a5 5 0 0 1 0 10h-2"/>',
    'i-redo': '<path d="M15 7l4.5 4.5L15 16M19.5 11.5H10a5 5 0 0 0 0 10h2"/>',
    'i-inbox': '<path d="M4 13l2.5-8h11L20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M4 13h4.5l1.5 2.5h4l1.5-2.5H20"/>',
    'i-clock': '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    'i-user': '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-3.5 4-5 7-5s6 1.5 7 5"/>',
    'i-external': '<path d="M9 5h10v10M19 5 11 13M15 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1h4"/>',
  };

  const mountSprite = () => {
    if (document.getElementById('tactile-sprite')) return;
    const holder = document.createElement('div');
    holder.id = 'tactile-sprite';
    holder.setAttribute('aria-hidden', 'true');
    holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    holder.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" focusable="false">' +
      '<defs><linearGradient id="keyInk" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="20">' +
      '<stop offset="0" stop-color="#3d3d3b"/><stop offset="1" stop-color="#7b7b77"/></linearGradient></defs>' +
      Object.entries(ICONS)
        .map(([id, body]) => `<symbol id="${id}" viewBox="0 0 24 24">${body}</symbol>`)
        .join('') +
      '</svg>';
    document.body.prepend(holder);
  };
  mountSprite();

  /* Glass button glint ---------------------------------------------------- */

  document.addEventListener('pointermove', (event) => {
    const button = event.target.closest && event.target.closest('.tac-btn');
    if (!button) return;
    const rect = button.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    button.style.setProperty('--mx', `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
    button.style.setProperty('--my', `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
  });

  /* Copyable markup ------------------------------------------------------- */

  const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  const escapeText = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const escapeAttr = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const cleanAttrs = (node) =>
    Array.from(node.attributes)
      .filter((attr) => attr.name !== 'style' && !attr.name.startsWith('data-no-copy'))
      .map((attr) => ` ${attr.name}="${escapeAttr(attr.value)}"`)
      .join('');

  const formatNode = (node, depth) => {
    const pad = '  '.repeat(depth);
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent.replace(/\s+/g, ' ').trim();
      return text ? pad + escapeText(text) : '';
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const tag = node.tagName.toLowerCase();
    const attrs = cleanAttrs(node);
    if (tag === 'svg') {
      return `${pad}<svg${attrs}>${node.innerHTML.replace(/\s+/g, ' ').replace(/>\s+</g, '><').trim()}</svg>`;
    }
    if (VOID_TAGS.has(tag)) return `${pad}<${tag}${attrs}>`;
    if (node.children.length === 0) {
      const text = node.textContent.replace(/\s+/g, ' ').trim();
      return text ? `${pad}<${tag}${attrs}>${escapeText(text)}</${tag}>` : `${pad}<${tag}${attrs}></${tag}>`;
    }
    const kids = Array.from(node.childNodes).map((child) => formatNode(child, depth + 1)).filter(Boolean);
    return `${pad}<${tag}${attrs}>\n${kids.join('\n')}\n${pad}</${tag}>`;
  };

  const copyText = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      /* fall through to the legacy path */
    }
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (error) {
      ok = false;
    }
    area.remove();
    return ok;
  };

  $$('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const selector = button.getAttribute('data-copy');
      let target = selector && selector !== 'demo' ? $(selector) : null;
      if (!target) {
        const specimen = button.closest('[data-specimen]');
        target = specimen ? $('[data-demo]', specimen) : null;
      }
      if (!target) return;
      let text;
      if (target.matches('code, pre, textarea')) {
        text = target.textContent.trim();
      } else {
        const clone = target.cloneNode(true);
        $$('[data-no-copy]', clone).forEach((node) => node.remove());
        const roots = target.hasAttribute('data-demo') ? Array.from(clone.childNodes) : [clone];
        text = roots.map((node) => formatNode(node, 0)).filter(Boolean).join('\n').replace(/\n{3,}/g, '\n\n').trim();
      }
      const ok = await copyText(text);
      if (!ok) return;
      const label = $('[data-copy-label]', button) || button;
      const previous = label.textContent;
      label.textContent = '已复制';
      button.classList.add('is-done');
      window.setTimeout(() => {
        label.textContent = previous;
        button.classList.remove('is-done');
      }, 1600);
    });
  });

  /* Specimen status line -------------------------------------------------- */

  const setSpecimenStatus = (el, text) => {
    const specimen = el.closest('[data-specimen]');
    const status = specimen && $('[data-status]', specimen);
    if (status) status.textContent = text;
  };

  /* Surface realism (--r) -------------------------------------------------- */

  const realismInputs = $$('[data-realism]');

  const applyRealism = (value) => {
    const amount = clamp(Number(value) || 0, 0, 100);
    root.style.setProperty('--r', (amount / 100).toFixed(2));
    realismInputs.forEach((input) => {
      if (Number(input.value) !== amount) input.value = String(amount);
      input.style.setProperty('--fill', `${amount}%`);
      input.setAttribute('aria-valuetext', amount <= 0 ? '平整 Flat' : amount >= 100 ? '写实 Realistic' : `${amount}%`);
    });
    $$('[data-realism-state]').forEach((el) => {
      el.textContent = amount <= 0 ? '平整 Flat' : amount >= 100 ? '写实 Realistic' : `${amount}%`;
    });
  };

  realismInputs.forEach((input) => {
    input.addEventListener('input', () => applyRealism(input.value));
  });
  if (realismInputs.length) applyRealism(realismInputs[0].value);

  /* Segmented keys --------------------------------------------------------- */

  $$('[data-segmented]').forEach((group) => {
    const keys = $$('[data-value]', group);

    const choose = (key, emit = true) => {
      keys.forEach((item) => {
        const on = item === key;
        item.classList.toggle('is-selected', on);
        item.setAttribute('aria-pressed', String(on));
      });
      if (emit) {
        group.dispatchEvent(new CustomEvent('segmented:change', { bubbles: true, detail: { value: key.dataset.value } }));
      }
    };

    group.addEventListener('click', (event) => {
      const key = event.target.closest('[data-value]');
      if (!key || !group.contains(key)) return;
      choose(key);
      if (group.dataset.statusLabel) setSpecimenStatus(group, `${group.dataset.statusLabel}：${key.dataset.value}`);
    });

    const initial = keys.find((key) => key.classList.contains('is-selected')) || keys[0];
    if (initial) choose(initial, false);
  });

  /* Stepper ---------------------------------------------------------------- */

  $$('[data-stepper]').forEach((stepper) => {
    const output = $('[data-step-value]', stepper);
    if (!output) return;
    const min = Number(stepper.dataset.min ?? 0);
    const max = Number(stepper.dataset.max ?? 12);
    let value = clamp(Number(output.textContent) || 0, min, max);

    const render = (emit) => {
      output.textContent = String(value);
      $$('[data-step]', stepper).forEach((button) => {
        const direction = Number(button.dataset.step);
        button.disabled = direction < 0 ? value <= min : value >= max;
      });
      if (stepper.dataset.statusLabel) setSpecimenStatus(stepper, `${stepper.dataset.statusLabel}：${value}`);
      if (emit) stepper.dispatchEvent(new CustomEvent('stepper:change', { bubbles: true, detail: { value } }));
    };

    stepper.addEventListener('click', (event) => {
      const button = event.target.closest('[data-step]');
      if (!button || button.disabled) return;
      value = clamp(value + Number(button.dataset.step), min, max);
      render(true);
    });

    render(false);
  });

  /* Tactile toggle --------------------------------------------------------- */

  $$('[data-toggle]').forEach((toggle) => {
    const control = $('[role="switch"]', toggle);
    if (!control) return;
    const stateLabel = $('[data-toggle-state]', toggle);
    const onText = toggle.dataset.on || '开';
    const offText = toggle.dataset.off || '关';

    const set = (on, emit) => {
      control.setAttribute('aria-checked', String(on));
      toggle.classList.toggle('is-on', on);
      if (stateLabel) stateLabel.textContent = on ? onText : offText;
      if (toggle.dataset.statusLabel) setSpecimenStatus(toggle, `${toggle.dataset.statusLabel}：${on ? onText : offText}`);
      if (emit) toggle.dispatchEvent(new CustomEvent('toggle:change', { bubbles: true, detail: { on } }));
    };

    control.addEventListener('click', () => set(control.getAttribute('aria-checked') !== 'true', true));
    set(control.getAttribute('aria-checked') === 'true', false);
  });

  /* Tabs ------------------------------------------------------------------- */

  $$('[data-tabs]').forEach((tabs) => {
    const buttons = $$('[role="tab"]', tabs);
    const panels = $$('[role="tabpanel"]', tabs);
    if (!buttons.length) return;

    const select = (button, focus = false) => {
      buttons.forEach((item) => {
        const on = item === button;
        item.setAttribute('aria-selected', String(on));
        item.tabIndex = on ? 0 : -1;
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== button.getAttribute('aria-controls');
      });
      if (focus) button.focus();
    };

    buttons.forEach((button, index) => {
      button.addEventListener('click', () => select(button));
      button.addEventListener('keydown', (event) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        let next = index;
        if (event.key === 'ArrowRight') next = (index + 1) % buttons.length;
        if (event.key === 'ArrowLeft') next = (index - 1 + buttons.length) % buttons.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = buttons.length - 1;
        select(buttons[next], true);
      });
    });

    const initial = buttons.find((button) => button.getAttribute('aria-selected') === 'true') || buttons[0];
    select(initial);
  });

  /* Pagination (demo) ------------------------------------------------------ */

  $$('[data-pager]').forEach((pager) => {
    const pages = $$('[data-page]', pager);
    pager.addEventListener('click', (event) => {
      const button = event.target.closest('[data-page]');
      if (!button || button.disabled) return;
      pages.forEach((item) => item.removeAttribute('aria-current'));
      button.setAttribute('aria-current', 'page');
      if (pager.dataset.statusLabel) setSpecimenStatus(pager, `第 ${button.dataset.page} 页`);
    });
  });

  /* Range sliders ---------------------------------------------------------- */

  $$('[data-slider]').forEach((input) => {
    const scope = input.closest('[data-slider-scope]') || input.parentElement;
    const output = scope && $('[data-slider-value]', scope);
    const suffix = input.dataset.suffix || '';
    const render = () => {
      const min = Number(input.min || 0);
      const max = Number(input.max || 100);
      const value = Number(input.value);
      const percent = ((value - min) / (max - min)) * 100;
      input.style.setProperty('--fill', `${percent}%`);
      if (output) output.textContent = `${value}${suffix}`;
    };
    input.addEventListener('input', render);
    render();
  });

  /* Key pad (demo) --------------------------------------------------------- */

  $$('[data-keypad]').forEach((pad) => {
    pad.addEventListener('click', (event) => {
      const key = event.target.closest('[data-key]');
      if (!key) return;
      setSpecimenStatus(pad, `已按下：${key.dataset.key}`);
    });
  });

  /* Sample search form (component specimen) -------------------------------- */

  $$('[data-sample-search]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = $('input', form);
      const query = ((input && input.value) || '').trim();
      setSpecimenStatus(form, query ? `搜索：${query}（演示，不会跳转）` : '输入关键词后按 Enter 或点击搜索。');
    });
  });

  /* Template preview width ------------------------------------------------- */

  $$('[data-width-switch]').forEach((switcher) => {
    const preview = switcher.closest('[data-preview]');
    const canvas = preview && $('.preview__canvas', preview);
    const buttons = $$('button', switcher);
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        if (canvas) canvas.dataset.width = button.dataset.width;
      });
    });
  });

  /* Template: list and filter ---------------------------------------------- */

  $$('[data-search-demo]').forEach((demo) => {
    const input = $('[data-search-input]', demo);
    const rows = $$('[data-result]', demo);
    const empty = $('[data-search-empty]', demo);
    const count = $('[data-search-count]', demo);
    const filter = $('[data-search-kind]', demo);
    let kind = '全部';

    const apply = () => {
      const query = ((input && input.value) || '').trim().toLowerCase();
      let shown = 0;
      rows.forEach((row) => {
        const okKind = kind === '全部' || row.dataset.kind === kind;
        const haystack = `${row.dataset.search || ''} ${row.textContent}`.toLowerCase();
        const okText = !query || haystack.includes(query);
        const show = okKind && okText;
        row.hidden = !show;
        if (show) shown += 1;
      });
      if (count) count.textContent = `${shown} 个结果`;
      if (empty) empty.hidden = shown !== 0;
    };

    const clear = $('[data-search-clear]', demo);
    if (input) input.addEventListener('input', apply);
    if (filter) {
      filter.addEventListener('segmented:change', (event) => {
        kind = event.detail.value;
        apply();
      });
    }
    if (clear) {
      clear.addEventListener('click', () => {
        if (input) input.value = '';
        const first = filter && $('[data-value]', filter);
        if (first) first.click();
        else apply();
        if (input) input.focus();
      });
    }
    apply();
  });

  /* Template: settings form ------------------------------------------------ */

  $$('[data-settings-demo]').forEach((form) => {
    const name = $('[data-set-name]', form);
    const email = $('[data-set-email]', form);
    const success = $('[data-set-success]', form);
    const failure = $('[data-set-error]', form);
    const failureText = $('[data-set-error-text]', form);
    const label = $('[data-set-label]', form);

    const mark = (field, invalid) => {
      const wrapper = field && field.closest('.field');
      if (wrapper) wrapper.classList.toggle('has-error', invalid);
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const nameBad = !name || !name.value.trim();
      const emailBad = !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      mark(name, nameBad);
      mark(email, emailBad);
      if (success) success.hidden = true;
      if (nameBad || emailBad) {
        if (failure) failure.hidden = false;
        if (failureText) {
          failureText.textContent =
            nameBad && emailBad ? '请填写显示名称和有效邮箱。' : nameBad ? '请填写显示名称。' : '请填写有效邮箱。';
        }
        (nameBad ? name : email).focus();
        return;
      }
      if (failure) failure.hidden = true;
      if (success) success.hidden = false;
      if (label) {
        label.textContent = '已保存';
        window.setTimeout(() => {
          label.textContent = '保存更改';
        }, 1800);
      }
    });

    form.addEventListener('reset', () => {
      mark(name, false);
      mark(email, false);
      if (success) success.hidden = true;
      if (failure) failure.hidden = true;
      if (label) label.textContent = '保存更改';
    });
  });

  /* Home sample search ----------------------------------------------------- */

  const heroInput = $('[data-hero-search]');
  if (heroInput) {
    const resources = $$('.pillar');
    heroInput.addEventListener('input', () => {
      const query = heroInput.value.trim().toLowerCase();
      resources.forEach((item) => {
        item.hidden = !item.textContent.toLowerCase().includes(query);
      });
      $('[data-hero-empty]').hidden = resources.some((item) => !item.hidden);
    });
  }

  /* Docs scroll-spy -------------------------------------------------------- */

  const spyLinks = $$('[data-spy] a[href^="#"]');
  if (spyLinks.length) {
    const map = new Map();
    spyLinks.forEach((link) => {
      const section = document.getElementById(link.getAttribute('href').slice(1));
      if (section) map.set(section, link);
    });

    if ('IntersectionObserver' in window) {
      const setActive = (link) => {
        spyLinks.forEach((item) => item.removeAttribute('aria-current'));
        if (link) link.setAttribute('aria-current', 'true');
      };
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(map.get(entry.target));
          });
        },
        { rootMargin: '-12% 0px -76% 0px', threshold: 0 }
      );
      map.forEach((_, section) => observer.observe(section));
      if (map.size) setActive(spyLinks[0]);
    }
  }
})();

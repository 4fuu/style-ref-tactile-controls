/* ==========================================================================
   Tactile UI — keyed surface controls
   Realism fader, media panel, segmented keys, stepper and tactile toggle.
   Every control is built on native buttons (or a native range input), so
   keyboard behaviour and focus come from the browser.
   ========================================================================== */

(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  /* — Realism fader ------------------------------------------------------- */

  const faders = $$('[data-realism]');

  const applyRealism = (value) => {
    const amount = clamp(Number(value) || 0, 0, 100);
    root.style.setProperty('--r', (amount / 100).toFixed(2));
    faders.forEach((input) => {
      if (Number(input.value) !== amount) input.value = String(amount);
      input.style.setProperty('--fill', `${amount}%`);
      input.setAttribute(
        'aria-valuetext',
        amount <= 0 ? 'Flat' : amount >= 100 ? 'Realistic' : `${amount}% toward realistic`
      );
    });
  };

  faders.forEach((input) => {
    input.addEventListener('input', () => applyRealism(input.value));
    applyRealism(input.value);
  });

  /* — Media panel --------------------------------------------------------- */

  const media = $('[data-media]');
  if (media) {
    const status = $('[data-media-status]');
    const playIcon = $('[data-play-icon]', media);
    const playLabel = $('[data-play-label]', media);
    const muteLabel = $('[data-mute-label]', media);
    const muteKey = $('[data-action="mute"]', media);
    const state = { playing: true, muted: false, volume: 5, track: 1, tracks: 3 };

    const renderMedia = () => {
      playIcon.setAttribute('href', state.playing ? '#i-key-pause' : '#i-key-play');
      playLabel.textContent = state.playing ? 'Pause' : 'Play';
      muteLabel.textContent = state.muted ? 'Unmute' : 'Mute';
      muteKey.classList.toggle('is-selected', state.muted);
      muteKey.setAttribute('aria-pressed', String(state.muted));
      if (status) {
        const volume = state.muted ? 'Muted' : `Volume ${state.volume}`;
        status.textContent = `${state.playing ? 'Playing' : 'Paused'} · Track ${state.track} of ${state.tracks} · ${volume}`;
      }
    };

    media.addEventListener('click', (event) => {
      const key = event.target.closest('[data-action]');
      if (!key || !media.contains(key)) return;
      switch (key.dataset.action) {
        case 'play':
          state.playing = !state.playing;
          break;
        case 'mute':
          state.muted = !state.muted;
          if (!state.muted && state.volume === 0) state.volume = 1;
          break;
        case 'prev':
          state.track = state.track > 1 ? state.track - 1 : state.tracks;
          break;
        case 'next':
          state.track = state.track < state.tracks ? state.track + 1 : 1;
          break;
        case 'vol-down':
          state.volume = Math.max(0, state.volume - 1);
          if (state.volume === 0) state.muted = true;
          break;
        case 'vol-up':
          state.volume = Math.min(10, state.volume + 1);
          if (state.volume > 0) state.muted = false;
          break;
        default:
          break;
      }
      renderMedia();
    });

    renderMedia();
  }

  /* — Segmented keys ------------------------------------------------------ */

  const segmented = $('[data-segmented]');
  if (segmented) {
    const keys = $$('[data-value]', segmented);
    const status = $('[data-segmented-status]');

    const choose = (key) => {
      keys.forEach((item) => {
        const active = item === key;
        item.classList.toggle('is-selected', active);
        item.setAttribute('aria-pressed', String(active));
      });
      if (status) status.textContent = `Billing: ${key.dataset.value}`;
    };

    segmented.addEventListener('click', (event) => {
      const key = event.target.closest('[data-value]');
      if (key && segmented.contains(key)) choose(key);
    });

    const initial = keys.find((key) => key.classList.contains('is-selected')) || keys[0];
    if (initial) choose(initial);
  }

  /* — Stepper ------------------------------------------------------------- */

  const stepper = $('[data-stepper]');
  if (stepper) {
    const output = $('[data-step-value]', stepper);
    const status = $('[data-stepper-status]');
    const min = Number(stepper.dataset.min || 0);
    const max = Number(stepper.dataset.max || 12);
    let value = clamp(Number(output.textContent) || 0, min, max);

    const renderStepper = () => {
      output.textContent = String(value);
      if (status) status.textContent = `${value} guest${value === 1 ? '' : 's'}`;
      $$('[data-step]', stepper).forEach((button) => {
        const direction = Number(button.dataset.step);
        button.disabled = direction < 0 ? value <= min : value >= max;
      });
    };

    stepper.addEventListener('click', (event) => {
      const button = event.target.closest('[data-step]');
      if (!button || button.disabled) return;
      value = clamp(value + Number(button.dataset.step), min, max);
      renderStepper();
    });

    renderStepper();
  }

  /* — Tactile toggle ------------------------------------------------------ */

  const toggle = $('[data-toggle]');
  if (toggle) {
    const control = $('[role="switch"]', toggle);
    const stateLabel = $('[data-toggle-state]', toggle);
    const status = $('[data-toggle-status]');

    const setToggle = (on) => {
      control.setAttribute('aria-checked', String(on));
      toggle.classList.toggle('is-on', on);
      if (stateLabel) stateLabel.textContent = on ? 'On' : 'Off';
      if (status) status.textContent = `Night mode: ${on ? 'On' : 'Off'}`;
    };

    control.addEventListener('click', () => {
      setToggle(control.getAttribute('aria-checked') !== 'true');
    });

    setToggle(control.getAttribute('aria-checked') === 'true');
  }
})();

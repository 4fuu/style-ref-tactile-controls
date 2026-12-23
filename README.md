# Tactile UI

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

A glass-bezel button and keyed-surface component library rebuilt from two reference reels. The button keeps the glass rim, moulded face and recessed badge. The keyed controls share one quiet slab: a single gradient across the whole group, 1px grooves with a 1px highlight, shaded icons, letterpress labels, 4px texture, soft top light, and one Realism fader from Flat to Realistic.

<p align="center">
  <a href="examples/media/demo.mp4"><img src="examples/media/demo.gif" width="640" alt="Tactile UI: clicking the media keys, then dragging the Realism fader from Realistic to Flat and back"></a>
</p>

<p align="center">
  <a href="examples/media/demo.mp4"><strong>Interaction demo (MP4)</strong></a> · 19 seconds · 1280 × 900 · 20 fps
</p>

## Components

- **Glass button** — ember, porcelain, graphite and cobalt finishes in 40, 50 and 62px heights, with hover glint, press, focus-visible and disabled states.
- **Media panel** — a 3 × 2 keyed surface for Previous, Pause/Play, Next, Volume Down, Mute/Unmute and Volume Up, with a live state line.
- **Segmented keys** — a one-row panel for exclusive choices; the selected key stays pressed into the surface.
- **Stepper** — the same slab as a minus / value / plus control that stops at its `data-min` and `data-max`.
- **Tactile toggle** — a letterpress readout, an ember indicator and a porcelain rocker in a shallow groove.
- **Realism fader** — a Flat ↔ Realistic range input that sets `--r` from 0 to 1 for every keyed panel.

![Media panel and Realism fader](examples/media/media-panel.jpg)

## One dial for every keyed panel

The second reference reel builds its six-key surface in layers: one shared gradient, grooved seams, shaded icons, letterpress labels, 4px texture, soft top light, and then a Flat ↔ Realistic control for the emboss itself. Here that control is `--r` on `:root`; the fader below the media panel sets it and every keyed control on the page follows. The default is `Realistic` (100).

| Flat — 0 | Realistic — 100 |
| --- | --- |
| ![Flat: no inner bevel, removed texture and a tight shadow](examples/media/realism-flat.jpg) | ![Realistic: raised keys, inset bottom shadow, stronger texture and panel shadow](examples/media/realism-realistic.jpg) |

The seven rules, applied once in [`css/keyed.css`](css/keyed.css), are laid out with small specimens in the showcase:

![Seven surface rules: one gradient, grooves, icon shading, letterpress, texture, soft light and one dial](examples/media/surface-rules.jpg)

![Segmented keys, stepper, tactile toggle and glass buttons](examples/media/keyed-controls.jpg)

## Files

```
index.html            Showcase page
assets/fonts/         Inter variable (latin)
css/tactile.css       Font, tokens, icons and the glass button
css/keyed.css         Keyed panels, rocker, fader and the --r driven surface
css/showcase.css      Documentation page layout
js/controls.js        Realism fader, media panel, segmented keys, stepper, toggle
js/tactile.js         Copy buttons, code highlighting, pointer glint, scroll-spy
examples/media/       Demo clip, GIF preview and screenshots
STYLE.md              Notes on the rules, type, colour and motion
```

## Use

Link both stylesheets, add the markup and load `js/controls.js` once. Icons come from the inline SVG sprite in `index.html`: stroke icons for glass buttons (`#i-arrow-up`, `#i-arrow-right`, `#i-chevron-left`, `#i-plus`) and shaded key icons (`#i-key-prev`, `#i-key-next`, `#i-key-pause`, `#i-key-play`, `#i-key-minus`, `#i-key-plus`, `#i-key-vol-x`).

```html
<link rel="stylesheet" href="css/tactile.css">
<link rel="stylesheet" href="css/keyed.css">

<button type="button" class="tac-btn tac-btn--ember tac-btn--lg">
  <span class="tac-btn__label">Update seats</span>
  <span class="tac-btn__badge"><svg class="ic"><use href="#i-arrow-up"/></svg></span>
</button>

<div class="keypanel keypanel--segmented" data-cols="3" data-segmented>
  <button type="button" class="tcell tkey is-selected" data-value="Monthly" aria-pressed="true">
    <span class="tkey__label">Monthly</span>
  </button>
  <button type="button" class="tcell tkey" data-value="Yearly" aria-pressed="false">
    <span class="tkey__label">Yearly</span>
  </button>
  <button type="button" class="tcell tkey" data-value="Lifetime" aria-pressed="false">
    <span class="tkey__label">Lifetime</span>
  </button>
</div>

<input class="fader__input" type="range" min="0" max="100" value="100"
       data-realism aria-label="Skeuomorphism level, from Flat to Realistic">

<script src="js/controls.js"></script>
```

### Glass button classes

- `tac-btn` is the base. Add `tac-btn--ember`, `tac-btn--porcelain`, `tac-btn--graphite` or `tac-btn--cobalt` for the finish.
- Add `tac-btn--sm` for 40px or `tac-btn--lg` for 62px; the default is 50px.
- For an icon-only button, add `tac-btn--icon` with an `aria-label` and put the icon directly inside the button.
- Hover, press and `:focus-visible` are built in. Use the native `disabled` attribute for the disabled look.

### Keyed panel classes

- `.keypanel` owns the shared gradient, 4px texture, top light, grooves and shadow. Set the column count with `data-cols` (3 by default, 2 for the toggle). Keep cells transparent so the gradient stays continuous.
- `.tcell` is one cell. Add `.tkey` when the cell is a button; leave it off for readouts such as the stepper value or toggle label.
- `--r` on `:root` controls the emboss (`0` = Flat, `1` = Realistic). The `data-realism` range input updates it and all panels at once.
- `js/controls.js` wires `data-media`, `data-segmented`, `data-stepper` with `data-min`/`data-max`, and `data-toggle`. State lines use `aria-live`; toggles use `aria-pressed` or `role="switch"` with `aria-checked`.

## View the showcase

Serve the repository root with any static file server:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080/` for the showcase. The page needs no build step and no network access.

![Showcase overview](examples/media/overview.jpg)

<p align="center">
  <img src="examples/media/mobile-media.png" width="340" alt="Media panel and Realism fader at iPhone width">
</p>

See [STYLE.md](STYLE.md) for the rules behind the glass rim, keyed slab, letterpress, texture and interaction states. Both families were rebuilt from reference reels supplied for this study; all code and captures in this repository come from the implementation here.

## License

Tactile UI is licensed under the [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE), SPDX identifier `LicenseRef-MITNC-1.0`. This is a modified MIT license with the NO CLAUDE exclusion in Section 2, not the standard MIT license. Inter is used under the SIL Open Font License 1.1.

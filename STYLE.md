# Tactile UI

A visual style study in two restrained control families: a glass-bezel button rebuilt from one reference reel, and a keyed surface system built from another. Both keep the chrome quiet and let a few shared rules do the work.

## What to study

**Glass button — rim, face, badge**

- Two nested layers: a cool glass bezel with a top sheen and bottom edge, around a moulded colour surface that carries its own top-left light.
- The badge is a recessed circle, not a floating icon pill; its size is tied to the button height so all three sizes read as one family.
- Four finishes: ember (`#ce451c`) for the primary action, porcelain (`#fbfbfa`) for neutral, graphite (`#1f2024`) for secondary, cobalt (`#2c57c9`) for emphasis.
- Motion is small: a 2px hover lift with a cursor-following glint; press scales to `0.972` and travels 1px.

**Keyed surface — one slab, many keys**

- One gradient runs across the whole panel: `#e9e9e7` at the top through `#dfdfdc` to `#d2d1ce` at the bottom. Cells stay transparent so the gradient never restarts.
- Grooves are a dark 1px line with a 1px highlight just below or beside it, not borders on every key.
- Icons use a top-to-bottom grey gradient (`#3d3d3b` to `#7b7b77`); labels use letterpress shading, dark above and light 1px below.
- Texture is a faint 4px horizontal stripe across the whole panel, so stripes stay aligned across keys.
- Light is soft from above and fades toward the corners.
- Emboss is adjustable: `--r` runs from 0 (Flat: no inner bevel, tight shadow, lighter texture) to 1 (Realistic: 3px top highlight, inset bottom shadow, stronger texture and panel shadow). One range input drives every keyed panel.
- No extra ornament: no colour icons, no dividers beyond grooves, no raised cards inside a panel.

## Type, colour and space

- Inter across UI and docs; 14px base, sentence-case headings, no tracking tricks.
- Docs chrome: white ground (`#ffffff`), hairline borders (`#e5e5e3`), warm grey stage (`#f5f5f4`), one ember accent (`#c9451c`).
- Keyed stages use near-black (`#131315`) so the light grey slab reads as a photographed object.
- Panels keep a 3:2 or short-row proportion; the radius is only 5px so the slab stays tool-like, not pill-shaped.
- Buttons come in 40 / 50 / 62px heights; the icon badge takes roughly 62% of the button height.

## Interaction

- Buttons and keys are native `<button>` elements; every keyed control works by Tab, Enter and Space. The fader is a native range input with Home, End and Arrow keys.
- Media panel: Previous and Next wrap tracks, Pause/Play swaps icon and label, Mute shows a pressed key, volume steps 0–10 and mutes at 0.
- Segmented keys leave the selected key pressed into the surface; the stepper stops at its `data-min` / `data-max` and disables the outer key; the toggle uses `role="switch"` with `aria-checked`.
- Hover only highlights on devices with hover; touch gets pressed states without sticky hover.
- Reduced-motion mode removes transitions; nothing depends on animation to be understood.

## Media

- [Interaction demo](examples/media/demo.mp4) · [GIF preview](examples/media/demo.gif) · 19 seconds · 1280 × 900 · 20 fps
- [Overview](examples/media/overview.jpg) · [Media panel](examples/media/media-panel.jpg) · [Mobile media panel](examples/media/mobile-media.png)
- [Flat](examples/media/realism-flat.jpg) and [Realistic](examples/media/realism-realistic.jpg)
- [Keyed controls](examples/media/keyed-controls.jpg) · [Surface rules](examples/media/surface-rules.jpg)

## View

Serve the repository root with any static file server:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080/` for the showcase.

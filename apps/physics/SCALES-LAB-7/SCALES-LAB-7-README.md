# Laboratory Scales — Measuring Mass

An interactive physics simulation (Grade 7) for measuring the mass of objects on a balance scale by drag-and-drop. Bilingual (English / Ukrainian), with light and dark themes.

---

## Part 1 — Application Description

### Purpose

The application reproduces a classic school laboratory experiment: determining the mass of an unknown object using a two-pan balance and a set of reference weights. A student places an object on one pan, adds weights to the other pan, and adjusts until the scale balances — reading off the object's mass directly from the indicators.

### Main Features

- **Drag-and-drop interaction.** Objects and weights are dragged from their trays onto either the left or right pan.
- **Live mass indicators.** Each pan shows the running total mass and the number of items placed on it.
- **Animated balance beam.** The beam tilts in proportion to the mass difference and returns to level when balanced; the pans rise and fall to follow the beam ends.
- **Balance detection.** When the difference between pans drops below 0.5 g (and both pans hold at least one item), a green banner appears showing the achieved accuracy.
- **Reset.** A single button clears both pans and returns every item to its tray.
- **Language switch.** A header button toggles the entire interface between English (default) and Ukrainian.
- **Theme switch.** A second header button toggles between dark and light themes, sharing one visual style.

### The Weight Set

The set follows a realistic laboratory configuration. Gram weights are round; milligram plates are distinguished by shape, matching how analytical weight sets are coded:

| Range | Values |
|-------|--------|
| Grams (circles) | 500, 200, 200, 100, 50, 20, 20, 10, 5, 2, 2, 1 g |
| Milligrams (shaped plates) | 500 mg (pentagon), 200 mg (square ×2), 100 mg (triangle), 50 mg (rhombus ×2), 20 mg (circle), 10 mg (star) |

### Objects to Weigh

Five objects with fixed "true" masses serve as measurement targets:

| Object | Mass |
|--------|------|
| Object 1 🔩 | 127.5 g |
| Object 2 ⚙️ | 243.2 g |
| Object 3 🔧 | 56.8 g |
| Object 4 ⚡ | 389.1 g |
| Object 5 💎 | 15.3 g |

### How to Use

1. **Drag** an object or a weight onto a pan.
2. **Remove** an item by clicking it inside a pan — it returns to its tray.
3. **Weigh** by putting the object on one pan and weights on the other until the masses match.
4. **Balance** is reached when the difference is under 0.5 g; a green confirmation banner appears.

### Pedagogical Value

The simulation teaches the principle of weighing by comparison, the structure of a standard weight set, and the meaning of measurement accuracy — all without physical equipment. Because the milligram plates require shape recognition, students also practice reading a real weight-set legend.

---

## Part 2 — Technical Description

### Technology Stack

- **Single self-contained HTML file** — no build step, no external runtime dependencies.
- **Vanilla JavaScript** (`"use strict"`), no frameworks.
- **CSS custom properties** for theming.
- **Google Fonts**: *Unbounded* (display) and *Manrope* (body) — the only external resource.
- **Inline SVG** for the stand and balance beam.

### File Structure

The document is one `.html` file with three regions: a `<style>` block (tokens, layout, components, responsive rules), the static HTML skeleton, and a `<script>` block holding all logic.

### Code Architecture

The script is organized into labelled sections, each with a single responsibility:

```
CONFIG          data definitions (WEIGHTS, BODIES, BALANCE_THRESHOLD)
I18N            translation dictionaries (en, uk)
STATE           single mutable state object + helpers
BUILD           one-time DOM creation
DRAG & DROP     pointer interaction handlers
PHYSICS/RENDER  mass summation, beam tilt, banner
I18N RENDERING  applies the active language to the DOM
CONTROLS        language / theme / reset toggles
INIT            wiring and first render
```

### State Model

All mutable application data lives in one object, avoiding scattered globals:

```javascript
const state = {
  lang: 'en',                 // active language
  pans: { left: [], right: [] }, // item references on each pan
  dragged: null,              // item currently being dragged
};
```

Two helpers support it: `t()` returns the active translation dictionary, and `$(id)` is shorthand for `document.getElementById`.

### Data Configuration

Weights and objects are declared as plain data arrays, fully separated from rendering logic. Each weight carries an `id`, `mass`, `label`, render `size`, `font` size, and `shape`. Because the weights are square-bounded, a single `size` field replaces separate width/height. Objects carry `id`, `mass`, `icon`, `color`, and render dimensions. The balance tolerance is the named constant `BALANCE_THRESHOLD = 0.5` grams.

### Internationalization (i18n)

All user-facing text is held in the `I18N` object keyed by language code. Strings are either literals or small formatter functions (for values that interpolate a number):

```javascript
count: n => `Objects: ${n}`,
accuracy: d => `Accuracy: ±${d.toFixed(3)} g`,
```

The interface contains no hard-coded text. `applyLanguage()` walks every `[data-i18n]` node and fills it from the dictionary, then regenerates the dynamic content — legend, instructions, object labels, and drop hints — from the active language. Switching languages re-runs this function and a render pass; no page reload is needed. English is the default.

### Drag-and-Drop

Handlers are attached programmatically in `bindPans()` (no inline `on*` attributes in HTML). `onDragStart` records the dragged item and reveals drop hints; a global `dragend` listener always clears them. `onDrop` validates that the item is not already used, pushes its reference onto the target pan's array, marks the source element `used`, and triggers a render. `removeItem` reverses this when a pan item is clicked.

### Physics and Rendering

`render()` is the single source of visual truth and is called after every state change. It:

1. Sums each pan's mass via `sumMass(side)`.
2. Computes the absolute difference and the `balanced` flag (difference below threshold, both pans non-empty).
3. Updates the mass and count indicators.
4. Calculates beam tilt — proportional to the difference, capped at 18° — and applies it as an SVG `rotate` transform.
5. Offsets each pan vertically by `sin(tilt) × 230` so the pans track the rotating beam's endpoints.
6. Shows or hides the balance banner and updates the accuracy readout.

Rendering is fully derived from `state`; the DOM is never read back as a source of data.

### Theming

Two themes share one stylesheet through CSS custom properties. The default `:root` set defines the dark palette; `html.light` overrides the same variable names with light values. Every color, surface, border, gradient, and shadow references a variable, so a single class toggle on `<html>` repaints the whole UI. A global `transition` on color-related properties makes the switch animate smoothly. The SVG stand adapts via a `--stand-filter` variable rather than duplicate markup.

### Layout and Responsiveness

The layout uses CSS Grid and Flexbox. A fixed background grid is drawn with layered linear gradients. A `@media (max-width: 680px)` block rescales the beam, pan positions, and trays for mobile, and lets the header wrap.

### Extending the Application

- **Add a weight or object:** append one entry to `WEIGHTS` or `BODIES`; the UI builds it automatically.
- **Add a language:** add a key to `I18N` with the same shape; extend `toggleLanguage()` to cycle through it.
- **Change accuracy:** adjust the `BALANCE_THRESHOLD` constant.

### Browser Support

Works in any modern browser supporting the HTML Drag-and-Drop API, CSS custom properties, `clip-path`, and CSS Grid. No transpilation or polyfills are required.

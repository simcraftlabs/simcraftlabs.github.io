# Mixing Liquids of Different Densities — Interactive Simulator

An interactive single-file web application that visually demonstrates how liquids with different densities behave when combined — separating into layers (stratification) or mixing into a homogeneous solution, depending on their physical and chemical properties.

---

## Part 1 — Application Overview

### What it does

The simulator lets users pick **any two liquids** from a built-in library of 20 common substances (gasoline, water, oil, honey, mercury, acids, and more) and watch an animated, physics-inspired demonstration of what happens when they're combined in a container:

- If the liquids **do not mix** (immiscible), particles settle into two distinct horizontal layers — the lighter liquid floats to the top, the heavier one sinks to the bottom, illustrating **Archimedes' principle**.
- If the liquids **do mix** (miscible — e.g. alcohol and water), particles blend into a smooth gradient representing a homogeneous solution.

### Key features

- **Animated simulation** — 200 particles transition from a randomly mixed state to their final resting positions over a short, smooth animation, with a live phase indicator (*Mixing → Separating → Separated*).
- **Liquid selectors** — two dropdowns let the user choose the first and second liquid; the simulation updates immediately.
- **Live metrics panel** — displays the density of each selected liquid (in kg/m³) and the density difference between them.
- **Density reference table** — a scrollable table listing all 20 liquids sorted by density, with color-coded indicators and real-world usage examples.
- **Restart button** — re-randomizes particle positions and replays the separation/mixing animation.
- **Dark / Light theme toggle** — switches the entire interface between a deep-blue dark theme and a clean light theme, with smooth transitions.
- **Language toggle (EN / UK)** — switches all interface text, liquid names, and usage descriptions between English (default) and Ukrainian.
- **Responsive layout** — adapts from a two-column desktop layout down to a single-column mobile view.

### How to use it

1. Open `liquid-simulator.html` in any modern web browser — no installation or server required.
2. Choose a **First Liquid** and a **Second Liquid** from the dropdown menus.
3. Watch the simulation: particles will mix briefly, then separate into layers (or remain blended, if the liquids are miscible).
4. Check the **Metrics** panel for exact density values and the difference between the two liquids.
5. Click **Restart** to replay the animation with the same liquids.
6. Use the **theme toggle** (top-right) to switch between dark and light appearance.
7. Use the **EN / UK** buttons to switch the interface language.
8. Browse the **Density Reference** table to explore all available liquids and their typical real-world uses.

### Educational value

This tool is designed for physics and chemistry education, helping students intuitively grasp:

- The relationship between **density** and **buoyancy**.
- Why certain liquids (like oil and water) never mix, while others (like alcohol and water) blend completely — based on **miscibility**.
- How to read and compare density values across a wide range of everyday and industrial substances.

---

## Part 2 — Technical Description

### Technology stack

| Component        | Technology                                  |
|-------------------|----------------------------------------------|
| Markup / Styling  | HTML5, CSS3 (custom properties / CSS variables) |
| Animation engine  | [p5.js](https://p5js.org/) v1.4.0 (instance mode) |
| Fonts             | Google Fonts — *Syne* (display), *DM Sans* (body), *DM Mono* (technical/numeric text) |
| Language          | Vanilla JavaScript (ES6+, no frameworks or build step) |

The entire application is a **single self-contained `.html` file** — no build process, package manager, or external dependencies beyond CDN-hosted fonts and the p5.js library.

### Architecture overview

```
index.html
├── <head>
│   ├── Font & p5.js CDN links
│   └── <style> — theming, layout, components, animations
└── <body>
    ├── Header (title, theme toggle, language toggle)
    ├── Controls panel (liquid selectors, restart button, metrics)
    ├── Main body
    │   ├── Simulation panel (p5.js canvas + status indicators)
    │   └── Density reference table
    ├── Footer (info strip)
    └── <script> — application logic
```

### Theming system

Two themes (`dark` and `light`) are implemented entirely via **CSS custom properties** scoped under `[data-theme="dark"]` and `[data-theme="light"]` selectors on the `<html>` element. Switching themes toggles the `data-theme` attribute via JavaScript; all colors, shadows, borders, and the canvas background react automatically through CSS variable inheritance, with smooth `transition` effects.

### Internationalization (i18n)

A lightweight, dependency-free i18n system is implemented:

- **`I18N` object** — a dictionary keyed by language code (`en`, `uk`), containing all static UI strings, including functions for dynamically-composed strings (e.g. layer descriptions, liquid counts).
- **`LIQUIDS` data model** — each liquid entry stores `name` and `usage` as `{ en, uk }` objects rather than plain strings.
- **`currentLang`** — a global variable (default `'en'`) tracking the active language.
- **`applyLanguage(lang)`** — updates `document.documentElement.lang`, rewrites all static text nodes by element ID, re-renders the dropdowns and reference table via `populateUI()`, and refreshes the simulation's dynamic text via `updateUI()`.

### Data model

```js
const LIQUIDS = {
  water: {
    name:    { en: "Water", uk: "Вода" },
    density: 1000,                // kg/m³
    color:   [80, 160, 255],      // RGB used for particles & layers
    usage:   { en: "Universal solvent", uk: "Універсальний розчинник" }
  },
  // ... 19 more entries
};
```

Miscibility between any two liquids is determined via a `Set` of pipe-delimited ID pairs (`MISCIBLE_PAIRS`), checked order-independently by the `areMiscible(id1, id2)` helper.

### Simulation engine (`LiquidSimulation` class)

Encapsulates all simulation state and rendering logic:

- **Particle system** — 200 particles, evenly split between the two selected liquids, initialized at random positions inside a virtual "vessel" region of the canvas.
- **Phases** (tracked via `this.phase`):
  - `0` — *Mixing*: particles remain at random positions for ~90 frames (~1.5s).
  - `1` — *Separating*: particles interpolate (`p.y += dy * 0.06`) toward precomputed target Y-coordinates (`_calcTargets()`), which differ depending on whether the pair is miscible (gradient zones) or immiscible (strict top/bottom split).
  - `2` — *Separated*: particles are settled; for immiscible pairs, two solid gradient-filled layers with a divider line and labels are drawn; for miscible pairs, a single blended gradient fill represents the homogeneous solution.
- **Rendering** — uses p5.js's `drawingContext` (raw Canvas 2D API) for gradient fills (`createLinearGradient`), combined with p5 primitives (`ellipse`, `rect`, `line`, `text`) for particles, vessel outline, and labels. Canvas drawing context state is properly isolated with `save()`/`restore()`.
- **p5.js instance mode** — the sketch is created via `new p5(sketch)` to avoid polluting the global namespace; canvas width is responsive to its container.

### UI synchronization

- `updateUI(phaseIndex)` — runs every animation frame; updates density readouts, the phase badge (with a pulsing indicator dot while phases 0–1 are active), and the layer-state description text, all using the active language's translation functions.
- `populateUI()` — (re)builds both `<select>` dropdowns and the density reference `<table>` from the `LIQUIDS` object, sorted by density ascending; preserves the user's current liquid selections across language switches.

### Accessibility

- Theme toggle is keyboard-operable (`Enter` / `Space`) via `role="button"` and `tabindex="0"`.
- All form controls have `aria-label` attributes.
- Color is reinforced with text labels (liquid names, density values) rather than relying on color alone.

### Browser compatibility

Built with standard ES6+ JavaScript, CSS Grid/Flexbox, and CSS custom properties — compatible with all modern evergreen browsers (Chrome, Firefox, Safari, Edge). Requires JavaScript enabled and an internet connection for the CDN-hosted font and p5.js library.

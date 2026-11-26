# Clipboard / Буфер обміну — Interactive Simulator

> Standalone educational web app for grades 5–8 (CS / Informatics).  
> Default: **English UI · Dark theme.**  
> Switchable to Ukrainian and Light theme at any time.

---

## Purpose

The clipboard is one of the most-used OS features, yet students rarely understand what happens "under the hood". This simulator makes three things visible:

- Where data goes after Ctrl+C or Ctrl+X (a dedicated area of RAM).
- The difference between **Copy** (original stays) and **Cut** (original is removed).
- Why a new Copy overwrites the previous clipboard contents.
- How an **extended clipboard history** (as found in Windows 10/11 or MS Office) works differently — storing up to 10 entries and letting the user choose which one to paste.

---

## Features

### Simple mode — single cell

Models standard OS clipboard behaviour: one slot in RAM.

| Action | Keyboard | Effect |
|--------|----------|--------|
| Copy | Ctrl+C | Saves selected text (or all) to clipboard. Source unchanged. |
| Cut | Ctrl+X | Moves text to clipboard. Source is cleared. |
| Paste | Ctrl+V | Inserts clipboard contents into Document B. Clipboard is **not** cleared. |
| Clear | — | Empties Document B only. |

- A **"copied" / "cut" badge** on the clipboard cell shows which operation wrote the data.
- A **RAM bar** displays the exact byte size of the current clipboard content (UTF-8 encoded).

### Extended mode — history

Models an extended clipboard manager (Windows Clipboard History, MS Office clipboard panel).

- Stores up to **10 entries**, newest first.
- Each entry shows its number, a truncated preview, and a type badge.
- **Click any entry** to make it active — that entry will be inserted on the next Paste.
- The active entry is highlighted and its number shown in the header.
- A **RAM total bar** shows the combined byte size of all entries.

### Shared features

- **Keyboard shortcuts** Ctrl+C, Ctrl+X, Ctrl+V work natively — intercepted only when focus is in the correct textarea.
- **Step-by-step hint bar** at the bottom updates after every action, guiding students through the workflow.
- **Toast notifications** confirm every operation (auto-dismiss after 1.6 s).
- **Pulse indicator** on the clipboard header flashes on every write.
- **Language toggle** УКР / ENG — switches the entire UI instantly, including hints, badges, toasts, and the sample text (if unedited).
- **Theme toggle** ☀ / ☽ — switches between light and dark palettes. Default: **dark**.

---

## Defaults

| Setting | Default |
|---------|---------|
| Language | English (ENG) |
| Theme | Dark |
| Mode | Simple |
| Clipboard | Empty |
| Sample text | Pre-filled in Document A |

---

## Pedagogical scenarios

**Grades 5–6 — first encounter**
Start in Simple mode. Ask students to copy the sample text and observe the clipboard cell fill up. Then cut text — they see the source clear. Paste twice — confirm the clipboard persists after pasting.

**Grades 7–8 — deeper exploration**
Switch to Extended mode. Perform three different copy operations, then click entry #3 and paste. Discuss: where is the history stored, how much RAM does it use, why doesn't the standard clipboard preserve history?

**Discussion questions**
- What happens to clipboard data when you turn off the computer?
- Why is it risky to copy a password — where does it go?
- How many bytes does one Cyrillic character take in UTF-8? (Answer: 2.)
- What is the difference between clipboard and a saved file?

---

## Deployment

The app is a **single self-contained HTML file** with no build step and no server-side dependencies.

```
clipboard_simulator.html   ← entire app (802 lines, ~25 KB)
```

**Ways to open:**

1. Double-click the file — opens directly in any browser (`file://`)
2. Upload to any static host (GitHub Pages, Netlify, school server)
3. Embed in Google Sites via `<iframe>`
4. Serve locally: `python -m http.server 8000`

**Browser requirements:** any modern browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+).  
Internet connection needed only to load Google Fonts (Inter, JetBrains Mono). Without it the browser falls back to the system sans-serif and monospace fonts — the app remains fully functional.

---

## Technical description

### Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styles | Vanilla CSS — CSS Custom Properties |
| Logic | Vanilla JavaScript (ES2020) |
| Fonts | Google Fonts — Inter 400/500/600, JetBrains Mono 400/500 |
| Icons | Inline SVG — no external icon library |
| Dependencies | **none** |

### File structure

```
clipboard_simulator.html
├── <style>
│   ├── CSS token system (:root light + [data-theme="dark"])
│   ├── Layout components (.topbar, .app, .editors, .mode-bar)
│   ├── Window components (.win, .win-bar, .win-actions)
│   ├── Clipboard components (.clip-card, .clip-single, .hist-item)
│   ├── Utility (.btn variants, .badge, .ram-row, .hint-bar, #toast)
│   └── Responsive breakpoint (max-width: 560px → single column)
├── <body>
│   ├── .topbar          Header + language toggle + theme button
│   ├── .mode-bar        Simple / Extended mode switcher
│   ├── .editors         Two pseudo-windows (Document A, Document B)
│   ├── .clip-card       Clipboard visualisation (simple + extended panels)
│   └── .hint-bar        Step-by-step instruction line
└── <script>
    ├── STRINGS {}       i18n string tables (uk + en)
    ├── i18n functions   t(), applyLang(), setLang()
    ├── Theme functions  applyTheme(), toggleTheme()
    ├── App state        mode, clipboard, clipType, history[], activeIdx
    ├── Core actions     doCopy(), doCut(), doPaste()
    ├── DOM updaters     updateSimple(), updateRam(), renderHist()
    ├── Utilities        flash(), pulse(), getSel(), setHint()
    └── Keyboard handler document.addEventListener('keydown', …)
```

### CSS architecture

The colour system is built on **CSS Custom Properties** in `:root` (light palette) and `[data-theme="dark"]` (dark palette). Switching themes is done by toggling the `data-theme` attribute on `<html>` — no JavaScript repaints individual elements. All transitions are handled by `transition: background .2s, color .2s` on `body` and key surfaces.

```css
/* Light (default) */
:root {
  --bg, --surface, --surface2     /* surface hierarchy */
  --border, --border2             /* border strengths */
  --text, --muted                 /* typography */
  --accent, --accent-bg, --accent-t   /* blue accent */
  --warn, --warn-bg, --warn-t         /* amber / cut colour */
  --success                           /* green pulse dot */
  --radius: 8px; --radius-lg: 14px
}

/* Dark override */
[data-theme="dark"] { /* same tokens, different values */ }
```

Responsive grid: `grid-template-columns: 1fr 1fr` collapses to `1fr` below 560 px.

### i18n system

All user-visible strings live in a single `STRINGS` object with two locale keys (`uk`, `en`). Each has 30 string keys covering static labels, dynamic messages, and placeholder text.

```js
const STRINGS = { uk: { … }, en: { … } };
let lang = 'en';                       // default
function t(key) { return STRINGS[lang][key] || key; }
```

DOM elements that need translation carry a `data-i18n` attribute (text content) or `data-i18n-placeholder` (placeholder). `applyLang()` walks these with `querySelectorAll` and applies `t()`. Dynamic areas (history list, badges, hint bar, toasts) are re-rendered in-place on every language switch.

The source textarea detects whether the user has edited the sample text: if not, it swaps in the new-language default automatically.

### JavaScript — application state

```js
let mode      = 'simple';   // 'simple' | 'extended'
let clipboard = '';         // current clipboard content
let clipType  = '';         // 'copy' | 'cut'
let history   = [];         // [{ text, type }, …] max 10, newest first
let activeIdx = 0;          // selected history entry index
```

### Key functions

| Function | Description |
|----------|-------------|
| `t(key)` | Returns localised string for current `lang` |
| `applyLang()` | Walks `[data-i18n]` nodes + refreshes dynamic areas |
| `setLang(l)` | Sets `lang`, updates toggle buttons, swaps sample text if unedited, calls `applyLang()` |
| `applyTheme()` | Sets `data-theme` on `<html>`, updates button icon |
| `toggleTheme()` | Flips `theme` between `'light'` and `'dark'`, calls `applyTheme()` |
| `setMode(m)` | Shows/hides panels, updates mode buttons, refreshes hint |
| `getSel()` | Returns `{ text, start, end, hasSel }` from `#src` — falls back to full value if nothing selected |
| `doCopy()` | Writes to `clipboard`, calls `addHist`, `updateSimple`, `pulse`, `flash` |
| `doCut()` | Same as `doCopy` + removes text from `#src` |
| `doPaste()` | Inserts active entry (extended) or `clipboard` (simple) at cursor in `#dst` |
| `addHist(text, type)` | Prepends to `history`, trims to 10, calls `renderHist`, `updateRam` |
| `updateSimple()` | Redraws the single-cell clipboard panel with text + badge |
| `updateRam()` | Measures bytes via `TextEncoder`, updates both RAM bars |
| `renderHist()` | Rebuilds history list via `innerHTML` with XSS escaping |
| `selectHist(i)` | Sets `activeIdx`, re-renders list, flashes confirmation |
| `flash(msg)` | Shows toast, clears previous timer, auto-hides after 1600 ms |
| `pulse()` | Re-triggers CSS `@keyframes blink` on the green pulse dot |

### Keyboard shortcut handling

A global `keydown` listener intercepts Ctrl/Cmd + C / X / V **only when focus is inside the correct textarea**, preventing conflicts with browser-native copy/paste elsewhere on the page.

```js
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey) {
    const a = document.activeElement;
    if (e.key === 'c' && a === document.getElementById('src')) { e.preventDefault(); doCopy(); }
    if (e.key === 'x' && a === document.getElementById('src')) { e.preventDefault(); doCut(); }
    if (e.key === 'v' && a === document.getElementById('dst')) { e.preventDefault(); doPaste(); }
  }
});
```

### Byte measurement

Byte size is computed using the browser's `TextEncoder` API for accurate UTF-8 results (Cyrillic = 2 bytes/char, Latin = 1 byte/char):

```js
const bytes = new TextEncoder().encode(text).length;
```

Scale references: simple RAM bar → 100% at 800 B; extended total bar → 100% at 8 000 B (10 × 800 B).

### XSS protection

History entries inserted into `innerHTML` are escaped before rendering:

```js
disp.replace(/&/g, '&amp;').replace(/</g, '&lt;')
```

This prevents injection if a user types HTML tags into the source textarea.

---

## Possible extensions

- Image clipboard support (intercept `paste` event, read `clipboardData.files`)
- "Clear clipboard" button with RAM-drain animation
- Guided step-by-step mode for grade 5 (next/prev arrows, locked controls)
- Session statistics (operation count, total bytes moved)
- Drag-and-drop between Document A and Document B
- Third locale (e.g. Polish) — add one key to `STRINGS`, one button to the toggle

---

## File info

| Property | Value |
|----------|-------|
| Filename | `clipboard_simulator.html` |
| Lines | 802 |
| Size | ~25 KB |
| Dependencies | none |
| Default language | English |
| Default theme | Dark |
| Target audience | Grades 5–8, Informatics / CS |
| Author context | Kharkiv Gymnasium No. 71 — interactive HTML tool series |

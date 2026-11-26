# ⚡ Electric Circuit Trainer / Тренажер «Електричне коло»

Interactive physics education app for Grade 7 — Ohm's Law and electric circuits.  
Single HTML file (~3700 lines), no external dependencies, works offline in any browser.

**[🇺🇦 Українська версія нижче](#-українська-версія)**

---

## What is this

This is not just a circuit simulator — it's a **training tool with two modes**:

1. **Constructor mode** — build a circuit by dragging components, connect them with wires, set parameters. The app automatically computes all unknowns (current, voltage, resistance, power) using real physics.

2. **Problem-solving mode** — enter your own answers for I, U, or R, and the app checks them against the laws of physics, highlighting mistakes in red. Ideal for textbook problems and "find the error" exercises.

The second mode is what makes this app unique — it doesn't just calculate for the student, it **teaches and verifies** their reasoning.

## Features

### Circuit Building
- **8 component types**: resistor, battery, lamp, switch, ammeter, voltmeter, rheostat, fuse
- **Junction nodes** for wire branching — click on a wire while connecting to split it
- **Drag & drop** from the component panel onto a grid canvas
- **Rotation** of components (horizontal ↔ vertical) via button, context menu, or `R` key
- **Right-click context menu**: duplicate, rotate, delete
- **Wire routing** with automatic orthogonal paths that avoid components

### Circuit Analysis
- **Nodal analysis (MNA)** — the same method used in professional SPICE simulators
- Correctly handles **any topology**: series, parallel, mixed, and short circuits
- **Short circuit detection** based on current ratios (not just topology)
- **Fuse simulation** — blows when current exceeds its rating, breaking the circuit
- **Rheostat** — variable resistor for adjusting current
- Ammeter (R ≈ 0, series) and voltmeter (R ≈ ∞, parallel) modeled correctly

### Student Verification
- Enter two of three parameters (R, U, I) → the third is calculated automatically
- **Circuit-level validation**: checks if entered values are consistent with the battery and circuit type
- Contradictory fields highlighted in red with explanation
- Data is preserved even with contradictions — useful for "find the error" mode

### Visualization
- **Current animation** with correct direction (from + to −) determined by graph traversal (BFS)
- Animation only runs when circuit is closed (verified via BFS from + to − terminal)
- Lamp glows when current flows through it
- Wire preview while connecting (dashed line follows cursor)
- Wire appearance animation (stroke-dashoffset)

### Productivity
- **Undo / Redo** (↩ ↪) with up to 50 history states; keyboard shortcuts `Ctrl+Z` / `Ctrl+Y`
- **Export to PNG** (📸) — renders the entire canvas at 2× resolution
- **Node graph inspector** (🔍) — shows how the solver sees the circuit topology
- **Clear all** with full state reset

### Localization
- **English** (default) and **Ukrainian** with instant switching
- 84 translated UI elements including tooltips, hints, formulas, error messages
- Collapsible "What is this app?" info panel at the top

## Components

| Component | Label | Description | Default |
|-----------|-------|-------------|---------|
| Resistor | R1, R2… | Fixed resistance | — |
| Battery | E1, E2… | Voltage source (EMF) | 9 V |
| Lamp | L1, L2… | Energy consumer, glows with current | — |
| Switch | K1, K2… | Opens/closes circuit | Closed |
| Ammeter | A1, A2… | Measures current (ideal, R = 0) | — |
| Voltmeter | V1, V2… | Measures voltage (ideal, R = ∞) | — |
| Rheostat | Rh1, Rh2… | Variable resistor | 10 Ω |
| Fuse | F1, F2… | Blows at rated current | 5 A |
| Junction | N1, N2… | Wire branching point | — |

## How to Use

1. **Drag** components from the left panel onto the canvas
2. **Connect**: click a blue dot on one component, then click another (or click an existing wire to branch)
3. **Set parameters**: click a component → enter values in the right panel
4. **Calculate**: press ⚙ Calculate to analyze the whole circuit
5. **Verify**: enter your own values → the app checks them against physics

## Teaching Scenarios

- **Problem verification**: student solves a problem on paper, then builds the circuit and enters their answers — the app confirms or shows errors
- **Short circuit demo**: add a low-resistance resistor parallel to the battery → current spikes to hundreds of amps, showing why short circuits are dangerous
- **Why ammeters can't be parallel**: ammeter has R ≈ 0, so connecting it in parallel creates a short circuit — the app demonstrates this
- **Fuse protection**: set a fuse rating below the circuit current → it blows, breaking the circuit
- **Current and voltage distribution** in series and parallel circuits

---

# Part 2. Technical Documentation

## Architecture

Single HTML file with three sections:

| Section | Purpose | Size |
|---------|---------|------|
| CSS | Styles, animations, theme ("lab notebook": cream background, grid, dark blue accents) | ~600 lines |
| HTML | Layout: header, intro panel, 3-column layout (components / canvas / properties), modals | ~900 lines |
| JavaScript | All logic: state management, rendering, wire routing, MNA solver, i18n | ~2100 lines |

## State Management

All data lives in a single `state` object (single source of truth):

```javascript
const state = {
  elements:      [],      // placed components with parameters
  connections:   [],      // wires between components
  selectedId:    null,    // selected component
  selectedWireId: null,   // selected wire
  animating:     false,   // current animation on/off
  circuitType:   'series',// circuit type selector
  counters:      {...},   // sequential numbering per type
  wireDirections: {},     // current direction for animation
  history:       [],      // undo/redo snapshots (max 50)
  historyPos:    -1,      // current position in history
};
```

Each element is an object with coordinates, type, label, rotation angle (`rot`: 0 or 90), and electrical parameters (R, U, I, emf, closed, blown, rating).

## Circuit Solver: Modified Nodal Analysis (MNA)

The core computation engine. Instead of simplified formulas, the app uses **Modified Nodal Analysis** — the same method used in SPICE circuit simulators. This correctly handles any topology.

### Algorithm (`analyzeCircuit()`)

**Step 1 — Union-Find**: merge contact points connected by wires into electrical nodes:

```javascript
state.connections.forEach(c =>
  unite(`${c.fromId}:${c.fromSide}`, `${c.toId}:${c.toSide}`)
);
```

**Step 2 — Node numbering**: battery "−" = ground (0V reference), battery "+" = EMF potential.

**Step 3 — Conductance matrix G**: for each resistive element with resistance R, add conductance g = 1/R to the appropriate matrix cells (diagonal +g, off-diagonal −g).

**Step 4 — Source constraint**: replace the "+" node row with V₊ = EMF.

**Step 5 — Gauss elimination** with partial pivoting → node potentials.

**Step 6 — Results**: for each element, voltage = |V_left − V_right|, current = U/R.

### Special Element Handling in MNA

| Element | R in model | Reason |
|---------|-----------|--------|
| Ammeter | 0.001 Ω | Ideal current meter, R ≈ 0 |
| Voltmeter | 10⁹ Ω | Ideal voltage meter, R ≈ ∞ |
| Closed switch | 0.001 Ω | Conductor |
| Open switch | excluded | Circuit break |
| Fuse (intact) | 0.001 Ω | Conductor |
| Fuse (blown) | excluded | Circuit break |
| Rheostat | user-set R | Variable resistor |
| Junction | not in matrix | Union-Find merges its wires into one node |

### Short Circuit Detection

Detected **by physics**, not topology. For each pair of nodes with parallel branches:

- A branch carries **> 90%** of the group's total current
- Its resistance is **≥ 10× smaller** than the largest in the group

When detected, the summary shows separate `I_battery` (total) and `I_circuit` (main circuit without short branches), plus a red warning panel.

## Junction Nodes

Junctions solve the problem of connecting a wire to the middle of another wire (T-junctions, branching points).

**Two creation methods:**

1. **Click on a wire while connecting** — the wire splits into two segments with a junction at the click point, and the new wire connects to the junction
2. **Drag from panel** — manual placement

**Implementation**: junction is an element with a single contact point `c`. All wires connected to it share the same Union-Find node, so MNA treats them as electrically joined. Junction doesn't appear in the MNA matrix — it's purely topological.

## Wire Routing

Orthogonal (right-angle) routing algorithm:

1. Start and end at the exact contact point (no tails/stubs)
2. If points are on the same horizontal/vertical line → straight wire
3. Otherwise: horizontal → vertical → horizontal (L-route)
4. The turn point (`midX`) is selected from candidates every 10px
5. Each candidate is scored by collision count with element bounding boxes (padded by `ROUTE_PAD = 10px`)
6. Lowest score wins; ties broken by distance from midpoint

## Current Animation Direction

Determined by **BFS graph traversal** from battery "+":

1. `buildCurrentDirections()` runs BFS from `battery:right`
2. For each wire, records whether BFS traversed it forward or backward relative to its SVG path direction
3. If backward: the animation path is built in reverse order
4. Single CSS animation `@keyframes currentFlow` (stroke-dashoffset 0→40) always moves dots from path start to end
5. Wires outside the closed loop get `null` direction → no animation

## Circuit Closure Check

`isCircuitClosed()` performs BFS from battery "+" to battery "−":

- Traverses through wires and through elements (entering one contact, exiting the other)
- Stops at: open switches, blown fuses, batteries (to prevent shortcuts)
- Junctions: continues from the same `c` contact (all wires visible)
- Returns `true` only if "−" is reachable

## Undo/Redo System

- **Snapshot-based**: `JSON.stringify` of elements, connections, counters, nextId, circuitType
- **Max 50 states** in history stack
- `pushHistory()` called after every meaningful change: add/delete/move/connect/rotate/parameter change
- Parameter changes are debounced (600ms) to avoid snapshots on every keystroke
- `restoreSnapshot()` removes all DOM elements and re-renders from data

## Localization (i18n)

- `I18N` object with `en` and `uk` dictionaries (~90 keys each)
- HTML elements with `data-i18n="key"` get translated via `applyLanguage()`
- `data-i18n-title="key"` for tooltip attributes
- `t(key)` accessor function for JS strings (toasts, labels, formulas)
- Dynamic texts (status bar, element labels, circuit type) via `refreshDynamicTexts()`
- Units localized: Ω/Ohm, V/В, A/А

## Testing

42 automated tests via jsdom (headless DOM environment):

**Core tests (31)**: initialization, language, element creation, labeling, junction, MNA calculation (I = 9V/3Ω = 3A ✓), parallel circuit, rotation, connPoint for vertical elements, undo/redo, language switching, fuse, rheostat, wire splitting with junction, clear all.

**Edge cases (11)**: open switch, parallel 6Ω∥6Ω = 3Ω, fuse blow at 9A > 5A, no battery, empty circuit.

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Ctrl+Z / Cmd+Z | Undo |
| Ctrl+Y / Cmd+Y | Redo |
| R | Rotate selected component |
| Delete / Backspace | Delete selected component or wire |
| Escape | Cancel wire connection / close modal |

## Technologies & Constraints

- **Pure JavaScript** (ES6+), zero npm dependencies
- **SVG** for schematic symbols and wires
- **CSS keyframes** for animations (current flow, wire appearance, lamp glow)
- **In-memory state** — no localStorage (works in sandboxed browser environments)
- Calculation is correct for **linear DC resistive circuits** only
- Single-file architecture for easy embedding in Google Sites, LMS, or local use

---

# 🇺🇦 Українська версія

## Що це таке

Це не просто симулятор схем — це **тренажер з двома режимами роботи**:

1. **Конструктор кіл** — учень складає електричне коло перетягуванням елементів, з'єднує їх провідниками, задає параметри. Застосунок автоматично обчислює всі невідомі величини (струм, напругу, опір, потужність).

2. **Тренажер для розв'язування задач** — учень вводить **власні відповіді** для струму, напруги чи опору, а застосунок перевіряє їх за законами фізики, підсвічуючи помилки червоним. Ідеально для відпрацювання задач з підручника та навіть завдань типу «знайди помилку».

Саме другий режим відрізняє цей застосунок від типових симуляторів — він не лише рахує за учня, а **навчає та перевіряє** його розв'язок.

## Можливості

- **8 типів елементів**: резистор, батарея, лампочка, вимикач, амперметр, вольтметр, реостат, запобіжник
- **Вузли** для відгалуження дротів — клацніть на дріт під час з'єднання щоб розбити його
- **Drag & drop** елементів з панелі на полотно з сіткою
- **Обертання** елементів (горизонтально ↔ вертикально): кнопка, контекстне меню або клавіша `R`
- **Маршрутизація дротів** з автоматичним обходом елементів під прямим кутом
- **Розрахунок методом вузлових потенціалів (MNA)** — як у SPICE-симуляторах
- **Виявлення КЗ** з поясненням наслідків
- **Запобіжник** — згорає при перевищенні струму, розриваючи коло
- **Реостат** — змінний опір для регулювання струму
- **Анімація струму** з правильним напрямком від «+» до «−»
- **Undo/Redo** (до 50 кроків), гарячі клавіші `Ctrl+Z` / `Ctrl+Y`
- **Експорт у PNG** (📸) подвійної роздільності
- **Інспектор вузлів** (🔍 Граф) — показує як програма «бачить» схему
- **Підказки з формулами** та покроковими прикладами
- **Дві мови** (EN за замовчуванням, UA) з миттєвим перемиканням
- **Перевірка відповідей учня** із підсвічуванням суперечливих значень

## Елементи кола

| Елемент | Позначення | Опис | За замовч. |
|---------|-----------|------|-----------|
| Резистор | R1, R2… | Чинить опір струму | — |
| Батарея | E1, E2… | Джерело ЕРС (напруги) | 9 В |
| Лампочка | L1, L2… | Споживач, «горить» при проходженні струму | — |
| Вимикач | K1, K2… | Розмикає/замикає коло | Замкнений |
| Амперметр | A1, A2… | Вимірює силу струму (ідеальний, R = 0) | — |
| Вольтметр | V1, V2… | Вимірює напругу (ідеальний, R = ∞) | — |
| Реостат | Rh1, Rh2… | Змінний опір | 10 Ом |
| Запобіжник | F1, F2… | Згорає при перевищенні межі | 5 А |
| Вузол | N1, N2… | Точка розгалуження дротів | — |

## Як користуватися

1. **Перетягніть** елементи з лівої панелі на полотно
2. **З'єднайте**: клацніть на синю точку → клацніть на іншу (або на дріт щоб розгалузити)
3. **Задайте параметри**: клацніть на елемент → введіть значення у правій панелі
4. **Розрахуйте**: натисніть ⚙ для аналізу, або введіть власні значення для самоперевірки

## Навчальні сценарії

- **Перевірка задач**: учень розв'язує задачу, потім складає схему і перевіряє свої відповіді
- **Демонстрація КЗ**: малий опір паралельно батареї → струм зростає у сотні разів
- **Чому амперметр не вмикають паралельно**: R ≈ 0 → паралельне підключення = КЗ
- **Захист запобіжником**: встановити межу менше за струм → запобіжник згорає
- **Розподіл струму і напруги** у послідовних та паралельних з'єднаннях

## Тестування

42 автоматичні тести (jsdom): ініціалізація, MNA-розрахунок, паралельне коло, обертання, undo/redo, запобіжник, реостат, вузли, граничні випадки. Всі проходять ✓.

## Технології

- Чистий JavaScript (ES6+), без зовнішніх залежностей
- SVG для схематичних зображень і провідників
- CSS keyframes для анімацій
- Один HTML-файл для вбудовування у Google Sites, LMS або локального використання

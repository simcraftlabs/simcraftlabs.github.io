# Bashe's Game 🎮

A web application featuring the classic mathematical game "Bashe's Game" (Bachet's Game, related to Nim). Implemented as a single self-contained HTML file that runs in any browser without installation or an internet connection.

---

## Part 1. Application Description

### Game Rules

A number of sticks lie on the table. The player and the computer take turns removing between 1 and N sticks (N is configurable). **Whoever takes the last stick loses.**

### Key Features

- **Language switcher (EN / UA)** — located in the top-right corner. **English is the default language.** Switching instantly translates all interface texts, including dynamic status messages and the move history log, even mid-game.

- **Theme switcher (Light / Dark)** — a 🌙/☀️ button in the top-left corner toggles between light and dark color schemes. All colors (backgrounds, text, buttons, statuses, win/lose indicators) adapt automatically.

- **Pre-game settings** (available before the game starts):
  - **Sticks** — from 2 to 21 (default 21), adjusted with «−» / «+» buttons.
  - **Max per turn** — from 2 to 4 (default 3). If the number of sticks becomes less than or equal to this value, the maximum is automatically reduced.
  - **Starts** — Player / Random / Computer (default: Computer).
  - **Computer mode** — a «Strategy ↔ Random» toggle (default: Strategy).

- **Idle screen** — before pressing "▶ Start Game", the game board is hidden; only a preview of the stick count and the settings panel are visible. This allows configuring the game calmly before starting.

- **Gameplay**:
  - Move buttons («Take 1», «Take 2», …) are generated dynamically based on the selected maximum.
  - A button becomes disabled if taking that many sticks is impossible (more than what remains).
  - The status line reports the current state: whose turn it is, how many sticks the computer took, and the result (color-coded: green for a win, red for a loss).

- **Move history log** — during a round, a log is kept showing who took how many sticks and the stick count before/after each move (e.g., "Computer: took 1 — 8 → 7"). The computer's most recent move is highlighted in yellow, and the stick display briefly flashes — making it easy to observe the computer's behavior, especially in random mode.

- **Overall score** — persists between rounds (until the page is reloaded): total games played, player wins, and computer wins. The leader is shown in green, the trailing side in red.

- **"New Game" button** — returns to the idle screen while keeping the score, allowing settings to be changed before the next round.

### How to Play

1. Open the `bash-game.html` file in a browser.
2. (Optional) Switch the language (EN/UA) or theme (light/dark) using the top-bar controls.
3. (Optional) Configure the number of sticks, max per turn, who starts, and computer mode.
4. Press **▶ Start Game**.
5. Take turns removing 1–N sticks with the computer.
6. Avoid taking the last stick!
7. Press **🔄 New Game** to play again (the score is preserved).

---

## Part 2. Technical Description

### File Structure

The application is a single file, `bash-game.html`, containing three sections:

- `<style>` — all CSS styling, including CSS-variable-based theming, responsive layout, and animations.
- HTML markup — top bar (language/theme switches), settings, idle screen, game area, score board, move log.
- `<script>` — all game logic in plain JavaScript (no external dependencies).

### Theming (Light / Dark)

All colors are defined as CSS variables on `:root` (light theme defaults) and overridden inside `[data-theme="dark"]`:

```css
:root {
    --bg: #f4f4f9;
    --container-bg: #ffffff;
    --text-primary: #333;
    --items-color: #34a853;
    --status-win-bg: #e6f4ea;
    --status-lose-bg: #fdecea;
    /* ...and ~30 more variables for buttons, score, log, etc. */
}

[data-theme="dark"] {
    --bg: #15161a;
    --container-bg: #24262b;
    --text-primary: #e8e8ec;
    --items-color: #4ade80;
    --status-win-bg: #1e3a26;
    --status-lose-bg: #3a1e1e;
    /* ...corresponding dark-mode overrides */
}
```

`toggleTheme()` toggles the `data-theme="dark"` attribute on `<html>` and swaps the toggle button icon (🌙 ↔ ☀️). No JavaScript color logic is needed elsewhere — every element references a variable, so the whole UI re-themes instantly via CSS.

### Internationalization (i18n)

All user-facing strings live in a single dictionary, keyed by language code:

```js
const I18N = {
    en: {
        title: "🎮 Bashe's Game",
        statusYourTurn: 'Your turn!',
        statusComputerTook: (n) => `Computer took ${n}. Your turn!`,
        logYou: 'You',
        logComputer: 'Computer',
        logTook: 'took',
        // ...
    },
    uk: {
        title: '🎮 Гра Баше',
        statusYourTurn: 'Твій хід!',
        statusComputerTook: (n) => `Комп'ютер взяв ${n}. Твій хід!`,
        logYou: 'Ти',
        logComputer: "Комп'ютер",
        logTook: 'узяв',
        // ...
    },
};
```

Values can be plain strings or functions (for messages containing dynamic numbers, e.g. how many sticks the computer took).

**Default language:** `let currentLang = 'en';`

#### Re-rendering on language switch

Static labels (titles, button captions, settings) are updated directly via `textContent` inside `setLanguage(lang)`.

Dynamic content is **not** stored as rendered text — it's stored as data and re-rendered through the translation dictionary whenever the language changes:

- **Status line** — stored as `statusState = { key, cls, param }`. `setStatus(key, cls, param)` updates this state and calls `renderStatus()`, which looks up `I18N[currentLang][key]` (calling it as a function if `param` is provided).
- **Move log** — stored as `moveLogData = [{ role, take, before, after }, ...]`. `logMove()` pushes a new entry and calls `renderLog()`, which rebuilds the DOM list using the current language's `logYou` / `logComputer` / `logTook` strings.

This means switching languages mid-game correctly translates the current status message and the entire move history without losing any information.

### Game Configuration

```js
const CFG = {
    sticks: { val: 21, min: 2, max: 21 }, // number of sticks
    max:    { val: 3,  min: 2, max: 4  }, // max sticks per turn
};

let starterMode = 'computer'; // 'player' | 'computer' | 'random'
let randomMode  = false;      // true = computer plays randomly
```

Changing settings via the UI (`changeSetting`, `setStarter`, `toggleMode`) updates these values and the idle-screen preview, but **does not start the game automatically** — the game only starts when "▶ Start Game" is pressed (`startGame()`).

### Game State

```js
let total      = CFG.sticks.val; // current number of sticks
let playerTurn = true;           // whose turn it is
let gameOver   = false;          // whether the round has ended

const score = { player: 0, computer: 0, games: 0 }; // cross-round score
```

### Computer AI

#### Strategy mode — `smartMove()`

Implements the optimal (winning) Bashe's Game strategy:

> A position is losing for the player to move if `total ≡ 1 (mod CYCLE)`, where `CYCLE = max + 1`.
> For example, with `max = 3` (CYCLE = 4), losing positions are: 1, 5, 9, 13, 17, 21…

```js
function smartMove() {
    const cycle = CFG.max.val + 1;
    let take = (total - 1) % cycle;
    if (take === 0) take = 1; // already in a losing position — take the minimum
    return take;
}
```

This guarantees the computer always leaves the opponent at a position of the form `CYCLE·n + 1` — a losing position, provided the starting stick count is also of this form and the player moves first.

#### Random mode — `randomComputerMove()`

```js
function randomComputerMove() {
    return Math.floor(Math.random() * Math.min(CFG.max.val, total)) + 1;
}
```

Returns a uniformly distributed number from 1 to `min(max, total)`. **Note:** when `total = 1`, the only possible move is to take 1 stick — this is correct behavior, not a bug, since no other option exists when so few sticks remain.

### Main Game Loop

1. **`playerMove(n)`** — player clicks a move button:
   - validates the move (`gameOver`, `playerTurn`, `n ≤ total`);
   - decreases `total`, updates the display, logs the move;
   - if `total === 0` — player loses, score updates;
   - otherwise disables buttons, shows "Computer is thinking...", and calls `doComputerMove()` after an 800ms delay.

2. **`doComputerMove()`** — computer's turn:
   - computes `take` based on `randomMode`;
   - decreases `total`, updates the display, logs the move;
   - triggers the `flash-computer` highlight animation;
   - if `total === 0` — player wins, score updates;
   - otherwise returns the turn to the player.

3. **`launchGame()`** — initializes a new round:
   - sets `total = CFG.sticks.val`, `gameOver = false`;
   - clears the move log (`clearLog()`);
   - determines who starts (`starterMode`), accounting for `random`;
   - if the computer starts, calls `doComputerMove()` after a 900ms delay.

### Display Functions

| Function | Purpose |
|---|---|
| `updateDisplay()` | Redraws sticks (`'\|'.repeat(total)`), the counter, and refreshes move-button states |
| `buildMoveButtons()` | Dynamically creates "Take 1…N" buttons based on `CFG.max.val` and the current language |
| `refreshButtonStates()` | Updates only the `disabled` state of move buttons without rebuilding them |
| `setStatus(key, cls, param)` | Stores the status as translation key + params, then calls `renderStatus()` |
| `renderStatus()` | Renders the status line text and CSS class (`info` / `win` / `lose`) in the current language |
| `updateScore()` | Updates the score board and highlights the leader (green) / trailing side (red) |
| `updateIdlePreview()` | Updates the stick-count preview on the idle screen |
| `logMove(role, take, before, after)` | Adds a move entry to `moveLogData` and re-renders the log |
| `renderLog()` | Rebuilds the move log DOM in the current language; highlights the latest computer move |
| `clearLog()` | Clears the move log before a new round |
| `setLanguage(lang)` | Updates all static texts and re-renders all dynamic content in the chosen language |
| `toggleTheme()` | Toggles the `data-theme="dark"` attribute and swaps the theme-button icon |

### UI State Management (idle / game)

The app switches between two states using CSS classes:

- `#idle-screen` — visible by default, hidden via the `.hidden` class after the game starts.
- `#game-area` — hidden by default (`display: none`), shown via the `.active` class.

```js
function startGame() {
    idleScreen.classList.add('hidden');
    gameArea.classList.add('active');
    launchGame();
}

function resetGame() {
    gameArea.classList.remove('active');
    idleScreen.classList.remove('hidden');
    updateIdlePreview();
}
```

### Dependencies

No external libraries, frameworks, or CDNs — pure HTML/CSS/JavaScript (ES6+). Compatible with all modern browsers.

### Possible Extensions

- Persist score, language, and theme preferences in `localStorage` (currently reset on page reload).
- A histogram of the computer's random-move distribution for visual verification of uniformity.
- Additional difficulty modes (e.g., a computer that occasionally makes mistakes).
- Multiplayer mode (two human players instead of player vs. computer).
- Additional languages beyond English and Ukrainian.

# Blackjack

A browser-based Blackjack card game built with React, TypeScript, and Vite. The game renders real playing card images from a sprite sheet, follows standard Blackjack rules, and automatically reshuffles the deck when it runs low.

---

## Overview

The player is dealt two cards; the dealer gets one face-up and one hidden. The player can **Hit** (draw another card) or **Stand** (end their turn). The dealer then draws until reaching 17 or higher. Highest hand ≤ 21 wins. Ties are a push — nobody wins.

**Key features:**

- Real card sprites from a 13 × 4 sprite sheet (`public/cards.png`)
- Correct Ace handling (counts as 11, drops to 1 to avoid bust)
- Dealer's second card stays hidden until the player stands
- Auto-reshuffle when fewer than 12 cards remain in the deck
- Instant Blackjack resolution (21 on the opening deal)
- Responsive, playful table design with CSS animations
- Accessible — ARIA labels on every card and live region on the table

---

## Installation

**Requirements:** Node.js 18 or later, npm 9 or later.

```bash
# 1. Clone the repository
git clone <repo-url>
cd black-jack

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. The page hot-reloads on every file save.

---

## Usage

| Button | When active | What it does |
|--------|-------------|--------------|
| **New Round** | Always | Deals two cards to the player and one to the dealer; reshuffles if the deck is nearly empty |
| **Hit** | During a round | Deals one more card to the player |
| **Stand** | During a round | Ends the player's turn and plays out the dealer's hand |

The dealer's second card and full total are revealed only after the player stands or busts.

---

## Build

```bash
npm run build    # Type-check with tsc, then bundle with Vite → dist/
npm run preview  # Serve the production build locally
npm run lint     # ESLint (react-hooks + react-refresh rules)
```

There is no test suite yet. `npm run build` must exit cleanly before any commit.

---

## File Structure

```
black-jack/
├── public/
│   └── cards.png            # Card sprite sheet — 13 columns (Ace–King) × 4 rows (Club, Spade, Heart, Diamond), 73×98 px per card
├── src/
│   ├── game/                # Pure TypeScript — no React imports
│   │   ├── cards.ts         # Card types, suit/rank constants, sprite-coordinate helpers
│   │   ├── deck.ts          # Deck creation and Fisher-Yates shuffle
│   │   └── blackjack.ts     # Hand scoring, draw helpers, dealer AI, winner resolution
│   ├── App.tsx              # Entire React UI — all game state lives here
│   ├── App.css              # Component-level styles (table, cards, buttons, animations)
│   ├── index.css            # Global reset and body background gradient
│   ├── main.tsx             # React root mount
│   ├── Cards-orig.ts        # ⚠ Legacy jQuery reference — do not import
│   ├── Decks-orig.ts        # ⚠ Legacy jQuery reference — do not import
│   └── UI-orig.ts           # ⚠ Legacy jQuery reference — do not import
├── .github/
│   └── copilot-instructions.md   # AI coding-assistant guidelines for this repo
├── eslint.config.js         # ESLint flat config
├── tsconfig.app.json        # App TypeScript settings (excludes *-orig.ts)
├── tsconfig.json            # Root TypeScript project references
├── tsconfig.node.json       # TypeScript settings for Vite config file
├── vite.config.ts           # Vite plugin setup
└── package.json             # Scripts and dependencies
```

### Architecture boundary

`src/game/` is framework-agnostic. Functions in there take plain data in and return plain data out — no DOM, no React. `App.tsx` owns all state and wires the game functions to the UI.

---

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.2 | UI rendering |
| `react-dom` | ^19.2 | DOM mounting |
| `typescript` | ~5.9 | Static typing |
| `vite` | ^8.0 | Dev server and bundler |
| `@vitejs/plugin-react` | ^6.0 | Fast Refresh via Oxc |
| `typescript-eslint` | ^8.0 | Type-aware linting |
| `eslint-plugin-react-hooks` | ^7.0 | Hooks rule enforcement |

No runtime dependencies beyond React itself.

---

## Contributing

1. **Keep `src/game/` pure.** No React, no DOM APIs — pure functions only.
2. **No `enum`.** TypeScript is configured with `erasableSyntaxOnly: true`. Use `const` objects + `type` aliases:
   ```ts
   export const STATUS = { Active: 'active', Idle: 'idle' } as const
   export type Status = (typeof STATUS)[keyof typeof STATUS]
   ```
3. **Type-only imports.** `verbatimModuleSyntax: true` requires `import type` for types.
4. **Build must pass.** Run `npm run build` before opening a pull request. No unused locals or parameters are allowed (`noUnusedLocals`, `noUnusedParameters`).
5. **CSS only.** No CSS preprocessors. Use plain CSS Grid/Flexbox for layout and `@keyframes` for animation. Wrap continuous animations in `prefers-reduced-motion` guards.
6. **Static assets** go in `public/` and are referenced via root-relative paths (e.g., `/cards.png`).
7. **`*-orig.ts` files** are legacy references — do not edit or import them.
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

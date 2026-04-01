# Blackjack Project Guidelines

## Architecture

This is a React + TypeScript + Vite single-page game. The workspace is structured as:

```
src/
  game/           # Pure logic (no React). cards.ts, deck.ts, blackjack.ts
  App.tsx         # Single-component UI — all game state lives here
  App.css         # All component-level styles
  index.css       # Global reset + body background
  *-orig.ts       # Legacy jQuery originals — do not edit or import
public/
  cards.png       # Card sprite sheet (13 cols × 4 rows, 73×98px per card)
```

**Key boundary:** `src/game/` modules are framework-agnostic pure TypeScript. Never import React into them.

## TypeScript Rules

- `erasableSyntaxOnly: true` is enabled — **do not use `enum`**. Use `const` objects + `type` aliases instead:
  ```ts
  export const FOO = { A: 'a', B: 'b' } as const
  export type Foo = (typeof FOO)[keyof typeof FOO]
  ```
- `verbatimModuleSyntax: true` — always use `import type` for type-only imports.
- `noUnusedLocals` and `noUnusedParameters` are strict — remove all unused symbols.
- `src/*-orig.ts` files are excluded from the TS build via `tsconfig.app.json`.

## Code Style

- Functional React components and hooks only — no class components.
- Game state is managed with `useState`/`useCallback`/`useMemo` directly in `App.tsx`.
- Card sprite coordinates are derived from `getSpriteOffset()` in `src/game/cards.ts`; match the formula `x = (rank - 1) * 73`, `y = suitOrder[suit] * 98`.
- Suit order in the sprite sheet: Club=0, Spade=1, Heart=2, Diamond=3.

## Build and Test

```bash
npm run dev      # Start dev server with HMR
npm run build    # tsc -b && vite build (must pass before any PR)
npm run lint     # ESLint with react-hooks + react-refresh rules
```

Always run `npm run build` after editing TypeScript. There is no test suite yet.

## Conventions

- Deck reshuffles automatically when ≤ 12 cards remain (`SHUFFLE_THRESHOLD` in `App.tsx`).
- `*-orig.ts` files are preserved for reference only; the canonical logic lives in `src/game/`.
- Static assets (images, fonts) go in `public/` and are referenced via root-relative paths (`/cards.png`).
- CSS uses plain CSS (no preprocessor). Layout uses CSS Grid and Flexbox; animations use `@keyframes` with `prefers-reduced-motion` guards.

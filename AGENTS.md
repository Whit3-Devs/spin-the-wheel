# Agent Rules — spin-the-wheel

## Project Rules

- Do not add AI attribution or `Co-Authored-By` lines to commits.
- Do not run build commands after changes.
- Use conventional commits only.
- Verify technical claims before acting on them.

## Stack

- Vite + React + TypeScript
- React Router for SPA routing
- Zustand for client/global state
- CSS Modules for component styles
- Vitest + React Testing Library for tests
- ESLint + Prettier for quality and formatting

## Architecture

- `src/app` wires router, providers, and app shell.
- `src/pages` contains route-level pages.
- `src/features` contains business features.
- `src/entities` contains domain types/constants and pure domain logic.
- `src/shared` contains reusable UI, utilities, config, and testing helpers.
- `src/stores` contains cross-feature Zustand stores.

## Zustand Rules

- Use `create<T>()()` for stores.
- Select the smallest possible slice in components.
- Keep derived state out of stores when it can be computed safely.
- Keep business algorithms as pure functions outside React components.
- Do not use Zustand for server state.

## Testing Rules

- Prefer tests for pure logic first, then stores, then components.
- Test user-visible behavior with React Testing Library.
- Reset Zustand stores between tests.

# spin-the-wheel

React app for a configurable spin-the-wheel experience.

## Stack

- Vite
- React
- TypeScript
- React Router
- Zustand
- CSS Modules
- Vitest + React Testing Library
- ESLint + Prettier

## Scripts

```bash
npm run dev
npm run test
npm run test:watch
npm run typecheck
npm run lint
npm run format
npm run format:check
```

> Project rule: do not run build commands after changes.

## Architecture

```txt
src/
  app/              # App shell, router, providers
  pages/            # Route-level pages
  features/         # Business features
  entities/         # Domain types, constants, pure logic
  shared/           # Shared UI, utilities, config, testing helpers
  stores/           # Cross-feature Zustand stores
```

## Current Scope

The app currently supports:

- Editable wheel options.
- SVG-based wheel rendering.
- Random spin result.
- Highlighted winner and result banner.

Options are not persisted yet; refresh resets the demo state.

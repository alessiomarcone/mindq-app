# MindQ

An iOS-style content queue: save articles, videos, podcasts and PDFs, then pick what to read
based on how much time you have. Prototype ported from the Claude Design handoff bundle into a
Vite + React + TypeScript app.

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — typecheck and build for production
- `npm run preview` — preview the production build

## Layout

- `src/App.tsx` — top-level state + navigation wiring
- `src/screens/` — Home, Queue, Results, Reader
- `src/overlays/` — FAB action sheet, Save panel
- `src/components/` — shared primitives (iOS frame, ItemCard, ProtagonistCard, etc.)
- `src/design/tokens.ts` — color, type, and typography tokens
- `src/data/items.ts` — sample queue data and article body

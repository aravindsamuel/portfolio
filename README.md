# Aravind A — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript and Tailwind CSS v4. Systems Dark design.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server at http://localhost:3000 (pending-content markers visible) |
| `npm run build` | Production build (pending content omitted) |
| `npm start` | Serve the production build |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `npm run content:check` | List every content item still awaiting confirmation |
| `npm run test:e2e` | Playwright: responsive, accessibility (axe) and console checks |

## Content

All site copy and facts live in `src/content/`. Anything not yet confirmed is stored as `pending(...)`. It shows as a dashed yellow marker in development and is left out of production builds. See `docs/redesign/PLAN.md` for the redesign plan.

Node.js ≥ 20.9 is required.

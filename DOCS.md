# DOCS — each year defined (developer's board)

## Active

**Goal:** Turborepo rebuild with researched facts for every year 2000–2026.
**Design contract:** `DESIGN.md` (Google Labs format).
**Plan:** `tasks/plan.md`. **Journal:** `JOURNAL.md`. **Seed:** `IDEA.md` (owner-kept, read-only).
**Status:** Complete — research, scaffold, seed, API, web surface, and mobile reader all shipped and verified. `pnpm typecheck`, `pnpm build`, and `pnpm lint` green; 27 years / 162 sourced finds served and rendered.
**Visual proof:** `screenshots/before-prototype.png` and `screenshots/after-web.png` (1440×1000).
**Remote:** `https://github.com/stussysenik/each-year-defined` (private, `main` pushed at `9c2d5df`).
**Acceptance note:** 6 DESIGN.md format-linter warnings accepted with reasons in `JOURNAL.md`; no linter binary present to verify a green.

### Horizons

- **Short-term (done):** DESIGN.md + typed data contract, stack API verification.
- **Long-term (done):** research 27 years, scaffold monorepo, ship web surface + mobile reader.
- **Long-horizon (open):** expand archive beyond 2000–2026; dark theme variant.

## Tasks

- [x] 2026-11-22 — Contracts: DESIGN.md, typed `Find`/`YearRecord`, plan + diagram, ledger opened
- [x] 2026-11-22 — Research 2000–2005 with sources
- [x] 2026-11-22 — Research 2006–2011 with sources
- [x] 2026-11-22 — Research 2012–2017 with sources
- [x] 2026-11-22 — Research 2018–2023 with sources
- [x] 2026-11-22 — Research 2024–2026 with sources
- [x] 2026-11-22 — Assemble and validate 27 typed year records
- [x] 2026-11-22 — Scaffold Turborepo + pnpm workspace
- [x] 2026-11-22 — Drizzle schema + Turso seed
- [x] 2026-11-22 — Hono API routes
- [x] 2026-11-22 — Next.js web surface (Tamagui + Uno CSS)
- [x] 2026-11-22 — Visual verification of web surface
- [x] 2026-11-22 — Expo mobile reader
- [x] 2026-11-22 — Full build + typecheck + lint gate

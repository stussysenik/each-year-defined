# Implementation Plan: each year defined

Source spec: `IDEA.md` (owner-kept seed, read-only) + `DESIGN.md` (normative design contract)

## Overview

Rebuild the prototype as a Turborepo monorepo: a Next.js excavation-ledger web app, an Expo mobile reader, a Hono API, and a Drizzle/Turso data layer. Populate every year 2000–2026 with researched facts, each carrying THEN (`why`) and AFTER (`after`) per the seed thesis. The web surface is the product; mobile is a reader over the same records.

## Architecture Decisions

- **One source of truth for facts.** `packages/data` holds typed `YearRecord[]`. The Drizzle seed imports it; the API serves it; both clients consume the API. No year data is duplicated in app code.
- **Data before logic.** Each `Find` is a verifiable claim with `when`, `where`, and a source URL. A find without a source is not shipped.
- **Web first, mobile reads.** The desktop excavation ledger is the primary surface (60/30/10). Mobile is a native reader over the same API, not a second design system.
- **Light is base, dark is variant.** DESIGN.md encodes the warm-paper light theme; dark is derived and proved against it.
- **Cheap verification.** Strict TypeScript, ESLint/oxlint, and unit tests are the default gate. Visual verification is required only for the web surface (it is a visual deliverable).
- **No publishing this session.** Push, PR, and reviewer replies are an owner gate (house mandate §12).

## Data flow

```mermaid
flowchart TD
    R[Research: 2000–2026] --> D[packages/data: typed YearRecord]
    D --> S[packages/db: Drizzle schema + seed]
    S --> T[(Turso / libSQL)]
    T --> A[apps/api: Hono routes]
    A --> W[apps/web: Next.js + Tamagui + Uno CSS]
    A --> M[apps/mobile: Expo Router reader]
    D --> W
    D --> M
    W --> V[Visual verification: real browser]
```

## Task List

### Phase 0 — Contracts (no runtime code)
- [ ] Task 0a: Author `DESIGN.md` in Google Labs format; lint clean
- [ ] Task 0b: Write `packages/data/src/types.ts` (`Domain`, `Find`, `YearRecord`, `Source`)
- [ ] Task 0c: Write architecture diagram + ledger (this file, `DOCS.md`)

### Checkpoint: Contracts
- [ ] DESIGN.md lint exits 0
- [ ] Types compile under strict `tsc`

### Phase 1 — Research (parallel fan-out, 5 batches)
- [ ] Task 1a: Research 2000–2005, write `research/years/2000-2005.json`
- [ ] Task 1b: Research 2006–2011, write `research/years/2006-2011.json`
- [ ] Task 1c: Research 2012–2017, write `research/years/2012-2017.json`
- [ ] Task 1d: Research 2018–2023, write `research/years/2018-2023.json`
- [ ] Task 1e: Research 2024–2026, write `research/years/2024-2026.json`
- [ ] Task 1f: Assemble 27 typed year records into `packages/data/src/years.ts`; validate schema + sources

### Checkpoint: Research
- [ ] 27 year records, 6 finds each (162 total)
- [ ] Every find has a non-empty source URL
- [ ] Schema validation exits 0

### Phase 2 — Foundation (bottom-up)
- [ ] Task 2a: Turborepo + pnpm workspace root configs
- [ ] Task 2b: `packages/db` — Drizzle schema, Turso client, seed script
- [ ] Task 2c: `apps/api` — Hono routes (`GET /years`, `GET /years/:year`), CORS, validation

### Checkpoint: Foundation
- [ ] `pnpm build` clean across db + api
- [ ] API returns 27 years with 6 finds each

### Phase 3 — Web surface (vertical slice)
- [ ] Task 3a: Next.js app scaffold + Tamagui + Uno CSS + DESIGN.md tokens
- [ ] Task 3b: Masthead, year index rail, work area, state rail (port `index.html` structure)
- [ ] Task 3c: Filter state, keyboard nav, method dialog (port `app.js` behavior)
- [ ] Task 3d: Visual verification in a real browser; screenshots before/after

### Checkpoint: Web
- [ ] Strict TS + lint clean
- [ ] Screenshots captured from the live surface

### Phase 4 — Mobile reader
- [ ] Task 4a: Expo Router scaffold (SDK detected via `@expo/agent-cli status`)
- [ ] Task 4b: Year list + find detail reader over the API
- [ ] Task 4c: Native-feel theming from shared tokens

### Checkpoint: Mobile
- [ ] Expo doctor / typecheck clean
- [ ] Reader renders records from the API

## Risks and Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| 2026 is incomplete at time of writing | Med | Mark as "in progress" find set; date-stamp research; do not fabricate |
| Turso credentials absent | High | Seed a local `file:` libSQL DB for dev; Turso URL is env-only |
| Library API drift (Tamagui/Uno/Next) | Med | Verify with Context7 + versioned docs before coding each integration |
| Research volume blows budget | Med | 5 parallel subagents with strict schema; assemble mechanically |
| No git repo | Low | `git init` at scaffold; journal + atomic commits per house mandate |

## Open Questions

- None blocking. The ask is the directive; one-way doors (publishing, pricing, brand) are not present.

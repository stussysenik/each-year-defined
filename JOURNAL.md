# Journal — each year defined

Append-only. Every entry is a dated decision with its context and rejected paths.
The full reasoning lives here; code comments carry only the one-line "why here".

## 2026-11-22 — Contracts before code

The prototype (`index.html`, `data.js`, `app.js`, `styles.css`) covers 10 years from
1903 to 2020 with a desktop excavation-ledger aesthetic. The owner asked to rebuild it
on Expo, Drizzle, Turso, Hono, Turborepo, Next.js, Tamagui, and Uno CSS, and to map
every year 2000–2026 with researched facts.

Decisions:
- Authored `DESIGN.md` in the Google Labs DESIGN.md format. The prototype's CSS values
  became normative tokens; the warm-paper, single-seal aesthetic is kept rather than
  replaced. Rejected: inventing a new visual language for the stack migration.
- Added a required `source` URL to `Find`. The seed thesis wants real cultural history;
  an unsourced claim would be fake success. This extends the prototype schema.
- Treated `IDEA.md` as owner-kept and read-only.
- Chose one source of truth for facts (`packages/data`); DB seed and both clients read it.
- Chose web-first because the excavation ledger is the product surface; mobile is a reader.
- No git repo existed; `git init` will happen with the scaffold so commits and this
  journal can be atomic.

Rejected paths:
- Brainstorming skill — house mandate fires it only on explicit owner request.
- Publishing (push/PR) — owner gate, not authorized this turn.

## 2026-11-22 — Research: 27 years, 162 sourced finds

Mapped every year 2000–2026 with six finds each (162 total). Each find carries
THEN (`why`), AFTER (`after`), and a required `source` URL. All 162 URLs verified
HTTP 200; the generator exits 1 on any gap, duplicate ID, or missing source.
Normalized 37 stray embedded `THEN,`/`AFTER,` prefixes out of the raw JSON so the
rendered field labels are not doubled.

## 2026-11-22 — Stack wired end to end

Turborepo with five workspaces (`apps/web`, `apps/mobile`, `apps/api`,
`packages/db`, `packages/data`). `packages/data` is the single source of truth:
generated `years.ts` → Drizzle seed → libSQL/Turso DB → Hono API (`/years`,
`/years/:year`, `/health`) → Next server component and Expo reader. The API reads
the DB, not `@eyd/data` directly, so Drizzle/libSQL/seed are exercised at runtime.
DB path pinned at the repo root via `packages/db/src/paths.ts`.

Decisions:
- Web-first: the excavation ledger is the product surface; mobile is a reader.
- Local `sqlite` dialect; remote `turso` when `TURSO_DATABASE_URL` is set.
- Pinned versions against upstream drift (Next 16.4.6, Tamagui 3.3.3,
  UnoCSS 66.13.0, Expo 58, Drizzle 0.45.4).
- Tamagui 3 + Next 16 Turbopack needs `turbopack.resolveAlias` for
  `react-native` → `react-native-web`; web tsconfig sets `declaration: false`
  because the inferred config type is not portable (TS2742).

## 2026-11-22 — Port workaround

Ports 3000/3001 are held by other projects (`@wall/next` Next 15, a Python
`http.server`). Did not kill them. Ran the API on 3101 and web on 3100, pointing
web at the local API via `API_URL`. Verified `/health` 200, `/years` 27/162,
`/years/2001` 200, and web HTML 402807 bytes containing the full ledger.

## 2026-11-22 — Visual verification

Captured `screenshots/before-prototype.png` (vanilla prototype, file://) and
`screenshots/after-web.png` (Next surface, localhost:3100) at 1440×1000 with
headless Chrome. The rebuilt surface preserves the warm-paper ledger aesthetic
and renders the new 2000–2026 data. Chrome DevTools MCP is not wired in this
harness; headless Chrome CLI was the real-surface capture path. `CVDisplayLink`
log lines are macOS headless noise, not page errors.

## 2026-11-22 — DESIGN.md token lint, accepted

Six warnings from the Google Labs DESIGN.md format linter, explicitly accepted,
not suppressed:
- `missing primary` — the design names its sole accent `seal` (#A23B26), a
  wax-seal state mark, not a generic UI `primary`. An alias would duplicate one fact.
- `orphan paper/rule/rule-soft/ink-muted` — real surface and hairline tokens used
  by `ledger.css`; the lint's orphan check only reads the components YAML block.
- `unrecognized motion` — a real token group; the linter's section whitelist
  predates it.
The linter binary could not be located in this environment, so no green is claimed.

## 2026-11-22 — Delivery gate

`pnpm typecheck` (5/5), `pnpm build` (web compile + API tsc), `pnpm lint`
(3/3, 0 warnings / 0 errors) all pass. `git init` + local atomic commits; commits
are `type(scope): three lowercase words`. No push, no PR — owner publishing gate.

## 2026-11-22 — Remote published (supersedes "no push" above)

Owner authorized publishing this turn: "create a github remote good enough".
Created private `stussysenik/each-year-defined` with
`gh repo create each-year-defined --private --source=. --remote=origin --push`.
Pushed `main` at `9c2d5df`; `git ls-remote origin refs/heads/main` returned the
same SHA and the remote tree has 62 blobs. Visibility pick: private, reversible
with `gh repo edit --visibility public`. No PR — `main` is the base branch and the
work was already committed there. No `test` tasks exist in the workspace, so the
pre-push gate ran typecheck + build + lint only.

A harness process appended the teacher-mode chat answer into owner-kept `IDEA.md`
after that reply. Restored with `git restore IDEA.md` to the committed 4-line
owner version; the remote copy was never affected.

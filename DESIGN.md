---
version: alpha
name: Each Year Defined — The Excavation Ledger
description: A warm-paper cultural archaeology desk for re-discovering a year through the finds that shaped it.
---

## Overview

The interface is an archaeologist's desk, not a feed. A year is a dig site; each find is a catalogued object pulled from it. The emotional register is patient, tactile, and authoritative — the feeling of a well-indexed archive that rewards slow attention.

The audience is curious readers who want the texture of a year, not a timeline of headlines. Density is the signal of a tool: chrome type is small, rows are tight, and hairlines carry structure. Monochrome carries the surface; a single oxidized vermilion seal marks state and the one primary action. Nothing apologises, instructs, or celebrates.

The 60/30/10 split is load-bearing: 60% the work (the finds), 30% the controls that edit the view (the year index and domain filters), 10% the state (the current seal, counts, method).

## Colors

Warm paper and warm ink do all the work. The palette is limestone and sepia, never pure white or pure black. One accent — an oxidized vermilion used in wax seals — is the only saturated colour on screen. It appears at most once per view as a state or primary action.

- **Paper (#E9E3D5):** the foundation surface. Slightly yellowed, like archival stock.
- **Paper Raised (#F1ECDF):** rails, cards, and dialogs that sit one layer above the page.
- **Rule (#CABFA8):** the standard hairline. It divides without shouting.
- **Rule Soft (#DCD2BC):** secondary division inside dense lists.
- **Ink (#211D17):** headlines and primary text. Not black.
- **Ink Secondary (#4C4538):** body copy and labels.
- **Ink Muted (#7C7260):** ruled metadata only — dates, counts, field codes.
- **Seal (#A23B26):** the sole accent. State, the current selection, and the single primary action.

```yaml
colors:
  paper: "#E9E3D5"
  paper-raised: "#F1ECDF"
  rule: "#CABFA8"
  rule-soft: "#DCD2BC"
  ink: "#211D17"
  ink-secondary: "#4C4538"
  ink-muted: "#7C7260"
  seal: "#A23B26"
  on-seal: "#F1ECDF"
```

## Typography

Three faces, each with one job. **Fraunces** sets the mark and find titles: a variable serif with old-style character that gives the archive its authority. **Spectral** sets prose — the field notes and year essays — at a readable measure. **IBM Plex Mono** sets every piece of chrome: field codes, dates, filters, counts, and commands. Mono is strictly uppercase with wide letter spacing where it is a label.

Headlines use negative tracking; metadata uses positive tracking. No italic body copy. No more than two weights on a single screen.

```yaml
typography:
  mark:
    fontFamily: Fraunces
    fontSize: 31px
    fontWeight: 600
    lineHeight: 0.82
    letterSpacing: -0.035em
  display-lg:
    fontFamily: Fraunces
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: -0.03em
  display-md:
    fontFamily: Fraunces
    fontSize: 38px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.025em
  find-title:
    fontFamily: Fraunces
    fontSize: 21px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Spectral
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.68
  body-md:
    fontFamily: Spectral
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  label-caps:
    fontFamily: IBM Plex Mono
    fontSize: 10px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.14em
  label-tiny:
    fontFamily: IBM Plex Mono
    fontSize: 9px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0.12em
  field-value:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.02em
```

## Layout

The desktop ledger is a three-column grid: a 252px site-index rail, a fluid work area, and a 176px state rail. The masthead is sticky at 92px. Rails are sticky below it and scroll independently. The work area holds the year essay and the find cards; its measure never exceeds a readable column even when the viewport is wide.

Spacing is an 8px scale with a 4px half-step for micro-adjustments. Gutters are 8px at the card edge and 24px between major regions. Hairlines, not shadows, separate regions. On narrow screens the rails collapse into a horizontal year strip and the state rail becomes an inline summary.

```yaml
spacing:
  base: 8px
  half: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 64px
  masthead: 92px
  rail-left: 252px
  rail-right: 176px
  gutter: 8px
  region-gutter: 24px
```

## Elevation & Depth

There is no drop shadow. Depth comes from tonal layers: the page is paper, rails and cards are paper-raised, and division is a 1px rule. The masthead uses a translucent paper wash with a 6px blur so content passing under it is legible but visibly behind. The only "lift" is the grain overlay and four registration marks pinned to the viewport — they make the screen read as a printed sheet rather than a stack of panels.

## Shapes

Architectural sharpness. Containers, inputs, and buttons use a 1–2px radius — just enough to avoid a razor edge. The seal mark is the exception: it is a filled irregular stamp, not a rounded chip. Circles are reserved for the single accent dot in the mark. No pill-shaped buttons.

```yaml
rounded:
  none: 0px
  sm: 1px
  md: 2px
  full: 9999px
```

## Motion & Micro-interaction

Motion is quick and understated. Interactive feedback lands within a sixth of a second; a new year's find set fades and rises as one surface. Nothing loops, nothing decorates, and nothing animates layout properties. `prefers-reduced-motion` removes all transitions.

```yaml
motion:
  state-change:
    duration: 160ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Archival, exact, and quiet. No exclamation marks, no second person, no roadmap language, no apology.
- **Capitalization:** Sentence case for prose and headings; uppercase only for mono field labels and domain names.
- **Terminology:** "Find" (never "item", "card", or "event"); "Year" (never "entry"); "Seal" for the year's one-line verdict; "Then" for `why`; "After" for `after`.
- **Button and action labels:** A noun or a command of at most two words. "Open method", "Next year", "All domains".
- **Empty, loading, and error states:** Empty states name what belongs and offer the filter reset. Loading states reserve the card geometry. Errors state what failed and the specific next action — never a status code alone.
- **Numbers, dates, and units:** Years as four digits. Dates as `17 December 1903` in prose, `1903-12-17` in metadata. Counts are bare integers with a noun.

## Components

The desk has four recurring atoms. Each is styled from the tokens above; implementations live in the web app and mirror these roles.

- **Find card** — the work unit. Paper-raised ground, 1px rule above, domain label in mono, Fraunces title, Spectral body, and Then/After as two ruled fields.
- **Year index row** — the control. A mono year with a seal dot; the active row carries the vermilion dot and a raised ground.
- **Domain chip** — the filter. Uppercase mono, hairline border, vermilion border and text when active.
- **Method dialog** — the state. A centered paper-raised sheet over a muted page, hairline border, no shadow, with a single "Close" command.

```yaml
components:
  find-card:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 24px
  year-row:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.none}"
    padding: 8px
  year-row-active:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.seal}"
  domain-chip:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.sm}"
    padding: 4px
  domain-chip-active:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.seal}"
  method-dialog:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 32px
```

## Do's and Don'ts

- Do let hairlines and surface value carry structure; don't add shadows.
- Do keep the vermilion to one mark per view; don't scatter the accent across cards.
- Do keep chrome in mono at 9–12px; don't use editorial sizes for labels.
- Do keep every find sourced and dated; don't ship an unsourced claim.
- Do preserve the 60/30/10 split; don't let the rails grow into the work area.
- Do honor reduced motion; don't animate layout properties.

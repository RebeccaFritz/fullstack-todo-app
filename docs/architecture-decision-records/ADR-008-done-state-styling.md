# ADR-008: Done-state styling (strikethrough + dimmed priority color)

* Status: Superseded by [ADR-011](./ADR-011-done-state-styling-v2.md)
* Date: 2026-06-21

## Context and Problem Statement

Completed tasks need to look visually distinct from active ones without disappearing
entirely. The design needed to convey "done" clearly while preserving enough information
to tell at a glance what kind of task it was.

## Considered Options

**Option 1 — Status icon only (no color change)**
Original wireframe used a three-icon system:

| Status | Icon | Source |
|--------|------|--------|
| To do | `radio_button_unchecked` | Material 3 Design Kit |
| In progress | `Loader` | Simple Design System |
| Done | `radio_button_checked` | Material 3 Design Kit |

The icon alone signals completion, but the task card looks identical to an active one
otherwise — easy to miss when scanning a long list.

**Option 2 — Strikethrough + flat neutral pill**
Done tasks fade to a single low-opacity neutral pill (same grey-violet tone regardless
of original priority), with text struck through and the status icon updated.
Clean and clear, but loses all priority information — you can't tell whether the
completed task was urgent or low-effort.

**Option 3 — Strikethrough + dimmed priority color (chosen)**
Done tasks fade to a dimmed version of their own priority color (35% opacity over the
background), with text struck through and the status icon updated.
Retains the priority signal in a quieter form — a completed urgent task still reads
differently from a completed low-priority one, just visually receded.

## Decision Outcome

Chosen option: **Option 3**, because it preserves the priority signal even after
completion. When reviewing what you've accomplished, it's useful to see whether you
knocked out urgent items or just cleared easy ones. A flat neutral pill throws that
information away.

The status icon question (checkmark vs. the original `radio_button_checked`) remains
open — no decision made yet. Tracked as a follow-up.

### Positive Consequences

* Done tasks are immediately scannable as "done" (strikethrough + visual recession)
  without losing priority context
* The dimming effect works for all five priority colors since it's computed from the
  pill's own background rather than hardcoded

### Negative Consequences

* Requires per-priority done-state text colors (the bright white/dark text used on
  active pills becomes too low-contrast once the background fades). Implemented as
  `doneTextColors` in `theme.ts`.
* Slightly more complex implementation than a flat neutral — requires `hexToRgb()`
  conversion to produce `rgba(r, g, b, 0.35)` values dynamically

## Implementation

`getDoneStyle(priority)` and `getTaskStyle(priority, isDone)` in
`packages/shared/src/theme.ts`. The 35% opacity is applied over the app background
color (`#E6F1FB`) — so the visual result of "dimmed urgent red" is a pale pink,
not a transparent overlay on arbitrary content behind it.

## Open Follow-up

Done/status icon: checkmark vs. `radio_button_checked`. No decision made — revisit
during the fuller frontend build in Phase 3.

## Links

* Priority pill colors being dimmed: [ADR-007](./ADR-007-priority-pill-palette.md)

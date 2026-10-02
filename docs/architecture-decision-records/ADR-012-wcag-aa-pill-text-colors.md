# ADR-012: Pill text colors meet WCAG AA

* Status: Accepted
* Date: 2026-10-01
* Supersedes: the text colors in [ADR-007](./ADR-007-priority-pill-palette.md). The
  pill *background* colors in ADR-007 are unchanged.

## Context and Problem Statement

The goal is for all text on the site to meet WCAG AA contrast (at least 4.5:1 for
normal-size text). The text colors chosen in [ADR-007](./ADR-007-priority-pill-palette.md)
did not meet this for three of the five priorities: `urgent`, `high`, and `none`.

| Priority | Background | Old text | Old contrast |
|----------|------------|----------|--------------|
| Urgent | `#FF2D55` | `#FFFFFF` | 3.65 (fails) |
| High | `#FF7A00` | `#FFFFFF` | 2.61 (fails) |
| Medium | `#FFD23F` | `#412402` | 9.84 |
| Low | `#00B8D9` | `#042C53` | 5.94 |
| None | `#9B8CFF` | `#FFFFFF` | 2.77 (fails) |

## Decision Drivers

* All text must meet WCAG AA contrast
* The five text colors should still look like one consistent scheme
* A single text color per priority is simpler than separate active and done colors
  (see [ADR-011](./ADR-011-done-state-styling-v2.md))

## Considered Options

* **Fix only the three failing colors** — smallest change, but leaves the scheme with
  inconsistent undertones
* **Replace all five with dark shades derived from each priority's own color** —
  consistent, every text color is a dark version of its pill

## Decision Outcome

Chosen option: **replace all five text colors with dark shades of each priority's own
color**, so the scheme stays consistent even though `medium` and `low` already passed.

Each text color is the priority's background RGB divided by 4 (rounded), with one
deliberate exception: **`urgent` is divided by 8.** Dividing urgent by 4 gives
`#400B15`, which reaches only 4.51:1 — technically passing but with almost no margin.
Dividing by 8 gives more headroom.

| Priority | Background | New text | Contrast on pill | Contrast on done fill* |
|----------|------------|----------|------------------|------------------------|
| Urgent | `#FF2D55` | `#20060B` (÷8) | 5.27 | 10.38 |
| High | `#FF7A00` | `#401F00` | 5.68 | 9.45 |
| Medium | `#FFD23F` | `#403510` | 8.38 | 9.62 |
| Low | `#00B8D9` | `#002E37` | 6.13 | 9.60 |
| None | `#9B8CFF` | `#272340` | 5.42 | 9.85 |

\* The done fill is the priority color at 35% opacity over the app background
(`#E6F1FB`), per [ADR-011](./ADR-011-done-state-styling-v2.md).

All five pass AA on both the active pill and the done fill.

**The text color no longer changes when a task is marked done.** The new dark colors
have high contrast on the faded done fill as well, so the separate done-state text
colors from [ADR-008](./ADR-008-done-state-styling.md) are no longer needed.

### Positive Consequences

* Every pill text color meets WCAG AA in both active and done states
* One text color per priority; `doneTextColors` can be removed from `theme.ts`
* Text colors are visibly related to their pill colors, so the scheme stays cohesive

### Negative Consequences

* The "÷4, except urgent ÷8" rule has an exception, so the colors can't be regenerated
  from a single formula
* Computed values are rounded, so a color can differ by one digit from the exact
  quotient (e.g. `low` is `#002E37`; the exact ÷4 is `#002E36`)
* White text, which previously gave `urgent`, `high`, and `none` a bright look, is gone;
  those pills now have dark text

## Implementation

* Update the `text` values in `priorityColors` in `packages/shared/src/theme.ts`.
* Remove `doneTextColors`, and have `getDoneStyle` return the priority's normal text color.
* Keep `hexToRgb` — the 35% fill from ADR-011 still uses it.
* Update the matching text color variables in Figma.

## Links

* Supersedes the text colors in: [ADR-007](./ADR-007-priority-pill-palette.md)
* Done-state styling that uses these colors: [ADR-011](./ADR-011-done-state-styling-v2.md)
* Previously separate done text colors: [ADR-008](./ADR-008-done-state-styling.md)
# ADR-007: Priority pill color palette

* Status: Partially superseded by [ADR-12](./ADR-012-wcag-aa-pill-text-colors.md)
* Date: 2026-06-21

## Context and Problem Statement

With the surface colors settled on Option C (cooled blue background — see
[ADR-006](./ADR-006-surface-color-system.md)), the five priority pill colors still
needed to be finalized. The first attempt used bright hues but in an arbitrary order
and without a clear emotional tone. Three variations on Option C's hue set were explored.

## Considered Options (Variations on Option C)

**Option D — Punchier, more saturated versions of the same hues**
More energy, higher contrast. Still the same hue family as the original attempt.

**Option E — Sunset-leaning, warmer at every step (blue pulled toward violet)**
Warmer overall palette; the blue shifts to a blue-violet rather than a pure cyan.
More cohesive warmth across all five levels.

**Option F — Candy/playful, fully saturated, no muted "none" tone**
Maximum saturation and playfulness. The "none" priority gets a soft purple rather than
a neutral — keeping the candy feel consistent even at the lowest priority level.

## Decision Outcome

Chosen option: **Option F**, because the fully saturated candy palette best matched
the desired personality — energetic and approachable rather than clinical or corporate.
The purple `none` pill in particular avoids the flatness that a grey or beige "none"
would introduce.

| Priority | Background | Text | Text rationale |
|----------|------------|------|----------------|
| Urgent | `#FF2D55` | `#FFFFFF` | White on red — high contrast |
| High | `#FF7A00` | `#FFFFFF` | White on orange — high contrast |
| Medium | `#FFD23F` | `#412402` | Dark brown on gold — white would fail contrast on yellow |
| Low | `#00B8D9` | `#042C53` | Dark blue on cyan — white would fail contrast on light blue |
| None | `#9B8CFF` | `#FFFFFF` | White on soft purple — high contrast |

Text colors for Medium and Low were chosen for legibility — white fails contrast
on light/bright backgrounds like gold and cyan, so darker colors are used instead.

### Positive Consequences

* Five visually distinct levels that are immediately scannable in a list
* Candy palette contrasts well with the cooled blue surface (ADR-006) rather
  than blending into it
* Purple "none" keeps visual interest even at the lowest priority

### Negative Consequences

* Fully saturated colors can feel busy if many tasks are visible at once — mitigated
  by the done-state dimming system (see [ADR-008](./ADR-008-done-state-styling.md))
* Medium and Low use non-white text, requiring per-priority text color tracking in
  the theme rather than a single universal text color

## Implementation

Defined in `packages/shared/src/theme.ts` as `priorityColors: Record<Priority, PriorityStyle>`,
typed so that adding a new priority level to the `Priority` union automatically
requires a matching entry here (compile error if missing).

## Links

* Surface system this palette sits on: [ADR-006](./ADR-006-surface-color-system.md)
* Done-state treatment of these colors: [ADR-008](./ADR-008-done-state-styling.md)

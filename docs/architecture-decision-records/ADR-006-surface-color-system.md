# ADR-006: Surface color system (background, header, text)

* Status: Accepted
* Date: 2026-06-21

## Context and Problem Statement

The app needed a background and header color that could coexist with five bright,
saturated priority pill colors without competing or clashing. The first attempt produced
a muddy result; a deliberate palette selection process followed.

## First Attempt (Rejected)

| Surface | Hex |
|---------|-----|
| Background | `#FFFCF2` (warm off-white) |
| Header / Footer | `#CCC5B9` (muted warm grey) |

Problem: the muted, warm-neutral header clashed with the bright, saturated task pill
colors rather than grounding them.

## Considered Options

**Option A — Warm urgency ramp (red → green), warm neutral surface**
Red = urgent, green = low/done. Universally legible since this is a learned convention.
Risk: looks like a "status" system (green reads as "complete") rather than a priority
system.

**Option B — Single-hue intensity ramp (coral, light → dark = low → urgent)**
Cleanest, most "designed" look; darker always means more urgent, no color-meaning
confusion. Loses the punchy, energetic feel of the original bright hues.

**Option C — Same bright hues, reordered + cooled background**
Keeps the original bright pill hues, reorders them into a proper urgent → low sequence,
and pairs them with a cooled, less muddy background and header so they don't compete.
Felt slightly clinical, but provided the right foundation.

## Decision Outcome

Chosen option: **Option C** for the surface system, because it preserved the bright
priority pill colors (see [ADR-007](./ADR-007-priority-pill-palette.md)) while giving
them a neutral stage to sit on. The cooled blue background reads as calm and organized
without fighting for attention.

| Surface | Hex | Role |
|---------|-----|------|
| App background | `#E6F1FB` | Pale blue — main screen |
| Header / footer | `#85B7EB` | Mid blue — bars |
| Header text | `#042C53` | Dark blue — title, labels |

### Positive Consequences

* Cooled background stops the pill colors from clashing regardless of which priority
  is shown
* Blue tones read as calm and organized — appropriate for a task management app
* Dark blue (`#042C53`) reused as text color on low-priority pills, keeping the
  palette tight

### Negative Consequences

* The "clinical" undertone noted during review — mitigated by choosing the playful
  candy pill palette in ADR-007 rather than muted alternatives

## Links

* Pill palette built on top of this surface system: [ADR-007](./ADR-007-priority-pill-palette.md)

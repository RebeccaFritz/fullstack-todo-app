# ADR-011: Done-state styling v2 (priority band + outline + strikethrough, sorted to bottom)

* Status: Accepted
* Date: 2026-10-01
* Supersedes: [ADR-008](./ADR-008-done-state-styling.md)

## Context and Problem Statement

[ADR-008](./ADR-008-done-state-styling.md) indicated "done" by dimming the pill to 35%
opacity of its priority color. In the landing page mockup this added too many colors to the page: each priority gained a faded counterpart with faded text. This counterpart was visually disconnected from the original priority group, which made the priority system less clear. 

Done tasks need a treatment that is clearly
"done" and still tied to the task's priority group at a glance, without leaning on
opacity alone.

## Decision Drivers

* A done task should be recognizable as done at a glance
* A done task should still show which priority group it belongs to
* The treatment must stay visible in a long list, not rely on a subtle cue
* Avoid adding more colors to the page

## Considered Options

* **Opacity dimming (ADR-008)** — the current approach; adds too many colors
* **Outline** — transparent pill with a border in the priority color; ugly
* **Outline + opacity dimming** — original pill with a border in the priority color; not easily visible
* **Priority band + outline** — add a band of the original priority color under the status icon
* **Sort the tasks** — sort finished tasks to the bottom of the list; this decreases visual clutter, but does not solve the original problem
* **Priority band + outline + strikethrough**

## Decision Outcome

Chosen option: **priority band + outline + strikethrough, with done tasks sorted to the
bottom of the list**, because no single cue was visible enough on its own, but together
they are distinct. A friend reviewing the mockups independently picked the same version.

What a done pill looks like:

* **Band:** a full-strength priority-colored band under the status icon (a left tab on
  the pill). It ties the done task directly back to its priority group at a glance.
* **Outline:** a 3px inside border in the priority color.
* **Fill:** unchanged from ADR-008 — the priority color at 35% opacity.
* **Strikethrough:** on the title and the description.
* **Date is not struck through.** The date is vertically centered against the middle
  content block, so a strikethrough would sometimes land in the gap between two lines
  of text, which looked wrong.
* **Text color:** does not change when a task is marked done (see
  [ADR-012](./ADR-012-wcag-aa-pill-text-colors.md)).
* **Sorting:** done tasks move to the bottom of the list.

### Positive Consequences

* Done state is recognizable even when the list is long, since several cues agree
* Priority is still readable on a done task via the band and outline
* The separate done-state text colors from ADR-008 (`doneTextColors`) are no longer needed

### Negative Consequences

* The 35% fill from ADR-008 is kept, so the dimmed fill colors still exist. The
  "too many colors" concern is addressed for text and priority recognition, but not
  eliminated.
* A done pill has more parts than an active one (band, outline, strikethrough), so
  it is more work to build and keep consistent across all priorities.
* Tasks change position when marked done, which can feel jarring. Requires sort logic
  in the task list (done last, then by priority).

## Open Follow-up

The status icon question carried over from ADR-008 (checkmark vs.
`radio_button_checked`) is still undecided.

## Implementation

* Done styling: `getDoneStyle` / `getTaskStyle` in `packages/shared/src/theme.ts`
  (fill stays at 35% opacity; text now comes from the normal priority text color).
* Sorting done tasks to the bottom: not yet implemented in `TaskList.tsx`.

## Links

* Supersedes: [ADR-008](./ADR-008-done-state-styling.md)
* Text colors used in the done state: [ADR-012](./ADR-012-wcag-aa-pill-text-colors.md)
* Priority colors the band and outline use: [ADR-007](./ADR-007-priority-pill-palette.md)
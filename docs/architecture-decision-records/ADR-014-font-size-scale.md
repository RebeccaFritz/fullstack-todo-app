# ADR-014: Font size scale as ratios, with rem-based sizes on web

* Status: Accepted
* Date: 2026-10-04

## Context and Problem Statement

The app needs a small, consistent set of font sizes shared by the web and mobile apps.
The existing web CSS sizes text with the `small` keyword and with `vh` units, which
ignore the user's browser font-size setting and do not respond to zoom. How should sizes
be defined so the UI scales proportionally across screen sizes and zoom levels, respects
user-side accessibility settings, supports breakpoints, and can be shared with mobile?

## Decision Drivers

* Avoid `px` font sizes on this project
* "Consistent" means flexing and scaling proportionally across devices and zoom levels
  while keeping the same identity and usability, not producing identical pixels
* Respect the user's browser text-size settings and zoom
* Allow breakpoints where needed
* One source of truth shared with the Expo app, which has no `rem` or `vh` units
* Single place to change the scale, consistent with how priority colors are handled

## Considered Options

* **`px` sizes** — predictable, but ignore user settings; rejected up front
* **`vh`-based sizes** — scale with window height only; do not honor font-size
  settings or zoom, and shift as the window is resized
* **`rem` sizes written directly in CSS** — respects user settings, but the numbers
  would be duplicated per app rather than shared
* **Unitless ratios in `theme.ts`, with each app owning its base size** — shared ratios,
  platform-specific conversion
* **Copying values onto `:root` as CSS custom properties from JavaScript** — keeps CSS in
  charge of breakpoints, but is a different pattern from the one used for colors;
  considered, then set aside in favor of keeping the tokens in JS like `priorityColors`

## Decision Outcome

Chosen option: **unitless ratios in `theme.ts`, relative to body text, with the base size
owned by each app.**

The scale chosen from accessibility research and the existing design:

| Style | Size (web, at default) | Ratio to body | Use |
|-------|------------------------|---------------|-----|
| body | 14px (0.875rem) | `1` | menus, task titles, most text |
| small | 12px (0.75rem) | `12/14` | task descriptions |
| x-small | 10px (0.625rem) | `10/14` | task pill date |
| header | placeholder | `6` | stand-in until headings are designed |

* Ratios live in `fontStyles` in `packages/shared/src/theme.ts`, alongside the font
  family and available weights (see [ADR-013](./ADR-013-font-families.md)).
* On web the base size is `0.875rem` (14/16). Do not set the root font size in `px`,
  since that overrides the user's browser setting for every `rem` on the page.
* The mobile base is a plain number to be chosen when the mobile app is revisited; the
  ratios are expected to stay the same.
* The key `x-small` is kept hyphenated on purpose, matching the CSS keyword.

### Positive Consequences

* One shared definition of the scale for both apps
* Text follows the user's browser font-size setting and zoom
* The scale can change in one place

### Negative Consequences

* The `10px` minimum and `14–16px` default come from accessibility guidance and are
  rules of thumb. WCAG sets no minimum font size; it requires sufficient color contrast
  and the ability to resize text. Contrast on the bright priority pills matters more
  than size (see [ADR-012](./ADR-012-wcag-aa-pill-text-colors.md))
* Font sizes move out of CSS files (currently `Task.css`) and into components, so
  styling is split between two places
* Text sized in `rem` while spacing and layout stay in `vh`/`vw` will not stay
  proportional when text is zoomed; spacing and container sizes need converting too
* How web breakpoints change the base size is not yet implemented
* The `header` ratio is a placeholder

## Follow-ups

* Replace the `px` root font size in `index.css` (`18px` / `16px`) with the browser default
* Replace `small` and `vh` font sizes in `Task.css`
* Convert spacing and container sizes from `vh`/`vw` to relative units where they need to
  flex with the text
* Decide the mobile base size
* Finalize the header ratio
* Decide how components apply the ratio on web (for example, a `calc()` using a base-size
  CSS variable that media queries can adjust)

## Links

* Font families and weights stored alongside these ratios: [ADR-013](./ADR-013-font-families.md)
* Same `Record`-keyed-by-union pattern for compile-time completeness: [ADR-007](./ADR-007-priority-pill-palette.md)
# ADR-013: Font families (Schibsted Grotesk for body, Playfair Display for headings)

* Status: Accepted
* Date: 2026-10-04

## Context and Problem Statement

The app needs a typeface for body text and a contrasting one for headings. The first
candidate was Proxima Nova (via Adobe Fonts), but it is bundled with a Creative Cloud
subscription and served from Adobe's servers, so it is not free. The project should not
depend on a paid font license. Which free fonts best fit the app's tone and readability
needs, and how should they be delivered to both the web and mobile apps?

## Decision Drivers

* No cost or licensing risk
* Legibility of characters that tend to look alike (`1Ili`, `0Oo`, `rn` vs `m`)
* Numbers matter (dates, fractions), so digits should look good and align in columns
* A readable sans-serif body face: serif body text is harder for the author to read,
  but the face should not feel childish or like a coding terminal
* A serif heading face for contrast with the body
* Must be usable in both the web app and the Expo mobile app

## Considered Options

* **Proxima Nova (Adobe Fonts)** — liked, but not free
* **Google Fonts sans-serif candidates (about ten compared head to head)** — evaluated
  with a preview string covering lookalike characters, a fraction, an em-dash, and a pangram:

  ```txt
  1Ili 0Oo +t rnm -—
  3/4 cup
  The quick brown fox jumps over the lazy dog
  ```
* **Heading candidates** — shortlisted with a font-pairing generator, then compared head
  to head with readability still in mind

## Decision Outcome

Chosen options:

* **Body: Schibsted Grotesk.** All of `1Ili` are distinct and none borrows another
  character's usual shape (a problem with other candidates). The em-dash is a normal
  length. The `3` has a pleasing curve. The letters sit on a regular grid, which makes
  it easy to read, while its rounding and stylization keep it from feeling purely
  utilitarian or like a handwriting-practice face. Wakamai Fondue confirms it supports
  the `tnum` (tabular numbers) OpenType feature.
* **Headings: Playfair Display.** A serif that contrasts with the body face.
* **Self-hosted font files** downloaded into a shared local assets folder, rather than
  linked via embed code.
* **Weights:** Schibsted Grotesk 400 and 700; Playfair Display 700. The `weights` list
  in `theme.ts` means "everything available", not "default plus emphasis".

Font identity is shared between apps in `packages/shared/src/theme.ts` (`fontFamilies`
and `fontStyles`). Platform-specific details stay in each app's own conversion step:
fallback stacks and `@font-face` declarations on web, registered font names on mobile.

### Positive Consequences

* Both fonts are on Google Fonts under the SIL Open Font License, so there is no cost and self-hosting is permitted
* No dependence on a third-party font server at runtime
* Both fonts are supported by Expo
* Family names are defined once and shared by web and mobile

### Negative Consequences

* Font files must be managed in the repo, with formats chosen per platform (web
  prefers `.woff2`; Expo loads `.ttf`/`.otf`)
* Each weight is a separate file to ship, and on mobile a separate registered font;
  both fonts are variable fonts on Google Fonts, and React Native's support for
  variable axes is limited (see Expo docs), so static weight files may be needed
  for mobile
* `tnum` is opt-in (`font-variant-numeric: tabular-nums`) and has to be applied
  wherever digits should align; verify that it survives in the files that are shipped

## Follow-ups

* ~~Decide where the shared font assets folder lives and which formats it holds; watch for
  the Metro monorepo symlink issue flagged in [ADR-001](./ADR-001-monorepo-npm-workspaces.md)~~ 
  * The files are in `packages/shared/assets/fonts` and they are static `.ttf` files. I am not doing anything fancy with the fonts so I don't need the variable fonts on the web application anyway.
* Decide the registered-name convention for mobile weights
* Define fallback font stacks for web

## Links

* Monorepo structure that `packages/shared` relies on: [ADR-001](./ADR-001-monorepo-npm-workspaces.md)
* Size scale that these families are paired with: [ADR-014](./ADR-014-font-size-scale.md)
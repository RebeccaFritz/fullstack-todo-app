# Establish CSS Section Comment Convention Using Region Delimiters

* Status: accepted
* Date: 2026-10-12

Technical Story: Standardize CSS file organization to improve code readability and maintainability when combined with BEM naming convention.

## Context and Problem Statement

When maintaining CSS files, developers need to quickly understand which class definitions belong to which logical section. The current comment style (e.g., `/* ********************* Typography classes ********************* */`) creates visual ambiguity about where a section ends, making it unclear whether subsequent rules belong to that section or represent a different category. This forces developers to cross-reference files and understand class purposes through trial-and-error rather than explicit documentation.

## Decision Drivers

* Prevent visual ambiguity about section boundaries
* Support code folding in modern IDEs
* Maintain clean, scannable CSS files alongside BEM naming
* Make the CSS file self-documenting without requiring external references
* Scale to nested or related sections

## Considered Options

* **Option 1: Multi-line asterisk borders** — Use decorative borders above and below section headers
* **Option 2: Region/endregion delimiters** — Use `/* region */` and `/* endregion */` syntax
* **Option 3: Single-line comment with hyphens** — Use `/* ===== Section Name ===== */` style
* **Option 4: No formal convention** — Rely on BEM naming alone for clarity

## Decision Outcome

Chosen option: **"Option 2: Region/endregion delimiters"**, because it explicitly marks both the start and end of a section, eliminating ambiguity. It also enables code folding in most modern IDEs (VS Code, WebStorm, etc.), allowing developers to collapse sections for easier navigation. This approach scales well and is the most unambiguous.

### Positive Consequences

* Clear visual and structural boundaries prevent rules from being misattributed to sections
* IDE code folding support improves navigation in large CSS files
* Explicit `endregion` markers leave no doubt about section scope
* Combines well with BEM to create self-documenting CSS
* Easy to maintain and refactor sections as units
* Scales to nested groupings (e.g., related modifier blocks)

### Negative Consequences

* Requires a small learning curve for new team members unfamiliar with region syntax
* Some older or minimal text editors may not recognize the syntax
* Adds two extra lines per section (region + endregion)

## Pros and Cons of the Options

### Option 1: Multi-line asterisk borders

Example:
```css
/* ***********************************
 * Typography Classes
 * *********************************** */

.header-font { }

/* *** End Typography Classes *** */
```

* Good, because visually distinctive and decorative
* Good, because no IDE-specific features required
* Bad, because still relies on developer discipline to add `endregion` marker
* Bad, because does not support IDE code folding
* Bad, because can still create ambiguity if the closing marker is omitted

### Option 2: Region/endregion delimiters

Example:
```css
/* #region Typography Classes */

.header-font { }
.body-font { }

/* #endregion */
```

* Good, because explicit and unambiguous start and end points
* Good, because enables IDE code folding in VS Code, WebStorm, Sublime, etc.
* Good, because standardized across IDEs and languages
* Good, because prevents rules from appearing orphaned after a section header
* Bad, because requires IDE support (though almost universal in modern editors)
* Bad, because adds two lines of overhead per section

### Option 3: Single-line comment with hyphens

Example:
```css
/* ===== Typography Classes ===== */

.header-font { }
```

* Good, because clean and compact
* Good, because no IDE-specific syntax
* Bad, because provides no explicit end marker; ambiguity returns
* Bad, because does not support code folding
* Bad, because does not solve the original problem fully

### Option 4: No formal convention

* Good, because BEM names themselves indicate purpose
* Bad, because requires reading every class definition to understand section organization
* Bad, because does not scale in large files with hundreds of classes
* Bad, because misses the opportunity to improve file scannability

## Links

* BEM naming convention for CSS classes: [ADR-015](./ADR-015-css-class-naming-convention.md)
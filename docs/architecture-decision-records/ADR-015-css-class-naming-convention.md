# Adopt BEM (Block Element Modifier) CSS Naming Convention

* Status: accepted
* Date: 2026-10-12

Technical Story: Establish a scalable and predictable CSS naming scheme to eliminate ambiguity about class purposes, prevent naming collisions, and scale to complex component hierarchies.

## Context and Problem Statement

The current naming approach uses descriptive suffixes to denote component parts (e.g., `task-list-container`, `task-list-header`, `task-list-scroller`, `task-list-contents`, `task-list-button`). This convention is difficult to scale: naming becomes inconsistent, developers must memorize part names, class purposes are implicit rather than explicit, and the naming space becomes exhausted as components grow in complexity. For example, it's unclear whether `task-list-scroller` is a child of `task-list-container`, a sibling, or a modifier. This forces cross-referencing markup and styles to understand relationships.

## Decision Drivers

* **Scalability** — Support complex components with many nested elements without running out of meaningful names
* **Clarity** — Make class purpose and relationships explicit from the name alone
* **Consistency** — Enforce a predictable structure across all components
* **Maintainability** — Reduce time spent searching through files to find related styles
* **Collision prevention** — Avoid naming conflicts across different components

## Considered Options

* **Option 1: BEM (Block Element Modifier)** — Explicit notation for blocks, elements (children), and modifiers
* **Option 2: OOCSS (Object Oriented CSS)** — Separate structure from skin; focus on reusable object patterns
* **Option 3: SMACSS (Scalable and Modular Architecture)** — Categorize rules by type (base, layout, module, state, theme)
* **Option 4: ITCSS (Inverted Triangle CSS)** — Organize by specificity and scope
* **Option 5: Atomic/Utility-First CSS** — Define small utility classes, compose in markup

## Decision Outcome

Chosen option: **"Option 1: BEM (Block Element Modifier)"**, because it directly solves the naming exhaustion problem through explicit syntax, scales elegantly to deeply nested components, and provides immediate clarity about class relationships and purpose without requiring external documentation or cross-referencing. It is the most pragmatic choice for component-based UIs.

### Positive Consequences

* **Eliminates ambiguity** — Class names explicitly reveal whether a class is a block (component), element (part), or modifier (variation)
* **Scales infinitely** — No risk of running out of meaningful names; new elements simply extend the block prefix
* **Reduces cross-referencing** — Developers can understand component structure from CSS filenames and class names alone
* **Prevents collisions** — Block prefix ensures no accidental style conflicts across components
* **Enables predictable class organization** — Related classes are grouped by block name, making files easier to scan
* **Facilitates refactoring** — Renaming a block automatically clarifies which classes belong to it

### Negative Consequences

* **Verbose class names** — Names become longer (e.g., `task-list__header-button` vs. `task-list-button`)
* **Learning curve** — New developers must understand the Block/Element/Modifier structure
* **HTML attribute bloat** — Markup may have longer `class` attributes
* **Potential over-engineering** — Simple components may feel over-structured

## Pros and Cons of the Options

### Option 1: BEM (Block Element Modifier)

**Example:**
```css
.task-list { /* Block */ }
.task-list__header { /* Element */ }
.task-list__scroller { /* Element */ }
.task-list__button { /* Element */ }
.task-list__button--active { /* Modifier */ }
```

* Good, because syntax is explicit and self-documenting
* Good, because scales to any depth of nesting without ambiguity
* Good, because prevents naming collisions through block prefixing
* Good, because widely adopted and well-documented in the industry
* Good, because pairs naturally with component-based frameworks (React, Vue, etc.)
* Bad, because class names become longer and more verbose
* Bad, because requires discipline to avoid deeply nested element chains (anti-pattern)

### Option 2: OOCSS (Object Oriented CSS)

**Example:**
```css
.media { /* reusable structure */ }
.media-image { /* image object */ }
.task-list { /* semantic name */ }
```

* Good, because emphasizes reusability and DRY principles
* Good, because separates structure from appearance (container + skin pattern)
* Good, because can reduce CSS file size through reuse
* Bad, because less explicit about parent-child relationships
* Bad, because requires understanding which objects are reusable vs. component-specific
* Bad, because can create ambiguity when objects share similar names

### Option 3: SMACSS (Scalable and Modular Architecture)

**Example:**
```css
/* Base */
body { }

/* Layout */
.l-header { }

/* Module */
.task-list { }

/* State */
.is-active { }

/* Theme */
.theme-dark { }
```

* Good, because categorizes rules by purpose, making file organization clear
* Good, because provides structure at the system level (not just component level)
* Good, because state classes are explicit and reusable
* Bad, because less specific about element relationships within modules
* Bad, because requires additional prefixing conventions (`.l-`, `.is-`, `.theme-`)
* Bad, because can overlap with BEM (best used together)

### Option 4: ITCSS (Inverted Triangle CSS)

**Example:**
```css
/* Settings, Tools → Generic → Elements → Objects → Components → Utilities */
```

* Good, because manages specificity at a macro level (file organization by specificity)
* Good, because prevents specificity wars
* Bad, because is more of a file organization philosophy than a naming convention
* Bad, because often needs to be paired with another naming method (like BEM)
* Bad, because doesn't solve the naming ambiguity problem on its own

### Option 5: Atomic/Utility-First CSS (e.g., Tailwind)

**Example:**
```html
<div class="flex flex-col gap-4 bg-white rounded">
  <header class="flex justify-between items-center p-4">
```

* Good, because eliminates need for custom class names entirely
* Good, because maximum reusability and consistency
* Good, because reduces CSS file size
* Bad, because moves complexity into HTML markup
* Bad, because makes markup harder to read with many utility classes
* Bad, because requires a framework/tool (not raw CSS)
* Bad, because different mental model from semantic naming

## Links

* Use region/endregion comments to organize CSS files: [ADR-016](./ADR-016-css-comment-convention.md) 
* [Learn more about BEM](https://dev.to/michael-gokey/understanding-bem-as-a-css-methodology-for-modern-web-development-8l8)



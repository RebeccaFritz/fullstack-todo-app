# Architecture Decision Records

A log of significant design and implementation decisions made during this project.
Each record captures the context, the options considered, and the reasoning behind the choice.

New decisions get a new numbered file. **Never edit a past ADR** — if a decision is revisited or reversed,
write a new ADR that supersedes the old one and link between them.

---

## Index

| # | Title | Status | Date |
|---|-------|--------|------|
| [ADR-001](./ADR-001-monorepo-npm-workspaces.md) | Monorepo with npm workspaces | Accepted | 2026-06-21 |
| [ADR-002](./ADR-002-patch-over-put.md) | Use PATCH (not PUT) for task updates | Accepted | 2026-06-22 |
| [ADR-003](./ADR-003-error-response-shape.md) | Consistent error response shape | Accepted | 2026-06-22 |
| [ADR-004](./ADR-004-delete-returns-row.md) | DELETE returns deleted row (200, not 204) | Accepted | 2026-06-22 |
| [ADR-005](./ADR-005-dynamic-set-clause.md) | Dynamic SET clause via Object.entries | Accepted | 2026-06-22 |
| [ADR-006](./ADR-006-surface-color-system.md) | Surface color system (background, header) | Accepted | 2026-06-21 |
| [ADR-007](./ADR-007-priority-pill-palette.md) | Priority pill color palette | Partially Superseded by ADR-012 | 2026-06-21 |
| [ADR-008](./ADR-008-done-state-styling.md) | Done-state styling (strikethrough + dimmed color) | Superseded by ADR-011 | 2026-06-21 |
| [ADR-009](./ADR-009-cors-origin-restriction.md) | Restrict CORS to frontend origin before deployment | Proposed | 2026-07-23 |
| [ADR-010](./ADR-010-vite-api-url-env.md) | Use VITE_API_URL env variable for API base URL | Accepted | 2026-07-23 |
| [ADR-011](./ADR-011-done-state-styling-v2.md) | Done-state styling v2 (priority band + outline + strikethrough) | Accepted | 2026-10-01 |
| [ADR-012](./ADR-012-wcag-aa-pill-text-colors.md) | Pill text colors meet WCAG AA | Accepted | 2026-10-01 |
| [ADR-013](./ADR-013-font-families.md) | Font families (Schibsted Grotesk body, Playfair Display headings) | Accepted | 2026-10-04 |
| [ADR-014](./ADR-014-font-size-scale.md) | Font size scale as ratios, rem-based on web | Accepted | 2026-10-04 |
| [ADR-015](./ADR-015-css-class-naming-convention.md) | BEM naming convention for CSS classes | Accepted | 2026-10-12 |
| [ADR-016](./ADR-016-css-comment-convention.md) | Use region/endregion comments to organize CSS files | Accepted | 2026-10-12 |
| [ADR-017](./ADR-017-tag-uniqueness-rule.md) | Duplicate tag rejection | Accepted | 2026-10-15 |


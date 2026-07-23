# ADR-002: Use PATCH (not PUT) for task updates

* Status: Accepted
* Date: 2026-06-22

## Context and Problem Statement

The API needs an endpoint for updating an existing task. HTTP provides two conventional
methods for this: `PUT` and `PATCH`. Which should we use for `PUT /tasks/:id` vs
`PATCH /tasks/:id`?

## Considered Options

* **PUT** — client sends the full task object; server replaces the whole row
* **PATCH** — client sends only the fields that changed; server updates just those

## Decision Outcome

Chosen option: **PATCH**, because real UI interactions (e.g. tapping a checkbox to mark
a task done) only change one field. Requiring the client to resend the entire task on
every update would be wasteful and awkward — the frontend would need to always have the
full current state cached before it could make any change.

### Positive Consequences

* Simpler client code for common interactions (toggle `is_done`, change `priority`, etc.)
* Less data sent over the wire per update

### Negative Consequences

* Server-side implementation is harder: the `SET` clause can't be hardcoded because you
  don't know in advance which fields will be sent. Requires building SQL dynamically.
  (See [ADR-005](./ADR-005-dynamic-set-clause.md))
* More validation to think about: an empty body, or a body with unknown column names,
  needs to be handled explicitly

## Notes

The route is `PATCH /tasks/:id`. The `:id` in the URL identifies *which* task to update;
the request body carries *what's changing*. These are different sources of data on purpose —
see the `req.params` vs `req.body` entry in `docs/learning-reference/rest-api.md`.

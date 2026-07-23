# ADR-004: DELETE returns deleted row (200 OK, not 204 No Content)

* Status: Accepted
* Date: 2026-06-22

## Context and Problem Statement

`DELETE /tasks/:id` removes a task from the database. What should the response be?
HTTP has two conventional options: `200 OK` with a body, or `204 No Content` with
no body. Which fits this API better?

## Considered Options

* **`204 No Content`** — success, nothing to return; conventional "pure delete" response
* **`200 OK` with the deleted row** — success, here's the thing you just deleted

## Decision Outcome

Chosen option: **`200 OK` with the deleted row in the response body** (via `RETURNING *`
in the `DELETE` query), because:

1. **Enables a future "Undo" feature** — if the frontend ever supports undoing a delete,
   it needs the full task data to restore it. With `204`, the frontend would have had to
   already cache the task before deleting it. With `200 + body`, the deleted data comes
   back in the response.
2. **Consistency** — every route that affects a row (`POST`, `PATCH`, `DELETE`) now
   returns that row. `GET` returns all rows. The pattern is uniform.

### Positive Consequences

* Undo/restore pattern becomes feasible without extra client-side caching
* All four routes return row data — predictable pattern

### Negative Consequences

* Slightly non-standard: many APIs use `204` for deletes. A developer consuming this
  API for the first time might not expect a body on `DELETE`.

## Notes

The `RETURNING *` clause in Postgres does the work here — it makes the `DELETE` query
return the row that was removed, same as `INSERT ... RETURNING *` returns the created row.
The `404` check (`result.rows.length === 0`) also applies: if no row was deleted (bad id),
return `404` rather than `200` with an empty body.

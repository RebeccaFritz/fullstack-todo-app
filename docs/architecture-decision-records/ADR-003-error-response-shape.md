# ADR-003: Consistent error response shape

* Status: Accepted
* Date: 2026-06-22

## Context and Problem Statement

When a route handler sends back an error (validation failure, not found, server error),
what should the JSON response body look like? The shape needs to be consistent across
all routes so that the frontend can handle errors predictably.

## Considered Options

* **`{ error: "message" }`** — a single `error` key with a human-readable string
* **`{ error: { code: "...", message: "..." } }`** — a structured object, allowing
  machine-readable error codes alongside the human message
* **`{ errors: ["message1", "message2"] }`** — an array, useful if multiple validation
  errors can occur simultaneously

## Decision Outcome

Chosen option: **`{ error: "message" }`**, because it's simple, consistent, and sufficient
for the current feature set. Every error response across all four routes uses this shape:

```json
{ "error": "title is missing or blank" }
{ "error": "id must be a valid number" }
{ "error": "request body cannot be empty" }
{ "error": "no task with that id exists" }
{ "error": "something went wrong" }
```

### Positive Consequences

* Frontend can always check `response.error` without conditional logic about shape
* Easy to read in `curl` output during development

### Negative Consequences

* No machine-readable error codes — the frontend can't branch on *which* error type
  without string-matching, which is fragile. This is fine now but may need revisiting
  if the API grows more complex error cases.
* Doesn't support multiple simultaneous validation errors (e.g. "title missing AND
  priority invalid"). Acceptable for now given simple validation rules.

## Notes

Error messages describe the problem from the **client's perspective**, not the internal
implementation. `"no task with that id exists"` rather than `"UPDATE affected 0 rows"`.
The raw Postgres error object is never sent to the client — logged server-side only
(`console.error`).

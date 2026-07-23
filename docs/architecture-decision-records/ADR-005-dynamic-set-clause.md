# ADR-005: Build dynamic SET clause via Object.entries

* Status: Accepted
* Date: 2026-06-22

## Context and Problem Statement

`PATCH /tasks/:id` supports partial updates — the client can send any subset of the
updatable fields. The SQL `UPDATE ... SET ...` clause can't be hardcoded because the
set of columns being updated is unknown at write-time. How should it be built?

## Considered Options

* **Hardcode all possible columns with conditional logic** — check if each field is present,
  build a fixed query per combination. Doesn't scale beyond a few fields.
* **ORM (e.g. Knex, Sequelize)** — a library that builds SQL for you. Adds a dependency
  and abstraction layer we're not ready for.
* **`Object.entries` loop with a counter** — iterate over whatever keys are present in
  `req.body`, build `SET` fragments and the values array in one pass.

## Decision Outcome

Chosen option: **`Object.entries` loop with a manually-tracked counter**, because it
handles any combination of fields without combinatorial branching, introduces no new
dependencies, and is clear once you understand what `Object.entries` does.

```javascript
let setParts = [], values = [];
let i = 1;
for (const [key, value] of Object.entries(req.body)) {
    setParts.push(`${key} = $${i}`);
    values.push(value);
    i += 1;
}
const finalSet = setParts.join(", ");
values.push(id);
// i is now the right index for the WHERE clause placeholder
const result = await pool.query(
    `UPDATE tasks SET ${finalSet} WHERE id = $${i} RETURNING *`,
    values
);
```

### Positive Consequences

* Works for any number of fields without changing the route handler
* Counter (`i`) naturally ends up pointing at the next available placeholder — reused
  for the `WHERE id = $${i}` clause without any off-by-one arithmetic

### Negative Consequences

* **No column whitelist** — any key in `req.body` gets interpolated directly into the SQL
  fragment as a column name. A malicious or mistaken client sending `{ "id": 999 }` or
  `{ "created_at": "..." }` would silently overwrite those columns. This is acceptable
  for a learning project but should be addressed with an allowlist before any public
  deployment.
* Counter starts at `1` (Postgres is 1-indexed) — easy to mix up if you're used to
  0-indexed languages. The gotcha is documented in `docs/learning-reference/rest-api.md`.

## Follow-up

Add a column allowlist to `PATCH /tasks/:id` before deployment. Something like:

```javascript
const ALLOWED_FIELDS = new Set(['title', 'description', 'priority', 'is_done', 'due_date', 'repeat_rule']);
for (const key of Object.keys(req.body)) {
    if (!ALLOWED_FIELDS.has(key)) {
        res.status(400).json({ error: `'${key}' is not an updatable field` });
        return;
    }
}
```

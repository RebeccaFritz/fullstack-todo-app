# REST API (Express)

Part of [My Learning Reference Doc](./README.md).

---

## HTTP Methods & Routes

**What it is:** HTTP methods are a convention for *what kind of action* a request represents. Express lets you register a different handler function for each method + URL path combination.

- `POST` → create something new
- `GET` → read/fetch something
- `PUT`/`PATCH` → update something existing
- `DELETE` → remove something

**Example:**
```javascript
app.post('/tasks', async (req, res) => {
    // runs only for POST requests to /tasks
});
```

**Learn more:** [Express docs — routing](https://expressjs.com/en/guide/routing.html)

---

## `express.json()` middleware

**What it is:** By default, Express doesn't know how to read a JSON request body — `req.body` would just be `undefined`. `express.json()` is built-in middleware that parses incoming JSON and populates `req.body` for you.

**Example:**
```javascript
const app = express();
app.use(express.json());   // must come before your routes use req.body
```

**Gotchas:**
- "Middleware" just means a function that runs *before* your route handlers, for every incoming request (or every request matching some condition). Order matters: register `app.use(express.json())` before any route that needs `req.body`.

**Learn more:** [Express docs — express.json()](https://expressjs.com/en/4x/api.html#express.json)

---

## Reading request data (`req.body` + destructuring)

**What it is:** `req.body` holds the parsed JSON sent by the client. You can pull out individual fields with object destructuring, same as any other JS object.

**Example:**
```javascript
app.post('/tasks', async (req, res) => {
    const { title, description, priority, due_date, repeat_rule } = req.body;
    // title, description, etc. are now local variables
});
```

**Learn more:** [MDN — Destructuring assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment)

---

## Input validation before touching the database

**What it is:** Checking that incoming data looks usable *before* you spend a database round-trip on it — and stopping execution immediately if it doesn't.

**Example (from our `POST /tasks` route):**
```javascript
if (title == undefined || title.trim().length === 0) {
    res.status(400).json({ error: "title is missing or blank" });
    return;   // <-- critical: stops execution here
}
```

**Why it matters:** Without the `return`, execution would keep going even after sending the `400` response — leading to either a wasted database call on bad data, or a second `res.json(...)` call later in the function, which throws an Express error ("headers already sent").

**Gotchas:**
- `title == undefined` (loose equality) catches both `undefined` (missing key) and `null` (explicit null) in one check — a rare legitimate use of `==` instead of `===`.
- `||` short-circuits left-to-right: if `title == undefined` is `true`, JS never evaluates `title.trim()`, so you don't crash trying to call `.trim()` on `undefined`.
- This only checks *presence/blankness*, not *type*. A non-string `title` (e.g. a number) would still crash on `.trim()`. Flagged in open-questions.md for later.

**Learn more:** [MDN — Logical OR (||)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR)

---

## Error handling in async route handlers (`try`/`catch`)

**What it is:** Inside an `async` function, a thrown error (e.g. a failed database query) becomes a *rejected Promise*. Express does not automatically catch rejected Promises from your route handlers — without a `try/catch`, a failed `await` can leave the request hanging with no response ever sent, plus an unhandled rejection warning in your logs.

**Example (from our `POST /tasks` route):**
```javascript
try {
    const result = await pool.query(
        'INSERT INTO tasks (title, description, priority, due_date, repeat_rule) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [title, description, priority, due_date, repeat_rule]
    );
    res.status(201).json(result.rows[0]);
} catch (err) {
    console.error(err);
    res.status(500).json({ error: "something went wrong" });
}
```

**Why it matters:** Anything that depends on the query result (here, `res.json(result.rows[0])`) must live *inside* the `try` block — if it's outside and the query throws, `result` was never assigned, and you'd hit a different crash trying to read it.

**Gotchas:**
- Never send `err.message` (or the raw error object) back to the client — it can leak internal schema/implementation details. Log it server-side (`console.error`, not `console.log` — it goes to stderr instead of stdout, which matters once you're in a deployed environment with separated log streams) and send the client a generic message instead.
- Validation checks (the `400` case) belong *outside* the `try/catch` — they're a "never even attempt this" decision, not a "this failed while running" one.

**Learn more:** [MDN — try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch), [Express docs — error handling](https://expressjs.com/en/guide/error-handling.html)

---

## HTTP status codes — picking the right one

**What it is:** The 3-digit status code in a response is a signal about *what kind of outcome* this was — success, client mistake, or server failure. Sending the right one (not just always `200`) lets API consumers handle different cases correctly without parsing the response body.

**Codes we've used so far:**
| Code | Meaning | When we use it |
|------|---------|-----------------|
| `201 Created` | Success, and a new resource was created | After a successful `POST /tasks` insert |
| `400 Bad Request` | The client sent invalid data | Missing/blank `title` |
| `500 Internal Server Error` | Something failed on the server, not the client's fault | Caught error from `pool.query` |

**Gotchas:**
- `res.json(...)` alone defaults to `200 OK` — you have to explicitly chain `.status(201)` (or whichever code) before `.json(...)` to override that.
- `400` vs `500` is about *whose fault it was*: bad input from the client → `400`; something broke on your end despite valid input → `500`.

**Learn more:** [MDN — HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)

---

## `GET` routes — fetching all rows

**What it is:** A `GET` route with no parameters just fetches and returns data — no `req.body` to validate, since there's nothing being sent in.

**Example (our `GET /tasks` route):**
```javascript
app.get('/tasks', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM tasks');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "something went wrong" });
    }
})
```

**Why it matters / contrast with `POST`:**
- `result.rows` (the whole array) here, vs. `result.rows[0]` (just the one inserted row) in `POST /tasks` — because `GET /tasks` is returning *every* task, not one.
- No `$1, $2...` placeholders needed — there's nothing dynamic being inserted, just a flat `SELECT *`.
- Success still defaults to `200`, so no need to call `.status(...)` explicitly on the happy path.
- Still wrapped in `try/catch` — the query can still fail even with no input to validate (DB down, network issue, etc).

---

## Route Parameters (`:id`)

**What it is:** A way to capture a value directly from the URL path itself, rather than from the request body. You mark a segment of the route path with a colon, and Express captures whatever the client put there.

**Example:**
```javascript
app.patch('/tasks/:id', async (req, res) => {
    const id = req.params.id;
    // ...
})
```
A request to `PATCH /tasks/7` matches this route and gives you `req.params.id === "7"`.

**Why it matters:** This is how REST APIs identify *which* specific resource an operation applies to — the URL itself names the resource (`/tasks/7` = "task number 7"), separate from whatever data is being changed (which lives in the body).

**Gotchas:**
- `req.params.id` is **always a string**, even though our `id` column in Postgres is an integer. You need to convert it (`parseInt(req.params.id, 10)`) before using it in comparisons or queries that expect a number.
- `parseInt` is forgiving in a way that can surprise you: `parseInt("7abc", 10)` returns `7`, not an error. And `parseInt("abc", 10)` returns `NaN` — a number-shaped value, not a thrown error — so you have to explicitly check for it with `Number.isNaN(id)`, rather than assuming a non-throwing `parseInt` call means the input was valid.
- The name after the colon (`:id`) is just a label you choose — it becomes the property name on `req.params`. `:taskId` would give you `req.params.taskId` instead.

**Learn more:** [Express docs — route parameters](https://expressjs.com/en/guide/routing.html#route-parameters)

---

## The three sources of request data: `req.body`, `req.params`, `req.query`

**What it is:** Express gives you three different places data can come from on an incoming request, and it matters which one you reach for:

| Source | Comes from | Example |
|---|---|---|
| `req.body` | The JSON payload sent in the request body (needs `express.json()` middleware to populate) | `POST /tasks` with `{ "title": "Buy milk" }` → `req.body.title` |
| `req.params` | Named placeholders in the route's URL *path* (`:id`, etc.) | `PATCH /tasks/7` with route `/tasks/:id` → `req.params.id === "7"` |
| `req.query` | Key/value pairs after a `?` in the URL (not used yet in our app) | `GET /tasks?priority=urgent` → `req.query.priority === "urgent"` |

**Why it matters:** The REST convention is that the URL (`req.params`) identifies *which resource* you're acting on, while the body (`req.body`) carries *what's changing about it*. Mixing these up (e.g. putting the id in the body instead of the URL) works technically but goes against how REST APIs are normally structured, which makes your API harder for others (or future you) to predict.

**Learn more:** [Express docs — req object](https://expressjs.com/en/4x/api.html#req)

---

## `PUT` vs `PATCH` — full replace vs. partial update

**What it is:** Both methods conventionally mean "update an existing resource," but they differ in *how much* of the resource the client is expected to send:

- **`PUT`** → the client sends the *entire* resource; the server replaces the whole thing.
- **`PATCH`** → the client sends *only the fields that changed*; the server updates just those.

**Why it matters for our app:** A real interaction like "tap a checkbox to mark a task done" only changes one field (`is_done`). Requiring the client to resend the *entire* task (`title`, `description`, `priority`, etc.) just to flip one boolean would be awkward — so we chose `PATCH` for `/tasks/:id`.

**Why this is harder to implement than `POST`:** With `POST`, the set of fields was always fixed (all 5 columns), so the SQL could be written once with a fixed list of `$1, $2, ...` placeholders. With `PATCH`, you don't know ahead of time *which* fields the client will send — so the `UPDATE ... SET ...` clause has to be built dynamically based on whatever keys are actually present in `req.body`. (This dynamic-SQL-building piece is still in progress — see open-questions.md.)

**Learn more:** [MDN — HTTP request methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)

---

## Testing routes with `curl`

**What it is:** `curl` is a command-line tool for sending HTTP requests — useful for testing your API routes without needing a frontend built yet.

**Basic shape for testing our routes:**
```bash
# GET — no body needed
curl http://localhost:3000/tasks

# POST — needs a JSON body and a header telling the server it's JSON
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy milk"}'

# PATCH — same idea as POST, just a different method and URL (includes the id)
curl -X PATCH http://localhost:3000/tasks/7 \
  -H "Content-Type: application/json" \
  -d '{"is_done": true}'
```

**Gotchas:**
- `-X` sets the HTTP method. Without it, `curl` defaults to `GET` — easy to forget when testing `POST`/`PATCH`/`DELETE`.
- The `-H "Content-Type: application/json"` header is what tells Express's `express.json()` middleware to actually parse the body. Forgetting it can leave `req.body` as `undefined` even though you *did* send a `-d` payload — a confusing failure mode if you don't know to check for it.
- `-d '...'` sends the given string as the request body. On Windows Git Bash/PowerShell, watch for quote-escaping differences from the Unix examples you'll find online — single vs. double quotes can behave differently depending on the shell.

**Learn more:** [curl docs](https://curl.se/docs/manpage.html)

---

## Building a dynamic `SET` clause (partial updates)

**What it is:** When a route supports partial updates (`PATCH`), you can't hardcode a fixed list of columns like we did in `POST` — the client might send any subset of the updatable fields. So the `SET` clause and its matching values array have to be built dynamically based on whatever keys are actually present in `req.body`.

**Example (from `PATCH /tasks/:id`):**
```javascript
let setParts = [], values = [];
let i = 1;
for (const [key, value] of Object.entries(req.body)) {
    setParts.push(`${key} = $${i}`);
    values.push(value);
    i += 1;
}
const finalSet = setParts.join(", ");
```
With `req.body = { is_done: true, priority: "high" }`, this produces `finalSet = "is_done = $1, priority = $2"` and `values = [true, "high"]`.

**Why it matters:** `Object.entries(req.body)` gives you `[key, value]` pairs together in one pass — which solves the problem of needing *both* pieces of information (the column name for the SQL fragment, and the actual value for the parameterized array) without two separate loops or two separate methods.

**Gotchas:**
- Postgres placeholders (`$1`, `$2`...) are **1-indexed**, not 0-indexed. If your counter starts at `0`, you need `$${i + 1}` in the template. If your counter starts at `1`, use `$${i}` directly — but don't mix the two (starting at `1` *and* adding `+ 1` double-shifts the numbering).
- After the loop, your counter (`i`) is sitting at one-past-the-last-used-placeholder — which is exactly the right number to reuse for the next placeholder you need (e.g. the `id` in a `WHERE` clause), as long as you also push that value onto the *same* `values` array, in the same order.
- Declare your accumulator variables properly: `let setParts = [], values = [];` works (each gets its own `[]`), but `let setParts, values = [], [];` does **not** — only the last variable in a comma-separated `let` gets the array; the earlier one(s) are left `undefined`, and a stray trailing value can even throw a `SyntaxError`. Each variable needs its own `= value`.
- Template literals (`` `${key}` ``) require **backticks**, not single or double quotes — `'${key}'` is just the literal text `${key}`, with no interpolation at all.

**Learn more:** [MDN — Object.entries()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries)

---

## Validating that a request body isn't empty

**What it is:** For routes where the entire point is "update some fields," an empty body means there's nothing to do — and building a `SET` clause from zero fields produces invalid SQL (an empty string where column assignments should be).

**Example:**
```javascript
if (Object.keys(req.body).length === 0) {
    res.status(400).json({ error: "request body cannot be empty" });
    return;
}
```

**Why it matters:** This is the same *category* of validation as checking `title` in `POST` — catch a request that can't possibly succeed before spending a database round-trip (or in this case, before even trying to build a malformed query string).

---

## Handling "no matching row" — `404 Not Found`

**What it is:** A query can run successfully (no thrown error) but still affect zero rows — e.g. `PATCH /tasks/9999` when no task with that id exists. That's a different situation from a server error: nothing went *wrong*, the resource the client asked about just doesn't exist.

**Example (from `PATCH /tasks/:id`, inside the `try` block, right after the query):**
```javascript
const result = await pool.query(
    `UPDATE tasks SET ${finalSet} WHERE id = $${i} RETURNING *`,
    values
);

if (result.rows.length === 0) {
    res.status(404).json({ error: "no task with that id exists" });
    return;
}

res.json(result.rows[0]);
```

**Why it matters:** Without this check, `result.rows[0]` would be `undefined`, and `res.json(undefined)` sends back an empty body with a misleading `200 OK` — looking like success even though nothing happened.

**Gotchas:**
- This check has to come *after* the `await`, since you need `result` to exist — and it has to come *before* the success response, since you're deciding between two different outcomes based on it.
- `404` fits here because it's about *what the client asked for* (a resource that doesn't exist), not a server-side failure — contrast with `500`, which is for things that broke on the server's end despite a valid-looking request.
- Error messages should describe the actual problem, not just restate the status code — `"no task with that id exists"` is more useful than `"404 Not Found"`, which tells you nothing you didn't already know from the status code itself.

---

## `DELETE` routes — and the `200` vs `204` choice

**What it is:** `DELETE /tasks/:id` removes a row, identified by the same `:id` route parameter pattern as `PATCH`. There's no `req.body` to validate at all — `DELETE` requests don't carry a payload — so the route is actually simpler than `PATCH` once you already know the `:id` + `404` patterns.

**Example:**
```javascript
app.delete('/tasks/:id', async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
        res.status(400).json({ error: "id must be a valid number" });
        return;
    }
    try {
        const result = await pool.query(`DELETE FROM tasks WHERE id = $1 RETURNING *`, [id]);
        if (result.rows.length === 0) {
            res.status(404).json({ error: "no task with that id exists" });
            return;
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "something went wrong" });
    }
})
```

**The `200` vs `204` decision:** there are two common REST conventions for a successful delete:
- **`200 OK`** with the deleted row in the response body — lets the client see exactly what was removed.
- **`204 No Content`** — signals success with no body at all, since the resource is gone and there's "nothing to return."

**Why we chose `200` + the deleted row:** mainly to keep the door open for an "Undo delete" feature later (e.g. a toast like "Deleted 'Buy milk' — Undo?") — having the server hand back the full deleted row means the frontend doesn't need to have already cached it beforehand. It also keeps all four routes (`POST`/`GET`/`PATCH`/`DELETE`) consistent in shape: every route that affects a row returns that row. `204` is arguably the more "textbook" REST choice, but doesn't fit our likely future use case as well.

**Learn more:** [MDN — 204 No Content](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/204)

---

## Changelog
- *2026-06-21*: Initial entries — Express routing, `express.json()` middleware, reading `req.body`, input validation pattern, `try/catch` in async route handlers, HTTP status code conventions. All based on building out `POST /tasks` end-to-end. (Split out from combined doc.)
- *2026-06-22*: Added `GET /tasks` (full-array response, no validation needed). Added route parameters (`:id`), `PUT` vs `PATCH` semantics, the three sources of request data (`req.body`/`req.params`/`req.query`), and testing routes with `curl`. Based on building out `GET /tasks` and starting `PATCH /tasks/:id`.
- *2026-06-22*: Completed `PATCH /tasks/:id` — added building a dynamic `SET` clause for partial updates, validating a non-empty request body, and handling "no matching row" with `404`.
- *2026-06-22*: Completed `DELETE /tasks/:id` — reused the `:id` validation and `404` patterns from `PATCH`; added the `200` vs `204` convention discussion and our reasoning for choosing `200` + the deleted row (keeps an "Undo delete" feature easy to add later, consistent with other routes).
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

## Changelog
- *2026-06-21*: Initial entries — Express routing, `express.json()` middleware, reading `req.body`, input validation pattern, `try/catch` in async route handlers, HTTP status code conventions. All based on building out `POST /tasks` end-to-end. (Split out from combined doc.)

# PostgreSQL

Part of [My Learning Reference Doc](./README.md).

---

## Tables & Columns (CREATE TABLE)

**What it is:** A table is like a spreadsheet with strict rules about what kind of data goes in each column. `CREATE TABLE` defines those columns and their types up front.

**Example (from our `tasks` table):**
```sql
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,        -- auto-incrementing unique ID
    title TEXT NOT NULL,          -- required, no max length
    description TEXT,             -- optional (no NOT NULL = nullable)
    priority TEXT DEFAULT 'none', -- if not provided, defaults to 'none'
    is_done BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW(), -- filled in automatically
    due_date DATE,
    repeat_rule TEXT
)
```

**Gotchas:**
- `SERIAL` isn't a "real" type — Postgres translates it into an integer + an auto-increment sequence behind the scenes.
- Forgetting `NOT NULL` on something that should be required is an easy mistake — Postgres won't stop you from inserting a blank title unless you say so.

**Learn more:** [Postgres docs — CREATE TABLE](https://www.postgresql.org/docs/current/sql-createtable.html)

---

## Migrations (numbered SQL files)

**What it is:** Instead of editing your table directly, you write small, numbered SQL files that describe *changes* over time (`001_create_tasks_table.sql`, `002_add_priority_check_constraint.sql`...). Running them in order rebuilds your database's history step by step.

Migrations allow for the use of a schema migration tool to build a specific version of the schema. These tools can minimize the destruction of data in the database when a schema change is made. 

**Why it matters:** If you ever need to set up the database on a new machine (or someone else needs to), you just run the migrations in order instead of trying to remember every change you made.

**Gotchas:**
- Never edit an old migration file once it's been run — add a *new* migration instead. Otherwise your migration history doesn't match what's actually in the database anymore.

**Learn more:** 
- [node-postgres migrations guide](https://node-postgres.com/) or look into a migration tool like `node-pg-migrate` later on.
- [Schema migration wikipedia](https://en.wikipedia.org/wiki/Schema_migration)

---

## CHECK Constraints

**What it is:** A rule you attach to a column that the database enforces on every insert/update. If the rule fails, Postgres rejects the write — bad data never gets in.

**Example:**
```sql
ALTER TABLE tasks
ADD CONSTRAINT tasks_priority_check
CHECK (priority IN ('urgent', 'high', 'medium', 'low', 'none'));
```
This means: any insert/update where `priority` isn't one of those five strings gets rejected at the database level — not just in your app code.

**Why it matters:** Validation in your JavaScript/TypeScript code can be skipped or buggy. A database constraint is a last line of defense — it's *always* checked, no matter what code is calling it.

**Gotchas:**
- Constraints only catch problems at write-time. If bad data is already in the table before you add the constraint, adding it will fail until you clean up existing rows.

**Learn more:** [Postgres docs — CHECK constraints](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-CHECK-CONSTRAINTS)

---

## Connecting from Node (`pg` + connection pooling)

**What it is:** The `pg` npm package lets Node talk to Postgres. A `Pool` manages a small set of reusable database connections instead of opening/closing one every time you run a query (which is slow).

**Example (`backend/src/db.js`):**
```javascript
require('dotenv').config({ path: __dirname + '/../.env'});

const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

module.exports = pool;
```
Other files just `require('./db')` and call `pool.query(...)` — they don't need to know how the connection was set up.

**Gotchas:**
- Without a pool, opening a new raw connection per request is wasteful and slow under load.
- Credentials belong in `.env`, never hardcoded — that's *why* `.env` is in `.gitignore`.

**Learn more:** [node-postgres docs](https://node-postgres.com/features/pooling)

---

## Changelog
- *2026-06-21*: Initial entries — tables, migrations, CHECK constraints, `pg` pooling. (Split out from combined doc.)

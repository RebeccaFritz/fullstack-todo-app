# Ad Astra Per Aspera — a To-do List App

A full-stack to-do list application featuring color-coded task priorities and a planned system for flexible filtering and sorting to help users organize their tasks.

![Demo](docs/chrome-demo.png)

I wanted a to-do list with a clear display that would give me fine control over how my tasks were filtered. After struggling to find what I needed in an existing app, I decided to make it myself. Tasks carry one of five priority levels, each with its own color, and the interface is organized around that. Ultimately, this system will also allow the tasks to be sorted and filtered in various, combinable, ways. A Node/Express API backed by PostgreSQL serves a React web app, and shared design tokens live in a monorepo package so a future mobile app can reuse them.

**Built with:** TypeScript, React, Vite, Node.js, Express, PostgreSQL, npm workspaces

## Features

- Create, view, update, and delete tasks
- Assign one of five priority levels (urgent, high, medium, low, none), each shown in its own color
- Mark tasks done, with a clear done style that keeps the priority color visible
- Readable at any size: text colors meet WCAG AA contrast, and type scales with browser settings

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- PostgreSQL

### Installation

Clone the repository and install dependencies

```bash
git clone https://github.com/RebeccaFritz/fullstack-todo-app.git
cd fullstack-todo-app
npm install
```

Create a PostgreSQL database, then apply the SQL files in `backend/migrations/` in numeric order:

*NOTE: in the following commands, replace `your_db_name` with the name you choose when you created the PostgreSQL database.*

```bash
psql -d your_db_name -f backend/migrations/001_create_tasks_table.sql

psql -d your_db_name -f backend/migrations/002_add_priority_check_constraints.sql

psql -d your_db_name -f backend/migrations/003_add_subtasks_multi-completion.sql

psql -d your_db_name -f backend/migrations/004_add_tags.sql
```

### Configuration

Copy `.env.example` to `.env` in `backend/` and in `packages/web/`, then fill in the values:

| Variable | Description |
|----------|-------------|
| `DB_USER`, `DB_HOST`, `DB_NAME`, `DB_PASSWORD`, `DB_PORT` | PostgreSQL connection settings for the API |
| `VITE_API_URL` | Base URL the web app uses to reach the API |

### Running the Application

```bash
# terminal 1: API
node backend/src/server.js

# terminal 2: web app
npm run dev --workspace=packages/web
```

After you run the second command, you can open the web page by opening the local development url provided in the first line of the terminal output.

## Usage

Currently, the buttons and forms to create, edit, and delete tasks are not fully implemented. You can complete these actions through the API (see ['API curl Commands'](#api-curl-commands) below) or by using a database manager (e.g. DbGate).

### API Curl Commands

*NOTE: Replace `http://localhost:0000` in the following commands with the API's actual base URL (including its port). This should match the URL configured in VITE_API_URL in packages/web/.env.*

#### Create a new task 

```bash
curl -X POST http://localhost:0000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy milk", "priority": "high"}'
```

Response (`201 Created`):

```json
{
  "id": 1,
  "title": "Buy milk",
  "description": null,
  "priority": "high",
  "is_done": false,
  "created_at": "2027-01-02T10:15:00.000Z",
  "due_date": null,
  "repeat_rule": null,
  "completion_target": 1,
  "completion_count": 0
}
```

If `title` is missing or blank, the API returns `400 Bad Request` with `{ "error": "title is missing or blank" }`.

The new task will appear in the web app after a refresh.

#### Getting a task id

When running certain API commands, you will need the task id. You can get this by running `curl http://localhost:0000/tasks` to list all the tasks, finding the task you need, and identifying its "id" field.

Response (`200 OK`):

```json
[
  {
    "id": 1,
    "title": "Buy milk",
    "description": null,
    "priority": "high",
    "is_done": false,
    "created_at": "2027-01-02T10:15:00.000Z",
    "due_date": null,
    "repeat_rule": null,
    "completion_target": 1,
    "completion_count": 0
  }
]
```

The list is empty (`[]`) when there are no tasks.

#### Mark a task as "Done"

*NOTE: You will need to replace `task-id` with the id corresponding to the task you want to alter. See ['Getting a task id'](#getting-a-task-id) for further details.*

```bash
curl -X PATCH http://localhost:0000/tasks/task-id \
  -H "Content-Type: application/json" \
  -d '{"is_done": true}'
```

Response (`200 OK`):

```json
{
  "id": 1,
  "title": "Buy milk",
  "description": null,
  "priority": "high",
  "is_done": true,
  "created_at": "2027-01-02T10:15:00.000Z",
  "due_date": null,
  "repeat_rule": null,
  "completion_target": 1,
  "completion_count": 0
}
```

The PATCH body may contain any task column to update. It returns `400 Bad Request` with `{ "error": "request body cannot be empty" }` for an empty body or `{ "error": "id must be a valid number" }` for a non-numeric id, and `404 Not Found` with `{ "error": "no task with that id exists" }` when no row matches.

#### Delete a task

*NOTE: You will need to replace `task-id` with the id corresponding to the task you want to alter. See ['Getting a task id'](#getting-a-task-id) for further details.*

```bash
curl -X DELETE http://localhost:0000/tasks/task-id 
```

## Architecture

The React app in [`packages/web`] calls a REST API in `backend/`, which reads and writes PostgreSQL through a `pg` connection pool. Design tokens and shared types live in `packages/shared` (`@todo-app/shared`) so web and mobile can use the same values.

- **API:** `GET /tasks`, `POST /tasks`, `PATCH /tasks/:id`, `DELETE /tasks/:id`. Errors return `{ "error": "message" }`.
- **Database:** schema changes are numbered SQL files in [`backend/migrations`](backend/migrations).

## Design Notes

- **Decision:** Done tasks keep the original priority color in a band on the left-hand side and in a border, while the rest of the task pill uses a less opaque version of the priority color. They also use strikethrough text. **Why:** Opacity-only dimming, outline-only, and strikethrough-only were all too hard to see, and a friend independently picked this version. **Trade-off:** It is a busier pill than a simple fade.
- **Decision:** Pill text colors are derived by dividing each priority color's RGB values by 4. **Why:** This meets WCAG AA contrast and keeps the method consistent across all five priorities. **Trade-off:** The text is darker than a hand-tuned palette might choose.
- **Decision:** Typography tokens live in TypeScript (`theme.ts`) as size ratios relative to body text, and fonts are self-hosted. **Why:** One source of truth for web and mobile, and no dependency on third-party font hosting. **Trade-off:** Each app needs its own step to convert ratios into real sizes.
- **Decision:** Subtasks and repeat-completion tasks are stored separately. Subtasks get their own table with a done flag. Repeat tasks track a completion count against a target. **Why:** They will behave and display differently, and a task can have both. **Trade-off:** More schema and more UI states.
- **Decision:** Tags are unique. They ignore case and surrounding spaces, but keep their original capitalization. **Why:** People prefer different naming styles, but duplicates like "Work" and "work " would be confusing. **Trade-off:** Uniqueness is enforced by a database index rather than by simply normalizing the stored text.

More detail: [docs/architecture-decision-records](docs/architecture-decision-records)

## Status and Limitations

- The API supports full task CRUD, and the web app lists tasks with loading and error states.
- The database already has tables for tags, subtasks, and multi-completion tasks; the API and UI for them are not built.
- The create-task form, filtering, and sorting are not built. 
- CORS currently allows any origin and must be restricted before deployment.
- There is no authentication, and the mobile app (Expo / React Native) has not been started.
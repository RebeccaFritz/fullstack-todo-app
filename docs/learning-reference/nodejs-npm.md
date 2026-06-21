# Node.js / npm

Part of [My Learning Reference Doc](./README.md).

---

## `dotenv` and the `path` gotcha

**What it is:** `dotenv` loads variables from a `.env` file into `process.env`. By default, it looks for `.env` in whatever directory you *ran the command from* — not necessarily where your file lives.

**The problem we hit:** In a monorepo, you might run `npm run dev` from the project root, but your `.env` lives inside `backend/`. Without telling dotenv exactly where to look, it loads zero variables — and everything using `process.env.DB_USER` etc. silently becomes `undefined`.

**The fix:**
```javascript
require('dotenv').config({ path: __dirname + '/../.env' });
```
`__dirname` is always the *file's own* folder, regardless of where the command was run from — so this works reliably no matter how the script is invoked.

**Gotchas:**
- Symptoms of this bug look like "my database won't connect" — but the real issue is invisible: empty env vars, not a wrong password.

**Learn more:** [dotenv npm docs](https://www.npmjs.com/package/dotenv)

---

## npm Workspaces (Monorepo)

**What it is:** A way to keep multiple related packages (web app, mobile app, shared code, backend) in *one* git repo, while still letting them depend on each other and share a single `node_modules` install.

**Example (root `package.json`):**
```json
{
  "workspaces": [
    "packages/*",
    "backend"
  ]
}
```
This tells npm: "treat everything under `packages/` and the `backend` folder as separate installable packages, but manage them together."

**Why it matters:** `packages/shared` can be imported directly by both `packages/web` and `packages/mobile` (e.g. `import { getTaskStyle } from '@todo-app/shared'`) without publishing it anywhere — npm just symlinks it locally.

**Gotchas:**
- Not every folder needs manual `npm init` — CLI tools (Vite, Expo) scaffold their own `package.json` when you create the app, so you only manually init the packages that *don't* come from a generator (like `shared` and `backend`).

**Learn more:** [npm docs — workspaces](https://docs.npmjs.com/cli/v10/using-npm/workspaces)

---

## Changelog
- *2026-06-21*: Initial entries — `dotenv` path fix, npm workspaces. (Split out from combined doc.)

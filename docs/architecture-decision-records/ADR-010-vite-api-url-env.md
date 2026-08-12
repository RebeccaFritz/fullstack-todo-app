# ADR-010: Use VITE_API_URL env variable for API base URL

* Status: Accepted
* Date: 2026-07-23

## Context and Problem Statement

Frontend fetch calls currently hardcode the API base URL as `http://localhost:3000`.
This works locally but breaks once the backend is deployed anywhere else. Every fetch
call would need to be updated manually, and there's no way to have different values
for local vs. deployed environments without code changes.

## Decision Drivers

* The URL will differ between local development (`http://localhost:3000`) and any
  deployed environment
* Should be changeable per environment without modifying source code

## Considered Options

* **Hardcoded string in each fetch call** — current state; brittle, doesn't scale
* **A shared constant in one file** — better than per-call strings, but still requires
  a code change to switch environments
* **Vite env variable (`VITE_API_URL`)** — defined in `packages/web/.env` (gitignored),
  referenced as `import.meta.env.VITE_API_URL` throughout the frontend; different
  `.env` files per environment

## Decision Outcome

Chosen option: **VITE_API_URL via Vite's built-in env variable support**, defined
in `packages/web/.env` (gitignored) and referenced as
`import.meta.env.VITE_API_URL` in fetch calls throughout the frontend.

## Notes

Vite only exposes env variables prefixed with `VITE_` to client-side code — this is
intentional and prevents accidentally leaking server-side secrets into the browser bundle.

## Links

* Related: [ADR-009](./ADR-009-cors-origin-restriction.md) — same environment-aware
  pattern applied to the backend's CORS config

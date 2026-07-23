# ADR-009: Restrict CORS to frontend origin before deployment

* Status: Proposed
* Date: 2026-07-23

## Context and Problem Statement

The backend currently uses `app.use(cors())` with no options, which allows requests
from any origin. This is fine during local development (frontend and backend are both
localhost) but is a security issue before any public deployment — it means any website
on the internet could make requests to the API.

## Decision Drivers

* Security: only the actual frontend should be able to call the backend in production
* Flexibility: the allowed origin will differ between local dev and deployed environments

## Considered Options

* **Hardcode the production frontend URL** — simple, but breaks local dev unless you
  manage two versions of the file
* **Read the allowed origin from an environment variable** — `CORS_ORIGIN=https://...`
  in `.env`; the value differs per environment without code changes
* **Allowlist multiple origins** — support both localhost and the deployed URL
  simultaneously (useful during transition periods)

## Decision Outcome

Not yet decided. Leading option is environment variable (`CORS_ORIGIN`) so the same
code works in both local and deployed environments without modification.

## Links

* Related: [ADR-010](./ADR-010-vite-api-url-env.md) — same pattern applied to the
  frontend's API base URL

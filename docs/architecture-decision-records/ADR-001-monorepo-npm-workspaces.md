# ADR-001: Monorepo with npm workspaces

* Status: Accepted
* Date: 2026-06-21

## Context and Problem Statement

This project targets both a web app (React/Vite) and a mobile app (React Native/Expo),
with shared logic and design tokens between them. How should the code be organized across
these three concerns — plus the backend — so that sharing code is easy and the project
stays manageable in a single git repo?

## Considered Options

* **Separate repos** — one repo per package (backend, web, mobile, shared)
* **Flat monorepo** — everything in one folder, no workspace tooling
* **npm workspaces monorepo** — one repo, multiple packages under `packages/` and `backend/`,
  linked via npm's built-in workspace support

## Decision Outcome

Chosen option: **npm workspaces monorepo**, because it keeps everything in one git repo
(single PR, single history) while letting each package have its own `package.json`,
its own dependencies, and its own scripts — and because it allows `packages/shared` to be
imported by both `packages/web` and `packages/mobile` as `@todo-app/shared` without
publishing it anywhere (npm symlinks it locally).

### Positive Consequences

* Shared design tokens and types (`theme.ts`, `Priority` union) live in one place and are
  consumed by all packages without copy-paste
* Single `npm install` at the root installs everything
* One git repo = one GitHub project board, one PR workflow

### Negative Consequences

* Some CLI scaffolding tools (Expo, Vite) have quirks in monorepo environments
  (e.g. Metro bundler symlink issue for Expo — flagged as a known issue for Phase 4)
* Root `package.json` can get confusing if you're not careful about what's installed
  at root vs. inside a workspace

## Notes

Packages scaffolded by a CLI tool (Vite, Expo) get their `package.json` from the generator.
Packages written from scratch (`backend`, `packages/shared`) are manually initialized with
`npm init`. Don't run a generator inside a package that already has a `package.json`.

# Architecture

Capturely uses a feature-first Expo architecture. The route tree composes product features, but product behavior lives outside route files.

## Dependency Direction

- `src/app` may import feature public APIs, providers, and shared UI.
- `src/features/*` may import `core`, `config`, `shared`, and app-level stores.
- `src/shared` contains reusable primitives only and must not import features.
- `src/core` owns platform infrastructure: API, storage, query, and normalized errors.
- `src/stores` is for small client/session/bootstrap state. Server data belongs in TanStack Query.

## Why This Shape

Feature-first keeps product changes local. A payments flow, leaderboard, cart, or admin console can evolve independently without forcing generic layers that do not yet earn their keep.

The scaffold rejects Redux and giant global stores because most cross-screen server data is better represented by TanStack Query. Zustand remains useful for small client state such as auth/session, theme preference, and bootstrap status.

## Adding A Feature

Run:

```sh
npm run generate:feature -- billing
```

Export only stable contracts from `src/features/billing/index.ts`. Route files should import from that public API and stay thin.

## API Contracts

Validate responses with Zod in the feature `schemas` folder before mapping DTOs into app types. Never pass raw API responses directly into UI.

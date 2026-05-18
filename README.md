# Capturely

Production-grade React Native Expo scaffold built around feature-first boundaries, strict TypeScript, Expo Router, NativeWind, TanStack Query, Zustand, Zod, React Hook Form, MMKV, and SecureStore.

## Scripts

- `npm start` runs Expo.
- `npm run lint` enforces style and architecture boundaries.
- `npm run typecheck` runs strict TypeScript.
- `npm test` runs Jest and React Native Testing Library.
- `npm run generate:feature -- feature-name` creates a feature slice.
- `npm run doctor` runs Expo Doctor.

## Architecture

Read [docs/architecture.md](./docs/architecture.md) before adding features. Routes are composition shells only; features own behavior; `shared` is reserved for reusable primitives; `core` owns platform services.

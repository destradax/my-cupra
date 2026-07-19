# Expo SDK 57 + React 19

Read versioned docs before writing code: https://docs.expo.dev/versions/v57.0.0/

## Project basics

- Offline-only car document holder for Cupra owners (PDFs, profile picture, banner)
- React 19.2, React Native 0.86, TypeScript 6
- expo-router (file-based routing), entry point: `expo-router/entry`
- React compiler and typed routes are **enabled** in `app.json` experiments
- No test runner configured; no CI pipeline
- App is in early scaffold state — most screens are template code

## Source layout

- App screens live in `src/app/` (not the root `app/` folder)
- `example/` is the original template starter code, not active source
- `src/app/*.md` files are [OKF](https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md) design specs — read these to understand intended app behavior before implementing features

## Path aliases

Defined in `tsconfig.json`:

- `@/*` → `./src/*`
- `@/assets/*` → `./assets/*`

## Commands

- `npm run start` — dev server
- `npm run lint` — lint (do not run eslint directly)
- No typecheck or test scripts exist yet

## Gotchas

- Expo SDK 57 has breaking changes from 52–56. Always verify API usage against the v57 docs, not examples from older versions online.
- `react-native-reanimated` 4.x and `react-native-gesture-handler` 2.x APIs differ from v3/v1 — check docs before using animations or gestures.
- Web output is `"static"` mode in app.json.
- The `CLAUDE.md` file just references this file.

# Expo SDK 57 + React 19

Read versioned docs before writing code: https://docs.expo.dev/versions/v57.0.0/

## Project basics

- Offline-only car document holder for Cupra owners (PDFs, profile picture, banner)
- React 19.2, React Native 0.86, TypeScript ~6
- expo-router tabs: `(tabs)/index` (Home), `(tabs)/settings`, `(tabs)/document/[id]` (detail view)
- PDFs render via `react-native-webview` on native, plain `<iframe>` on web — keep both paths working when touching `[id].tsx`
- Semantic colors come from `expo-router`'s `Color` export (see `src/theme/colors.ts`)
- Prettier config lives in `package.json`: single quotes, no trailing commas, printWidth 120, arrowParens avoid
- No test runner configured; no CI pipeline

## Source layout

- App screens live in `src/app/` (not the root `app/` folder); shared code in `src/components`, `src/hooks`, `src/utils`, `src/theme`
- `example/` is the original template starter code, not active source
- `src/app/*.md` files are [OKF](https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md) design specs — read these to understand intended app behavior before implementing features

## Storage

- `src/utils/storage.ts` is an **in-memory** Map with pub/sub; access it only through the `useStorage` hook (`src/hooks/use-storage.ts`)
- Data does **not** persist across app restarts. `expo-sqlite` is installed and registered as a plugin but currently unused — persistence work should back this store with SQLite

## Path aliases

Defined in `tsconfig.json`:

- `@/*` → `./src/*`
- `@/assets/*` → `./assets/*`

## Commands

- `npm run start` — dev server
- `npm run lint` — lint (do not run eslint directly)
- No typecheck script exists yet

## Gotchas

- Expo SDK 57 has breaking changes from 52–56. Always verify API usage against the v57 docs, not examples from older versions online.
- `react-native-reanimated` 4.x and `react-native-gesture-handler` 2.x APIs differ from v3/v1 — check docs before using animations or gestures.
- Typed routes and the React compiler are **enabled** (`app.json` experiments). Route types are generated into gitignored `.expo/types/` by the dev server, so a fresh clone needs one `npm run start` before tsc-based tooling can resolve `<Link href>` strings.
- Web output is `"static"` mode in app.json.
- The `CLAUDE.md` file just references this file.

# Copilot Instructions: Korespondenční Mars

## Project Overview

React + TypeScript + Vite app for tracking Terraforming Mars correspondence game results. Features Firebase auth (nickname → email mapping), game submission with multi-player forms, and comprehensive test infrastructure (Vitest + Playwright).

## Tech Stack

- **Frontend**: React + TypeScript + Vite + MUI (Emotion)
- **Backend**: Firebase (Auth, Firestore, Hosting)
- **Testing**: Vitest (unit) + React Testing Library, Playwright (e2e)
- **Build**: Vite

## Critical Architecture Patterns

### 1. Firebase Integration (`src/firebase.ts`)

- **Emulator Auto-Detection**: Connects to emulators on `localhost` in dev mode
- **Environment Variables**: All Firebase config via `VITE_*` env vars (see `.env.example`)
- **Nickname-to-Email Auth**: Users enter nicknames (e.g., `alice`), app converts to `alice@mars.local` for Firebase Email/Password auth
- Emulator ports: Firestore=8080, Auth=9099, UI=4000 (customizable via `VITE_FIRESTORE_EMULATOR_HOST/PORT`, `VITE_FIREBASE_AUTH_EMULATOR_HOST/PORT`)

### 2. Developer Mode Features (`src/dev/`)

- **Mock Submit Mode**: Submit Game dialog can write to localStorage instead of Firestore (dev only)
  - Toggle via checkbox in dialog or global setting via Developer Toolbar
  - Mock saves stored as `mock-game-<timestamp>` in localStorage
- **Developer Toolbar** (`DeveloperToolbar.tsx`): Shows emulator status badge, global mock toggle, and Mock Saves viewer
- **Dev Detection**: `import.meta.env.DEV` — all dev tools hidden in production builds

### 3. State & Data Flow

- **Local State First**: Use `useState` for component-specific state
- **No Global State Library**: Small app, pass props or use Context sparingly
- **Game Submission**: `SubmitGameDialog` → validates → writes to Firestore `games` collection OR localStorage (mock mode)
- **Rankings**: Auto-calculated in `SubmitGameDialog.tsx` via `computeRanks()` based on total scores

### 4. UI & Component Conventions

- **MUI**: UI primitives from `@mui/material`, icons from `@mui/icons-material`
- **Styling**: Emotion (`@emotion/react`, `@emotion/styled`)
- **Theme**: Custom theme in `src/theme.ts` (work in progress on feature/themeToggle branch)

### 5. Testing Patterns

- **Unit tests**: Vitest + React Testing Library; import `render`, `screen` from `src/test-utils/`
- **E2E tests**: Playwright in `tests/e2e/` (install with `npx playwright install`)
- **Guides**: See `TESTING.md` for detailed patterns

## Developer Workflows

### Environment Setup

1. Copy `.env.example` to `.env.local` and fill Firebase keys
2. (Optional) Start emulators: `firebase emulators:start --only auth,firestore`
3. Start dev server: `npm run dev` (port 5173)

### Key Commands

- `npm run dev` – Vite dev server
- `npm run build` – Vite build → dist/
- `npm run test` – Vitest watch mode
- `npm run test:run` – Vitest single run (CI)
- `npm run test:coverage` – Coverage report
- `npm run test:e2e` – Playwright headless
- `npm run test:e2e:ui` – Playwright UI mode
- `npm run lint` – ESLint check (fails on warnings)
- `npm run lint:fix` – Auto-fix
- `npm run format` – Prettier
- `firebase deploy --only hosting` – Deploy to Firebase Hosting

### Firebase Emulator Usage

- **Default ports**: Firestore (8080), Auth (9099), UI (4000)
- **Override**: `VITE_FIRESTORE_EMULATOR_HOST/PORT`, `VITE_FIREBASE_AUTH_EMULATOR_HOST/PORT`

## Common Pitfalls

1. **Password reset with fake emails**: `@mars.local` addresses cannot receive reset emails
2. **No registration in UI**: Create users in Firebase Console or backend (auth UI removed from Login)
3. **Test utils imports**: Use `src/test-utils/` wrapper exports, not raw `@testing-library/react`
4. **Mock submit mode**: Remember mock saves live in localStorage when enabled

## Project History

See [project_history.md](project_history.md) for feature IDs, decisions, and milestones.

## Agent Communication

1. **Task tracking**: `ai-specs/project/current_task.md` is the single source of truth; update at start and end of substantial tasks
2. **System context**: `ai-specs/project/system_context.md` contains critical rules
3. **Workflows**: `ai-specs/core/guides/workflows.md` (Standard, TDD, Bug Fix)
4. **Canary String**: Each response starts with **CANARY_STRING** followed by " - ". Character for this instruction file in **CANARY_STRING** is "🪐".

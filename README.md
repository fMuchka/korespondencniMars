# Korespondenční Mars

A React + TypeScript + Vite application for tracking Terraforming Mars correspondence game results. Features include player authentication, game submission with validation, score tracking, and comprehensive testing infrastructure.

## Features

- **Authentication**: Firebase Email/Password with nickname-based UI
- **Game Submission**: Multi-player form with corporation picker and validation
- **Score Tracking**: Dashboard with games table and placeholder charts
- **Developer Tools**: Emulator detection for safe local development
- **Testing**: Comprehensive test suite with Vitest (unit) and Playwright (E2E)
- **UI Framework**: ARK UI for modern, responsive design
- **Code Quality**: ESLint + Prettier configured with auto-formatting

## Production suggestions

- Note: The app implements a client-side change-password flow that requires the user to enter their current password to reauthenticate before updating their password. This is necessary due to Firebase security rules (recent authentication required for sensitive operations).

## How to run

1. Install dependencies

```bash
cd ..\korespondencniMars
npm install
```

2. Start dev server

```bash
npm run dev
```

## Testing

This project has comprehensive test coverage with both unit and end-to-end tests.

### Unit Tests (Vitest)

Run unit tests with React Testing Library:

```bash
npm run test              # Watch mode
npm run test:ui           # Interactive UI
npm run test:run          # Single run
npm run test:coverage     # With coverage report
```

### End-to-End Tests (Playwright)

Run E2E tests across multiple browsers:

```bash
npm run test:e2e          # Run all E2E tests
npm run test:e2e:ui       # Interactive UI
npm run test:e2e:debug    # Debug mode
```

**Note**: First time running Playwright? Install browsers with:

```bash
npx playwright install
```

See [`TESTING.md`](./TESTING.md) for detailed testing guide and best practices.

## Build & deploy to Firebase Hosting (production)

1. Make a production build (Vite -> `dist`)

```cmd
npm run build
```

2. Deploy the built `dist` folder to Firebase Hosting

```cmd
firebase deploy --only hosting
```

Notes:

- `firebase.json` is configured to serve the `dist` folder and rewrites all routes to `index.html` (SPA behaviour).
- After successful deploy the CLI prints the hosting URL(s) — or open the Firebase Console -> Hosting page to view your site domain (example: `https://<your-site>.web.app`).

## Details

Code quality and formatting

- ESLint + Prettier are configured for this project. After installing dependencies, you can run:
  - `npm run lint` — run lint checks (fail on warnings by default in CI configuration)
  - `npm run lint:fix` — auto-fix lintable problems
  - `npm run format` — run Prettier to format files

VS Code is configured to format on save and apply ESLint fixes on save. It is recommended to install the Prettier and ESLint extensions.

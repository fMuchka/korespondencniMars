# Project History Log

> **Purpose**: Searchable log of features, decisions, and milestones. Use feature IDs for easy lookup.
> **When to update**: When merging PRs or completing significant work.

---

## Project Initialization

- **Feature**: Created korespondencniMars - Terraforming Mars score tracking app
- **Notes**: React + TypeScript + Vite setup with Firebase integration, code quality tooling (ESLint, Prettier)

---

## Firebase Configuration Security

- **Feature**: Moved Firebase config to environment variables
- **Decisions**:
  - Use `.env` for local development to prevent credentials in git
  - Keep `.env.example` in repo as template
- **Notes**: Improved security by hiding API keys from version control

---

## Material UI Migration

- **Feature**: Upgraded UI to Material UI with theme support
- **Decisions**:
  - Chose MUI for consistent, professional component library
  - Integrated custom icons for corporations
- **Notes**: Major UI overhaul for better UX and maintainability

---

## Database Mocking System

- **Feature**: Implemented Firebase database mocking for development
- **Decisions**:
  - Mock data for offline development
  - Easier testing without live Firebase connection
- **Notes**: Improved developer experience

---

## Enhanced Player Forms

- **Feature**: Added field-level validation and auto-calculation to player forms
- **Decisions**:
  - Real-time validation for better UX
  - Auto-calculate scores based on input
- **Notes**: Reduced user errors and improved data quality

---

## Corporation Selection UI

- **Feature**: Enhanced corporation selection with improved UI and data
- **Notes**: Better visual representation of corporations with colors and icons

---

## Scores Table Improvements

- **Feature**: Improved Scores table to show all players with corporation colors
- **Notes**: Enhanced readability and visual appeal of results

---

## Data Visualization

- **Feature**: Added placements distribution chart and score visualizations
- **Decisions**:
  - Charts for better insights into game statistics
  - Real-time updates on score submission
- **Notes**: Added labels to charts for clarity

---

## Testing Infrastructure

- **Feature**: Set up comprehensive testing framework with Vitest and Playwright
- **Decisions**:
  - Chose Vitest over Jest for better Vite compatibility
  - Playwright for cross-browser E2E testing
  - Colocated test files for better organization
- **Notes**: All tests passing (3 unit, 12 E2E across 3 browsers). Created `TESTING.md` documentation

---

## AI Agent Development Framework

- **Feature**: Created comprehensive AI agent specifications and workflows
- **Decisions**:
  - Defined 5 agent roles (Liaison, Coordinator, Maker, QA Buddy, Quality Lead)
  - Created workflow examples (TDD, pair programming, bug fixing, etc.)
  - Documented collaboration patterns
- **Notes**: Framework for AI-assisted development in `ai-specs/` directory

---

## AI Specs Reorganization

- **Feature**: Restructured AI specs into portable core/project architecture
- **Decisions**:
  - Separated universal files (`core/`) from project-specific (`project/`)
  - Added Project Context Protocol for multi-project portability
  - Created reusable templates
- **Notes**: Framework now portable to any future project

---

## 2025-12-10 | FEAT-012 | Initial Test Coverage

- **Feature**: Add Tests to the App
- **Decisions**:
  - Added initial tests
  - Code coverage 67.5% (statements: +67%, functions: +72%, branches: +65%)
- **Notes**: All E2E tests passing. Validated "Strict Types" compliance.

---

## Theme Toggle: Light/Dark Mode

- **Feature**: User-switchable light/dark theme with persistent preference storage
- **Decisions**:
  - Use localStorage for theme preference (avoid Firebase quota/cost)
  - Keep state in `App.tsx` rather than Context API (simple use case)
  - MUI theme variants with distinct color palettes for light/dark modes
  - Icon button in AppBar with sun/moon icons for visual feedback
- **Implementation**:
  - Created `themeSettings.ts` utility for localStorage management
  - Created `ThemeToggle.tsx` component with accessible tooltip
  - Extended `theme.ts` with `getTheme(mode)` factory function
  - Integrated theme state into `App.tsx` and `main.tsx`
- **Testing**:
  - Unit tests for theme utilities and component
  - E2E test for theme persistence across page reloads
  - All acceptance criteria verified
- **Notes**: Theme preference doesn't sync across devices (localStorage limitation, acceptable trade-off)

---

## Game Submission Form Enhancements

- **Feature**: Enhanced game submission form with CSV import, player name autocomplete, zero-default handling, and mobile responsiveness
- **Components**:
  - CSV Import: `CSVImportDialog.tsx`, `csvImporter.ts` utility with parsing and validation
  - Player Names: Autocomplete integration with predefined options and free text support
  - Numeric Fields: Local state abstraction for proper zero-default handling
  - Mobile: Responsive grid layout (xs/sm/md breakpoints), overflow constraints
- **Decisions**:
  - CSV parsing with line-numbered error messages for better UX
  - Local state pattern for numeric inputs to decouple display from internal values
  - Player ID preservation during CSV import to maintain data integrity
  - Responsive Dialog with `maxWidth="sm"` for better mobile fit
  - Dark mode support for table headers using theme-aware colors
- **Testing**:
  - E2E tests for CSV import flow (upload, preview, import)
  - E2E tests for player name autocomplete with free text entry
  - E2E tests for mobile responsiveness (375px viewport)
  - Playwright global setup with Firebase Auth mocking
- **Notes**:
  - CSV validator checks duplicate names/corporations, validates numeric ranges
  - Milestones must step by 5 (0, 5, 10, 15), Awards 0-15
  - Form persists player IDs across CSV import for consistent ranking
  - Dark mode header fix ensures readability in both light and dark themes

---

## Dev Process Update

- **Feature**: Replaced local mocking with the actual Firebase emulators
- **Decisions**:
- **Notes**:

---

## Template Entry (Copy Below)

```markdown
## Feature Name

- **Feature**: Brief description of what was built
- **Decisions**:
  - Key decision 1 and rationale
  - Key decision 2 and rationale
- **Notes**: Outcomes, gotchas, or important context
```

# Game Submission Form Enhancements

**Type:** Feature Set
**Status:** In Progress
**Started:** 2025-12-20
**Workflow:** Test-Driven Development (TDD)

## Overview

Improve the "Submit Game" form (`SubmitGameDialog`) and player form (`PlayerForm`) to enhance UX and usability:

1. Player name field becomes a combobox (autocomplete) with predefined player options
2. Allow zero values in numeric fields with blank-defaults-to-zero logic
3. Add CSV import functionality to bulk-fill player data
4. Improve mobile responsiveness (fix horizontal scrolling)

## Implementation Plan

### 1. Create Player Names Utility (`src/utils/playerNames.ts`)

- Export list of accepted player names: `['TheSeccol', 'petman13', 'Ajvo']`
- Function `getPlayerNames(): string[]` - returns sorted list
- This allows easy updates to player roster without code changes

### 2. Update PlayerForm Name Field (`src/components/PlayerForm.tsx`)

**Change:** Name field from `TextField` to `Autocomplete`

- Replace `TextField` with `Autocomplete` for player name input
- Options: predefined player list from `playerNames.ts`
- Allow free-text input (not restricted to list)
- Matching: fuzzy match on typed text
- Add helper text: "Select from existing or enter new"

### 3. Update Numeric Field Handling (`src/components/PlayerForm.tsx`)

**Fields affected:** Awards, Milestones, Greeneries, Cities, Victory Points

- Change validation: allow `0` and empty string (both default to `0`)
- Update input: allow clearing fields completely (not `min: 0` constraint blocking empty)
- Adjust `onChange`: treat empty as `0` during computation
- Update validation error messages to reflect new behavior

**Current validation:**

```
if (p.awards < 0 || p.awards > 15) e.awards = 'Awards must be 0..15';
```

**Updated logic:**

- Empty field = `0` (no validation error)
- Can explicitly delete (backspace) to clear = becomes `0`
- Invalid input (non-numeric) rejected

### 4. Fix Mobile Responsiveness (`src/components/PlayerForm.tsx`)

**Current issue:** Grid columns cause horizontal overflow on mobile

- Audit Grid `xs={12} md={6}` breakpoints
- Ensure all fields are `xs={12}` (full width on mobile)
- Review spacing/padding for smaller screens
- Add `sx={{ overflowX: 'hidden' }}` to parent containers if needed

**Specific changes:**

- Name & Corporation: change `md={6}` to `xs={12} sm={6} md={6}`
- Stats fields (Terraforming, Awards, etc.): ensure responsive
- Total/Rank fields: ensure proper mobile layout

### 5. Create CSV Import Component (`src/utils/csvImporter.ts`)

**CSV Format expected:**

```
Player,TerraformingRating,Awards,Milestones,Greenery,City,VictoryPoints,Total
Ajvo,55,9,5,3,5,4,81
TheSeccol,33,12,5,3,7,14,74
petman13,42,2,5,5,5,11,70
```

**Functions:**

- `parseCSV(content: string): { player: PlayerData; parseErrors: string[] }[]`
  - Parse CSV line by line
  - Map columns: Player → name, Greenery → greeneries, City → cities
  - Skip header row
  - Return array of parsed players + any parsing errors
  - Validation: non-numeric values, missing required fields

- `validateImportedPlayers(players: PlayerData[]): Record<string, string[]>`
  - Check for duplicate names
  - Check for duplicate corporations (if corp required)
  - Check numeric ranges (awards 0-15, milestones step 5, etc.)
  - Return errors keyed by player index or name

### 6. Add CSV Import Dialog (`src/components/CSVImportDialog.tsx`)

**UI:**

- Dialog with file input (`<input type="file" accept=".csv" />`)
- Preview table: show parsed players from CSV
- Display parsing errors (if any) before preview
- Buttons: Cancel, Import (replaces current players)

**Behavior:**

- User clicks "Import from CSV" button
- Selects `.csv` file
- Preview players in modal
- User reviews and clicks "Import"
- Dialog closes, dialog form updates with imported players
- Show any validation warnings (e.g., "Rank will be auto-calculated")

### 7. Update SubmitGameDialog (`src/components/SubmitGameDialog.tsx`)

**Add CSV Import:**

- Import new component `CSVImportDialog`
- Add state: `const [importOpen, setImportOpen] = useState(false)`
- Add "Import from CSV" button next to "Add player" in DialogActions
- Import button onclick: `setImportOpen(true)`
- `CSVImportDialog` callback: receives imported players array
- On import: `setPlayers(importedPlayers)` (replaces all current players)

**Button layout:**

```
[Import from CSV]  [Add player]  ...  [Cancel] [Save]
```

### 8. Testing Strategy

**Unit Tests:**

- `src/utils/__tests__/playerNames.test.ts` - verify player list export
- `src/utils/__tests__/csvImporter.test.ts` - test CSV parsing, validation
- `src/components/__tests__/PlayerForm.test.tsx` - test name autocomplete, numeric field clearing
- `src/components/__tests__/CSVImportDialog.test.tsx` - test file upload, preview, import
- `src/components/__tests__/SubmitGameDialog.test.tsx` - test CSV import integration

**E2E Tests:**

- `tests/e2e/csv-import.spec.ts`:
  - Login → open Submit Game
  - Click "Import from CSV"
  - Upload valid CSV file
  - Verify preview matches expected data
  - Click "Import"
  - Verify players populated in form
  - Submit game, verify save works

- `tests/e2e/player-name-combobox.spec.ts`:
  - Open Submit Game
  - Click player name field
  - Type "The" → verify "TheSeccol" appears in dropdown
  - Select "TheSeccol"
  - Verify name is populated
  - Try entering new name not in list → verify accepted

- `tests/e2e/mobile-responsive.spec.ts`:
  - Set viewport to mobile (375px width)
  - Open Submit Game dialog
  - Verify no horizontal scrolling
  - Verify all fields visible and usable on mobile
  - Fill form completely → verify submit works

### 9. Documentation Updates

- Update `README.md` - mention CSV import feature
- Add CSV format example in `README.md`
- Update `TESTING.md` - document CSV import test data

## Technical Decisions

**Why Autocomplete for Names:**

- ✅ Quick selection from common players
- ✅ Still allows new names (not restricted)
- ✅ Better UX than plain text input
- ✅ Matches corp Autocomplete pattern already in code

**Why CSV Import:**

- ✅ Bulk entry for multiple players (faster than form filling)
- ✅ Supports data from external sources
- ✅ User validates before submit (safe)
- ⚠️ Ranks auto-calculated (user must understand this)

**Empty-to-Zero Pattern:**

- ✅ Matches typical spreadsheet behavior
- ✅ Allows quick data entry (skip optional zero fields)
- ⚠️ Requires clear UI messaging in helpers

**Responsive Grid:**

- ✅ MUI Grid breakpoints: `xs`, `sm`, `md` for mobile-first
- ✅ Avoid fixed widths that cause overflow
- ✅ Test on actual mobile devices (375px, 768px, etc.)

## Acceptance Criteria

- [ ] Player name field is Autocomplete with predefined options shown
- [ ] Can select from predefined players or enter new name
- [ ] Empty numeric fields (Awards, Greeneries, etc.) default to `0`
- [ ] Can explicitly clear numeric fields without validation error
- [ ] Form displays without horizontal scroll on mobile (375px viewport)
- [ ] All form fields visible and usable on mobile
- [ ] "Import from CSV" button appears next to "Add player"
- [ ] CSV import dialog shows file upload and preview
- [ ] Importing valid CSV populates player form correctly
- [ ] Invalid CSV shows parsing errors with line numbers
- [ ] Unit tests pass for all utilities and components
- [ ] E2E tests verify CSV import, name combobox, mobile layout
- [ ] No console errors or warnings
- [ ] Documentation updated with CSV format and examples

## Files to Create

- `src/utils/playerNames.ts` - predefined player list
- `src/utils/csvImporter.ts` - CSV parsing and validation
- `src/components/CSVImportDialog.tsx` - CSV import UI
- `src/utils/__tests__/playerNames.test.ts`
- `src/utils/__tests__/csvImporter.test.ts`
- `src/components/__tests__/CSVImportDialog.test.tsx`
- `tests/e2e/csv-import.spec.ts`
- `tests/e2e/player-name-combobox.spec.ts`
- `tests/e2e/mobile-responsive.spec.ts`

## Files to Modify

- `src/components/PlayerForm.tsx` - name autocomplete, numeric field logic, responsive grid
- `src/components/SubmitGameDialog.tsx` - add CSV import button and dialog
- `README.md` - document CSV format and feature
- `TESTING.md` - add CSV import test instructions

## TDD Workflow

1. **Tester Agent**: Write tests for `playerNames.ts` utility
2. **Coder/User**: Implement `playerNames.ts`
3. **Tester Agent**: Write tests for `csvImporter.ts` (parsing, validation)
4. **Coder/User**: Implement `csvImporter.ts`
5. **Tester Agent**: Write tests for PlayerForm name field changes
6. **Coder/User**: Update PlayerForm (Autocomplete, numeric field handling, responsive grid)
7. **Tester Agent**: Write tests for `CSVImportDialog` component
8. **Coder/User**: Implement `CSVImportDialog`
9. **Tester Agent**: Write tests for SubmitGameDialog CSV integration
10. **Coder/User**: Update SubmitGameDialog with CSV import button
11. **Tester Agent**: Write E2E tests (CSV import, name combobox, mobile)
12. **Coder/User**: Verify all tests pass, update documentation

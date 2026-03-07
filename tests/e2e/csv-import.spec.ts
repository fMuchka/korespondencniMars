import { test, expect } from '../setup';

const sampleCSV = `Player,TerraformingRating,Awards,Milestones,Greenery,City,VictoryPoints,Total
Ajvo,55,9,5,3,5,4,81
TheSeccol,33,12,5,3,7,14,74
petman13,42,2,5,5,5,11,70`;

test.describe('CSV import flow', () => {
  test('imports players from CSV and populates form', async ({ page }) => {
    await page.getByRole('button', { name: /submit game/i }).click();

    await page.getByRole('button', { name: /import from csv/i }).click();

    const importDialog = page.getByRole('dialog', { name: /import players from csv/i });

    const fileChooser = page.getByTestId('csv-file-input');
    await fileChooser.setInputFiles({
      name: 'players.csv',
      mimeType: 'text/csv',
      buffer: Buffer.from(sampleCSV),
    });

    await expect(importDialog.getByText('Ajvo').first()).toBeVisible();
    await expect(importDialog.getByText('TheSeccol').first()).toBeVisible();

    await page.getByRole('button', { name: /^import$/i }).click();

    // Wait for CSV dialog to close and player forms to appear
    await page.locator('[data-testid^="player-form-"]').first().waitFor({ state: 'visible' });

    const playerForms = page.locator('[data-testid^="player-form-"]');
    await expect(playerForms).toHaveCount(3);
    await expect(playerForms.nth(0).getByLabel(/name/i)).toHaveValue('Ajvo');
    await expect(playerForms.nth(1).getByLabel(/name/i)).toHaveValue('TheSeccol');
    await expect(playerForms.nth(2).getByLabel(/name/i)).toHaveValue('petman13');

    // Fill corporations directly to avoid depending on option list rendering.
    await playerForms
      .nth(0)
      .getByLabel(/corporation/i)
      .fill('Tharsis');
    await playerForms
      .nth(1)
      .getByLabel(/corporation/i)
      .fill('Ecoline');
    await playerForms
      .nth(2)
      .getByLabel(/corporation/i)
      .fill('Helion');

    // Main submit dialog remains available with imported data populated.
    await expect(page.getByRole('button', { name: /^save$/i })).toBeVisible();
  });
});

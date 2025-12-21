import { test, expect } from '../setup';

const sampleCSV = `Player,TerraformingRating,Awards,Milestones,Greenery,City,VictoryPoints,Total
Ajvo,55,9,5,3,5,4,81
TheSeccol,33,12,5,3,7,14,74
petman13,42,2,5,5,5,11,70`;

test.describe('CSV import flow', () => {
  test('imports players from CSV and populates form', async ({ page }) => {
    await page.getByRole('button', { name: /submit game/i }).click();

    await page.getByRole('button', { name: /import from csv/i }).click();

    const fileChooser = page.getByLabel(/csv/i);
    await fileChooser.setInputFiles({
      name: 'players.csv',
      mimeType: 'text/csv',
      buffer: Buffer.from(sampleCSV),
    });

    await expect(page.getByText('Ajvo')).toBeVisible();
    await expect(page.getByText('TheSeccol')).toBeVisible();

    await page.getByRole('button', { name: /^import$/i }).click();

    const playerForms = page.locator('[data-testid^="player-form-"]');
    await expect(playerForms).toHaveCount(3);
    await expect(playerForms.nth(0).getByLabel(/name/i)).toHaveValue('Ajvo');
    await expect(playerForms.nth(1).getByLabel(/name/i)).toHaveValue('TheSeccol');
    await expect(playerForms.nth(2).getByLabel(/name/i)).toHaveValue('petman13');

    await page.getByRole('button', { name: /^save$/i }).click();
  });
});

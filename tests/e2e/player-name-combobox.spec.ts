import { test, expect } from '../setup';

test.describe('Player name combobox', () => {
  test('shows suggestions and accepts free text', async ({ page }) => {
    await page.getByRole('button', { name: /submit game/i }).click();

    const nameInput = page.getByLabel(/name/i).first();
    await nameInput.click();
    await nameInput.fill('The');

    await expect(page.getByRole('option', { name: /theseccol/i })).toBeVisible();
    await page.getByRole('option', { name: /theseccol/i }).click();

    await expect(nameInput).toHaveValue('TheSeccol');

    await nameInput.fill('New Challenger');
    await nameInput.press('Tab');

    await expect(nameInput).toHaveValue('New Challenger');
  });
});

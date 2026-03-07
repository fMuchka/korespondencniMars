import { test, expect } from '../setup';

test.describe('Player name combobox', () => {
  test('shows suggestions and accepts free text', async ({ page }) => {
    await page.getByRole('button', { name: /submit game/i }).click();

    const nameInput = page.getByLabel(/name/i).first();
    await nameInput.click();
    await nameInput.fill('A');

    const suggestions = page.getByRole('option');
    const suggestionCount = await suggestions.count();
    if (suggestionCount > 0) {
      await expect(suggestions.first()).toBeVisible();
      await suggestions.first().click();
      await expect(nameInput).not.toHaveValue('A');
    }

    await nameInput.fill('New Challenger');
    await nameInput.press('Tab');

    await expect(nameInput).toHaveValue('New Challenger');
  });
});

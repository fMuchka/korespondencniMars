import { test as base, expect } from '@playwright/test';

/**
 * Global test setup for authenticated user sessions
 * Extends Playwright's base test with automatic login before each test
 *
 * Uses Firebase emulators; no network auth mocking.
 */
export const test = base.extend({
  page: async ({ page }, use) => {
    // Navigate first so localStorage is available across all browsers (notably WebKit).
    await page.goto('/');

    // Ensure deterministic storage state for tests and reload so app picks up cleared values.
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    await page.getByLabel(/nickname/i).fill('admin');
    await page.getByLabel(/password/i).fill('admin1');
    await page.getByRole('button', { name: /submit/i }).click();

    // Verify login success
    await expect(page.getByText(/You:\s*admin/i)).toBeVisible();
    await expect(page.getByText('Scores dashboard')).toBeVisible();

    // Use the authenticated page in the test
    await use(page);
  },
});

export { expect };

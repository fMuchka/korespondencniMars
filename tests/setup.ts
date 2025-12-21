import { test as base, expect } from '@playwright/test';

/**
 * Global test setup for authenticated user sessions
 * Extends Playwright's base test with automatic login before each test
 *
 * Uses mocked Firebase Auth (no emulator required)
 * All Firebase authentication requests are intercepted and mocked at the network level
 */
export const test = base.extend({
  page: async ({ page }, use) => {
    // Mock Firebase Auth API at the network level
    // This intercepts ALL requests to Firebase Auth endpoints, both emulator and real

    // Mock signInWithPassword requests
    await page.route(/.*accounts:signInWithPassword.*/, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          kind: 'identitytoolkit#VerifyPasswordResponse',
          localId: 'test-user-id',
          email: 'testuser@mars.local',
          displayName: 'TestUser',
          idToken: 'fake-id-token-12345',
          registered: true,
          refreshToken: 'fake-refresh-token-67890',
          expiresIn: '3600',
        }),
      });
    });

    // Mock getAccountInfo requests
    await page.route(/.*accounts:lookup.*/, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          kind: 'identitytoolkit#GetAccountInfoResponse',
          users: [
            {
              localId: 'test-user-id',
              email: 'testuser@mars.local',
              emailVerified: false,
              validSince: '1234567890',
            },
          ],
        }),
      });
    });

    // Navigate and login
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());

    await page.getByLabel(/nickname/i).fill('TestUser');
    await page.getByLabel(/password/i).fill('password123');
    await page.getByRole('button', { name: /submit/i }).click();

    // Verify login success
    await expect(page.getByText('You: TestUser')).toBeVisible();
    await expect(page.getByText('Scores dashboard')).toBeVisible();

    // Use the authenticated page in the test
    await use(page);
  },
});

export { expect };

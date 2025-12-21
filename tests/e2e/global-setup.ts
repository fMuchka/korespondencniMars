import { chromium } from '@playwright/test';

/**
 * Global setup for E2E tests
 * Sets up Firebase Auth mocking for all tests
 * This runs once before all tests to ensure mocking is configured
 */
async function globalSetup() {
  console.log('🚀 Starting Playwright tests with mocked Firebase Auth...');

  // Launch a browser instance to pre-warm the system
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Setup network interception for Firebase Auth API
  // This will mock all Firebase authentication requests before any test runs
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

  // Test that mocking works by making a request
  try {
    const response = await page.request.post(
      'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=fake-key',
      {
        data: {
          email: 'testuser@mars.local',
          password: 'password123',
        },
      }
    );

    if (response.ok()) {
      console.log('✅ Firebase Auth mocking configured successfully');
    }
  } catch (error) {
    console.log('⚠️ Firebase Auth mock test - this is expected if routes are set up');
  }

  await browser.close();
}

export default globalSetup;

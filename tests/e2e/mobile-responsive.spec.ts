import { test, expect } from '../setup';

test.describe('Submit Game on mobile', () => {
  test.use({ viewport: { width: 375, height: 800 } });

  test('renders without horizontal scroll and fields stay usable', async ({ page }) => {
    await page.getByRole('button', { name: /submit game/i }).click();

    const hasHorizontalScroll = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth + 1;
    });
    expect(hasHorizontalScroll).toBeFalsy();

    const nameInput = page.getByLabel(/name/i).first();
    await nameInput.fill('MobileUser');
    await page
      .getByLabel(/corporation/i)
      .first()
      .click();
    await page
      .getByRole('option', { name: /ecoline/i })
      .first()
      .click();
    await page
      .getByLabel(/terraforming rating/i)
      .first()
      .fill('20');

    await expect(page.getByLabel(/name/i).first()).toHaveValue('MobileUser');
  });
});

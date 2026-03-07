import { test, expect } from '../setup';

test.describe('Scores Display', () => {
  test('should display visual components', async ({ page }) => {
    // Check for dashboard sections
    await expect(page.getByText('Scores dashboard')).toBeVisible();

    // Check for charts containers
    await expect(page.getByText('Win split — players')).toBeVisible();
    await expect(page.getByText('Win split — corporations')).toBeVisible();
    await expect(page.getByText('Player Placements')).toBeVisible();

    // Header row is rendered as cells by current MUI markup across browsers.
    await expect(page.getByRole('row', { name: /game player corp total rank/i })).toBeVisible();
  });
});

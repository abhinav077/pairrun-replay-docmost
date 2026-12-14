// Full-text search from the search dialog: "lighthouse" is in 15 page titles
// and in the text of about 30 pages.
import { expect, test } from '@playwright/test';

test('search', async ({ page }) => {
  await test.step('open space', async () => {
    await page.goto('/s/engineering');
    await expect(page.getByRole('treeitem', { name: 'Runbooks', exact: true })).toBeVisible();
  });
  await test.step('search lighthouse', async () => {
    await page.getByRole('button', { name: /^Search/ }).filter({ visible: true }).first().click();
    const box = page.getByPlaceholder('Search...');
    await expect(box).toBeVisible();
    await box.fill('lighthouse');
    await expect(page.getByRole('dialog').getByText(/^Lighthouse note \d+$/).first()).toBeVisible();
  });
});

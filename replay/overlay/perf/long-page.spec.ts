// A long page (40 sections of text, lists, code and tables), loaded directly.
import { expect, test } from '@playwright/test';

test('long-page', async ({ page }) => {
  let href = '';
  await test.step('open space', async () => {
    await page.goto('/s/handbook');
    const item = page.getByRole('treeitem', { name: 'Long page', exact: true });
    await expect(item).toBeVisible();
    href = (await item.getAttribute('href')) ?? '';
    expect(href).toMatch(/^\/s\/handbook\/p\//);
  });
  await test.step('open long page', async () => {
    await page.goto(href);
    await expect(page.getByRole('heading', { name: 'Section 1', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Section 40', exact: true })).toBeAttached();
  });
});

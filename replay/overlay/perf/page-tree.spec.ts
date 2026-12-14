// The sidebar page tree: expand a page with 60 children, then a nested one.
import { expect, test } from '@playwright/test';

test('page-tree', async ({ page }) => {
  const item = (name: string) => page.getByRole('treeitem', { name, exact: true });
  await test.step('open space', async () => {
    await page.goto('/s/handbook');
    await expect(item('Guides')).toBeVisible();
  });
  await test.step('expand Guides', async () => {
    await item('Guides').getByRole('button', { name: 'Expand' }).click();
    await expect(item('Guide 1')).toBeVisible();
  });
  await test.step('expand Guide 1', async () => {
    await item('Guide 1').getByRole('button', { name: 'Expand' }).click();
    await expect(item('Guide 1.5')).toBeVisible();
  });
});

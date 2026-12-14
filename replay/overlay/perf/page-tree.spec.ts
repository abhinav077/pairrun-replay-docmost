// The sidebar page tree: expand a page with 60 children, then a nested one.
// The Expand buttons sit inside each row's link, and the rows move while the
// tree loads, so a mouse click can land on the link and open the page instead;
// the buttons get their click event directly.
import { expect, test } from '@playwright/test';

test('page-tree', async ({ page }) => {
  const item = (name: string) => page.getByRole('treeitem', { name, exact: true });
  await test.step('open space', async () => {
    await page.goto('/s/handbook');
    await expect(item('Guides')).toBeVisible();
  });
  await test.step('expand Guides', async () => {
    await item('Guides').getByRole('button', { name: 'Expand' }).dispatchEvent('click');
    await expect(item('Guide 1')).toBeVisible();
  });
  await test.step('expand Guide 1', async () => {
    await item('Guide 1').getByRole('button', { name: 'Expand' }).dispatchEvent('click');
    await expect(item('Guide 1.5')).toBeVisible();
  });
});

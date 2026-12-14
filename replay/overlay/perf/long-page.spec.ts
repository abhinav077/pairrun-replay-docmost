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
    // docmost adds a link to each heading, so match the heading's text, not its exact name.
    const editor = page.locator('.ProseMirror').first();
    await expect(editor.locator('h2').filter({ hasText: 'Section 2' }).first()).toBeVisible();
    await expect(editor.locator('h2').filter({ hasText: 'Section 40' })).toBeAttached();
  });
});

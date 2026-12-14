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
    try {
      await expect(editor.locator('h2').filter({ hasText: 'Section 2' }).first()).toBeVisible();
    } catch (error) {
      const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 600);
      const html = (await page.locator('.ProseMirror').first().innerHTML().catch(() => 'none')).slice(0, 600);
      throw new Error(`DIAG url=${page.url()} body=${text} pm=${html}`);
    }
    await expect(editor.locator('h2').filter({ hasText: 'Section 40' })).toBeAttached();
  });
});

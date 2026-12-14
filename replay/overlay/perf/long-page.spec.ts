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
    // The title is its own editor; the body's headings are h2s in the other one.
    // docmost adds a link to each heading, so match the text, not the exact name.
    const heading = (text: string) => page.locator('.ProseMirror h2').filter({ hasText: text });
    await expect(heading('Section 1').first()).toBeVisible();
    await expect(heading('Section 40')).toBeAttached();
  });
});

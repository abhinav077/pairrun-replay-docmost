// Logs in once per side (pairrun's auth.setup) with the admin perf/seed.mjs
// created, through docmost's login API (it sets the authToken cookie).
import { expect, test as setup } from '@playwright/test';

setup('log in', async ({ page }) => {
  const res = await page.context().request.post('/api/auth/login', {
    data: { email: 'admin@pairrun.test', password: 'pairrun-replay-test' },
  });
  expect(res.status()).toBe(200);
  await page.goto('/s/handbook');
  await expect(page.getByRole('treeitem', { name: 'Long page', exact: true })).toBeVisible();
});

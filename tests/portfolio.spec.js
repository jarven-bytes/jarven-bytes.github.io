import { expect, test } from '@playwright/test';

test('home page presents the portfolio overview', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Jiawen Lei/i);
  await expect(page.getByRole('heading', { name: /data, made useful/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /experience/i })).toBeVisible();
});

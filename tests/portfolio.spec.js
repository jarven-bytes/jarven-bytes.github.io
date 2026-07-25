import { expect, test } from '@playwright/test';

test('home page presents the portfolio overview', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Jiawen Lei/i);
  await expect(page.getByRole('heading', { name: /data, made useful/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /experience/i })).toBeVisible();
});

test('overview exposes all five portfolio routes', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Personal Profile' })).toHaveAttribute('href', '/about/');
  await expect(page.getByRole('link', { name: 'Experience' })).toHaveAttribute('href', '/experience/');
  await expect(page.getByRole('link', { name: 'Education' })).toHaveAttribute('href', '/education/');
  await expect(page.getByRole('link', { name: 'Credentials & Growth' })).toHaveAttribute('href', '/credentials/');
  await expect(page.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact/');
});

test('reduced motion disables animated traces', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.data-trace')).toHaveCSS('animation-name', 'none');
});

test('profile displays the supplied headshot and cross-industry positioning', async ({ page }) => {
  await page.goto('/about/');
  await expect(page.getByRole('img', { name: 'Jiawen Lei' })).toHaveAttribute('src', /jiawen-lei-headshot/);
  await expect(page.getByText(/healthcare.*cross-industry/i)).toBeVisible();
});

test('experience page includes measurable career impact', async ({ page }) => {
  await page.goto('/experience/');
  await expect(page.getByRole('heading', { name: 'BI Analyst' })).toBeVisible();
  await expect(page.getByText(/3 million records/i)).toBeVisible();
  await expect(page.getByText(/40%/)).toBeVisible();
  await expect(page.getByText(/1,000 downstream reports/i)).toBeVisible();
});

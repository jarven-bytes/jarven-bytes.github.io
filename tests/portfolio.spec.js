import { expect, test } from '@playwright/test';

const siteBase = '';

test('home page presents the portfolio overview', async ({ page }) => {
  await page.goto(`${siteBase}/`);
  await expect(page).toHaveTitle(/Jiawen Lei/i);
  await expect(page.getByRole('heading', { name: /data, made useful/i })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Experience' })).toBeVisible();
});

test('overview exposes all five portfolio routes', async ({ page }) => {
  await page.goto(`${siteBase}/`);
  await expect(page.getByRole('button', { name: 'Personal profile' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Experience' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Education' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Licenses & certifications' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Contact' })).toBeVisible();
});

test('portfolio tabs preserve the detailed visual layout and profile photo', async ({ page }) => {
  await page.goto(`${siteBase}/`);
  await page.getByRole('button', { name: 'Personal profile' }).click();
  await expect(page.locator('#about')).toHaveClass(/active/);
  await expect(page).toHaveURL(/#about$/);
  await expect(page.getByRole('img', { name: 'Jiawen Lei' })).toHaveAttribute('src', '/files/jiawen-lei-profile-portrait.png');
  await page.getByRole('button', { name: 'Back to overview' }).click();
  await expect(page.locator('#home')).toHaveClass(/active/);
  await expect(page).toHaveURL(/\/$/);
});

test('overview restores the cursor-responsive data field', async ({ page }) => {
  await page.goto(`${siteBase}/`);
  await expect(page.locator('.cursor-field')).toBeVisible();
  await expect(page.locator('.data-node')).toHaveCount(18);
  await expect(page.locator('#overview-title')).toHaveCSS('font-family', /Avenir Next/);
});

test('cursor field positions its indicator from its own bounds', async ({ page }) => {
  await page.goto(`${siteBase}/`);
  const routeArea = page.locator('.route-area');
  const cursorField = page.locator('.cursor-field');
  const routeBounds = await routeArea.boundingBox();
  const fieldBounds = await cursorField.boundingBox();
  expect(routeBounds).not.toBeNull();
  expect(fieldBounds).not.toBeNull();

  const x = routeBounds.x + routeBounds.width / 2;
  const y = routeBounds.y + routeBounds.height / 2;
  await page.mouse.move(x, y);

  const expectedX = ((x - fieldBounds.x) / fieldBounds.width) * 100;
  const expectedY = ((y - fieldBounds.y) / fieldBounds.height) * 100;
  const position = await cursorField.evaluate((field) => ({
    x: Number.parseFloat(field.style.getPropertyValue('--field-x')),
    y: Number.parseFloat(field.style.getPropertyValue('--field-y'))
  }));

  expect(position.x).toBeCloseTo(expectedX, 1);
  expect(position.y).toBeCloseTo(expectedY, 1);
});

test('reduced motion disables overview motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${siteBase}/`);
  await expect(page.locator('.route-list')).toHaveCSS('transition-duration', '0s');
});

test('hash URLs open the requested portfolio panel', async ({ page }) => {
  await page.goto(`${siteBase}/#experience`);
  await expect(page.locator('#experience')).toHaveClass(/active/);
  await expect(page.getByRole('heading', { name: /work that moves data forward/i })).toBeFocused();
});

test('experience includes an illustrative reporting workflow', async ({ page }) => {
  await page.goto(`${siteBase}/#experience`);
  await expect(page.getByRole('heading', { name: /reporting workflow/i })).toBeVisible();
  await expect(page.getByText(/illustrative view/i)).toBeVisible();
  await expect(page.locator('.entry').first()).toHaveClass(/staged/);
  await expect(page.locator('.workflow-step').first()).toHaveClass(/staged/);
});

test('the portfolio provides a keyboard skip link and social metadata', async ({ page }) => {
  await page.goto(`${siteBase}/`);
  await expect(page.getByRole('link', { name: 'Skip to portfolio content' })).toBeVisible();
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /jiawen-lei-headshot/);
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/favicon.svg');
});

test('profile displays the supplied headshot and cross-industry positioning', async ({ page }) => {
  await page.goto(`${siteBase}/about/`);
  await expect(page.getByRole('img', { name: 'Jiawen Lei' })).toHaveAttribute('src', /jiawen-lei-headshot/);
  await expect(page.getByRole('img', { name: 'Jiawen Lei' })).toHaveAttribute('width', '856');
  await expect(page.getByRole('img', { name: 'Jiawen Lei' })).toHaveAttribute('height', '1200');
  await expect(page.getByText(/healthcare.*cross-industry/i)).toBeVisible();
});

test('experience page includes measurable career impact', async ({ page }) => {
  await page.goto(`${siteBase}/experience/`);
  await expect(page.getByRole('heading', { name: 'BI Analyst' })).toBeVisible();
  await expect(page.getByText(/3 million records/i)).toBeVisible();
  await expect(page.getByText(/40%/)).toBeVisible();
  await expect(page.getByText(/1,000 downstream reports/i)).toBeVisible();
});

test('education presents the corrected MS graduation year', async ({ page }) => {
  await page.goto(`${siteBase}/education/`);
  await expect(page.getByText('McDaniel College / 2025')).toBeVisible();
  await expect(page.getByText('University of Maryland at College Park / 2020')).toBeVisible();
});

test('credential titles link to their Oracle badge pages', async ({ page }) => {
  await page.goto(`${siteBase}/credentials/`);
  await expect(page.getByRole('link', { name: /MySQL 8.0 Database Developer/i })).toHaveAttribute('href', /F24D8200AF6C052D428D11E18FE1423ABADAD8794AFE595581607A8676061701/);
  await expect(page.getByRole('link', { name: /MySQL Implementation/i })).toHaveAttribute('href', /D369014F8FCE097E74C3E4BBAAD1CAEE30994E36CD1340667E6DFC386FC84B04/);
});

test('credential links retain the credentials heading treatment', async ({ page }) => {
  await page.goto(`${siteBase}/#certifications`);
  const credential = page.getByRole('link', { name: /MySQL 8.0 Database Developer/i });
  await expect(credential).toHaveCSS('color', 'rgb(25, 33, 28)');
  await expect(credential).toHaveCSS('text-decoration-line', 'none');
});

test('contact provides email, LinkedIn, and resume download actions', async ({ page }) => {
  await page.goto(`${siteBase}/#contact`);
  await expect(page.getByRole('link', { name: 'Email Jiawen Lei' })).toHaveAttribute('href', 'mailto:jarven.lei@gmail.com');
  await expect(page.getByRole('link', { name: 'View Jiawen Lei on LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/jarven-lei-81b53223b/');
  await expect(page.getByRole('link', { name: 'Download resume' })).toHaveAttribute('href', '/files/Jiawen_Lei_Data_BI_Resume.pdf');
  await expect(page.getByRole('link', { name: 'Download resume' })).toHaveAttribute('download', 'Jiawen_Lei_Data_BI_Resume.pdf');
});

test('experience page is readable on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${siteBase}/experience/`);
  await expect(page.getByRole('heading', { name: 'BI Developer' })).toBeVisible();
  await expect(page.locator('body')).not.toHaveCSS('overflow-x', 'scroll');
});

test('all pages include a unique title and description', async ({ page }) => {
  const routes = ['/', '/about/', '/experience/', '/education/', '/credentials/', '/contact/'].map((route) => `${siteBase}${route}`);
  const titles = [];

  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator('meta[name="description"]')).toHaveCount(1);
    const title = await page.title();
    expect(title).toMatch(/Jiawen Lei/);
    titles.push(title);
  }

  expect(new Set(titles).size).toBe(routes.length);
});

test('404 page directs visitors back to the portfolio overview', async ({ page }) => {
  await page.goto(`${siteBase}/404.html`);
  await expect(page.getByRole('heading', { name: /page not found/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /back to portfolio/i })).toHaveAttribute('href', `${siteBase}/`);
});

test('overview visibly positions Jiawen as a Data & BI Professional', async ({ page }) => {
  await page.goto(`${siteBase}/`);
  await expect(page.getByText(/Jiawen Lei \/ Data & BI Professional/)).toBeVisible();
});

# Data & BI Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and publish Jiawen Lei's responsive multi-page Data & BI portfolio at `https://leiwen1994.github.io`.

**Architecture:** Use Vite to produce a static multi-page site: a concise animated overview at the root and focused HTML pages for profile, experience, education, credentials, and contact. Shared CSS and JavaScript provide a consistent editorial visual system, accessible navigation, reduced-motion support, and small interactions; GitHub Actions deploys the `dist` directory to GitHub Pages.

**Tech Stack:** Vite, semantic HTML, CSS, vanilla JavaScript, Lucide icons, Playwright, GitHub Actions.

## Global Constraints

- Publish to repository `leiwen1994/leiwen1994.github.io` and the root GitHub Pages URL `https://leiwen1994.github.io`.
- Use `Data & BI Professional` as the primary role label.
- Keep the landing page an overview only; detailed content belongs on dedicated pages.
- Use the supplied professional photo only on the Personal Profile page.
- Do not publish the user's phone number or a resume download on the Contact page.
- Contact actions must be an accessible `mailto:jarven.lei@gmail.com` icon and a LinkedIn icon for `https://www.linkedin.com/in/jarven-lei-81b53223b/`.
- Credential titles must link to the two supplied Oracle badge URLs in the specified order and open in a new tab safely.
- Respect `prefers-reduced-motion`; every route and control must remain usable with a keyboard.
- Use deep green and coral accents on a light neutral background; avoid gradients, decorative cards, and dashboard-template styling.
- Do not claim unverified coursework, academic projects, honors, or future certifications.

---

### Task 1: Create Static-Site Tooling And Verification Harness

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `playwright.config.js`
- Create: `tests/portfolio.spec.js`
- Create: `.gitignore`

**Interfaces:**
- Consumes: Node.js 20+ and pnpm.
- Produces: `pnpm dev`, `pnpm build`, and `pnpm test` commands; a Playwright server at `http://127.0.0.1:4173` for acceptance tests.

- [ ] **Step 1: Write the failing route smoke test**

```js
import { expect, test } from '@playwright/test';

test('home page presents the portfolio overview', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Jiawen Lei/i);
  await expect(page.getByRole('heading', { name: /data, made useful/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /experience/i })).toBeVisible();
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm test -- --grep "home page presents"`

Expected: FAIL because `package.json`, the Vite server, and the home page do not exist.

- [ ] **Step 3: Add the minimum Vite and Playwright configuration**

```json
{
  "packageManager": "pnpm@10.14.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview --host 127.0.0.1",
    "test": "playwright test"
  },
  "devDependencies": {
    "@playwright/test": "^1.55.0",
    "vite": "^7.1.0"
  },
  "dependencies": {
    "lucide": "^0.468.0"
  }
}
```

```js
// playwright.config.js
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://127.0.0.1:4173' },
  webServer: { command: 'pnpm dev --host 127.0.0.1 --port 4173', port: 4173 }
});
```

```js
// vite.config.js
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        about: resolve(root, 'about/index.html'),
        experience: resolve(root, 'experience/index.html'),
        education: resolve(root, 'education/index.html'),
        credentials: resolve(root, 'credentials/index.html'),
        contact: resolve(root, 'contact/index.html')
      }
    }
  }
});
```

Add `.gitignore` entries for `node_modules/`, `dist/`, `playwright-report/`, `test-results/`, and `.superpowers/`.

- [ ] **Step 4: Run the route smoke test again**

Run: `pnpm install && pnpm test -- --grep "home page presents"`

Expected: FAIL because the root `index.html` has not yet been created.

- [ ] **Step 5: Commit the tooling foundation**

```bash
git add package.json pnpm-lock.yaml vite.config.js playwright.config.js tests/portfolio.spec.js .gitignore
git commit -m "chore: add static site tooling"
```

### Task 2: Build The Shared Shell, Navigation, And Motion System

**Files:**
- Create: `src/styles/site.css`
- Create: `src/scripts/site.js`
- Create: `src/scripts/icons.js`
- Create: `index.html`
- Create: `public/images/jiawen-lei-headshot.jpg`
- Modify: `tests/portfolio.spec.js`

**Interfaces:**
- Consumes: Vite, the Lucide package, and the supplied headshot image.
- Produces: `initSite()` from `src/scripts/site.js`, `renderIcons()` from `src/scripts/icons.js`, a `.site-nav` element shared by all pages, and CSS classes `page-enter`, `data-trace`, and `route-link`.

- [ ] **Step 1: Write failing tests for accessible navigation and reduced motion**

```js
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
```

- [ ] **Step 2: Run the navigation tests to verify they fail**

Run: `pnpm test -- --grep "overview exposes|reduced motion"`

Expected: FAIL because the route links and motion CSS are absent.

- [ ] **Step 3: Implement the shared shell and global styles**

Create `site.css` with CSS custom properties for `--ink`, `--paper`, `--green`, `--coral`, and `--line`; responsive typography; visible `:focus-visible` outlines; and this motion safeguard:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }

  .data-trace { animation-name: none; }
}
```

Create `icons.js` using the Lucide `createIcons`, `Mail`, and `Linkedin` exports. `renderIcons()` must replace elements carrying `data-lucide` after page load. Create `site.js` with an `initSite()` function that adds `page-enter` to `<main>` and calls `renderIcons()` once the DOM is ready.

Build `index.html` as the overview-only landing page: name, primary label, animated trace elements, route links, and no portrait or detailed resume content. Import `site.css` and `site.js` using Vite module script paths.

- [ ] **Step 4: Run shared-shell tests**

Run: `pnpm test -- --grep "home page presents|overview exposes|reduced motion"`

Expected: PASS.

- [ ] **Step 5: Commit the shared experience**

```bash
git add index.html src/styles/site.css src/scripts/site.js src/scripts/icons.js public/images/jiawen-lei-headshot.jpg tests/portfolio.spec.js
git commit -m "feat: add portfolio overview and motion system"
```

### Task 3: Build The Personal Profile And Detailed Experience Pages

**Files:**
- Create: `about/index.html`
- Create: `experience/index.html`
- Modify: `tests/portfolio.spec.js`

**Interfaces:**
- Consumes: shared navigation markup, `site.css`, `initSite()`, and `/images/jiawen-lei-headshot.jpg`.
- Produces: direct GitHub Pages routes `/about/` and `/experience/`.

- [ ] **Step 1: Write failing profile and experience-content tests**

```js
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
```

- [ ] **Step 2: Run the content tests to verify they fail**

Run: `pnpm test -- --grep "profile displays|experience page includes"`

Expected: FAIL because the two page routes do not exist.

- [ ] **Step 3: Implement profile and experience content**

Create the profile page with the headshot, Falls Church location, role focus, tool set, and a concise statement that healthcare is the strongest domain while skills transfer across industries.

Create the experience page with semantic `<article>` entries for:

```text
BI Analyst — Health Plan of San Joaquin / Mountain Valley Health Plan — 2025–2026
BI Developer — KHS Health Care — 2022–2025
Database Engineer — Microsoft — 2022
```

Use the resume-grounded accomplishments from the approved spec: 3M+ claim records, DHCS/CMS reporting integrity, 13% less manual processing, Power BI/SSRS dashboards, SSIS workflows, dimensional modeling, 1,000+ downstream reports, 40% faster query execution, DAX/RLS, legacy CRM profiling, database security, and SQL testing frameworks.

- [ ] **Step 4: Run profile and experience tests**

Run: `pnpm test -- --grep "profile displays|experience page includes"`

Expected: PASS.

- [ ] **Step 5: Commit profile and experience pages**

```bash
git add about/index.html experience/index.html tests/portfolio.spec.js
git commit -m "feat: add profile and experience pages"
```

### Task 4: Build Education And Credentials & Growth Pages

**Files:**
- Create: `education/index.html`
- Create: `credentials/index.html`
- Modify: `tests/portfolio.spec.js`

**Interfaces:**
- Consumes: shared navigation and shared styles.
- Produces: direct routes `/education/` and `/credentials/` with externally linked credentials.

- [ ] **Step 1: Write failing education and certification tests**

```js
test('education presents the corrected MS graduation year', async ({ page }) => {
  await page.goto('/education/');
  await expect(page.getByText('McDaniel College / 2025')).toBeVisible();
  await expect(page.getByText('University of Maryland at College Park / 2020')).toBeVisible();
});

test('credential titles link to their Oracle badge pages', async ({ page }) => {
  await page.goto('/credentials/');
  await expect(page.getByRole('link', { name: /MySQL 8.0 Database Developer/i })).toHaveAttribute('href', /F24D8200AF6C052D428D11E18FE1423ABADAD8794AFE595581607A8676061701/);
  await expect(page.getByRole('link', { name: /MySQL Implementation/i })).toHaveAttribute('href', /D369014F8FCE097E74C3E4BBAAD1CAEE30994E36CD1340667E6DFC386FC84B04/);
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `pnpm test -- --grep "education presents|credential titles"`

Expected: FAIL because the two routes do not exist.

- [ ] **Step 3: Implement education and credentials content**

Create education entries for the MS in Data Analytics at McDaniel College (2025) and BS in Information Sciences at University of Maryland at College Park (2020). Describe their professional relevance as analytical reasoning, reporting design, information systems, database thinking, and technology problem solving; avoid listing unverified courses or projects.

Create a Credentials & Growth page headed `Always building.` Include the two current Oracle credentials as external links with `target="_blank"` and `rel="noreferrer"`, followed by a non-certification claim that the section grows as new credentials are earned.

- [ ] **Step 4: Run education and credentials tests**

Run: `pnpm test -- --grep "education presents|credential titles"`

Expected: PASS.

- [ ] **Step 5: Commit education and credentials pages**

```bash
git add education/index.html credentials/index.html tests/portfolio.spec.js
git commit -m "feat: add education and credentials pages"
```

### Task 5: Build The Contact Page And Validate Responsive Behavior

**Files:**
- Create: `contact/index.html`
- Modify: `src/styles/site.css`
- Modify: `tests/portfolio.spec.js`

**Interfaces:**
- Consumes: `renderIcons()` and shared navigation/style assets.
- Produces: `/contact/` with keyboard-accessible icon-only email and LinkedIn actions.

- [ ] **Step 1: Write failing contact and mobile-layout tests**

```js
test('contact provides only email and LinkedIn icon actions', async ({ page }) => {
  await page.goto('/contact/');
  await expect(page.getByRole('link', { name: 'Email Jiawen Lei' })).toHaveAttribute('href', 'mailto:jarven.lei@gmail.com');
  await expect(page.getByRole('link', { name: 'View Jiawen Lei on LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/jarven-lei-81b53223b/');
  await expect(page.getByText(/download resume/i)).toHaveCount(0);
});

test('experience page is readable on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/experience/');
  await expect(page.getByRole('heading', { name: 'BI Developer' })).toBeVisible();
  await expect(page.locator('body')).not.toHaveCSS('overflow-x', 'scroll');
});
```

- [ ] **Step 2: Run the contact and mobile tests to verify they fail**

Run: `pnpm test -- --grep "contact provides|experience page is readable"`

Expected: FAIL because the contact route does not exist.

- [ ] **Step 3: Implement contact controls and responsive rules**

Create accessible icon-only anchor controls with `aria-label` and `title` attributes. Use `data-lucide="mail"` and `data-lucide="linkedin"`, a `mailto:jarven.lei@gmail.com` action, and the supplied LinkedIn URL. Do not put a phone number, resume content, or resume-download action on this page.

Add a mobile breakpoint that stacks editorial grids, keeps text inside its containers, and preserves visible focus states. Keep icon buttons at a stable 44px by 44px minimum hit target.

- [ ] **Step 4: Run contact and mobile tests**

Run: `pnpm test -- --grep "contact provides|experience page is readable"`

Expected: PASS.

- [ ] **Step 5: Commit contact and responsive behavior**

```bash
git add contact/index.html src/styles/site.css tests/portfolio.spec.js
git commit -m "feat: add accessible contact page"
```

### Task 6: Add Deployment Workflow And Release Verification

**Files:**
- Create: `.github/workflows/deploy-pages.yml`
- Create: `404.html`
- Modify: `index.html`
- Modify: `tests/portfolio.spec.js`

**Interfaces:**
- Consumes: `pnpm build` and GitHub Pages deployment actions.
- Produces: a GitHub Actions workflow that deploys the Vite `dist` directory on pushes to `main`.

- [ ] **Step 1: Write failing build and metadata checks**

```js
test('all pages include a unique title and description', async ({ page }) => {
  for (const route of ['/', '/about/', '/experience/', '/education/', '/credentials/', '/contact/']) {
    await page.goto(route);
    await expect(page.locator('meta[name="description"]')).toHaveCount(1);
    expect(await page.title()).toMatch(/Jiawen Lei/);
  }
});
```

- [ ] **Step 2: Run the final checks to verify current gaps**

Run: `pnpm build && pnpm test -- --grep "all pages include"`

Expected: FAIL until every page includes a description and the 404 page is created.

- [ ] **Step 3: Implement metadata, 404 handling, and Pages deployment**

Add a unique `<title>`, description, canonical root-relative URL, Open Graph title, and Open Graph description to each page. Add `404.html` that links back to `/`.

Create `.github/workflows/deploy-pages.yml` with this deployment structure:

```yaml
name: Deploy GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm
          cache-dependency-path: pnpm-lock.yaml
      - run: corepack enable
      - run: pnpm install --frozen-lockfile
      - run: pnpm build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 4: Run the release verification suite**

Run: `pnpm build && pnpm test`

Expected: PASS with all routes, content, accessibility-facing links, reduced motion, mobile layout, and metadata checks green.

- [ ] **Step 5: Commit release and deployment configuration**

```bash
git add .github/workflows/deploy-pages.yml 404.html index.html about/index.html experience/index.html education/index.html credentials/index.html contact/index.html tests/portfolio.spec.js
git commit -m "feat: prepare portfolio for GitHub Pages"
```

### Task 7: Publish To The User's GitHub Pages Repository

**Files:**
- Modify: local Git remote configuration only.

**Interfaces:**
- Consumes: a clean `main` branch, a completed local build, passing Playwright tests, and authorization to push to `leiwen1994/leiwen1994.github.io`.
- Produces: a deployed site at `https://leiwen1994.github.io`.

- [ ] **Step 1: Verify the local release state**

Run: `git status --short && pnpm build && pnpm test`

Expected: no unexpected tracked changes, a successful build, and passing tests.

- [ ] **Step 2: Add and inspect the GitHub remote**

Run: `git remote add origin https://github.com/leiwen1994/leiwen1994.github.io.git && git remote -v`

Expected: `origin` points to the user's GitHub Pages repository for fetch and push.

- [ ] **Step 3: Push the main branch**

Run: `git push -u origin main`

Expected: GitHub accepts the push and starts the Pages deployment workflow.

- [ ] **Step 4: Verify the deployment**

Run: `gh run list --repo leiwen1994/leiwen1994.github.io --limit 1 && curl -I https://leiwen1994.github.io`

Expected: the Pages workflow succeeds and the published URL returns a successful HTTP response.

- [ ] **Step 5: Commit follow-up only if deployment configuration changed**

```bash
git add .github/workflows/deploy-pages.yml
git commit -m "fix: configure GitHub Pages deployment"
git push
```

## Plan Self-Review

### Spec coverage

- Multi-page overview, profile, experience, education, credentials, and contact requirements: Tasks 2-5.
- Headshot placement, detailed resume-grounded experience, corrected 2025 degree year, credential links, and email/LinkedIn actions: Tasks 3-5.
- Editorial visual direction, calm motion, keyboard access, and reduced motion: Task 2 and Task 5.
- Static GitHub Pages deployment and public URL verification: Tasks 6-7.

### Consistency

- Route names are consistent across navigation tests, pages, and deployment verification.
- `initSite()` and `renderIcons()` are defined in Task 2 before later pages consume them.
- Every credential and contact URL matches the approved design specification.

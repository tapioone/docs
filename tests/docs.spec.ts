import { expect, test } from '@playwright/test';
import { globSync, readFileSync } from 'node:fs';

const operations = globSync('api/**/*.api.mdx', { cwd: 'docs' }).sort();
if (operations.length === 0) {
  throw new Error('No OpenAPI operations found in docs/api');
}

// SWA CLI routes direct /api/* requests to Azure Functions, even on a static site.
operations.forEach(operation => {
  const route = operation.replace(/\.api\.mdx$/, '');
  test(`/${route} has a pre-rendered operation page`, () => {
    const html = readFileSync(`build/${route}/index.html`, 'utf8');
    expect(html).toContain('>Responses<');
  });
});

[
  {
    api: 'Global Discovery Service API',
    category: 'UserProfile',
    operation: 'Get User Profile',
    endpoint: '/api/userProfile/:email',
  },
  {
    api: 'Application API',
    category: 'ConsentSubject',
    operation: 'Gets Consent Subjects',
    endpoint: '/consentSubjects',
  },
].forEach(({ api, category, operation, endpoint }) => {
  test(`${api} links to an interactive operation`, async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
    await page.getByRole('link', { name: 'API Reference', exact: true }).click();
    const main = page.getByRole('main');
    await main.getByRole('link', { name: api, exact: true }).click();
    await expect(main.getByRole('heading', { name: api, level: 1 })).toBeVisible();
    await page.getByRole('link', { name: category, exact: true }).click();
    await page.getByRole('link', { name: operation, exact: true }).click();
    await expect(main.getByRole('heading', { name: operation, level: 1 })).toBeVisible();
    await expect(main.getByText('GET', { exact: true })).toBeVisible();
    await expect(main.getByRole('heading', { name: endpoint })).toBeVisible();
    await expect(main.getByRole('tab', { name: '200', selected: true })).toBeVisible();
    const unauthorized = main.getByRole('tab', { name: '401' });
    await unauthorized.click();
    await expect(unauthorized).toHaveAttribute('aria-selected', 'true');
  });
});

test('search opens a generated API result', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  await page.getByRole('textbox', { name: 'Search' }).fill('Get User Profile');
  await page.getByRole('option', { name: 'Get User Profile', exact: true }).click();
  await expect(page).toHaveURL(/\/api\/gds\/get-user-profile\b/);
  await expect(page.getByRole('heading', { level: 1, name: 'Get User Profile' })).toBeVisible();
});

test('readers can switch themes and keep their choice across reloads', async ({ page }) => {
  await page.goto('/');
  const root = page.locator('html');
  const toggle = page.getByRole('button', { name: /switch between dark and light mode/i });
  await expect(root).toHaveAttribute('data-theme', 'dark');
  const background = await root.evaluate(element => getComputedStyle(element).backgroundColor);
  await toggle.click();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await expect(root).not.toHaveCSS('background-color', background);
  await page.reload();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await toggle.click();
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await expect(root).toHaveCSS('background-color', background);
});

test('unknown paths return 404 and offer a way back to the guide', async ({ page }) => {
  const response = await page.goto('/missing/document');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page Not Found' })).toBeVisible();
  await page.getByRole('contentinfo').getByRole('link', { name: 'Docs' }).click();
  await expect(page.getByRole('heading', { name: 'tapio Guide' })).toBeVisible();
});

test('footer links to the live tapio legal notice', async ({ page, request }) => {
  await page.goto('/');
  const link = page.getByRole('contentinfo').getByRole('link', { name: /Legal Notice/ });
  await expect(link).toBeVisible();
  const url = 'https://www.tapio.one/en/imprint';
  await expect(link).toHaveAttribute('href', url);
  const notice = await request.get(url, { timeout: 10000 });
  await expect(notice).toBeOK();
  expect(await notice.text()).toMatch(/<title>[^<]*Legal Notice/i);
});

test('mobile navigation opens a guide that also loads directly', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Toggle navigation bar' }).click();
  await page.getByRole('link', { name: 'Manufacturer', exact: true }).click();
  const heading = page.getByRole('heading', { name: 'Create and manage machines on tapio' });
  await expect(heading).toBeVisible();
  const response = await page.reload();
  expect(response?.status()).toBe(200);
  await expect(heading).toBeVisible();
});

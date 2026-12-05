import { randomUUID } from 'node:crypto';
import { expect, test, type Page } from '@playwright/test';

async function signIn(page: Page, username: string, password: string) {
  await page.goto('/admin');
  await page.getByLabel('Username', { exact: true }).fill(username);
  await page.getByLabel('Password', { exact: true }).fill(password);
  const response = page.waitForResponse(
    response => new URL(response.url()).pathname === '/ui-api/auth/login'
      && response.request().method() === 'POST',
  );
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  return response;
}

test('TC-017 valid admin credentials open room management', async ({ page }) => {
  const username = process.env.DEMO_ADMIN_USERNAME;
  const password = process.env.DEMO_ADMIN_PASSWORD;
  test.skip(!username || !password, 'Configure DEMO_ADMIN_USERNAME and DEMO_ADMIN_PASSWORD locally.');

  const response = await signIn(page, username!, password!);
  expect(response.status()).toBe(200);
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Rooms', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Login', exact: true })).toHaveCount(0);
});

test('TC-008 invalid login explains the rejection', async ({ page }) => {
  const response = await signIn(page, `QA-${randomUUID()}`, randomUUID());
  expect(response.status()).toBe(401);
  await expect(page.getByRole('alert').filter({ hasText: 'Invalid credentials' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible();
});

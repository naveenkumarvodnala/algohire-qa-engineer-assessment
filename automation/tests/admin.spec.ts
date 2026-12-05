import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';
import { signIn } from '../pages/actions';
import { adminLocators } from '../pages/admin.locators';

test('TC-017 valid admin credentials open room management', async ({ page }) => {
  const username = process.env.DEMO_ADMIN_USERNAME;
  const password = process.env.DEMO_ADMIN_PASSWORD;
  test.skip(!username || !password, 'Configure DEMO_ADMIN_USERNAME and DEMO_ADMIN_PASSWORD locally.');

  const admin = adminLocators(page);
  const response = await signIn(page, username!, password!);
  expect(response.status()).toBe(200);
  await expect(admin.roomsLink).toBeVisible();
  await expect(admin.loginHeading).toHaveCount(0);
});

test('TC-008 invalid login explains the rejection', async ({ page }) => {
  const admin = adminLocators(page);
  const response = await signIn(page, `QA-${randomUUID()}`, randomUUID());
  expect(response.status()).toBe(401);
  await expect(admin.invalidCredentialsAlert).toBeVisible();
  await expect(admin.loginHeading).toBeVisible();
});

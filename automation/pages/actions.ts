import type { Page } from '@playwright/test';
import { adminLocators } from './admin.locators';
import { homeLocators } from './home.locators';

export async function signIn(page: Page, username: string, password: string) {
  await page.goto('/admin');
  const admin = adminLocators(page);
  await admin.username.fill(username);
  await admin.password.fill(password);

  const [response] = await Promise.all([
    page.waitForResponse(response =>
      new URL(response.url()).pathname === '/ui-api/auth/login'
      && response.request().method() === 'POST'),
    admin.loginButton.click(),
  ]);
  return response;
}

export async function checkAvailability(page: Page) {
  await page.goto('/');
  const home = homeLocators(page);

  const [response] = await Promise.all([
    page.waitForResponse(response => {
      const url = new URL(response.url());
      return response.request().method() === 'GET'
        && url.pathname === '/ui-api/room'
        && url.searchParams.has('checkin')
        && url.searchParams.has('checkout');
    }),
    home.availabilityButton.click(),
  ]);
  return response;
}

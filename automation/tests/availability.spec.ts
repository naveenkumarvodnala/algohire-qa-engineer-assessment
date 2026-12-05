import { expect, test } from '@playwright/test';
import { checkAvailability } from '../pages/actions';
import { homeLocators } from '../pages/home.locators';

test('TC-015 availability search sends a valid stay and shows results', async ({ page }) => {
  const home = homeLocators(page);
  const response = await checkAvailability(page);
  const dates = new URL(response.url()).searchParams;
  expect(dates.get('checkin')!).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect(dates.get('checkout')! > dates.get('checkin')!).toBe(true);
  expect(response.status()).toBe(200);
  const { rooms } = await response.json();
  expect(Array.isArray(rooms)).toBe(true);
  await expect(home.roomsHeading).toBeVisible();
  if (rooms.length > 0) {
    await expect(home.firstBookNowLink).toBeVisible();
  }
});

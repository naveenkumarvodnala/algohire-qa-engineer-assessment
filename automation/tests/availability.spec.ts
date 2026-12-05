import { expect, test } from '@playwright/test';

test('TC-015 availability search sends a valid stay and shows results', async ({ page }) => {
  await page.goto('/');
  const checkAvailability = page.getByRole('button', { name: 'Check Availability', exact: true });
  const responsePromise = page.waitForResponse((response) => {
    const url = new URL(response.url());
    return response.request().method() === 'GET' && url.pathname === '/ui-api/room'
      && url.searchParams.has('checkin') && url.searchParams.has('checkout');
  });
  await checkAvailability.click();
  const response = await responsePromise;
  const dates = new URL(response.url()).searchParams;
  expect(dates.get('checkin')!).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect(dates.get('checkout')! > dates.get('checkin')!).toBe(true);
  expect(response.status()).toBe(200);
  const { rooms } = await response.json();
  expect(Array.isArray(rooms)).toBe(true);
  await expect(page.getByRole('heading', { name: 'Our Rooms', exact: true })).toBeVisible();
  if (rooms.length > 0) {
    await expect(page.locator('#rooms').getByRole('link', { name: 'Book Now' }).first()).toBeVisible();
  }
});

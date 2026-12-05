import type { Page } from '@playwright/test';

export function homeLocators(page: Page) {
  return {
    availabilityButton: page.getByRole('button', { name: 'Check Availability', exact: true }),
    roomsHeading: page.getByRole('heading', { name: 'Our Rooms', exact: true }),
    firstBookNowLink: page.locator('#rooms').getByRole('link', { name: 'Book Now' }).first(),
  };
}

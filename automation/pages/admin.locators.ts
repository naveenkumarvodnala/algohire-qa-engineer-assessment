import type { Page } from '@playwright/test';

export function adminLocators(page: Page) {
  return {
    username: page.getByLabel('Username', { exact: true }),
    password: page.getByLabel('Password', { exact: true }),
    loginButton: page.getByRole('button', { name: 'Login', exact: true }),
    loginHeading: page.getByRole('heading', { name: 'Login', exact: true }),
    invalidCredentialsAlert: page.getByRole('alert').filter({ hasText: 'Invalid credentials' }),
    roomsLink: page.getByRole('navigation').getByRole('link', { name: 'Rooms', exact: true }),
  };
}

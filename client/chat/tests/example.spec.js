import { test, expect } from '@playwright/test';

test('user can login', async ({ page }) => {

  await page.goto('http://localhost:5173/login');

  await page.getByPlaceholder('you@example.com').fill('test@test.com');

  await page.getByPlaceholder('••••••••').fill('123456');

  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.waitForURL('**/');

  await expect(page).toHaveURL('/');
});
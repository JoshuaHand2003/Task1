import { test, expect } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:3000';

test('homepage loads correctly', async ({ page }) => {
  await page.goto(baseURL);

  await expect(page.getByRole('heading', { name: 'Home' })).toBeVisible();
});

test('homepage displays welcome message from Redis', async ({ page }) => {
  await page.goto(baseURL);

  await expect(page.getByRole('heading', { name: 'Welcome!' })).toBeVisible();
  await expect(page.getByText('Welcome to the app.')).toBeVisible();
});
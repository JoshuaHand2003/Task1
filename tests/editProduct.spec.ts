
import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:3000';

// Open Edit Product page and wait for products to load
async function openEditProductPage(page: Page) {
  await page.goto(`${baseURL}/editProduct`);

  await expect(
    page.getByText('Dell XPS 13', { exact: true })
  ).toBeVisible();
}

// Test 1: Check the Edit Product page loads
test('Edit Product page loads correctly', async ({ page }) => {
  await page.goto(`${baseURL}/editProduct`);

  await expect(page.getByRole('heading', { name: 'Edit Product' })).toBeVisible();

  await expect(page.getByPlaceholder('Product ID')).toBeVisible();
  await expect(page.getByPlaceholder('Brand')).toBeVisible();
  await expect(page.getByPlaceholder('Model')).toBeVisible();
  await expect(page.getByPlaceholder('Price')).toBeVisible();
  await expect(page.getByPlaceholder('Description')).toBeVisible();

  await expect(page.getByRole('button', { name: 'Update Laptop' })).toBeVisible();
});

// Test 2: Check that existing products are displayed
test('Existing laptops are displayed', async ({ page }) => {
  await openEditProductPage(page);

  await expect(page.getByRole('heading', { name: 'Existing laptops' })).toBeVisible();
  await expect(page.getByText('Dell XPS 13', { exact: true })).toBeVisible();
});

// Test 3: Check that empty fields are rejected
test('Edit Product form checks for empty fields', async ({ page }) => {
  await openEditProductPage(page);

  await page.getByRole('button', { name: 'Update Laptop' }).click();

  await expect(page.getByText('Please fill in all fields')).toBeVisible();
});

// Test 4: Check that an existing laptop can be updated
test('An existing laptop can be updated successfully', async ({ page }) => {
  await openEditProductPage(page);

  // Get the ID of the Dell XPS 13
  const laptopEntry = page
    .getByText('Dell XPS 13', { exact: true })
    .first()
    .locator('xpath=..');

  const productIdText = await laptopEntry.locator('p').nth(1).innerText();
  const productId = productIdText.replace('ID:', '').trim();

  // Enter the updated laptop details
  await page.getByPlaceholder('Product ID').fill(productId);
  await page.getByPlaceholder('Brand').fill('Dell');
  await page.getByPlaceholder('Model').fill('XPS 13');
  await page.getByPlaceholder('Price').fill('999');
  await page.getByPlaceholder('Description').fill('Updated by Playwright test');

  await page.getByRole('button', { name: 'Update Laptop' }).click();

  // Check that the update was successful
  await expect(page.getByText('Laptop updated successfully!')).toBeVisible();

  // Check that the updated information was saved in the database
  const response = await page.request.get(
    `${baseURL}/api/getOne?id=${productId}`
  );

  expect(response.ok()).toBeTruthy();

  const updatedProduct = await response.json();

  expect(updatedProduct.brand).toBe('Dell');
  expect(updatedProduct.model).toBe('XPS 13');
  expect(updatedProduct.price).toBe(999);
  expect(updatedProduct.description).toBe('Updated by Playwright test');
});

// WHAT THESE TESTS CHECK:
// - Checks that the Edit Product page and input fields appear.
// - Checks that existing laptops are displayed.
// - Checks that the form rejects empty submissions.
// - Checks that an existing laptop can be updated.
// - Checks that the updated information is saved in PocketBase.

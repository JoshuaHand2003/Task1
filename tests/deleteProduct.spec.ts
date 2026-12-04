
import { test, expect } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:3000';

// Test 1: Check the Delete Products page loads
test('Delete Products page loads correctly', async ({ page }) => {
  await page.goto(`${baseURL}/listAllProducts`);

  await expect(page.getByRole('heading', { name: 'Delete Products' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'All laptops' })).toBeVisible();
});

// Test 2: Check that existing laptops are displayed
test('Existing laptops are displayed with delete buttons', async ({ page }) => {
  await page.goto(`${baseURL}/listAllProducts`);

  const dell = page.getByRole('row').filter({ hasText: 'Dell XPS 13' });
  const lenovo = page.getByRole('row').filter({ hasText: 'Lenovo L14' });

  await expect(dell).toBeVisible();
  await expect(lenovo).toBeVisible();

  await expect(dell.getByRole('button', { name: 'Delete' })).toBeVisible();
  await expect(lenovo.getByRole('button', { name: 'Delete' })).toBeVisible();
});

// Test 3: Check that a product can be deleted successfully
test('A laptop can be deleted successfully', async ({ page }) => {

  // Create a temporary laptop for this test
  const model = `Delete Test ${Date.now()}`;

  const params = new URLSearchParams({
    brand: 'Playwright',
    model,
    price: '199',
    description: 'Temporary laptop for delete test',
  });

  const addResponse = await page.request.get(
    `${baseURL}/api/addProduct?${params}`
  );

  expect(addResponse.ok()).toBeTruthy();

  // Open the Delete Products page
  await page.goto(`${baseURL}/listAllProducts`);

  // Find the temporary laptop
  const productRow = page.getByRole('row').filter({ hasText: model });

  await expect(productRow).toBeVisible();

  // Delete the laptop
  await productRow.getByRole('button', { name: 'Delete' }).click();

  // Check that the laptop disappears from the page
  await expect(productRow).toHaveCount(0);

  // Check that the laptop has also disappeared from the database
  const response = await page.request.get(`${baseURL}/api/getAll`);

  expect(response.ok()).toBeTruthy();

  const products = await response.json();

  expect(
    products.some((product: { model: string }) => product.model === model)
  ).toBe(false);
});

// WHAT THESE TESTS CHECK:
// - Checks that the Delete Products page loads correctly.
// - Checks that existing laptops are displayed.
// - Checks that each laptop has a Delete button.
// - Checks that a temporary laptop can be deleted.
// - Checks that the deleted laptop disappears from the page.
// - Checks that the deleted laptop is removed from PocketBase.

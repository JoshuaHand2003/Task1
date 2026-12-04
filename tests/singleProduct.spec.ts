
import { test, expect } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:3000';

// Test 1: Check the Single Product page loads
test('Single Product page loads correctly', async ({ page }) => {
  await page.goto(`${baseURL}/singleProduct`);

  await expect(page.getByRole('heading', { name: 'Single Product' })).toBeVisible();
  await expect(page.getByPlaceholder('Enter Product ID')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Find Product' })).toBeVisible();
});

// Test 2: Check that a product can be found using its ID
test('A product can be found successfully using its ID', async ({ page }) => {

  // Get an existing product from the database
  const response = await page.request.get(`${baseURL}/api/getAll`);

  expect(response.ok()).toBeTruthy();

  const products = await response.json();

  // Check that products exist
  expect(products.length).toBeGreaterThan(0);

  const product = products[0];

  await page.goto(`${baseURL}/singleProduct`);

  // Enter the product ID and search
  await page.getByPlaceholder('Enter Product ID').fill(product.id);
  await page.getByRole('button', { name: 'Find Product' }).click();

  // Check that the correct product information appears
  await expect(
    page.getByRole('heading', {
      name: `${product.brand} ${product.model}`,
      exact: true,
    })
  ).toBeVisible();

  await expect(page.getByText(`Brand: ${product.brand}`, { exact: true })).toBeVisible();
  await expect(page.getByText(`Model: ${product.model}`, { exact: true })).toBeVisible();
  await expect(page.getByText(`Price: €${product.price}`, { exact: true })).toBeVisible();
  await expect(page.getByText(`Description: ${product.description}`, { exact: true })).toBeVisible();
});

// Test 3: Check that an invalid product ID is rejected
test('An invalid product ID displays an error message', async ({ page }) => {
  await page.goto(`${baseURL}/singleProduct`);

  await page.getByPlaceholder('Enter Product ID').fill('invalid-product-id-12345');
  await page.getByRole('button', { name: 'Find Product' }).click();

  await expect(page.getByText('Product not found')).toBeVisible();
});

// WHAT THESE TESTS CHECK:
// - Checks that the Single Product page and search input appear.
// - Checks that a product can be retrieved using its ID.
// - Checks that the correct brand, model, price and description are displayed.
// - Checks that an invalid product ID displays an error message.

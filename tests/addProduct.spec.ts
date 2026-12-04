
import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:3000';

type ProductDetails = {
  brand: string;
  model: string;
  price: string;
  description: string;
};

type SavedProduct = {
  id: string;
  brand: string;
  model: string;
  price: number;
  description: string;
};

// Open Add Product page and wait for React to finish loading
async function openAddProductPage(page: Page) {
  await page.goto(`${baseURL}/addProduct`);

  await expect(
    page.locator('[data-hydrated="true"]')
  ).toBeVisible();
}

// Get all products from the database
async function getProducts(page: Page): Promise<SavedProduct[]> {
  const response = await page.request.get(`${baseURL}/api/getAll`);

  expect(response.ok()).toBeTruthy();

  return await response.json();
}

// Add a laptop and check that it was saved in the database
async function submitProductAndVerify(
  page: Page,
  details: ProductDetails
): Promise<SavedProduct> {

  await openAddProductPage(page);

  await page.getByPlaceholder('Brand').fill(details.brand);
  await page.getByPlaceholder('Model').fill(details.model);
  await page.getByPlaceholder('Price').fill(details.price);
  await page.getByPlaceholder('Description').fill(details.description);

  await page.getByRole('button', { name: 'Add Laptop' }).click();

  // Check that the laptop was added successfully
  await expect(page.getByText('Laptop added successfully!')).toBeVisible();

  // Check that the form clears after adding the laptop
  await expect(page.getByPlaceholder('Brand')).toHaveValue('');
  await expect(page.getByPlaceholder('Model')).toHaveValue('');
  await expect(page.getByPlaceholder('Price')).toHaveValue('');
  await expect(page.getByPlaceholder('Description')).toHaveValue('');

  // Check that the new laptop exists in the database
  const products = await getProducts(page);

  const product = products.find(
    (item) =>
      item.brand === details.brand &&
      item.model === details.model &&
      item.description === details.description
  );

  expect(product).toBeDefined();

  // Check the saved product using its ID
  const params = new URLSearchParams({ id: product!.id });

  const response = await page.request.get(
    `${baseURL}/api/getOne?${params}`
  );

  expect(response.ok()).toBeTruthy();

  const savedProduct: SavedProduct = await response.json();

  expect(savedProduct.brand).toBe(details.brand);
  expect(savedProduct.model).toBe(details.model);
  expect(savedProduct.price).toBe(Number(details.price));
  expect(savedProduct.description).toBe(details.description);

  // Check that the new laptop appears on the Products page
  await page.goto(`${baseURL}/products`);

  await expect(
    page.getByRole('heading', {
      name: `${details.brand} ${details.model}`,
      exact: true,
    })
  ).toBeVisible();

  return savedProduct;
}

// Remove the temporary laptop created by a test
async function removeTestProduct(page: Page, details: ProductDetails) {
  const products = await getProducts(page);

  const product = products.find(
    (item) =>
      item.brand === details.brand &&
      item.model === details.model &&
      item.description === details.description
  );

  if (product) {
    const params = new URLSearchParams({ id: product.id });

    const response = await page.request.delete(
      `${baseURL}/api/deleteProduct?${params}`
    );

    expect(response.ok()).toBeTruthy();
  }
}

// Test 1: Check the Add Product page loads
test('Add Product page loads correctly', async ({ page }) => {
  await openAddProductPage(page);

  await expect(page.getByRole('heading', { name: 'Add Product' })).toBeVisible();

  await expect(page.getByPlaceholder('Brand')).toBeVisible();
  await expect(page.getByPlaceholder('Model')).toBeVisible();
  await expect(page.getByPlaceholder('Price')).toBeVisible();
  await expect(page.getByPlaceholder('Description')).toBeVisible();

  await expect(page.getByRole('button', { name: 'Add Laptop' })).toBeVisible();
});

// Test 2: Check that empty fields are rejected
test('Add Product form checks for empty fields', async ({ page }) => {
  await openAddProductPage(page);

  await page.getByRole('button', { name: 'Add Laptop' }).click();

  await expect(page.getByText('Please fill in all fields')).toBeVisible();
});

// Test 3: Check that a new laptop can be added
test('A new laptop can be added successfully', async ({ page }) => {

  // Create a unique model name for this test
  const details: ProductDetails = {
    brand: 'Acer',
    model: `Playwright Test ${Date.now()}`,
    price: '599',
    description: 'Laptop created by Playwright test',
  };

  try {
    await submitProductAndVerify(page, details);
  } finally {
    await removeTestProduct(page, details);
  }
});

// Test 4: Check that short input values can be added
test('Short input values can be added successfully', async ({ page }) => {
  const details: ProductDetails = {
    brand: 'A',
    model: 'X',
    price: '1',
    description: `D${Date.now()}`,
  };

  try {
    await submitProductAndVerify(page, details);
  } finally {
    await removeTestProduct(page, details);
  }
});

// Test 5: Check that long input values can be added
test('Long input values can be added successfully', async ({ page }) => {
  const details: ProductDetails = {
    brand: 'LongBrand '.repeat(9) + 'LongBrand',
    model: `LongModel ${'X'.repeat(100)} ${Date.now()}`,
    price: '1499',
    description: 'Long description '.repeat(100).trim(),
  };

  try {
    await submitProductAndVerify(page, details);
  } finally {
    await removeTestProduct(page, details);
  }
});

// Test 6: Check that realistic letters and numbers can be used
test('Realistic laptop details can be added successfully', async ({ page }) => {
  const details: ProductDetails = {
    brand: 'Dell',
    model: `XPS 13 ${Date.now()}`,
    price: '599.99',
    description: '16GB RAM, 512GB SSD, 2026 model',
  };

  try {
    await submitProductAndVerify(page, details);
  } finally {
    await removeTestProduct(page, details);
  }
});

// Test 7: Check that special characters are rejected in product names
test('Special characters and wildcards are rejected in brand and model', async ({ page }) => {
  await openAddProductPage(page);

  await page.getByPlaceholder('Brand').fill('Dell?');
  await page.getByPlaceholder('Model').fill('XPS*13');
  await page.getByPlaceholder('Price').fill('599');
  await page.getByPlaceholder('Description').fill('Testing invalid product names');

  await page.getByRole('button', { name: 'Add Laptop' }).click();

  await expect(
    page.getByText('Brand and model can only contain letters, numbers, spaces and hyphens')
  ).toBeVisible();
});

// Test 8: Check that normal punctuation is allowed in descriptions
test('Descriptions can contain punctuation and special characters', async ({ page }) => {
  const details: ProductDetails = {
    brand: 'Dell',
    model: `XPS 13 Description Test ${Date.now()}`,
    price: '899',
    description: '16GB RAM, 512GB SSD; 2026 model! Includes Wi-Fi and Bluetooth.',
  };

  try {
    await submitProductAndVerify(page, details);
  } finally {
    await removeTestProduct(page, details);
  }
});

// Test 9: Check that non-numeric prices are rejected
test('Non-numeric prices are rejected', async ({ page }) => {
  await openAddProductPage(page);

  await page.getByPlaceholder('Brand').fill('Dell');
  await page.getByPlaceholder('Model').fill('XPS 13');
  await page.getByPlaceholder('Description').fill('Testing invalid price');

  // Try entering letters into the number field
  const priceField = page.getByPlaceholder('Price');

  await priceField.focus();
  await page.keyboard.type('abc');

  // Check that the number field does not accept text
  await expect(priceField).toHaveValue('');

  await page.getByRole('button', { name: 'Add Laptop' }).click();

  // Check that the form rejects the missing price
  await expect(page.getByText('Please fill in all fields')).toBeVisible();
});

// Test 10: Check that zero and negative prices are rejected
test('Zero and negative prices are rejected', async ({ page }) => {

  const priceValues = ['0', '-50'];

  for (const price of priceValues) {
    await openAddProductPage(page);

    await page.getByPlaceholder('Brand').fill('Dell');
    await page.getByPlaceholder('Model').fill('XPS 13');
    await page.getByPlaceholder('Price').fill(price);
    await page.getByPlaceholder('Description').fill('Testing invalid price');

    await page.getByRole('button', { name: 'Add Laptop' }).click();

    await expect(page.getByText('Please enter a valid price')).toBeVisible();
  }
});

// WHAT THESE TESTS CHECK:
// - Checks that the Add Product page and all four input fields appear.
// - Checks that the form rejects empty submissions.
// - Checks that a laptop can be added successfully.
// - Checks that the form clears after submission.
// - Checks that the new laptop exists in the database.
// - Checks that the saved laptop can be retrieved using its ID.
// - Checks that short input values can be submitted.
// - Checks that long input values can be submitted.
// - Checks that realistic letters and numbers can be used.
// - Checks that invalid characters and wildcards are rejected in product names.
// - Checks that descriptions can contain normal punctuation.
// - Checks that non-numeric prices are rejected.
// - Checks that zero and negative prices are rejected.
// - Removes temporary test products after each submission test.
    
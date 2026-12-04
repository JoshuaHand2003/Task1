import { test, expect } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:3000';

test('products page loads correctly', async ({ page }) => {
  await page.goto(`${baseURL}/products`);

  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'All laptops' })).toBeVisible();
});

test('all ten required laptops are displayed', async ({ page }) => {
  await page.goto(`${baseURL}/products`);

  const laptops = [
    'Dell XPS 13',
    'Dell Inspiron 15',
    'Dell Latitude 5440',
    'Dell G15 Gaming',
    'Lenovo L14',
    'Lenovo M15',
    'Lenovo X13',
    'Lenovo Z16',
    'Acer A14',
    'Acer S15'
  ];

  for (const laptop of laptops) {
    await expect(
      page.getByRole('heading', { name: laptop, exact: true }).first()
    ).toBeVisible();
  }
});

test('Dell XPS 13 image loads from Bunny CDN', async ({ page }) => {
  await page.goto(`${baseURL}/products`);

  const image = page.getByRole('img', { name: 'Dell XPS 13' });

  await expect(image).toHaveAttribute(
    'src',
    'https://laptop-images.b-cdn.net/dell-xps-13.jpg'
  );

  await expect.poll(
    () => image.evaluate((img: HTMLImageElement) => img.naturalWidth)
  ).toBeGreaterThan(0);
});
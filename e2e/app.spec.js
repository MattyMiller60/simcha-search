import { test, expect } from '@playwright/test';

test('searches, filters, and opens a detailed discussion', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Find inspiration for your special day' })).toBeVisible();
  await expect(page.getByText('My DIY terrarium centerpieces')).toBeVisible();

  await page.getByRole('button', { name: 'Ideas', exact: true }).click();
  await expect(page.getByText('My DIY terrarium centerpieces')).toBeVisible();
  await expect(page.getByText('A planning timeline that actually worked')).not.toBeVisible();

  await page.getByRole('button', { name: 'My DIY terrarium centerpieces', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('dialog').getByRole('heading', { name: 'My DIY terrarium centerpieces' })).toBeVisible();

  await page.getByRole('button', { name: 'Close discussion' }).click();
  await expect(page.getByRole('dialog')).not.toBeVisible();
});

test('shows a recoverable empty state', async ({ page }) => {
  await page.goto('/');

  await page.getByPlaceholder('Search wedding inspiration...').fill('not-a-real-wedding-topic');
  await page.getByRole('button', { name: 'Search', exact: true }).click();

  await expect(page.getByRole('heading', { name: 'No discussions found' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear search and filters' }).click();
  await expect(page.getByText('My DIY terrarium centerpieces')).toBeVisible();
});

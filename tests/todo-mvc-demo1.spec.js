import { test, expect } from '@playwright/test';

test('test @regression', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('eat');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('sleep');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('football');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('again continue');
  await page.getByTestId('text-input').press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'football' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByTestId('todo-list').getByText('eat').click();
  await expect(page.getByTestId('todo-list').getByText('eat')).toBeVisible();
  await expect(page.getByTestId('todo-list')).toContainText('sleep');
  await expect(page.getByRole('listitem').filter({ hasText: 'eat' }).getByTestId('todo-item-toggle')).not.toBeChecked();
  await page.getByRole('listitem').filter({ hasText: 'sleep' }).getByTestId('todo-item-toggle').check();
  await page.getByText('again continue').click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('listitem').filter({ hasText: 'sleep' }).getByTestId('todo-item-toggle').uncheck();
  await page.getByRole('link', { name: 'Active' }).click();
  await expect(page.getByTestId('footer-navigation')).toMatchAriaSnapshot(`
    - link "All":
      - /url: "#/"
    `);
  await page.locator('html').click();
});
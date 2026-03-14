import { expect, test } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { credentials, expectedMessages } from '../utils/testData';

test.describe('Scenario A - Authentication', () => {
  test('Valid login succeeds', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(credentials.standard.username, credentials.standard.password);

    await inventoryPage.expectLoaded();
    await expect(page).toHaveURL(/\/inventory\.html$/);
  });

  test('Invalid login fails with expected error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(credentials.invalid.username, credentials.invalid.password);

    await loginPage.expectError(expectedMessages.invalidLogin);
    await expect(page).toHaveURL(/saucedemo\.com\/$/);
  });
});

import { expect, Page, test } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { credentials, testItems } from '../utils/testData';

async function loginAsStandardUser(page: Page): Promise<void> {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login(credentials.standard.username, credentials.standard.password);
  await inventoryPage.expectLoaded();
}

test.describe('Scenario C - Simple data validation', () => {
  test('Cart badge count updates to 1 after adding one item', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await loginAsStandardUser(page);
    await inventoryPage.addItemToCart(testItems.backpack);
    await inventoryPage.expectCartBadgeCount(1);
  });

  test('Item price is consistent between inventory page and cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginAsStandardUser(page);

    const inventoryPrice = await inventoryPage.getItemPrice(testItems.backpack);
    await inventoryPage.addItemToCart(testItems.backpack);
    await inventoryPage.openCart();

    const cartPrice = await cartPage.getItemPrice(testItems.backpack);
    expect(cartPrice).toBe(inventoryPrice);
  });
});

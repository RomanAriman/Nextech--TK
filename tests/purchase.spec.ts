import { expect, Page, test } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { checkoutData, credentials, testItems } from '../utils/testData';

async function loginAsStandardUser(page: Page): Promise<void> {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login(credentials.standard.username, credentials.standard.password);
  await inventoryPage.expectLoaded();
}

test.describe('Scenario B - Purchase flow', () => {
  test('Happy path: login, add to cart, checkout, and complete order', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginAsStandardUser(page);

    await inventoryPage.addItemToCart(testItems.backpack);

    await inventoryPage.openCart();
    await cartPage.expectItemInCart(testItems.backpack);

    await cartPage.checkout();
    await checkoutPage.fillCustomerInformation(
      checkoutData.firstName,
      checkoutData.lastName,
      checkoutData.postalCode
    );
    await checkoutPage.continueToOverview();
    await checkoutPage.finishCheckout();

    await checkoutPage.expectOrderComplete();
    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  });
});

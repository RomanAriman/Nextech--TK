import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  private readonly pageTitle = this.page.getByTestId('title');
  private readonly cartBadge = this.page.locator('[data-test="shopping-cart-badge"]');
  private readonly cartLink = this.page.getByTestId('shopping-cart-link');

  private itemContainer(itemName: string): Locator {
    return this.page
      .locator('[data-test="inventory-item"]')
      .filter({
        has: this.page.locator('[data-test="inventory-item-name"]', { hasText: itemName })
      });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.pageTitle).toHaveText('Products');
  }

  async addItemToCart(itemName: string): Promise<void> {
    await this.itemContainer(itemName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async getItemPrice(itemName: string): Promise<string> {
    const priceText = await this.itemContainer(itemName)
      .locator('[data-test="inventory-item-price"]')
      .innerText();

    return priceText.trim();
  }

  async expectCartBadgeCount(count: number): Promise<void> {
    await expect(this.cartBadge).toHaveText(String(count));
  }

  async openCart(): Promise<void> {
    await this.clickElement(this.cartLink);
  }
}

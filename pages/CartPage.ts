import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private readonly checkoutButton = this.page.getByTestId('checkout');

  private cartItem(itemName: string): Locator {
    return this.page
      .locator('[data-test="inventory-item"]')
      .filter({
        has: this.page.locator('[data-test="inventory-item-name"]', { hasText: itemName })
      });
  }

  async expectItemInCart(itemName: string): Promise<void> {
    await expect(this.cartItem(itemName)).toBeVisible();
  }

  async getItemPrice(itemName: string): Promise<string> {
    const priceText = await this.cartItem(itemName)
      .locator('[data-test="inventory-item-price"]')
      .innerText();

    return priceText.trim();
  }

  async checkout(): Promise<void> {
    await this.clickElement(this.checkoutButton);
  }
}

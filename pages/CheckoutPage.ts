import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  private readonly firstNameInput = this.page.getByTestId('firstName');
  private readonly lastNameInput = this.page.getByTestId('lastName');
  private readonly postalCodeInput = this.page.getByTestId('postalCode');
  private readonly continueButton = this.page.getByTestId('continue');
  private readonly finishButton = this.page.getByTestId('finish');
  private readonly completeHeader = this.page.getByTestId('complete-header');

  async fillCustomerInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fillField(this.firstNameInput, firstName);
    await this.fillField(this.lastNameInput, lastName);
    await this.fillField(this.postalCodeInput, postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.clickElement(this.continueButton);
    await expect(this.finishButton).toBeVisible();
  }

  async finishCheckout(): Promise<void> {
    await this.clickElement(this.finishButton);
  }

  async expectOrderComplete(): Promise<void> {
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }
}

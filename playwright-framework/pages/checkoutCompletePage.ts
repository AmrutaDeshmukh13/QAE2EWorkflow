import { Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly page: Page;
  readonly completeHeader;
  readonly backHomeButton;

  constructor(page: Page) {
    this.page = page;
    this.completeHeader = page.locator('.complete-header');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async isVisible() {
    return this.completeHeader.isVisible();
  }

  async successMessage() {
    return this.completeHeader.textContent();
  }

  async backHome() {
    await this.backHomeButton.click();
    await this.page.waitForURL('**/inventory.html');
  }
}

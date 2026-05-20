import { Page, expect } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly itemSummary;
  readonly cancelButton;
  readonly finishButton;
  readonly subtotalLabel;
  readonly taxLabel;
  readonly totalLabel;

  constructor(page: Page) {
    this.page = page;
    this.itemSummary = page.locator('.cart_item');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.subtotalLabel = page.locator('.summary_subtotal_label');
    this.taxLabel = page.locator('.summary_tax_label');
    this.totalLabel = page.locator('.summary_total_label');
  }

  async isVisible() {
    return this.finishButton.isVisible();
  }

  async verifyOrderSummary() {
    await expect(this.itemSummary).toHaveCount(1);
    await expect(this.subtotalLabel).toBeVisible();
    await expect(this.taxLabel).toBeVisible();
    await expect(this.totalLabel).toBeVisible();
  }

  async finishOrder() {
    await this.finishButton.click();
    await this.page.waitForURL('**/checkout-complete.html');
  }

  async cancelCheckout() {
    await Promise.all([
      this.page.waitForURL('**/inventory.html', { timeout: 30000 }),
      this.cancelButton.click(),
    ]);
  }
}

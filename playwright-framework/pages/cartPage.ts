import { Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems;
  readonly checkoutButton;
  readonly continueShoppingButton;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async cartItemCount() {
    return this.cartItems.count();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
    await this.page.waitForURL('**/checkout-step-one.html');
  }

  async isVisible() {
    return this.page.locator('.cart_list').isVisible();
  }
}

import { Page } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly inventoryItems;
  readonly cartButton;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItems = page.locator('.inventory_item');
    this.cartButton = page.locator('.shopping_cart_link');
  }

  async addFirstProductToCart() {
    await this.page.locator('.inventory_item button').first().click();
    await this.page.locator('.shopping_cart_badge').waitFor({ state: 'visible' });
  }

  async openCart() {
    await this.cartButton.click();
    await this.page.waitForURL('**/cart.html');
  }

  async isVisible() {
    return this.page.locator('.inventory_list').isVisible();
  }
}

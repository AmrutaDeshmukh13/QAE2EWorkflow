import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { ProductsPage } from '../pages/productsPage.js';
import { CartPage } from '../pages/cartPage.js';
import { CheckoutInfoPage } from '../pages/checkoutInfoPage.js';
import { CheckoutOverviewPage } from '../pages/checkoutOverviewPage.js';
import { CheckoutCompletePage } from '../pages/checkoutCompletePage.js';

const standardUser = {
  username: 'standard_user',
  password: 'secret_sauce',
};

const shippingInfo = {
  firstName: 'Amruta',
  lastName: 'Deshmukh',
  postalCode: '411001',
};

test.describe('Sauce Demo checkout workflow', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(standardUser.username, standardUser.password);
  });

  test('should complete checkout successfully', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutInfo = new CheckoutInfoPage(page);
    const overviewPage = new CheckoutOverviewPage(page);
    const completePage = new CheckoutCompletePage(page);

    await productsPage.addFirstProductToCart();
    await productsPage.openCart();

    await expect(cartPage.cartItemCount()).resolves.toBe(1);
    await cartPage.proceedToCheckout();

    await expect(checkoutInfo.isVisible()).resolves.toBe(true);
    await checkoutInfo.fillCheckoutInformation(shippingInfo);
    await checkoutInfo.continue();

    await expect(overviewPage.isVisible()).resolves.toBe(true);
    await overviewPage.verifyOrderSummary();
    await overviewPage.finishOrder();

    await expect(completePage.isVisible()).resolves.toBe(true);
    await expect(await completePage.successMessage()).toContain('Thank you for your order');
  });

  test('should show validation for required checkout fields', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutInfo = new CheckoutInfoPage(page);

    await productsPage.addFirstProductToCart();
    await productsPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutInfo.continue();
    await expect(checkoutInfo.errorMessage()).resolves.toContain('Error: First Name is required');

    await checkoutInfo.fillFirstName('Amruta');
    await checkoutInfo.continue();
    await expect(checkoutInfo.errorMessage()).resolves.toContain('Error: Last Name is required');

    await checkoutInfo.fillLastName('Deshmukh');
    await checkoutInfo.continue();
    await expect(checkoutInfo.errorMessage()).resolves.toContain('Error: Postal Code is required');
  });

  test('should allow cancelling checkout and return to products', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutInfo = new CheckoutInfoPage(page);
    const overviewPage = new CheckoutOverviewPage(page);

    await productsPage.addFirstProductToCart();
    await productsPage.openCart();
    await cartPage.proceedToCheckout();
    await checkoutInfo.fillCheckoutInformation(shippingInfo);
    await checkoutInfo.continue();

    await expect(overviewPage.isVisible()).resolves.toBe(true);
    await overviewPage.cancelCheckout();
    await expect(productsPage.isVisible()).resolves.toBe(true);
  });
});

import { test, expect } from '@playwright/test';
import { LoginActions } from '../../e2e-pom-actions/actions/compra.action';
import { NavigationUtil } from '../../e2e-pom-actions/utils/compra.utils';
import { PurchaseTask } from '../../e2e-pom-actions/tasks/compra.task';

test('E2E - Compra Sauce Labs Fleece Jacket', async ({ page }) => {

  await NavigationUtil.goTo(page, 'https://www.saucedemo.com/');

  const login = new LoginActions(page);
  await login.login('standard_user', 'secret_sauce');

  const product = page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Fleece Jacket' });

  const productName = await product.locator('.inventory_item_name').textContent();
  const productPrice = await product.locator('.inventory_item_price').textContent();

  await product.locator('button').click();
  await page.click('.shopping_cart_link');

  const cartName = await page.locator('.inventory_item_name').textContent();
  const cartPrice = await page.locator('.inventory_item_price').textContent();

  expect(cartName).toBe(productName);
  expect(cartPrice).toBe(productPrice);

  // navegar a la página de checkout antes de completar los datos
  await page.click('#checkout');
  const purchase = new PurchaseTask(page);
  await purchase.completeCheckout('Javier', 'Test', '12345');

  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');
});
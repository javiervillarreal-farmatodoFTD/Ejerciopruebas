import { test, expect } from '@playwright/test';

test('E2E - Compra Sauce Labs Fleece Jacket', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await expect(page).toHaveURL(/inventory/);
  const product = page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Fleece Jacket' });
  const productName = await product.locator('.inventory_item_name').textContent();
  const productPrice = await product.locator('.inventory_item_price').textContent();

  console.log('Producto capturado:', productName);
  console.log('Precio capturado:', productPrice);
  await product.locator('button').click();

  await page.click('.shopping_cart_link');


  const cartName = await page.locator('.inventory_item_name').textContent();
  const cartPrice = await page.locator('.inventory_item_price').textContent();

  expect(cartName).toBe(productName);
  expect(cartPrice).toBe(productPrice);

  await page.click('#checkout');

  await page.fill('#first-name', 'Javier');
  await page.fill('#last-name', 'Test');
  await page.fill('#postal-code', '12345');

  await page.click('#continue');

  await page.click('#finish');

  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');

});
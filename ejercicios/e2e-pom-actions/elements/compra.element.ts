import { Page } from '@playwright/test';
import { LoginLocators } from '../locators/compra.locator';

export class LoginElements {
  constructor(private page: Page) {}

  usernameInput() {
    return this.page.locator(LoginLocators.usernameInput);
  }

  passwordInput() {
    return this.page.locator(LoginLocators.passwordInput);
  }

  loginButton() {
    return this.page.locator(LoginLocators.loginButton);
  }
}
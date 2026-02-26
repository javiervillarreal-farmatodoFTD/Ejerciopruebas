import { Page } from '@playwright/test';
import { LoginElements } from '../elements/compra.element';

export class LoginActions {
  private elements: LoginElements;

  constructor(private page: Page) {
    this.elements = new LoginElements(page);
  }

  async login(username: string, password: string) {
    await this.elements.usernameInput().fill(username);
    await this.elements.passwordInput().fill(password);
    await this.elements.loginButton().click();
  }
}
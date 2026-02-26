import { Page } from '@playwright/test';

export class NavigationUtil {
  static async goTo(page: Page, url: string) {
    await page.goto(url);
  }
}
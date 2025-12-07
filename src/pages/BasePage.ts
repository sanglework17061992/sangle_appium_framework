import { configLoader } from '@config/ConfigLoader';
import { defaultDriverManager } from '@driver/DriverManager';
import SanElement from '@core/elements/SanElement';

/**
 * BasePage - Base class for all mobile app page objects
 * Provides helper methods for creating SanElement locators and navigation
 */
export abstract class BasePage {
  /**
   * Get current driver for direct access when needed
   */
  protected get driver() {
    return defaultDriverManager.getDriver();
  }

  /**
   * Locator helper methods - protected for use by page object subclasses
   * These use common Appium locator strategies
   */
  
  protected accessibilityId(id: string): SanElement {
    return SanElement.accessibilityId(id);
  }

  protected xpath(expression: string): SanElement {
    return SanElement.xpath(expression);
  }

  protected id(elementId: string): SanElement {
    return SanElement.id(elementId);
  }

  protected className(name: string): SanElement {
    return SanElement.className(name);
  }

  protected css(selector: string): SanElement {
    return SanElement.css(selector);
  }

  protected androidUiAutomator(expression: string): SanElement {
    return SanElement.androidUiAutomator(expression);
  }

  protected iosClassChain(expression: string): SanElement {
    return SanElement.iosClassChain(expression);
  }

  /**
   * Navigation methods
   */
  
  protected async open(url: string): Promise<void> {
    await this.driver.url(url);
  }

  protected async openApp(): Promise<void> {
    await this.driver.launchApp();
  }

  protected async closeApp(): Promise<void> {
    await this.driver.closeApp();
  }

  protected async resetApp(): Promise<void> {
    await this.driver.resetApp();
  }

  /**
   * Page interaction helpers
   */

  protected async waitForPageLoad(timeout?: number): Promise<void> {
    const actualTimeout = timeout ?? configLoader.getTimeoutConfig().page;
    await this.driver.waitUntil(
      async () => true,
      { timeout: actualTimeout }
    );
  }

  protected async goBack(): Promise<void> {
    await this.driver.back();
  }

  protected async pause(ms: number): Promise<void> {
    await this.driver.pause(ms);
  }

  /**
   * Get device information
   */
  protected async getDeviceInfo(): Promise<any> {
    return await this.driver.getDeviceInfo();
  }

  protected async getCapabilities(): Promise<any> {
    return await this.driver.capabilities;
  }
}

export default BasePage;

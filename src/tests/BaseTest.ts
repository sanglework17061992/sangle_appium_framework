import { defaultDriverManager } from '@driver/DriverManager';
import { BasePage } from '@pages/BasePage';
import { logger } from '@utils/Logger';

/**
 * BaseTest - Generic base test class for Appium tests
 * Manages driver lifecycle and provides page object access
 */
export abstract class BaseTest<T extends BasePage = BasePage> {
  protected page!: T;

  /**
   * Create and return page object instance
   * Must be implemented by subclasses
   */
  protected abstract createPage(): T;

  /**
   * Setup driver before tests
   */
  async setupDriver(): Promise<void> {
    try {
      logger.info('Starting test - Initializing driver');
      await defaultDriverManager.createDriver();
      this.page = this.createPage();
      logger.info('Driver initialized successfully');
    } catch (error) {
      logger.error(`Failed to setup driver: ${error instanceof Error ? error.message : 'Unknown error'}`);
      throw error;
    }
  }

  /**
   * Teardown driver after tests
   */
  async teardownDriver(): Promise<void> {
    try {
      logger.info('Ending test - Quitting driver');
      await defaultDriverManager.quitDriver();
      logger.info('Driver quit successfully');
    } catch (error) {
      logger.error(`Failed to teardown driver: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Get current page object
   */
  getPage(): T {
    return this.page;
  }
}

export default BaseTest;

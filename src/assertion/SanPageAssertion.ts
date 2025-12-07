/**
 * Page-level assertions for Appium
 * Provides auto-retry assertions for page properties like title and URL
 */

import { TIMING } from '@config/Constants';
import { waitUntilVisible } from './shared/AssertionUtils';
import { logger } from '@utils/Logger';

export class SanPageAssertion {
  constructor(private readonly driver: WebdriverIO.Browser) {}

  /**
   * Assert page title matches expected value with auto-retry
   * 
   * @param expectedTitle - Expected page title
   * @throws {SanError} If title doesn't match within timeout
   */
  async toHaveTitle(expectedTitle: string): Promise<void> {
    logger.info(`[ASSERT] Page title should be: "${expectedTitle}"`);
    
    await waitUntilVisible(
      async () => {
        const actualTitle = await this.driver.getTitle();
        return actualTitle === expectedTitle;
      },
      {
        assertionType: 'toHaveTitle',
        expected: expectedTitle
      },
      TIMING.DEFAULT_ASSERTION_TIMEOUT
    );
    
    logger.info(`[ASSERT] ✓ Page title is: "${expectedTitle}"`);
  }

  /**
   * Assert page URL matches expected value or pattern with auto-retry
   * 
   * @param expectedUrl - Expected URL string or regex pattern
   * @throws {SanError} If URL doesn't match within timeout
   */
  async toHaveURL(expectedUrl: string | RegExp): Promise<void> {
    const expectedStr = expectedUrl instanceof RegExp 
      ? expectedUrl.source 
      : expectedUrl;
    logger.info(`[ASSERT] Page URL should be: "${expectedStr}"`);
    
    await waitUntilVisible(
      async () => {
        const currentUrl = await this.driver.getUrl();
        
        if (expectedUrl instanceof RegExp) {
          return expectedUrl.test(currentUrl);
        }
        return currentUrl === expectedUrl;
      },
      {
        assertionType: 'toHaveURL',
        expected: expectedStr
      },
      TIMING.DEFAULT_ASSERTION_TIMEOUT
    );
    
    logger.info(`[ASSERT] ✓ Page URL matches: "${expectedStr}"`);
  }
}

/**
 * SanElementAssertion - Auto-retrying assertions for SanElement
 * 
 * These assertions automatically retry until the condition is met or timeout is reached.
 * This makes tests more reliable by handling dynamic content and timing issues on mobile.
 */

import { SanElement } from '@core/elements/SanElement';
import { configLoader } from '@config/ConfigLoader';
import { TimeUtils } from '@utils/TimeUtils';
import { logger } from '@utils/Logger';
import { TIMING } from '@config/Constants';
import { SanError, ErrorType } from '@errors';

export interface AssertionContext {
  assertionType: string;
  expected?: any;
  actual?: any;
  locator?: string;
}

/**
 * SanElementAssertion for mobile element assertions with auto-retry
 */
export class SanElementAssertion {
  private readonly element: SanElement;
  private readonly timeout: number;

  constructor(element: SanElement, timeout?: number) {
    this.element = element;
    this.timeout = timeout ?? configLoader.getTimeoutConfig().element;
  }

  /**
   * Wait until condition is true with retries
   */
  private async waitUntilTrue(
    condition: () => Promise<boolean>,
    context: AssertionContext
  ): Promise<void> {
    const startTime = Date.now();

    while (true) {
      try {
        if (await condition()) {
          logger.info(`Assertion passed: ${context.assertionType} - ${JSON.stringify(context.expected)}`);
          return;
        }
      } catch (err) {
        logger.debug(`Assertion retry failed: ${context.assertionType}`);
      }

      const remaining = TimeUtils.getRemainingTimeout(startTime, this.timeout);
      if (remaining <= 0) {
        throw new SanError(
          `Assertion failed: ${context.assertionType}\n  Expected: ${JSON.stringify(context.expected)}\n  Actual: ${JSON.stringify(context.actual)}`,
          {
            type: ErrorType.AssertionError,
            operation: context.assertionType,
            context: { locator: context.locator }
          }
        );
      }

      await TimeUtils.sleep(TIMING.DEFAULT_RETRY_INTERVAL);
    }
  }

  /**
   * Assert element has specific text
   */
  async toHaveText(expectedText: string): Promise<void> {
    const context: AssertionContext = {
      assertionType: 'toHaveText',
      expected: expectedText.trim(),
    };

    await this.waitUntilTrue(
      async () => {
        const actualText = await this.element.getText();
        context.actual = actualText.trim();
        return actualText.trim() === expectedText.trim();
      },
      context
    );
  }

  /**
   * Assert element is visible
   */
  async toBeVisible(): Promise<void> {
    const context: AssertionContext = {
      assertionType: 'toBeVisible',
      expected: 'visible',
    };

    await this.waitUntilTrue(
      async () => {
        const isDisplayed = await this.element.isDisplayed();
        context.actual = isDisplayed ? 'visible' : 'hidden';
        return isDisplayed;
      },
      context
    );
  }

  /**
   * Assert element is hidden
   */
  async toBeHidden(): Promise<void> {
    const context: AssertionContext = {
      assertionType: 'toBeHidden',
      expected: 'hidden',
    };

    await this.waitUntilTrue(
      async () => {
        const isDisplayed = await this.element.isDisplayed();
        context.actual = isDisplayed ? 'visible' : 'hidden';
        return !isDisplayed;
      },
      context
    );
  }

  /**
   * Assert element is enabled
   */
  async toBeEnabled(): Promise<void> {
    const context: AssertionContext = {
      assertionType: 'toBeEnabled',
      expected: 'enabled',
    };

    await this.waitUntilTrue(
      async () => {
        const isEnabled = await this.element.isEnabled();
        context.actual = isEnabled ? 'enabled' : 'disabled';
        return isEnabled;
      },
      context
    );
  }

  /**
   * Assert element is disabled
   */
  async toBeDisabled(): Promise<void> {
    const context: AssertionContext = {
      assertionType: 'toBeDisabled',
      expected: 'disabled',
    };

    await this.waitUntilTrue(
      async () => {
        const isEnabled = await this.element.isEnabled();
        context.actual = isEnabled ? 'enabled' : 'disabled';
        return !isEnabled;
      },
      context
    );
  }

  /**
   * Assert element has attribute with value
   */
  async toHaveAttribute(attributeName: string, expectedValue: string): Promise<void> {
    const context: AssertionContext = {
      assertionType: `toHaveAttribute(${attributeName})`,
      expected: expectedValue,
    };

    await this.waitUntilTrue(
      async () => {
        const actualValue = await this.element.getAttribute(attributeName);
        context.actual = actualValue;
        return actualValue === expectedValue;
      },
      context
    );
  }

  /**
   * Assert element contains text
   */
  async toContainText(expectedText: string): Promise<void> {
    const context: AssertionContext = {
      assertionType: 'toContainText',
      expected: expectedText,
    };

    await this.waitUntilTrue(
      async () => {
        const actualText = await this.element.getText();
        context.actual = actualText;
        return actualText.includes(expectedText);
      },
      context
    );
  }
}

export default SanElementAssertion;

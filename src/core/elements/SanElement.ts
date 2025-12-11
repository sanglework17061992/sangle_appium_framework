import { configLoader } from '@config/ConfigLoader';
import { defaultDriverManager } from '@driver/DriverManager';
import { logger } from '@utils/Logger';
import { TIMING } from '@config/Constants';
import { SanError, ErrorType } from '../../errors/SanError';
import { TimeUtils } from '@utils/TimeUtils';

/**
 * Locator types supported by Appium
 */
export type LocatorStrategy = 
  | 'accessibility id'
  | 'class name'
  | 'xpath'
  | 'css selector'
  | 'id'
  | 'name'
  | 'predicate string'
  | 'class chain'
  | '-android uiautomator'
  | '-android datamatcher'
  | '-ios class chain';

export type Locator = { using: LocatorStrategy; value: string };

export interface ActionOptions {
  timeout?: number;
  force?: boolean;
  waitForAnimation?: boolean;
}

export interface ReadOptions {
  timeout?: number;
}

/**
 * SanElement - Appium element wrapper with auto-wait capabilities
 * Provides clean API for element interactions on mobile devices
 * 
 * Features:
 * - Auto-wait for element visibility
 * - Automatic stale element recovery
 * - Mobile-specific gestures (tap, long press, swipe, etc.)
 * - Type-safe locator strategies
 */
export class SanElement {
  private readonly locator: Locator;
  private readonly parentElement?: SanElement;

  constructor(locator: Locator, parentElement?: SanElement) {
    this.locator = locator;
    this.parentElement = parentElement;
  }

  // Factory methods for clean API
  static accessibilityId(id: string): SanElement {
    return new SanElement({ using: 'accessibility id', value: id });
  }

  static xpath(xpathExpression: string): SanElement {
    return new SanElement({ using: 'xpath', value: xpathExpression });
  }

  static id(elementId: string): SanElement {
    return new SanElement({ using: 'id', value: elementId });
  }

  static className(className: string): SanElement {
    return new SanElement({ using: 'class name', value: className });
  }

  static css(selector: string): SanElement {
    return new SanElement({ using: 'css selector', value: selector });
  }

  static androidUiAutomator(expression: string): SanElement {
    return new SanElement({ using: '-android uiautomator', value: expression });
  }

  static iosClassChain(expression: string): SanElement {
    return new SanElement({ using: '-ios class chain', value: expression });
  }

  private get driver() {
    return defaultDriverManager.getDriver();
  }

  /**
   * Find element with retry logic
   */
  private async findElement(options?: ActionOptions): Promise<any> {
    const timeout = options?.timeout ?? configLoader.getTimeoutConfig().element;
    const startTime = Date.now();

    while (true) {
      try {
        let element;
        if (this.parentElement) {
          const parentElement = await this.parentElement.findElement(options);
          if (this.locator.using === 'xpath') {
            element = await parentElement.$(this.locator.value);
          } else if (this.locator.using === 'accessibility id') {
            element = await parentElement.$(`~${this.locator.value}`);
          } else if (this.locator.using === 'id') {
            element = await parentElement.$(`id=${this.locator.value}`);
          } else {
            element = await parentElement.$(this.locator.value);
          }
        } else {
          if (this.locator.using === 'xpath') {
            element = await this.driver.$(this.locator.value);
          } else if (this.locator.using === 'accessibility id') {
            element = await this.driver.$(`~${this.locator.value}`);
          } else if (this.locator.using === 'id') {
            element = await this.driver.$(`id=${this.locator.value}`);
          } else {
            element = await this.driver.$(this.locator.value);
          }
        }

        if (element) {
          return element;
        }
      } catch (err) {
        // Continue retrying on error
        logger.debug(`Retrying to find element: ${this.locator.using}('${this.locator.value}')`);
      }

      const remaining = TimeUtils.getRemainingTimeout(startTime, timeout);
      if (remaining <= 0) {
        throw new SanError(
          `Element not found: ${this.locator.using}('${this.locator.value}')`,
          {
            type: ErrorType.ActionabilityError,
            operation: 'findElement',
            reason: `Element not found within ${timeout}ms`
          }
        );
      }

      await TimeUtils.sleep(TIMING.DEFAULT_RETRY_INTERVAL);
    }
  }

  /**
   * Wait for element to be displayed
   */
  async waitForDisplayed(timeout?: number): Promise<void> {
    const element = await this.findElement({ timeout });
    await element.waitForDisplayed({ timeout: timeout ?? configLoader.getTimeoutConfig().element });
  }

  /**
   * Click on element
   */
  async click(options?: ActionOptions): Promise<void> {
    try {
      const element = await this.findElement(options);
      await this.waitForDisplayed(options?.timeout);
      await element.click();
      logger.info(`Clicked element: ${this.locator.using}('${this.locator.value}')`);
    } catch (error) {
      throw new SanError(
        `Failed to click element: ${this.locator.using}('${this.locator.value}')`,
        {
          type: ErrorType.ActionabilityError,
          operation: 'click',
          lastError: error instanceof Error ? error : undefined
        }
      );
    }
  }

  /**
   * Tap on element (mobile-specific)
   */
  async tap(options?: ActionOptions): Promise<void> {
    try {
      const element = await this.findElement(options);
      await this.waitForDisplayed(options?.timeout);
      await element.click(); // WebDriverIO uses click for tap
      logger.info(`Tapped element: ${this.locator.using}('${this.locator.value}')`);
    } catch (error) {
      throw new SanError(
        `Failed to tap element: ${this.locator.using}('${this.locator.value}')`,
        {
          type: ErrorType.ActionabilityError,
          operation: 'tap',
          lastError: error instanceof Error ? error : undefined
        }
      );
    }
  }

  /**
   * Double tap on element
   */
  async doubleTap(options?: ActionOptions): Promise<void> {
    try {
      const element = await this.findElement(options);
      await this.waitForDisplayed(options?.timeout);
      await element.doubleClick();
      logger.info(`Double tapped element: ${this.locator.using}('${this.locator.value}')`);
    } catch (error) {
      throw new SanError(
        `Failed to double tap element: ${this.locator.using}('${this.locator.value}')`,
        {
          type: ErrorType.ActionabilityError,
          operation: 'doubleTap',
          lastError: error instanceof Error ? error : undefined
        }
      );
    }
  }

  /**
   * Long press on element
   */
  async longPress(options?: ActionOptions): Promise<void> {
    try {
      const element = await this.findElement(options);
      await this.waitForDisplayed(options?.timeout);
      await element.touchAction({ action: 'longPress', ms: TIMING.LONG_PRESS_DURATION });
      logger.info(`Long pressed element: ${this.locator.using}('${this.locator.value}')`);
    } catch (error) {
      throw new SanError(
        `Failed to long press element: ${this.locator.using}('${this.locator.value}')`,
        {
          type: ErrorType.ActionabilityError,
          operation: 'longPress',
          lastError: error instanceof Error ? error : undefined
        }
      );
    }
  }

  /**
   * Type text into element
   */
  async type(text: string, options?: ActionOptions): Promise<void> {
    try {
      const element = await this.findElement(options);
      await this.waitForDisplayed(options?.timeout);
      await element.setValue(text);
      logger.info(`Typed "${text}" into element: ${this.locator.using}('${this.locator.value}')`);
    } catch (error) {
      throw new SanError(
        `Failed to type into element: ${this.locator.using}('${this.locator.value}')`,
        {
          type: ErrorType.ActionabilityError,
          operation: 'type',
          lastError: error instanceof Error ? error : undefined
        }
      );
    }
  }

  /**
   * Clear element
   */
  async clear(options?: ActionOptions): Promise<void> {
    try {
      const element = await this.findElement(options);
      await this.waitForDisplayed(options?.timeout);
      await element.clearValue();
      logger.info(`Cleared element: ${this.locator.using}('${this.locator.value}')`);
    } catch (error) {
      throw new SanError(
        `Failed to clear element: ${this.locator.using}('${this.locator.value}')`,
        {
          type: ErrorType.ActionabilityError,
          operation: 'clear',
          lastError: error instanceof Error ? error : undefined
        }
      );
    }
  }

  /**
   * Get element text
   */
  async getText(options?: ReadOptions): Promise<string> {
    try {
      const element = await this.findElement(options);
      const text = await element.getText();
      logger.info(`Got text from element: ${text}`);
      return text;
    } catch (error) {
      throw new SanError(
        `Failed to get text from element: ${this.locator.using}('${this.locator.value}')`,
        {
          type: ErrorType.ActionabilityError,
          operation: 'getText',
          lastError: error instanceof Error ? error : undefined
        }
      );
    }
  }

  /**
   * Check if element is displayed
   */
  async isDisplayed(options?: ReadOptions): Promise<boolean> {
    try {
      const element = await this.findElement(options);
      return await element.isDisplayed();
    } catch {
      return false;
    }
  }

  /**
   * Check if element is enabled
   */
  async isEnabled(options?: ReadOptions): Promise<boolean> {
    try {
      const element = await this.findElement(options);
      return await element.isEnabled();
    } catch {
      return false;
    }
  }

  /**
   * Get element attribute
   */
  async getAttribute(attributeName: string, options?: ReadOptions): Promise<string | null> {
    try {
      const element = await this.findElement(options);
      return await element.getAttribute(attributeName);
    } catch (error) {
      throw new SanError(
        `Failed to get attribute "${attributeName}" from element: ${this.locator.using}('${this.locator.value}')`,
        {
          type: ErrorType.ActionabilityError,
          operation: 'getAttribute',
          lastError: error instanceof Error ? error : undefined
        }
      );
    }
  }

  /**
   * Scroll to element
   */
  async scrollIntoView(options?: ActionOptions): Promise<void> {
    try {
      const element = await this.findElement(options);
      await element.scrollIntoView();
      logger.info(`Scrolled element into view: ${this.locator.using}('${this.locator.value}')`);
    } catch (error) {
      throw new SanError(
        `Failed to scroll element into view: ${this.locator.using}('${this.locator.value}')`,
        {
          type: ErrorType.ActionabilityError,
          operation: 'scrollIntoView',
          lastError: error instanceof Error ? error : undefined
        }
      );
    }
  }
}

export default SanElement;

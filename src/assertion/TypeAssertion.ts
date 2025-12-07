/**
 * Type/Value assertions for Appium
 * Provides immediate assertions for values without retry
 * No auto-wait, suitable for primitive values and object properties
 */

import { SanError, ErrorType } from '@errors';
import { logger } from '@utils/Logger';

export class TypeAssertion<T> {
  constructor(private readonly value: T) {}

  /**
   * Assert value is strictly equal to expected with no retry
   * Uses === comparison
   * 
   * @param expected - Expected value
   * @throws {SanError} If values don't match
   */
  toBe(expected: T): void {
    logger.info(`[ASSERT] Value should be: ${this.formatValue(expected)}`);
    
    if (this.value !== expected) {
      throw new SanError(
        `Expected ${this.formatValue(expected)} but got ${this.formatValue(this.value)}`,
        {
          type: ErrorType.AssertionError,
          operation: 'toBe',
          context: {
            expected: String(expected),
            actual: String(this.value)
          }
        }
      );
    }
    
    logger.info(`[ASSERT] ✓ Value is: ${this.formatValue(expected)}`);
  }

  /**
   * Assert value is equal to expected (alias for toBe)
   * Uses === comparison
   * 
   * @param expected - Expected value
   * @throws {SanError} If values don't match
   */
  toEqual(expected: T): void {
    this.toBe(expected);
  }

  /**
   * Format value for display
   */
  private formatValue(value: any): string {
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    if (typeof value === 'string') return `"${value}"`;
    return String(value);
  }
}

/**
 * Shared assertion utilities for Appium framework
 * Provides retry mechanisms and assertion helpers
 */

import { TimeUtils } from '@utils/TimeUtils';
import { logger } from '@utils/Logger';
import { TIMING } from '@config/Constants';
import { SanError, ErrorType } from '@errors';

/**
 * Context information for detailed error messages
 */
export interface AssertionContext {
  assertionType: string;
  expected: string | boolean;
  actual?: string | boolean;
  locator?: string;
}

/**
 * Core retry mechanism - waits until condition passes
 * Shared by Element and Page assertions
 * 
 * @param condition - Function that returns true when assertion passes
 * @param context - Context information for error message
 * @param timeout - Timeout in milliseconds
 */
export async function waitUntilVisible(
  condition: () => Promise<boolean>,
  context: AssertionContext | string,
  timeout: number
): Promise<void> {
  const startTime = Date.now();
  let lastError: Error | undefined;

  while (TimeUtils.getRemainingTimeout(startTime, timeout) > 0) {
    try {
      const result = await condition();
      if (result) {
        return; // Condition passed
      }
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      logger.error(`Assertion retry failed: ${lastError.message}`);
    }
    
    // Small delay before retrying
    await TimeUtils.sleep(TIMING.DEFAULT_RETRY_INTERVAL);
  }

  // Timeout reached - throw error
  const contextInfo = typeof context === 'string' 
    ? context 
    : formatAssertionError(context);

  throw new SanError(
    `Assertion timeout after ${timeout}ms: ${contextInfo}`,
    {
      type: ErrorType.AssertionError,
      operation: 'assertion',
      reason: `Timeout after ${timeout}ms`,
      lastError
    }
  );
}

/**
 * Simple assertion for non-element values
 */
export function equal<T>(actual: T, expected: T, message?: string): void {
  if (actual !== expected) {
    const error = message || 
      `Expected ${formatValue(expected)} but got ${formatValue(actual)}`;
    throw new SanError(error, {
      type: ErrorType.AssertionError,
      operation: 'equal',
      context: {
        expected: String(expected),
        actual: String(actual)
      }
    });
  }
}

/**
 * Format assertion error message
 */
function formatAssertionError(context: AssertionContext): string {
  const { assertionType, expected, actual, locator } = context;
  let message = `${assertionType}`;
  if (locator) message += ` (${locator})`;
  message += `: expected ${formatValue(expected)}`;
  if (actual !== undefined) message += ` but got ${formatValue(actual)}`;
  return message;
}

/**
 * Format value for display
 */
function formatValue(value: any): string {
  if (value === null) return 'null';
  if (value === undefined) return 'undefined';
  if (typeof value === 'string') return `"${value}"`;
  return String(value);
}

import { SanElement } from '@core/elements/SanElement';
import { SanElementAssertion } from './SanElementAssertion';

/**
 * Create and return assertion wrapper for element
 * Usage: await expect(element).toBeVisible()
 */
export function expect(element: SanElement) {
  return new SanElementAssertion(element);
}

export { SanElementAssertion } from './SanElementAssertion';

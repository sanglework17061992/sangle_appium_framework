import { SanElement } from '@core/elements/SanElement';
import { SanElementAssertion } from './SanElementAssertion';
import { SanPageAssertion } from './SanPageAssertion';
import { TypeAssertion } from './TypeAssertion';

/**
 * Unified expect() function supporting 4 overloads:
 * 1. expect(SanElement) -> SanElementAssertion
 * 2. expect(WebdriverIO.Browser) -> SanPageAssertion
 * 3. expect<T>(value) -> TypeAssertion<T>
 */

// Overload for SanElement
export function expect(element: SanElement): SanElementAssertion;
// Overload for WebdriverIO.Browser (page assertions)
export function expect(driver: WebdriverIO.Browser): SanPageAssertion;
// Overload for generic values
export function expect<T>(value: T): TypeAssertion<T>;

// Implementation
export function expect(input: any) {
  if (input instanceof SanElement) {
    return new SanElementAssertion(input);
  }
  
  // Check if it's a WebdriverIO.Browser instance
  // (has typical browser methods)
  if (input && typeof input.getTitle === 'function' && typeof input.getUrl === 'function') {
    return new SanPageAssertion(input);
  }
  
  // Default to TypeAssertion for values
  return new TypeAssertion(input);
}

export { SanElementAssertion } from './SanElementAssertion';
export { SanPageAssertion } from './SanPageAssertion';
export { TypeAssertion } from './TypeAssertion';
export { waitUntilVisible, equal, type AssertionContext } from './shared/AssertionUtils';


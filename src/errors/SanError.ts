/**
 * Enumeration of error types for better error categorization and handling
 */
export enum ErrorType {
  ConfigurationError = 'ConfigurationError',
  DriverError = 'DriverError',
  ActionabilityError = 'ActionabilityError',
  TimeoutError = 'TimeoutError',
  AssertionError = 'AssertionError',
  UnexpectedError = 'UnexpectedError',
  StaleElementError = 'StaleElementError'
}

/**
 * Custom error class for SaniumTS framework
 * Provides structured error information for better debugging and error handling
 */
export class SanError extends Error {
  readonly type: ErrorType;
  readonly operation?: string;
  readonly reason?: string;
  readonly context?: Record<string, any>;
  readonly lastError?: Error;

  constructor(
    message: string,
    options?: {
      type?: ErrorType;
      operation?: string;
      reason?: string;
      context?: Record<string, any>;
      lastError?: Error;
    }
  ) {
    super(message);
    this.name = 'SanError';
    this.type = options?.type ?? ErrorType.UnexpectedError;
    this.operation = options?.operation;
    this.reason = options?.reason;
    this.context = options?.context;
    this.lastError = options?.lastError;

    // Maintain proper prototype chain
    Object.setPrototypeOf(this, SanError.prototype);
  }

  /**
   * Get detailed error information for logging/debugging
   */
  toDetailedString(): string {
    let output = `${this.name} [${this.type}]: ${this.message}`;

    if (this.operation) {
      output += `\n  Operation: ${this.operation}`;
    }

    if (this.reason) {
      output += `\n  Reason: ${this.reason}`;
    }

    if (this.context && Object.keys(this.context).length > 0) {
      output += `\n  Context: ${JSON.stringify(this.context, null, 2)}`;
    }

    if (this.lastError) {
      output += `\n  Last Error: ${this.lastError.message}`;
    }

    return output;
  }
}

export default SanError;

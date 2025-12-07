/**
 * Time utility functions
 */

export class TimeUtils {
  /**
   * Get remaining timeout after elapsed time
   * @param startTime Start time in milliseconds
   * @param totalTimeout Total timeout in milliseconds
   * @returns Remaining timeout in milliseconds
   */
  static getRemainingTimeout(startTime: number, totalTimeout: number): number {
    const elapsed = Date.now() - startTime;
    const remaining = totalTimeout - elapsed;
    return Math.max(remaining, 1); // Always return at least 1ms
  }

  /**
   * Sleep for specified milliseconds
   * @param ms Milliseconds to sleep
   */
  static async sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Retry a function with exponential backoff
   * @param fn Function to retry
   * @param maxRetries Maximum number of retries
   * @param baseDelay Base delay in milliseconds
   */
  static async retryWithBackoff<T>(
    fn: () => Promise<T>,
    maxRetries: number = 3,
    baseDelay: number = 100
  ): Promise<T> {
    let lastError: Error | null = null;

    for (let i = 0; i < maxRetries; i++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error as Error;
        if (i < maxRetries - 1) {
          const delay = baseDelay * Math.pow(2, i);
          await this.sleep(delay);
        }
      }
    }

    throw lastError;
  }
}

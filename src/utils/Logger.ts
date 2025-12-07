import * as path from 'node:path';
import * as fs from 'node:fs';
import * as winston from 'winston';
import { LogLevel } from '@enums';

/**
 * Setup logging directory
 */
const logDir = 'logs';
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

/**
 * Get log level from environment or config
 */
function getLogLevel(): string {
  const logLevel = process.env.LOG_LEVEL || 'info';
  return logLevel.toLowerCase();
}

const logLevel = getLogLevel();

/**
 * Create Winston logger instance with file and console transports
 */
export const winstonLogger = winston.createLogger({
  level: logLevel,
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.printf((info: any) => {
      const { timestamp, level, message, stack, ...meta } = info;
      const workerPrefix = process.env.MOCHA_WORKER_ID ? `[Worker-${process.env.MOCHA_WORKER_ID}] ` : '';
      const stackTrace = stack ? `\n${stack}` : '';
      const metaStr = Object.keys(meta).length > 0 ? ` ${JSON.stringify(meta)}` : '';
      return `[${timestamp}] [${level.toUpperCase()}] ${workerPrefix}${message}${metaStr}${stackTrace}`;
    })
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({
      filename: path.join(logDir, 'combined.log')
    })
  ]
});

/**
 * Wrapper class to maintain existing API
 */
export class Logger {
  constructor(
    private logLevel: LogLevel = LogLevel.INFO,
    private workerId?: string
  ) {}

  private formatMessage(message: string): string {
    if (this.workerId) {
      return `[Worker-${this.workerId}] ${message}`;
    }
    return message;
  }

  info(message: string, meta?: Record<string, any>): void {
    winstonLogger.info(this.formatMessage(message), meta);
  }

  error(message: string, meta?: Record<string, any>): void {
    winstonLogger.error(this.formatMessage(message), meta);
  }

  warn(message: string, meta?: Record<string, any>): void {
    winstonLogger.warn(this.formatMessage(message), meta);
  }

  debug(message: string, meta?: Record<string, any>): void {
    winstonLogger.debug(this.formatMessage(message), meta);
  }
}

// Export singleton logger instance
export const logger = new Logger(LogLevel.INFO, process.env.MOCHA_WORKER_ID);

export default logger;

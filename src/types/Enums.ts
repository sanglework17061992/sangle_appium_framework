/**
 * Platform types supported by the framework
 */
export enum PlatformType {
  ANDROID = 'android',
  IOS = 'ios'
}

/**
 * Device types
 */
export enum DeviceType {
  EMULATOR = 'emulator',
  REAL = 'real'
}

/**
 * Log levels for framework logging
 */
export enum LogLevel {
  DEBUG = 'debug',
  INFO = 'info',
  WARN = 'warn',
  ERROR = 'error'
}

/**
 * Action types for element interactions
 */
export enum ActionType {
  CLICK = 'click',
  TYPE = 'type',
  CLEAR = 'clear',
  TAP = 'tap',
  LONG_PRESS = 'longpress',
  DOUBLE_TAP = 'doubletap',
  SWIPE = 'swipe',
  SCROLL = 'scroll',
  // Read operation
  READ = 'read'
}

/**
 * Check types for element actionability
 * These define what conditions must be met before performing actions
 */
export enum Check {
  VISIBLE = 'visible',
  STABLE = 'stable',
  ENABLED = 'enabled',
  DISPLAYED = 'displayed',
}

/**
 * Configuration value types for parsing
 */
export enum ConfigType {
  STRING = 'string',
  NUMBER = 'number',
  BOOLEAN = 'boolean'
}

/**
 * Execution modes
 */
export enum ExecutionMode {
  PARALLEL = 'parallel',
  SEQUENTIAL = 'sequential'
}

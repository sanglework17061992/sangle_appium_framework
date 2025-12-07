import { config } from 'dotenv';
import { PlatformType, LogLevel, ConfigType, DeviceType } from '@enums';
import type { DeviceConfig, TimeoutConfig, AppConfig, ConfigKey } from '@configTypes';
import { DEFAULT_CONFIG, AUTOMATION_NAMES, DEVICE_NAMES } from '@config/Constants';
import { SanError, ErrorType } from '@errors';

// Load environment variables from .env file
config();

/**
 * ConfigLoader - Loads configuration from environment variables
 */
export class ConfigLoader {
  private static instance: ConfigLoader;

  private constructor() {}

  static getInstance(): ConfigLoader {
    if (!ConfigLoader.instance) {
      ConfigLoader.instance = new ConfigLoader();
    }
    return ConfigLoader.instance;
  }

  /**
   * Generic config parser - converts env values to specified type
   * Supports: STRING, NUMBER, BOOLEAN
   */
  private parseConfig(
    envKey: ConfigKey | string,
    defaultValue: any,
    type: ConfigType = ConfigType.STRING
  ): any {
    const envValue = process.env[envKey];

    if (envValue === undefined || envValue === null) {
      return defaultValue;
    }

    switch (type) {
      case ConfigType.NUMBER:
        return Number(envValue);
      case ConfigType.BOOLEAN:
        return envValue.toLowerCase() === 'true';
      case ConfigType.STRING:
      default:
        return envValue;
    }
  }

  /**
   * Get device configuration
   */
  getDeviceConfig(): DeviceConfig {
    const platform = this.parseConfig(
      'PLATFORM',
      DEFAULT_CONFIG.PLATFORM,
      ConfigType.STRING
    ) as PlatformType;

    const deviceType = this.parseConfig(
      'DEVICE_TYPE',
      DEFAULT_CONFIG.DEVICE_TYPE,
      ConfigType.STRING
    ) as DeviceType;

    const automationName = this.parseConfig(
      'AUTOMATION_NAME',
      platform === PlatformType.ANDROID
        ? AUTOMATION_NAMES.ANDROID
        : AUTOMATION_NAMES.IOS,
      ConfigType.STRING
    );

    const deviceName = this.parseConfig(
      'DEVICE_NAME',
      platform === PlatformType.ANDROID
        ? DEVICE_NAMES.ANDROID
        : DEVICE_NAMES.IOS,
      ConfigType.STRING
    );

    return {
      name: deviceName,
      platform,
      deviceType,
      udid: this.parseConfig('UDID', undefined, ConfigType.STRING),
      automationName,
    };
  }

  /**
   * Get app configuration
   */
  getAppConfig(): AppConfig {
    return {
      appPath: this.parseConfig('APP_PATH', undefined, ConfigType.STRING),
      bundleId: this.parseConfig('BUNDLE_ID', undefined, ConfigType.STRING),
      appPackage: this.parseConfig('APP_PACKAGE', undefined, ConfigType.STRING),
      appActivity: this.parseConfig('APP_ACTIVITY', undefined, ConfigType.STRING),
    };
  }

  /**
   * Get Appium server host
   */
  getAppiumHost(): string {
    return this.parseConfig(
      'APPIUM_HOST',
      DEFAULT_CONFIG.APPIUM_HOST,
      ConfigType.STRING
    );
  }

  /**
   * Get Appium server port
   */
  getAppiumPort(): number {
    return this.parseConfig(
      'APPIUM_PORT',
      DEFAULT_CONFIG.APPIUM_PORT,
      ConfigType.NUMBER
    );
  }

  /**
   * Get base URL for application under test
   * For mobile, this might be used for web-based tests
   */
  getBaseUrl(): string {
    const baseUrl = this.parseConfig('BASE_URL', undefined, ConfigType.STRING);
    if (!baseUrl) {
      throw new SanError('BASE_URL is not configured', {
        type: ErrorType.ConfigurationError,
        operation: 'getBaseUrl',
        reason: 'BASE_URL environment variable must be set'
      });
    }
    // Remove trailing slash to avoid double slashes when concatenating
    return baseUrl.replace(/\/$/, '');
  }

  /**
   * Get log level from configuration
   */
  getLogLevel(): LogLevel {
    const logLevel = this.parseConfig(
      'LOG_LEVEL',
      DEFAULT_CONFIG.LOG_LEVEL,
      ConfigType.STRING
    ).toLowerCase();

    if (!Object.values(LogLevel).includes(logLevel as LogLevel)) {
      return LogLevel.INFO;
    }

    return logLevel as LogLevel;
  }

  /**
   * Get timeout configuration for element operations
   */
  getTimeoutConfig(): TimeoutConfig {
    return {
      element: this.parseConfig(
        'ELEMENT_TIMEOUT',
        DEFAULT_CONFIG.ELEMENT_TIMEOUT,
        ConfigType.NUMBER
      ),
      page: this.parseConfig(
        'PAGE_LOAD_TIMEOUT',
        DEFAULT_CONFIG.PAGE_LOAD_TIMEOUT,
        ConfigType.NUMBER
      ),
      implicit: this.parseConfig(
        'IMPLICIT_TIMEOUT',
        DEFAULT_CONFIG.IMPLICIT_TIMEOUT,
        ConfigType.NUMBER
      ),
      explicit: this.parseConfig(
        'ELEMENT_TIMEOUT',
        DEFAULT_CONFIG.ELEMENT_TIMEOUT,
        ConfigType.NUMBER
      ),
    };
  }
}

// Export singleton instance
export const configLoader = ConfigLoader.getInstance();

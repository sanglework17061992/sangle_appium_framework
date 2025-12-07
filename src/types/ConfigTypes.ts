import { PlatformType, DeviceType } from './Enums';

/**
 * Device configuration for Appium driver
 */
export interface DeviceConfig {
  name: string;
  platform: PlatformType;
  deviceType: DeviceType;
  udid?: string;
  automationName?: string;
}

/**
 * Appium server configuration
 */
export interface AppiumServerConfig {
  host: string;
  port: number;
  basePath?: string;
}

/**
 * App configuration
 */
export interface AppConfig {
  appPath?: string;
  bundleId?: string;
  appPackage?: string;
  appActivity?: string;
}

/**
 * Timeout configuration
 */
export interface TimeoutConfig {
  element: number;
  page: number;
  implicit: number;
  explicit: number;
}

/**
 * Complete device capabilities
 */
export interface DeviceCapabilities {
  platformName: string;
  'appium:automationName'?: string;
  'appium:deviceName'?: string;
  'appium:udid'?: string;
  'appium:app'?: string;
  'appium:appPackage'?: string;
  'appium:appActivity'?: string;
  'appium:bundleId'?: string;
  'appium:noReset'?: boolean;
  'appium:autoGrant'?: boolean;
  // Support old style for backwards compatibility
  automationName?: string;
  deviceName?: string;
  udid?: string;
  appPath?: string;
  appPackage?: string;
  appActivity?: string;
  bundleId?: string;
  noReset?: boolean;
  autoGrant?: boolean;
  [key: string]: any;
}

/**
 * Appium driver config
 */
export interface AppiumDriverConfig {
  device: DeviceConfig;
  server: AppiumServerConfig;
  app?: AppConfig;
  timeouts: TimeoutConfig;
  capabilities?: Partial<DeviceCapabilities>;
}

/**
 * Configuration key enum for easier type-safe access
 */
export enum ConfigKey {
  PLATFORM = 'PLATFORM',
  DEVICE_TYPE = 'DEVICE_TYPE',
  UDID = 'UDID',
  APPIUM_HOST = 'APPIUM_HOST',
  APPIUM_PORT = 'APPIUM_PORT',
  APP_PATH = 'APP_PATH',
  BUNDLE_ID = 'BUNDLE_ID',
  APP_PACKAGE = 'APP_PACKAGE',
  APP_ACTIVITY = 'APP_ACTIVITY',
  AUTOMATION_NAME = 'AUTOMATION_NAME',
  BASE_URL = 'BASE_URL',
  LOG_LEVEL = 'LOG_LEVEL',
  DEFAULT_TIMEOUT = 'DEFAULT_TIMEOUT',
  ELEMENT_TIMEOUT = 'ELEMENT_TIMEOUT',
  PAGE_LOAD_TIMEOUT = 'PAGE_LOAD_TIMEOUT'
}

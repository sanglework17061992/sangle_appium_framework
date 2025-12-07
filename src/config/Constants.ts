import { PlatformType, DeviceType } from '@enums';

/**
 * Framework constants for Appium configurations and defaults
 */

// Appium server defaults
export const APPIUM_SERVER = {
  DEFAULT_HOST: 'localhost',
  DEFAULT_PORT: 4723,
  BASE_PATH: '/',
} as const;

// Default automation names by platform
export const AUTOMATION_NAMES = {
  ANDROID: 'UIAutomator2',
  IOS: 'XCUITest',
} as const;

// Default device names
export const DEVICE_NAMES = {
  ANDROID: 'Android Emulator',
  IOS: 'iPhone 15 Simulator',
} as const;

// Default configuration values
export const DEFAULT_CONFIG = {
  PLATFORM: PlatformType.ANDROID,
  DEVICE_TYPE: DeviceType.EMULATOR,
  LOG_LEVEL: 'info',
  APPIUM_HOST: APPIUM_SERVER.DEFAULT_HOST,
  APPIUM_PORT: APPIUM_SERVER.DEFAULT_PORT,
  ELEMENT_TIMEOUT: 30000,
  PAGE_LOAD_TIMEOUT: 30000,
  IMPLICIT_TIMEOUT: 10000,
};

// Framework timing constants
export const TIMING = {
  DEFAULT_RETRY_INTERVAL: 100,
  DEFAULT_ASSERTION_TIMEOUT: 5000,
  STABILITY_CHECK_DELAY: 250,
  STALE_RETRY_DELAY: 100,
  MAX_STALE_RETRIES: 3,
  LONG_PRESS_DURATION: 1000,
  TAP_DELAY: 100,
} as const;

// Mobile gesture constants
export const MOBILE_GESTURES = {
  SWIPE_SPEED: 1000,
  SCROLL_SPEED: 1000,
  DRAG_DURATION: 1000,
  TAP_COUNT: 1,
} as const;

// Element locator strategies supported by Appium/WebDriverIO
export const LOCATOR_STRATEGIES = {
  ACCESSIBILITY_ID: 'accessibility id',
  CLASS_NAME: 'class name',
  XPATH: 'xpath',
  CSS_SELECTOR: 'css selector',
  ID: 'id',
  NAME: 'name',
  PREDICATE: 'predicate string',
  CLASS_CHAIN: 'class chain',
  ANDROID_UIAUTOMATOR: '-android uiautomator',
  ANDROID_DATAMATCHER: '-android datamatcher',
  ANDROID_VIEWTAG: '-android viewtag',
} as const;

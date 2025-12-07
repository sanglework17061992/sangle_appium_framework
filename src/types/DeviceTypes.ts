/**
 * Device-specific types and interfaces for Appium
 */

export interface DeviceInfo {
  name: string;
  model: string;
  osVersion: string;
}

export interface ScreenSize {
  width: number;
  height: number;
}

export interface DeviceStatus {
  isConnected: boolean;
  isAuthorized: boolean;
  isEmulator: boolean;
}

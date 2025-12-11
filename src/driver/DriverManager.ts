import { configLoader, ConfigLoader } from '@config/ConfigLoader';
import { logger, Logger } from '@utils/Logger';
import { DeviceConfig, DeviceCapabilities } from '@configTypes';
import { PlatformType, ExecutionMode } from '@enums';
import { SanError, ErrorType } from '@errors';
import { AUTOMATION_NAMES, APPIUM_SERVER } from '@config/Constants';

/**
 * Device driver for Appium with WebDriverIO
 * Handles driver lifecycle and provides controlled access
 * Auto-detects parallel vs sequential mode from MOCHA_WORKER_ID
 */
export class DriverManager {
  private currentDriver: any = null; // WebDriverIO RemoteClient type
  private readonly isParallel: boolean;
  private readonly workerId: string;
  private readonly drivers: Map<string, any> = new Map();

  constructor(
    private readonly config: ConfigLoader,
    private readonly log: Logger
  ) {
    // Auto-detect parallel mode from Mocha environment
    this.isParallel = !!process.env.MOCHA_WORKER_ID;
    this.workerId = process.env.MOCHA_WORKER_ID || 'main';

    this.log.info(`DriverManager initialized - Mode: ${this.getMode().toUpperCase()}, Worker: ${this.workerId}`);
  }

  /**
   * Get driver key for parallel/sequential mode
   * Ensures consistent key format across all operations
   */
  private getDriverKey(): string {
    return `driver-${this.workerId}`;
  }

  /**
   * Build Appium capabilities based on device configuration
   */
  private buildCapabilities(device: DeviceConfig): DeviceCapabilities {
    const capabilities: DeviceCapabilities = {
      platformName: device.platform === PlatformType.ANDROID ? 'Android' : 'iOS',
      'appium:automationName': device.automationName || AUTOMATION_NAMES[device.platform.toUpperCase() as keyof typeof AUTOMATION_NAMES],
      'appium:deviceName': device.name,
      'appium:newCommandTimeout': 300,
      'appium:autoGrantPermissions': true,
      'appium:noReset': true,
      'appium:dontStopAppOnReset': true,
      'appium:autoLaunch': true,
      'appium:uiautomator2ServerLaunchTimeout': 60000,
      'appium:uiautomator2ServerInstallTimeout': 60000,
    };

    if (device.udid) {
      capabilities['appium:udid'] = device.udid;
    }

    // Add app configuration if available
    const appConfig = this.config.getAppConfig();
    if (appConfig.appPath) {
      capabilities['appium:app'] = appConfig.appPath;
    }
    if (appConfig.appPackage) {
      capabilities['appium:appPackage'] = appConfig.appPackage;
    }
    if (appConfig.appActivity) {
      capabilities['appium:appActivity'] = appConfig.appActivity;
    }
    if (appConfig.bundleId) {
      capabilities['appium:bundleId'] = appConfig.bundleId;
    }

    return capabilities;
  }

  /**
   * Create driver with configuration
   * In parallel mode: creates/reuses per-worker driver
   * In sequential mode: creates single driver
   */
  async createDriver(additionalConfig?: Partial<DeviceConfig>): Promise<any> {
    let deviceName = '';
    let driverKey = '';

    try {
      const deviceConfig = this.config.getDeviceConfig();
      const finalConfig = additionalConfig ? { ...deviceConfig, ...additionalConfig } : deviceConfig;
      deviceName = finalConfig.name;
      driverKey = this.getDriverKey();

      // In parallel mode, check if driver already exists for this worker
      if (this.isParallel && this.drivers.has(driverKey)) {
        this.log.info(`Reusing existing driver for device: ${deviceName}`);
        this.currentDriver = this.drivers.get(driverKey)!;
        return this.currentDriver;
      }

      this.log.info(`Initializing Appium driver for device: ${deviceName}`);

      // Build Appium options
      const capabilities = this.buildCapabilities(finalConfig);
      const timeouts = this.config.getTimeoutConfig();

      const opts: any = {
        hostname: this.config.getAppiumHost(),
        port: this.config.getAppiumPort(),
        path: APPIUM_SERVER.BASE_PATH,
        capabilities: {
          alwaysMatch: capabilities,
        },
        connectionRetryTimeout: timeouts.page,
        connectionRetryCount: 3,
      };

      // Initialize WebDriverIO client
      const { remote } = await import('webdriverio');
      const driver = await remote(opts);

      // Set implicit timeout
      await driver.setTimeouts(timeouts.implicit);

      this.currentDriver = driver;

      // Store driver in parallel map if in parallel mode
      this.drivers.set(driverKey, driver);
      this.log.info(`Appium driver created successfully for device: ${deviceName}`);

      return driver;
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Unknown error';
      throw new SanError(`Failed to initialize Appium driver for ${deviceName || 'unknown device'}`, {
        type: ErrorType.DriverError,
        operation: 'createDriver',
        reason: errorMsg,
        context: {
          device: deviceName,
          workerId: this.workerId,
          isParallel: this.isParallel,
          driverKey: driverKey
        },
        lastError: error instanceof Error ? error : undefined
      });
    }
  }

  /**
   * Get current driver
   */
  getDriver(): any {
    if (!this.currentDriver) {
      throw new SanError('Driver not initialized. Call createDriver() first.', {
        type: ErrorType.DriverError,
        operation: 'getDriver'
      });
    }
    return this.currentDriver;
  }

  /**
   * Quit driver
   * In parallel mode: quits worker-specific driver
   * In sequential mode: quits single driver
   */
  async quitDriver(): Promise<void> {
    if (this.currentDriver) {
      try {
        await this.currentDriver.deleteSession();
        const driverKey = this.getDriverKey();

        if (this.isParallel) {
          this.drivers.delete(driverKey);
        }
        this.log.info('Appium driver quit successfully');
      } catch (error) {
        this.log.error(`Error quitting driver: ${error instanceof Error ? error.message : 'Unknown error'}`);
      } finally {
        this.currentDriver = null;
      }
    }
  }

  /**
   * Get execution mode
   */
  getMode(): ExecutionMode {
    return this.isParallel ? ExecutionMode.PARALLEL : ExecutionMode.SEQUENTIAL;
  }

  /**
   * Get worker ID
   */
  getWorkerId(): string {
    return this.workerId;
  }

  /**
   * Get active driver count (for monitoring)
   */
  getActiveDriverCount(): number {
    return this.drivers.size;
  }
}

// Export default instance
export const defaultDriverManager = new DriverManager(configLoader, logger);

export default defaultDriverManager;

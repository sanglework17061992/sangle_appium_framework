import { BasePage } from './BasePage';
import { SanElement } from '@core/elements/SanElement';
import { logger } from '@utils/Logger';

/**
 * Android Settings App Page Object
 * Tests basic Android Settings navigation to verify device setup
 */
export class SettingsPage extends BasePage {
  // Common Android Settings elements
  public readonly settingsTitle = SanElement.xpath('//android.widget.FrameLayout[@content-desc="Settings"]');
  public readonly aboutPhone = SanElement.xpath('//android.widget.FrameLayout[@content-desc="About phone"]');
  public readonly displaySettings = SanElement.xpath('//android.widget.FrameLayout[@content-desc="Display"]');
  public readonly deviceInfoHeader = SanElement.xpath('//android.widget.TextView[@text="About phone"]');
  
  /**
   * Get setting element by text
   */
  private getSettingByText(text: string): SanElement {
    return SanElement.xpath(`//android.widget.TextView[@text="${text}"]`);
  }

  /**
   * Navigate to About Phone
   */
  async navigateToAboutPhone(): Promise<void> {
    logger.info('Navigating to About phone settings');
    const aboutPhoneOption = this.getSettingByText('About phone');
    await aboutPhoneOption.tap();
  }

  /**
   * Check if About Phone is displayed
   */
  async isAboutPhoneDisplayed(): Promise<boolean> {
    logger.info('Checking if About phone option is displayed');
    return await this.getSettingByText('About phone').isDisplayed();
  }

  /**
   * Get device name/model
   */
  async getDeviceName(): Promise<string> {
    logger.info('Getting device name from settings');
    const deviceNameElement = SanElement.xpath('//android.widget.TextView[@resource-id="android:id/title"]');
    return await deviceNameElement.getText();
  }

  /**
   * Get Android version
   */
  async getAndroidVersion(): Promise<string> {
    logger.info('Getting Android version from settings');
    const versionElement = SanElement.xpath('//android.widget.TextView[contains(@text, "Android")]');
    return await versionElement.getText();
  }

  /**
   * Go back to home
   */
  async goToHome(): Promise<void> {
    logger.info('Going back to home');
    await this.goBack();
  }
}

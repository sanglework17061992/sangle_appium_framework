import { describe, it, before, after } from 'mocha';
import { BaseTest } from '../src/tests/BaseTest';
import { SonosPage } from '../src/pages/SonosPage';
import { logger } from '../src/utils/Logger';
import { expect } from '../src/assertion';

/**
 * Sonos App Tests
 * Join Existing System Flow
 */
class SonosTest extends BaseTest<SonosPage> {
  protected createPage(): SonosPage {
    return new SonosPage();
  }
}

describe('Sonos App - Join Existing System', () => {
  const test = new SonosTest();
  let page: SonosPage;

  before(async function() {
    this.timeout(120000);
    logger.info('Connecting to Android device');
    await test.setupDriver();
    page = test.getPage();
    logger.info('Sonos app launched successfully');
  });

  after(async () => {
    await test.teardownDriver();
  });

  it('should join existing system', async () => {
    logger.info('Starting Join Existing System flow');
    
    // Step 1: Click Join existing system
    await page.selectJoinExistingSystem();
    logger.info('Successfully selected Join existing system');
    
    // Step 2: Assert Terms of Use screen is displayed
    await expect(page.termsTitle).toBeVisible();
    logger.info('Terms of Use screen verified');
    
    // Step 3: Scroll to bottom to enable Accept button
    await page.scrollTermsToBottom();
    logger.info('Scrolled Terms of Use to bottom');
    
    // Step 4: Assert Accept button is now enabled
    await expect(page.acceptButton).toBeEnabled();
    logger.info('Accept button verified as enabled');
    
    // Step 5: Click Accept button
    await page.clickAcceptButton();
    logger.info('Clicked Accept button');
    
    // Step 6: Assert Bluetooth permission screen is displayed
    await expect(page.bluetoothTitle).toBeVisible();
    logger.info('Bluetooth permission screen verified');
    
    // Step 7: Click Continue button
    await page.clickContinueButton();
    logger.info('Clicked Continue button');
    
    // Step 8: Assert system permission dialog is displayed
    await expect(page.permissionDialog).toBeVisible();
    logger.info('System permission dialog verified');
    
    // Step 9: Click Allow on Bluetooth permission dialog
    await page.clickAllowPermission();
    logger.info('Clicked Allow on Bluetooth system permission dialog');
    
    // Step 10: Assert location permission screen is displayed
    await expect(page.locationTitle).toBeVisible();
    logger.info('Location permission screen verified');
    
    // Step 11: Click Continue button on location permission screen
    await page.clickLocationContinueButton();
    logger.info('Clicked Continue button on location permission screen');
    
    // Step 12: Assert system permission dialog for location is displayed
    await expect(page.permissionDialog).toBeVisible();
    logger.info('Location system permission dialog verified');
    
    // Step 13: Click Only this time on location permission dialog
    await page.clickOnlyThisTime();
    logger.info('Clicked Only this time on location system permission dialog');
    
    // Step 14: Assert notification permission screen is displayed
    await expect(page.notificationTitle).toBeVisible();
    logger.info('Notification permission screen verified');
    
    // Step 15: Click Continue button on notification permission screen
    await page.clickNotificationContinueButton();
    logger.info('Clicked Continue button on notification permission screen');
    
    // Step 16: Assert system permission dialog for notification is displayed
    await expect(page.permissionDialog).toBeVisible();
    logger.info('Notification system permission dialog verified');
    
    // Step 17: Click Allow on notification permission dialog
    await page.clickAllowPermission();
    logger.info('Clicked Allow on notification system permission dialog');
    
    // Step 18: Assert multiple systems found screen is displayed
    await expect(page.multipleSystemsMessage).toBeVisible();
    logger.info('Multiple systems found screen verified');
    
    // Step 19: Click Continue button on multiple systems found screen
    await page.clickMultipleSystemsContinueButton();
    logger.info('Clicked Continue button on multiple systems found screen');
    
    // Step 20: Assert system selection screen is displayed
    await expect(page.systemTitle).toBeVisible();
    logger.info('System selection screen verified');
    
    // Step 21: Find and select system containing device with serial *EE-47*
    await page.findAndSelectSystemByDeviceSerial('EE-47');
    logger.info('Found and selected system containing device with serial EE-47');
  });
});

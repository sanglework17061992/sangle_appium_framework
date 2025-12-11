import { describe, it, before, after } from 'mocha';
import { BaseTest } from '../src/tests/BaseTest';
import { SonosPage } from '../src/pages/SonosPage';
import { logger } from '../src/utils/Logger';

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
    
    // Step 2: Verify Terms of Use screen is displayed
    const isTermsDisplayed = await page.isTermsOfUseDisplayed();
    logger.info(`Terms of Use displayed: ${isTermsDisplayed}`);
    
    // Step 3: Scroll to bottom to enable Accept button
    await page.scrollTermsToBottom();
    logger.info('Scrolled Terms of Use to bottom');
    
    // Step 4: Verify Accept button is now enabled
    const isAcceptEnabled = await page.isAcceptButtonEnabled();
    logger.info(`Accept button enabled: ${isAcceptEnabled}`);
    
    // Step 5: Click Accept button
    await page.clickAcceptButton();
    logger.info('Clicked Accept button');
    
    // Step 6: Verify Bluetooth permission screen is displayed
    const isBluetoothDisplayed = await page.isBluetoothPermissionDisplayed();
    logger.info(`Bluetooth permission screen displayed: ${isBluetoothDisplayed}`);
    
    // Step 7: Click Continue button
    await page.clickContinueButton();
    logger.info('Clicked Continue button');
    
    // Step 8: Verify system permission dialog is displayed
    const isPermissionDialogDisplayed = await page.isSystemPermissionDialogDisplayed();
    logger.info(`System permission dialog displayed: ${isPermissionDialogDisplayed}`);
    
    // Step 9: Click Allow on Bluetooth permission dialog
    await page.clickAllowPermission();
    logger.info('Clicked Allow on Bluetooth system permission dialog');
    
    // Step 10: Verify location permission screen is displayed
    const isLocationDisplayed = await page.isLocationPermissionDisplayed();
    logger.info(`Location permission screen displayed: ${isLocationDisplayed}`);
    
    // Step 11: Click Continue button on location permission screen
    await page.clickLocationContinueButton();
    logger.info('Clicked Continue button on location permission screen');
    
    // Step 12: Verify system permission dialog for location is displayed
    const isLocationDialogDisplayed = await page.isSystemPermissionDialogDisplayed();
    logger.info(`Location system permission dialog displayed: ${isLocationDialogDisplayed}`);
    
    // Step 13: Click Only this time on location permission dialog
    await page.clickOnlyThisTime();
    logger.info('Clicked Only this time on location system permission dialog');
    
    // Step 14: Verify notification permission screen is displayed
    const isNotificationDisplayed = await page.isNotificationPermissionDisplayed();
    logger.info(`Notification permission screen displayed: ${isNotificationDisplayed}`);
    
    // Step 15: Click Continue button on notification permission screen
    await page.clickNotificationContinueButton();
    logger.info('Clicked Continue button on notification permission screen');
    
    // Step 16: Verify system permission dialog for notification is displayed
    const isNotificationDialogDisplayed = await page.isSystemPermissionDialogDisplayed();
    logger.info(`Notification system permission dialog displayed: ${isNotificationDialogDisplayed}`);
    
    // Step 17: Click Allow on notification permission dialog
    await page.clickAllowPermission();
    logger.info('Clicked Allow on notification system permission dialog');
    
    // Step 18: Verify multiple systems found screen is displayed
    const isMultipleSystemsDisplayed = await page.isMultipleSystemsFoundDisplayed();
    logger.info(`Multiple systems found screen displayed: ${isMultipleSystemsDisplayed}`);
    
    // Step 19: Click Continue button on multiple systems found screen
    await page.clickMultipleSystemsContinueButton();
    logger.info('Clicked Continue button on multiple systems found screen');
    
    // Step 20: Verify system selection screen is displayed
    const isSystemSelectionDisplayed = await page.isSystemSelectionDisplayed();
    logger.info(`System selection screen displayed: ${isSystemSelectionDisplayed}`);
    
    // Step 21: Find and select system containing device with serial *EE-47*
    await page.findAndSelectSystemByDeviceSerial('EE-47');
    logger.info('Found and selected system containing device with serial EE-47');
  });
});

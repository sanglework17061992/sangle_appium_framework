import { BasePage } from './BasePage';
import { SanElement } from '@core/elements/SanElement';
import { logger } from '@utils/Logger';

/**
 * Sonos App Page Object
 * Automates the Sonos mobile application
 * 
 * To use this page object:
 * 1. Use Appium Inspector to find element locators
 * 2. Add the locators below as public readonly properties
 * 3. Implement action methods using the locators
 */
export class SonosPage extends BasePage {
  // ===========================================
  // Element Locators - Setup Screen
  // ===========================================
  
  public readonly sonosLogo = SanElement.xpath('//android.widget.ImageView[@content-desc="Sonos logo"]');
  public readonly speakerOrComponentButton = SanElement.xpath('//android.widget.TextView[@text="Speaker or component"]/parent::android.view.View');
  public readonly headphonesButton = SanElement.xpath('//android.widget.TextView[@text="Headphones"]/parent::android.view.View');
  public readonly joinExistingSystemButton = SanElement.xpath('//android.widget.TextView[@text="Join existing system"]/parent::android.view.View');

  // ===========================================
  // Element Locators - Terms of Use Screen
  // ===========================================
  
  public readonly termsTitle = SanElement.xpath('//android.widget.TextView[@text="Terms of Use, License and Warranty Agreement"]');
  public readonly termsScrollView = SanElement.xpath('//android.widget.ScrollView');
  public readonly acceptButton = SanElement.xpath('//android.widget.TextView[@text="Accept"]/parent::android.view.View');
  public readonly cancelButton = SanElement.xpath('//android.widget.TextView[@text="Cancel"]/parent::android.view.View');

  // ===========================================
  // Element Locators - Bluetooth Permission Screen
  // ===========================================
  
  public readonly bluetoothTitle = SanElement.xpath('//android.view.View[@content-desc="Allow Sonos to use Bluetooth"]');
  public readonly bluetoothDescription = SanElement.xpath('//android.view.View[contains(@content-desc, "Sonos needs permission to use your mobile")]');
  public readonly continueButton = SanElement.xpath('//android.widget.Button[@content-desc="Continue"]/parent::android.view.View');

  // ===========================================
  // Element Locators - Android System Permission Dialog
  // ===========================================
  
  public readonly permissionDialog = SanElement.xpath('//android.widget.TextView[@resource-id="com.android.permissioncontroller:id/permission_message"]');
  public readonly allowPermissionButton = SanElement.xpath('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]');
  public readonly allowForegroundButton = SanElement.xpath('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_foreground_only_button"]');
  public readonly allowOneTimeButton = SanElement.xpath('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_one_time_button"]');
  public readonly denyPermissionButton = SanElement.xpath('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_deny_button"]');
  public readonly permissionMessage = SanElement.xpath('//android.widget.TextView[@resource-id="com.android.permissioncontroller:id/permission_message"]');

  // ===========================================
  // Element Locators - Location Permission Screen
  // ===========================================
  
  public readonly locationTitle = SanElement.xpath('//android.view.View[@content-desc="Allow Sonos to use your location"]');
  public readonly locationDescription = SanElement.xpath('//android.view.View[contains(@content-desc, "Sonos needs permission to access your precise location")]');
  public readonly locationContinueButton = SanElement.xpath('//android.widget.Button[@content-desc="Continue"]/parent::android.view.View');

  // ===========================================
  // Element Locators - Notification Permission Screen
  // ===========================================
  
  public readonly notificationTitle = SanElement.xpath('//android.view.View[@content-desc="Turn on notifications"]');
  public readonly notificationDescription = SanElement.xpath('//android.view.View[contains(@content-desc, "Stay tuned to the latest news from Sonos")]');
  public readonly notificationContinueButton = SanElement.xpath('//android.widget.Button[@content-desc="Continue"]/parent::android.view.View');

  // ===========================================
  // Element Locators - Multiple Systems Found Screen
  // ===========================================
  
  public readonly multipleSystemsMessage = SanElement.xpath('//android.view.View[contains(@content-desc, "We found multiple Sonos systems")]');
  public readonly multipleSystemsContinueButton = SanElement.xpath('//android.widget.Button[@content-desc="Continue"]');

  // ===========================================
  // Element Locators - System Selection Screen
  // ===========================================
  
  public readonly systemTitle = SanElement.xpath('//android.view.View[contains(@content-desc, "Sonos System")]');
  public readonly selectButton = SanElement.xpath('//android.widget.Button[@content-desc="Select"]');
  public readonly systemCarousel = SanElement.xpath('//android.view.View[@scrollable="true"]');
  public readonly seekBar = SanElement.xpath('//android.widget.SeekBar[contains(@content-desc, "System")]');

  /**
   * Get element by text
   */
  private getElementByText(text: string): SanElement {
    return SanElement.xpath(`//android.widget.TextView[@text="${text}"]`);
  }

  /**
   * Get element by content description
   */
  private getElementByContentDesc(contentDesc: string): SanElement {
    return SanElement.accessibilityId(contentDesc);
  }

  // ===========================================
  // Setup Methods
  // ===========================================

  /**
   * Select "Join existing system" option
   */
  async selectJoinExistingSystem(): Promise<void> {
    logger.info('Selecting Join existing system');
    await this.joinExistingSystemButton.tap();
  }

  /**
   * Select "Speaker or component" option
   */
  async selectSpeakerOrComponent(): Promise<void> {
    logger.info('Selecting Speaker or component');
    await this.speakerOrComponentButton.tap();
  }

  /**
   * Select "Headphones" option
   */
  async selectHeadphones(): Promise<void> {
    logger.info('Selecting Headphones');
    await this.headphonesButton.tap();
  }

  /**
   * Check if setup screen is displayed
   */
  async isSetupScreenDisplayed(): Promise<boolean> {
    logger.info('Checking if setup screen is displayed');
    return await this.sonosLogo.isDisplayed();
  }

  // ===========================================
  // Terms of Use Methods
  // ===========================================

  /**
   * Check if Terms of Use screen is displayed
   */
  async isTermsOfUseDisplayed(): Promise<boolean> {
    logger.info('Checking if Terms of Use screen is displayed');
    return await this.termsTitle.isDisplayed();
  }

  /**
   * Scroll to bottom of Terms of Use to enable Accept button
   */
  async scrollTermsToBottom(): Promise<void> {
    logger.info('Scrolling Terms of Use to bottom');
    
    // Scroll down multiple times to reach the bottom
    for (let i = 0; i < 5; i++) {
      await this.driver.execute('mobile: scrollGesture', {
        left: 540,
        top: 1200,
        width: 400,
        height: 600,
        direction: 'down',
        percent: 100
      });
      logger.info(`Scroll iteration ${i + 1}`);
    }
    
    logger.info('Finished scrolling to bottom');
  }

  /**
   * Check if Accept button is enabled
   */
  async isAcceptButtonEnabled(): Promise<boolean> {
    logger.info('Checking if Accept button is enabled');
    return await this.acceptButton.isEnabled();
  }

  /**
   * Click Accept button on Terms of Use
   */
  async clickAcceptButton(): Promise<void> {
    logger.info('Clicking Accept button');
    await this.acceptButton.tap();
  }

  /**
   * Click Cancel button on Terms of Use
   */
  async clickCancelButton(): Promise<void> {
    logger.info('Clicking Cancel button');
    await this.cancelButton.tap();
  }

  // ===========================================
  // Bluetooth Permission Methods
  // ===========================================

  /**
   * Check if Bluetooth permission screen is displayed
   */
  async isBluetoothPermissionDisplayed(): Promise<boolean> {
    logger.info('Checking if Bluetooth permission screen is displayed');
    return await this.bluetoothTitle.isDisplayed();
  }

  /**
   * Click Continue button on Bluetooth permission screen
   */
  async clickContinueButton(): Promise<void> {
    logger.info('Clicking Continue button');
    await this.continueButton.tap();
  }

  // ===========================================
  // Android System Permission Methods
  // ===========================================

  /**
   * Check if system permission dialog is displayed
   */
  async isSystemPermissionDialogDisplayed(): Promise<boolean> {
    logger.info('Checking if system permission dialog is displayed');
    return await this.allowPermissionButton.isDisplayed();
  }

  /**
   * Click Allow on system permission dialog
   */
  async clickAllowPermission(): Promise<void> {
    logger.info('Clicking Allow on system permission dialog');
    await this.allowPermissionButton.tap();
  }

  /**
   * Click While using the app on system permission dialog
   */
  async clickWhileUsingApp(): Promise<void> {
    logger.info('Clicking While using the app on system permission dialog');
    await this.allowForegroundButton.tap();
  }

  /**
   * Click Only this time on system permission dialog
   */
  async clickOnlyThisTime(): Promise<void> {
    logger.info('Clicking Only this time on system permission dialog');
    await this.allowOneTimeButton.tap();
  }

  /**
   * Click Don't allow on system permission dialog
   */
  async clickDenyPermission(): Promise<void> {
    logger.info('Clicking Don\'t allow on system permission dialog');
    await this.denyPermissionButton.tap();
  }

  // ===========================================
  // Location Permission Methods
  // ===========================================

  /**
   * Check if location permission screen is displayed
   */
  async isLocationPermissionDisplayed(): Promise<boolean> {
    logger.info('Checking if location permission screen is displayed');
    return await this.locationTitle.isDisplayed();
  }

  /**
   * Click Continue button on location permission screen
   */
  async clickLocationContinueButton(): Promise<void> {
    logger.info('Clicking Continue button on location permission screen');
    await this.locationContinueButton.tap();
  }

  // ===========================================
  // Notification Permission Methods
  // ===========================================

  /**
   * Check if notification permission screen is displayed
   */
  async isNotificationPermissionDisplayed(): Promise<boolean> {
    logger.info('Checking if notification permission screen is displayed');
    return await this.notificationTitle.isDisplayed();
  }

  /**
   * Click Continue button on notification permission screen
   */
  async clickNotificationContinueButton(): Promise<void> {
    logger.info('Clicking Continue button on notification permission screen');
    await this.notificationContinueButton.tap();
  }

  // ===========================================
  // Multiple Systems Found Methods
  // ===========================================

  /**
   * Check if multiple systems found screen is displayed
   */
  async isMultipleSystemsFoundDisplayed(): Promise<boolean> {
    logger.info('Checking if multiple systems found screen is displayed');
    return await this.multipleSystemsMessage.isDisplayed();
  }

  /**
   * Click Continue button on multiple systems found screen
   */
  async clickMultipleSystemsContinueButton(): Promise<void> {
    logger.info('Clicking Continue button on multiple systems found screen');
    await this.multipleSystemsContinueButton.tap();
  }

  // ===========================================
  // System Selection Methods
  // ===========================================

  /**
   * Check if system selection screen is displayed
   */
  async isSystemSelectionDisplayed(): Promise<boolean> {
    logger.info('Checking if system selection screen is displayed');
    return await this.selectButton.isDisplayed();
  }

  /**
   * Find system containing device with partial serial and select it
   */
  async findAndSelectSystemByDeviceSerial(partialSerial: string): Promise<void> {
    logger.info(`Finding system containing device with serial: ${partialSerial}`);
    
    const maxSwipes = 5;
    for (let i = 0; i < maxSwipes; i++) {
      logger.info(`Checking system ${i + 1}`);
      
      // Get page source to check for the serial
      const pageSource = await this.driver.getPageSource();
      
      if (pageSource.includes(partialSerial)) {
        logger.info(`Found system containing device with serial: ${partialSerial}`);
        await this.selectButton.tap();
        logger.info('Clicked Select button');
        return;
      }
      
      // Swipe left to next system
      if (i < maxSwipes - 1) {
        logger.info('Swiping to next system');
        const { width, height } = await this.driver.getWindowSize();
        await this.driver.touchAction([
          { action: 'press', x: width * 0.8, y: height * 0.5 },
          { action: 'wait', ms: 300 },
          { action: 'moveTo', x: width * 0.2, y: height * 0.5 },
          { action: 'release' }
        ]);
        await this.driver.pause(1000);
      }
    }
    
    throw new Error(`Could not find system containing device with serial: ${partialSerial}`);
  }

  // ===========================================
  // Navigation Methods
  // ===========================================

  /**
   * Navigate to Search
   */
  async navigateToSearch(): Promise<void> {
    logger.info('Navigating to Search');
    const searchButton = this.getElementByContentDesc('Search');
    await searchButton.tap();
  }

  /**
   * Navigate to Rooms
   */
  async navigateToRooms(): Promise<void> {
    logger.info('Navigating to Rooms');
    const roomsButton = this.getElementByText('Rooms');
    await roomsButton.tap();
  }

  /**
   * Navigate to Settings
   */
  async navigateToSettings(): Promise<void> {
    logger.info('Navigating to Settings');
    const settingsButton = this.getElementByContentDesc('Settings');
    await settingsButton.tap();
  }

  // ===========================================
  // Music Control Methods
  // ===========================================

  /**
   * Play music
   */
  async playMusic(): Promise<void> {
    logger.info('Playing music');
    const playButton = this.getElementByContentDesc('Play');
    await playButton.tap();
  }

  /**
   * Pause music
   */
  async pauseMusic(): Promise<void> {
    logger.info('Pausing music');
    const pauseButton = this.getElementByContentDesc('Pause');
    await pauseButton.tap();
  }

  /**
   * Skip to next track
   */
  async skipToNext(): Promise<void> {
    logger.info('Skipping to next track');
    const nextButton = this.getElementByContentDesc('Next');
    await nextButton.tap();
  }

  /**
   * Skip to previous track
   */
  async skipToPrevious(): Promise<void> {
    logger.info('Skipping to previous track');
    const previousButton = this.getElementByContentDesc('Previous');
    await previousButton.tap();
  }

  /**
   * Get current playing track name
   */
  async getCurrentTrackName(): Promise<string> {
    logger.info('Getting current track name');
    const trackNameElement = SanElement.id('com.sonos.acr2:id/track_name');
    return await trackNameElement.getText();
  }

  /**
   * Check if music is playing
   */
  async isMusicPlaying(): Promise<boolean> {
    logger.info('Checking if music is playing');
    const pauseButton = this.getElementByContentDesc('Pause');
    return await pauseButton.isDisplayed();
  }

  // ===========================================
  // Search Methods
  // ===========================================

  /**
   * Search for music/artist/album
   */
  async searchFor(query: string): Promise<void> {
    logger.info(`Searching for: ${query}`);
    const searchInput = SanElement.id('com.sonos.acr2:id/search_input');
    await searchInput.type(query);
  }

  /**
   * Select search result by text
   */
  async selectSearchResult(resultText: string): Promise<void> {
    logger.info(`Selecting search result: ${resultText}`);
    const result = this.getElementByText(resultText);
    await result.tap();
  }

  // ===========================================
  // Room Management Methods
  // ===========================================

  /**
   * Select a specific room
   */
  async selectRoom(roomName: string): Promise<void> {
    logger.info(`Selecting room: ${roomName}`);
    const room = this.getElementByText(roomName);
    await room.tap();
  }

  /**
   * Check if room is displayed
   */
  async isRoomDisplayed(roomName: string): Promise<boolean> {
    logger.info(`Checking if room is displayed: ${roomName}`);
    const room = this.getElementByText(roomName);
    return await room.isDisplayed();
  }

  // ===========================================
  // Verification Methods
  // ===========================================

  /**
   * Check if Now Playing screen is displayed
   */
  async isNowPlayingDisplayed(): Promise<boolean> {
    logger.info('Checking if Now Playing screen is displayed');
    const nowPlaying = this.getElementByText('Now Playing');
    return await nowPlaying.isDisplayed();
  }

  /**
   * Check if Search screen is displayed
   */
  async isSearchDisplayed(): Promise<boolean> {
    logger.info('Checking if Search screen is displayed');
    const searchInput = SanElement.id('com.sonos.acr2:id/search_input');
    return await searchInput.isDisplayed();
  }

  // ===========================================
  // Gesture Methods
  // ===========================================

  /**
   * Swipe up to scroll content
   */
  async scrollUp(): Promise<void> {
    logger.info('Scrolling up');
    const screenSize = await this.driver.getWindowSize();
    const startX = screenSize.width / 2;
    const startY = screenSize.height * 0.8;
    const endY = screenSize.height * 0.2;
    
    await this.driver.performActions([{
      type: 'pointer',
      id: 'finger1',
      parameters: { pointerType: 'touch' },
      actions: [
        { type: 'pointerMove', duration: 0, x: startX, y: startY },
        { type: 'pointerDown', button: 0 },
        { type: 'pause', duration: 100 },
        { type: 'pointerMove', duration: 500, x: startX, y: endY },
        { type: 'pointerUp', button: 0 }
      ]
    }]);
  }

  /**
   * Swipe down to scroll content
   */
  async scrollDown(): Promise<void> {
    logger.info('Scrolling down');
    const screenSize = await this.driver.getWindowSize();
    const startX = screenSize.width / 2;
    const startY = screenSize.height * 0.2;
    const endY = screenSize.height * 0.8;
    
    await this.driver.performActions([{
      type: 'pointer',
      id: 'finger1',
      parameters: { pointerType: 'touch' },
      actions: [
        { type: 'pointerMove', duration: 0, x: startX, y: startY },
        { type: 'pointerDown', button: 0 },
        { type: 'pause', duration: 100 },
        { type: 'pointerMove', duration: 500, x: startX, y: endY },
        { type: 'pointerUp', button: 0 }
      ]
    }]);
  }
}

export default SonosPage;

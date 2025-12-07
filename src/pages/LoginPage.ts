import { BasePage } from '@pages/BasePage';
import SanElement from '@core/elements/SanElement';

/**
 * LoginPage - Example page object for login screen
 */
export class LoginPage extends BasePage {
  // Locators
  private usernameInput: SanElement = this.id('username');
  private passwordInput: SanElement = this.id('password');
  private loginButton: SanElement = this.id('login_button');
  private errorMessage: SanElement = this.xpath('//XCUIElementTypeStaticText[@name="Login Failed"]');
  private welcomeTitle: SanElement = this.xpath('//XCUIElementTypeStaticText[@name="Welcome"]');

  /**
   * Enter username
   */
  async enterUsername(username: string): Promise<void> {
    await this.usernameInput.type(username);
  }

  /**
   * Enter password
   */
  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.type(password);
  }

  /**
   * Click login button
   */
  async clickLogin(): Promise<void> {
    await this.loginButton.tap();
  }

  /**
   * Perform login action
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  /**
   * Clear inputs
   */
  async clearInputs(): Promise<void> {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.getText();
  }

  /**
   * Check if welcome title is visible
   */
  async isWelcomeTitleVisible(): Promise<boolean> {
    return await this.welcomeTitle.isDisplayed();
  }
}

export default LoginPage;

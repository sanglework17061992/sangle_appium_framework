# SaniumTS Appium Framework

A powerful and easy-to-use TypeScript framework for mobile app automation testing with Appium, inspired by Selenium framework architecture with Playwright-style auto-wait and auto-retry features.

## Features

✨ **Key Features**
- **4-Layer Architecture** - Clean separation of concerns: Driver, Element, Assertion, and User layers
- **Auto-Wait Elements** - Automatic waiting for elements with smart retry logic
- **Auto-Retry Assertions** - Assertions automatically retry until timeout for flake-free tests
- **Mobile-First Design** - Built specifically for Appium with native mobile gestures
- **TypeScript Support** - Full type safety and excellent IDE support
- **Parallel Execution** - Run tests in parallel with per-worker driver management
- **Multi-Reporter Support** - Allure, Mochawesome, and custom reporters
- **Comprehensive Logging** - Detailed logs with worker ID tracking

## Quick Start

### 1. Install Dependencies

```bash
npm install
npm run build
```

### 2. Configure Environment

Create a `.env` file in project root:

```properties
# Appium Server
APPIUM_HOST=localhost
APPIUM_PORT=4723

# Platform Configuration
PLATFORM=android
DEVICE_TYPE=emulator
DEVICE_NAME=Android Emulator
UDID=emulator-5554
AUTOMATION_NAME=UIAutomator2

# App Configuration
APP_PACKAGE=com.example.app
APP_ACTIVITY=com.example.app.MainActivity

# Timeouts (in milliseconds)
ELEMENT_TIMEOUT=30000
PAGE_LOAD_TIMEOUT=30000
IMPLICIT_TIMEOUT=10000

# Logging
LOG_LEVEL=info
```

Refer to `.env.example` for all available configuration options.

### 3. Start Appium Server

```bash
appium
```

In another terminal, start an emulator or connect a physical device.

### 4. Run Tests

#### Single Run (Clean Output)
```bash
npm test
```

#### Development Mode (Detailed Logs)
```bash
npm run test:dev
```

#### Parallel Execution
```bash
npm run test:parallel        # 4 workers
npm run test:parallel:8      # 8 workers
```

#### With Multi-Reporter (Allure + Mochawesome)
```bash
npm run test:multi
```

### 5. View Reports

#### Mochawesome Report
```bash
npm run report:mochawesome
```

#### Allure Report
```bash
npm run report:allure
```

#### Both Reports
```bash
npm run report:all
```

## Project Structure

```
src/
├── assertion/               # Custom assertion framework with auto-retry
│   ├── SanElementAssertion.ts
│   └── index.ts
├── config/                  # Configuration management
│   ├── ConfigLoader.ts      # Load config from environment
│   └── Constants.ts         # Framework constants
├── core/
│   └── elements/
│       └── SanElement.ts    # Mobile element wrapper with auto-wait
├── device/                  # Device-specific utilities
├── driver/
│   └── DriverManager.ts     # Appium driver lifecycle management
├── errors/
│   └── SanError.ts          # Custom error handling
├── pages/
│   ├── BasePage.ts          # Base page object class
│   └── LoginPage.ts         # Example page object
├── tests/
│   └── BaseTest.ts          # Base test class with setup/teardown
├── types/
│   ├── Enums.ts             # TypeScript enums
│   ├── ConfigTypes.ts       # Type definitions
│   └── DeviceTypes.ts       # Device-specific types
└── utils/
    ├── Logger.ts            # Framework logging
    └── TimeUtils.ts         # Time utility functions

tests/
└── login.spec.ts            # Example test file
```

## Architecture Overview

SaniumTS follows a **4-layer architecture** for clean separation of concerns:

### 1. Driver & Device Factory Layer
Manages Appium driver lifecycle and device configuration
- `DriverManager` - Creates and manages WebDriverIO clients
- Auto-detects parallel vs sequential mode
- Per-worker driver management in parallel mode

### 2. Element Layer
Auto-wait element interactions with `SanElement`
- Smart waiting with configurable timeouts
- Automatic retry on stale element
- Mobile-specific gestures (tap, long press, swipe, etc.)

### 3. Assertion Layer
Auto-retry assertions with `SanElementAssertion`
- Assertions retry until condition is met or timeout
- Handles dynamic content and async operations
- Human-readable error messages

### 4. User Layer
Page Objects and Test Cases
- Clean page object pattern
- Readable test code focusing on business logic
- Type-safe locators and interactions

## Configuration

### Environment Variables

| Variable | Description | Default | Example |
|----------|-------------|---------|---------|
| `APPIUM_HOST` | Appium server hostname | `localhost` | `localhost` |
| `APPIUM_PORT` | Appium server port | `4723` | `4723` |
| `PLATFORM` | Target platform | `android` | `android`, `ios` |
| `DEVICE_TYPE` | Device type | `emulator` | `emulator`, `real` |
| `DEVICE_NAME` | Device/Emulator name | varies | `Android Emulator` |
| `UDID` | Device unique ID | - | `emulator-5554` |
| `AUTOMATION_NAME` | Automation engine | varies | `UIAutomator2`, `XCUITest` |
| `APP_PACKAGE` | Android app package | - | `com.example.app` |
| `APP_ACTIVITY` | Android main activity | - | `com.example.app.MainActivity` |
| `BUNDLE_ID` | iOS app bundle ID | - | `com.example.app` |
| `ELEMENT_TIMEOUT` | Element wait timeout | `30000` | milliseconds |
| `PAGE_LOAD_TIMEOUT` | Page load timeout | `30000` | milliseconds |
| `IMPLICIT_TIMEOUT` | Implicit timeout | `10000` | milliseconds |
| `LOG_LEVEL` | Logging level | `info` | `debug`, `info`, `warn`, `error` |

## Writing Tests

### 1. Create a Page Object

```typescript
import { BasePage } from '@pages/BasePage';
import SanElement from '@core/elements/SanElement';

export class LoginPage extends BasePage {
  // Define locators
  private usernameInput = this.accessibilityId('username');
  private passwordInput = this.accessibilityId('password');
  private loginButton = this.accessibilityId('login_button');

  // Create actions
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.type(username);
    await this.passwordInput.type(password);
    await this.loginButton.tap();
  }

  async isLoginButtonVisible(): Promise<boolean> {
    return await this.loginButton.isDisplayed();
  }
}
```

### 2. Create a Test

```typescript
import { describe, it, before, after } from 'mocha';
import { expect } from '@assertion/index';
import { BaseTest } from '@tests/BaseTest';
import { LoginPage } from '@pages/LoginPage';

class LoginTest extends BaseTest<LoginPage> {
  protected createPage(): LoginPage {
    return new LoginPage();
  }
}

describe('Login Feature', () => {
  const test = new LoginTest();
  let loginPage: LoginPage;

  before(async () => {
    await test.setupDriver();
    loginPage = test.getPage();
  });

  after(async () => {
    await test.teardownDriver();
  });

  it('should login successfully', async () => {
    await loginPage.login('user@example.com', 'password123');
    // Auto-retry assertion
    await expect(loginPage.welcomeButton).toBeVisible();
  });
});
```

## Locator Strategies

SanElement supports multiple Appium locator strategies:

```typescript
// Accessibility ID (recommended for iOS, test-friendly for Android)
element = SanElement.accessibilityId('loginButton');

// XPath
element = SanElement.xpath('//XCUIElementTypeButton[@name="Login"]');

// CSS Selector (web views)
element = SanElement.css('button.login');

// ID
element = SanElement.id('com.example:id/login_button');

// Class Name
element = SanElement.className('android.widget.Button');

// Android UIAutomator (Android only)
element = SanElement.androidUiAutomator('new UiSelector().text("Login")');

// iOS Class Chain (iOS only)
element = SanElement.iosClassChain('XCUIElementTypeButton[`label == "Login"`]');
```

## Element Interactions

```typescript
// Tap/Click
await element.tap();
await element.click();

// Text input
await element.type('Hello World');
await element.clear();

// Mobile-specific gestures
await element.doubleTap();
await element.longPress();
await element.scrollIntoView();

// Read operations
const text = await element.getText();
const isDisplayed = await element.isDisplayed();
const isEnabled = await element.isEnabled();
const attr = await element.getAttribute('resource-id');
```

## Assertions

Assertions automatically retry until the condition is met or timeout is reached:

```typescript
import { expect } from '@assertion/index';

// Visibility assertions
await expect(element).toBeVisible();
await expect(element).toBeHidden();

// Text assertions
await expect(element).toHaveText('Exact Text');
await expect(element).toContainText('Partial');

// State assertions
await expect(element).toBeEnabled();
await expect(element).toBeDisabled();

// Attribute assertions
await expect(element).toHaveAttribute('resource-id', 'login_btn');
```

## Parallel Execution

Run tests in parallel for faster execution:

```bash
npm run test:parallel        # 4 workers
npm run test:parallel:8      # 8 workers
npm run test:parallel:multi  # 4 workers with reporters
```

Features:
- Automatic per-worker driver management
- Worker ID tracking in logs
- No interference between workers

## Logging

Framework uses Winston for comprehensive logging:

```typescript
import { logger } from '@utils/Logger';

logger.info('Login successful');
logger.error('Login failed');
logger.warn('Unexpected behavior');
logger.debug('Detailed information');
```

Logs are written to:
- Console (with color coding)
- `logs/combined.log` file

## Best Practices

1. **Use Accessibility IDs** - Most reliable for mobile automation
2. **Create Reusable Page Objects** - Reduce duplication
3. **Use Meaningful Test Names** - Tests should document behavior
4. **Wait for Elements** - Never use fixed delays
5. **Handle Errors Gracefully** - Use custom error messages
6. **Run Tests in Parallel** - Faster feedback
7. **Keep Tests Independent** - No dependencies between tests
8. **Use Assertions Over Validations** - Auto-retry makes them more reliable

## Troubleshooting

### Appium Connection Failed
- Verify Appium server is running: `appium`
- Check `APPIUM_HOST` and `APPIUM_PORT` in `.env`
- Ensure device/emulator is running

### Element Not Found
- Verify locator strategy is correct for your app
- Use Appium Inspector to find correct locators
- Check element visibility before interacting

### Timeout Errors
- Increase timeout values in `.env`
- Check app responsiveness
- Verify device performance

### Tests Failing in Parallel
- Ensure tests are independent
- Check for resource conflicts
- Verify device has sufficient resources

## Comparing with Selenium Framework

This Appium framework uses the same architecture as the Selenium framework:

**Similarities:**
- 4-layer architecture (Driver, Element, Assertion, User)
- Auto-wait and auto-retry mechanisms
- Page Object pattern
- TypeScript with path aliases
- Multi-reporter support
- Parallel execution support

**Differences:**
- Uses WebDriverIO instead of Selenium WebDriver
- Mobile-specific gestures (tap, long press, swipe)
- Device management instead of browser management
- Platform-specific locator strategies (Android UIAutomator, iOS ClassChain)
- Appium-specific capabilities and settings

## Resources

- [Appium Documentation](https://appium.io/docs)
- [WebDriverIO Documentation](https://webdriver.io/)
- [Mocha Documentation](https://mochajs.org/)

## License

MIT

## Author

SaniumTS Developer

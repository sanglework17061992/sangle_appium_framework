# Installation & Setup Guide

## Prerequisites

Before installing SaniumTS Appium Framework, ensure you have:

### Required
- **Node.js** (v16 or higher) - Download from [nodejs.org](https://nodejs.org)
- **npm** (v8 or higher) - Comes with Node.js
- **Java JDK** (v8 or higher) - Required for Appium
- **Appium Server** (v2.0+)

### For Android Testing
- **Android SDK** - Download from [Android Studio](https://developer.android.com/studio)
- **Android Emulator** or physical device
- **ANDROID_HOME** environment variable set

### For iOS Testing (macOS only)
- **Xcode** (v14 or higher)
- **iOS Simulator** or physical device with provisioning profile
- **Carthage** (optional, for some Appium plugins)

## Installation Steps

### 1. Install Node.js and npm

Verify installation:
```bash
node --version    # Should be v16+
npm --version     # Should be v8+
```

### 2. Install Java JDK

For Ubuntu/Debian:
```bash
sudo apt-get install openjdk-11-jdk
```

For macOS:
```bash
brew install openjdk@11
```

For Windows:
Download from [Oracle](https://www.oracle.com/java/technologies/downloads/)

Verify:
```bash
java -version
javac -version
```

### 3. Install Appium

Global installation (recommended):
```bash
npm install -g appium
```

Verify:
```bash
appium --version
```

### 4. Install Android SDK (Android Testing)

#### Using Android Studio
1. Download [Android Studio](https://developer.android.com/studio)
2. Install Android Studio
3. Open SDK Manager and install:
   - API 30+ (multiple versions recommended)
   - Android SDK Tools
   - Android SDK Platform-tools

#### Set Environment Variables

For Ubuntu/Debian (add to `~/.bashrc` or `~/.zshrc`):
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools
```

For macOS (add to `~/.zshrc`):
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools
```

For Windows (via Command Prompt as Admin):
```cmd
setx ANDROID_HOME "C:\Users\YourUsername\AppData\Local\Android\sdk"
setx PATH "%PATH%;%ANDROID_HOME%\tools;%ANDROID_HOME%\platform-tools"
```

Verify:
```bash
adb --version
```

### 5. Install iOS SDK (iOS Testing - macOS only)

Install Xcode from App Store:
```bash
xcode-select --install
```

Accept Xcode license:
```bash
sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
sudo xcodebuild -license accept
```

### 6. Clone or Create SaniumTS Appium Framework

If creating from scratch:
```bash
mkdir sangle_appium_framework
cd sangle_appium_framework
git init
```

### 7. Install Project Dependencies

```bash
npm install
npm run build
```

### 8. Configure Environment

Copy the example environment file:
```bash
cp .env.example .env
```

Edit `.env` with your setup:

#### For Android Emulator
```properties
APPIUM_HOST=localhost
APPIUM_PORT=4723
PLATFORM=android
DEVICE_TYPE=emulator
DEVICE_NAME=Android Emulator
UDID=emulator-5554
AUTOMATION_NAME=UIAutomator2
APP_PACKAGE=com.example.app
APP_ACTIVITY=com.example.app.MainActivity
ELEMENT_TIMEOUT=30000
```

#### For iOS Simulator (macOS)
```properties
APPIUM_HOST=localhost
APPIUM_PORT=4723
PLATFORM=ios
DEVICE_TYPE=emulator
DEVICE_NAME=iPhone 15
AUTOMATION_NAME=XCUITest
BUNDLE_ID=com.example.app
```

#### For Real Device (Android)
```properties
PLATFORM=android
DEVICE_TYPE=real
UDID=YOUR_DEVICE_UDID
# Get UDID with: adb devices
```

### 9. Verify Setup

#### Android
```bash
# List available emulators
emulator -list-avds

# Start emulator
emulator -avd your_emulator_name

# List connected devices
adb devices

# Start Appium
appium

# In another terminal, run tests
npm test
```

#### iOS (macOS)
```bash
# List available simulators
xcrun simctl list devices

# Start Appium
appium

# In another terminal, run tests
npm test
```

## Appium Inspector (Recommended)

Appium Inspector helps find element locators visually.

### Installation

```bash
npm install -g appium-inspector
```

Or download from [Appium Inspector Releases](https://github.com/appium/appium-inspector/releases)

### Usage

1. Start Appium server: `appium`
2. Open Appium Inspector
3. Add server details:
   - Host: `localhost`
   - Port: `4723`
   - Path: `/wd/hub`
4. Click "Start Session"
5. Inspect elements and copy locators

## Troubleshooting Installation

### Java Not Found
```bash
# Set JAVA_HOME
export JAVA_HOME=$(java -XshowSettings:properties -version 2>&1 | grep java.home | awk '{print $NF}')
```

### Android SDK Not Found
```bash
# Verify Android SDK path
echo $ANDROID_HOME
ls $ANDROID_HOME

# If not set, download SDK from Android Studio
```

### Appium Connection Issues
```bash
# Verify Appium is running
curl http://localhost:4723/status

# Check if port is in use
lsof -i :4723

# Use different port if needed
appium --port 4724
```

### Emulator Not Starting
```bash
# List AVDs
emulator -list-avds

# Start with verbose output
emulator -avd emulator-name -verbose

# Check available system images
sdkmanager --list
```

## First Test Run

1. **Prepare Device/Emulator**
   ```bash
   # Android: Start emulator
   emulator -avd your_emulator_name
   
   # iOS: No action needed (simulator starts automatically)
   ```

2. **Start Appium**
   ```bash
   appium
   ```

3. **Run Example Test**
   ```bash
   npm run test:dev
   ```

4. **View Results**
   ```bash
   npm run report:mochawesome
   ```

## IDE Setup (VS Code)

### Recommended Extensions
- TypeScript Vue Plugin
- ESLint
- Prettier
- Test Explorer UI
- Thunder Client (for API testing)

### VS Code Settings

Create or update `.vscode/settings.json`:
```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.formatOnSave": true
  },
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

## Next Steps

- Read [Writing Tests](./03-writing-tests.md) to learn how to write your first test
- Review [Page Objects](./04-page-objects.md) for best practices
- Check [Assertions](./05-assertions.md) for available assertions
- Explore [Advanced Topics](./06-advanced.md) for parallel execution

## Getting Help

1. Check [Appium Documentation](https://appium.io/docs)
2. Review [WebDriverIO Docs](https://webdriver.io/)
3. See [Troubleshooting](./10-troubleshooting.md)
4. Check logs in `logs/combined.log`

## Common Issues

| Issue | Solution |
|-------|----------|
| "Appium not found" | `npm install -g appium` and verify path |
| "ANDROID_HOME not set" | Set environment variable, restart terminal |
| "Device not found" | Start emulator/connect device, verify with `adb devices` |
| "Port already in use" | Use different port: `appium --port 4724` |
| "Element not found" | Use Appium Inspector to find correct locator |
| "Timeout errors" | Increase timeouts in `.env` file |

## Verified Compatibility

Tested and verified with:
- macOS 13.0+
- Ubuntu 20.04, 22.04
- Windows 10, 11
- Node.js 16, 18, 20
- Appium 2.0+
- Android API 28-33
- iOS 14-16

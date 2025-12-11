# Sonos App Automation - Quick Start Guide

## ✅ Setup Complete!

Your framework is now configured for Sonos app automation on your Android device.

### 📱 Configuration Summary

- **Device ID**: R5CR92Q9VJP
- **App Package**: com.sonos.acr2
- **Main Activity**: com.sonos.passport.ui.launcheractivity.LauncherActivity
- **Framework**: Ready to use

## 🚀 How to Run

### Step 1: Start Appium Server

In one terminal, start Appium:

```bash
appium
```

You should see output like:
```
[Appium] Welcome to Appium v2.x.x
[Appium] Appium REST http interface listener started on localhost:4723
```

### Step 2: Run Your Sonos Tests

In another terminal, run:

```bash
# Make sure you're in the project directory
cd /home/sangle/Documents/sangle_appium_framework

# Run the Sonos test
npm test -- tests/sonos.spec.ts
```

Or for development mode with detailed logs:

```bash
npm run test:dev -- tests/sonos.spec.ts
```

## 🔍 Next Steps: Inspect the Sonos App

The test will launch the Sonos app, but you need to **inspect it to find element locators**.

### Method 1: Using Appium Inspector (Recommended)

1. **Download Appium Inspector**: https://github.com/appium/appium-inspector/releases
2. **Install and open it**
3. **Configure connection**:
   - Remote Host: `localhost`
   - Remote Port: `4723`
   - Remote Path: `/`

4. **Add Capabilities** (click "Add Capability" for each):
   ```json
   {
     "platformName": "Android",
     "appium:deviceName": "R5CR92Q9VJP",
     "appium:appPackage": "com.sonos.acr2",
     "appium:appActivity": "com.sonos.passport.ui.launcheractivity.LauncherActivity",
     "appium:automationName": "UIAutomator2"
   }
   ```

5. **Click "Start Session"**
6. **Inspect elements**: Click on any element in the app to see its properties:
   - `resource-id` → use `this.id('resource-id-value')`
   - `content-desc` → use `this.accessibilityId('content-desc-value')`
   - `text` → use `this.xpath('//android.widget.Button[@text="text-value"]')`

### Method 2: Using Command Line

```bash
# Dump the UI hierarchy
adb shell uiautomator dump /sdcard/ui.xml
adb pull /sdcard/ui.xml .

# Open ui.xml in a text editor to see all elements
```

## 📝 Update Your Page Object

Once you find element locators, update `src/pages/SonosPage.ts`:

### Example:

```typescript
// If you find a search button with resource-id "search_button"
private searchButton = this.id('search_button');

// If you find a play button with content-desc "Play"
private playButton = this.accessibilityId('Play');

// If you find a title with text
private nowPlayingTitle = this.xpath('//android.widget.TextView[@text="Now Playing"]');

// Then implement the methods:
async navigateToSearch(): Promise<void> {
  await this.searchButton.tap();
}

async playMusic(): Promise<void> {
  await this.playButton.tap();
}
```

## 🎯 Example Test Workflow

1. **Inspect the app** → Find element locators
2. **Update SonosPage.ts** → Add locators and methods
3. **Write test in sonos.spec.ts** → Use the page methods
4. **Run the test** → `npm test -- tests/sonos.spec.ts`
5. **View results** → Check terminal output

## 📚 Common Locator Strategies

```typescript
// By resource-id (most reliable)
this.id('com.sonos.acr2:id/search_button')

// By accessibility id (content-desc)
this.accessibilityId('Search')

// By text
this.xpath('//android.widget.Button[@text="Search"]')

// By class and text
this.xpath('//android.widget.TextView[@text="Now Playing"]')

// Android UIAutomator
this.androidUiAutomator('new UiSelector().textContains("Search")')
```

## 🐛 Troubleshooting

### Appium won't start
```bash
# Check if port 4723 is in use
lsof -i :4723

# Kill process if needed
kill -9 <PID>

# Start Appium again
appium
```

### Device not found
```bash
# Check device connection
adb devices

# If no devices, reconnect your phone
# Enable USB debugging in Developer Options
```

### App won't launch
```bash
# Check if app is installed
adb shell pm list packages | grep sonos

# Launch manually to test
adb shell am start -n com.sonos.acr2/com.sonos.passport.ui.launcheractivity.LauncherActivity
```

### Build errors
```bash
# Clean and rebuild
npm run build
```

## 📖 Framework Features You Can Use

### Auto-Wait
Elements automatically wait - no manual waits needed:
```typescript
await element.tap();  // Waits automatically until visible
```

### Auto-Retry Assertions
```typescript
import { expect } from '@assertion';
await expect(element).toBeVisible();
await expect(element).toHaveText("Now Playing");
```

### Gestures
```typescript
await page.scrollUp();
await page.scrollDown();
await element.swipe('up');
await element.longPress(3000);
```

## 🎬 Ready to Start!

1. Open two terminals
2. Terminal 1: `appium`
3. Terminal 2: `npm test -- tests/sonos.spec.ts`
4. Open Appium Inspector and start exploring the Sonos app
5. Add locators to `src/pages/SonosPage.ts`
6. Write your automation scenarios!

---

**Need help?** Check the main README.md or the docs/ folder for more framework details.

#!/bin/bash

##############################################################################
# Appium Framework Setup Script
# Installs all required dependencies for Android real device testing
##############################################################################

set -e  # Exit on any error

echo "=================================================="
echo "Appium Framework Setup Script"
echo "=================================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Step 1: Checking Node.js installation${NC}"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓ Node.js is installed: $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js not found. Please install Node.js 16+${NC}"
    exit 1
fi

echo -e "${YELLOW}Step 2: Checking Java installation${NC}"
if command -v java &> /dev/null; then
    JAVA_VERSION=$(java -version 2>&1 | grep "version" | head -1)
    echo -e "${GREEN}✓ Java is installed: $JAVA_VERSION${NC}"
else
    echo -e "${RED}✗ Java not found. Installing OpenJDK...${NC}"
    if command -v apt-get &> /dev/null; then
        sudo apt-get update
        sudo apt-get install -y default-jdk
        echo -e "${GREEN}✓ Java installed successfully${NC}"
    elif command -v yum &> /dev/null; then
        sudo yum install -y java-latest-openjdk
        echo -e "${GREEN}✓ Java installed successfully${NC}"
    else
        echo -e "${RED}✗ Unable to install Java. Please install manually.${NC}"
        exit 1
    fi
fi

echo -e "${YELLOW}Step 3: Checking Android SDK${NC}"
if [ -d "$ANDROID_HOME" ]; then
    echo -e "${GREEN}✓ Android SDK found at: $ANDROID_HOME${NC}"
else
    echo -e "${YELLOW}⚠ ANDROID_HOME not set. Checking default locations...${NC}"
    if [ -d "/usr/lib/android-sdk" ]; then
        echo -e "${GREEN}✓ Android SDK found at: /usr/lib/android-sdk${NC}"
    else
        echo -e "${RED}✗ Android SDK not found. Please install Android SDK manually.${NC}"
        exit 1
    fi
fi

echo -e "${YELLOW}Step 4: Checking ADB installation${NC}"
if command -v adb &> /dev/null; then
    ADB_VERSION=$(adb version | head -1)
    echo -e "${GREEN}✓ ADB is installed: $ADB_VERSION${NC}"
else
    echo -e "${RED}✗ ADB not found${NC}"
    exit 1
fi

echo -e "${YELLOW}Step 5: Setting environment variables${NC}"
if grep -q "JAVA_HOME" ~/.bashrc; then
    echo -e "${YELLOW}⚠ Environment variables already set in ~/.bashrc${NC}"
else
    echo "# Appium/Android Development Environment" >> ~/.bashrc
    echo "export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64" >> ~/.bashrc
    echo "export ANDROID_HOME=/usr/lib/android-sdk" >> ~/.bashrc
    echo "export PATH=\$PATH:\$ANDROID_HOME/tools:\$ANDROID_HOME/platform-tools" >> ~/.bashrc
    source ~/.bashrc
    echo -e "${GREEN}✓ Environment variables added to ~/.bashrc${NC}"
fi

echo -e "${YELLOW}Step 6: Installing Appium globally${NC}"
if command -v appium &> /dev/null; then
    APPIUM_VERSION=$(appium --version)
    echo -e "${GREEN}✓ Appium is already installed: $APPIUM_VERSION${NC}"
else
    echo "Installing Appium..."
    sudo npm install -g appium --unsafe-perm
    echo -e "${GREEN}✓ Appium installed successfully${NC}"
fi

echo -e "${YELLOW}Step 7: Installing appium-doctor${NC}"
if command -v appium-doctor &> /dev/null; then
    echo -e "${GREEN}✓ appium-doctor is already installed${NC}"
else
    echo "Installing appium-doctor..."
    sudo npm install -g appium-doctor --unsafe-perm
    echo -e "${GREEN}✓ appium-doctor installed successfully${NC}"
fi

echo -e "${YELLOW}Step 8: Installing UiAutomator2 driver${NC}"
cd "$(dirname "$0")"
if appium driver list | grep -q "uiautomator2"; then
    echo -e "${GREEN}✓ UiAutomator2 driver is already installed${NC}"
else
    echo "Installing UiAutomator2 driver..."
    appium driver install uiautomator2
    echo -e "${GREEN}✓ UiAutomator2 driver installed successfully${NC}"
fi

echo -e "${YELLOW}Step 9: Installing project dependencies${NC}"
echo "Running: npm install"
npm install
echo -e "${GREEN}✓ Project dependencies installed${NC}"

echo -e "${YELLOW}Step 10: Running appium-doctor to verify setup${NC}"
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
export ANDROID_HOME=/usr/lib/android-sdk
appium-doctor --android

echo ""
echo "=================================================="
echo -e "${GREEN}✓ Setup completed successfully!${NC}"
echo "=================================================="
echo ""
echo "Next steps:"
echo "1. Connect your Android device via USB"
echo "2. Run: adb devices (to verify device connection)"
echo "3. Start Appium server: appium --port 4723"
echo "4. Run tests: npm test"
echo ""

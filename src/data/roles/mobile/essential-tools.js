export const essentialTools = {
  junior: {
    primary: [
      { name: 'Xcode', category: 'iOS IDE', commands: { macos: 'open -a Xcode', windows: 'N/A - iOS development requires macOS', linux: 'N/A - iOS development requires macOS' } },
      { name: 'Android Studio', category: 'Android IDE', commands: { macos: 'open -a "Android Studio"', windows: 'start "Android Studio"', linux: 'android-studio' } },
      { name: 'React Native', category: 'Cross-platform Framework', commands: { macos: 'npx react-native init MyApp', windows: 'npx react-native init MyApp', linux: 'npx react-native init MyApp' } },
      { name: 'Flutter', category: 'Cross-platform Framework', commands: { macos: 'flutter create my_app', windows: 'flutter create my_app', linux: 'flutter create my_app' } }
    ],
    secondary: [
      { name: 'CocoaPods', category: 'iOS Dependency Manager', commands: { macos: 'pod install', windows: 'N/A', linux: 'N/A' } },
      { name: 'Gradle', category: 'Android Build Tool', commands: { macos: './gradlew build', windows: 'gradlew.bat build', linux: './gradlew build' } },
      { name: 'npm', category: 'Package Manager', commands: { macos: 'npm install', windows: 'npm install', linux: 'npm install' } }
    ],
    advanced: [
      { name: 'Flipper', category: 'Debugging', commands: { macos: 'open -a Flipper', windows: 'start Flipper', linux: 'flipper' } },
      { name: 'Reactotron', category: 'React Native Debugging', commands: { macos: 'npm install -g reactotron-cli', windows: 'npm install -g reactotron-cli', linux: 'npm install -g reactotron-cli' } }
    ]
  },
  mid: {
    primary: [
      { name: 'Fastlane', category: 'Deployment Automation', commands: { macos: 'fastlane init', windows: 'N/A - Limited Windows support', linux: 'fastlane init' } },
      { name: 'Firebase', category: 'Backend Services', commands: { macos: 'firebase init', windows: 'firebase init', linux: 'firebase init' } },
      { name: 'TestFlight', category: 'iOS Beta Testing', commands: { macos: 'Upload via Xcode or Fastlane', windows: 'N/A', linux: 'N/A' } },
      { name: 'Google Play Console', category: 'Android Distribution', commands: { macos: 'Web-based console', windows: 'Web-based console', linux: 'Web-based console' } }
    ],
    secondary: [
      { name: 'Charles Proxy', category: 'Network Debugging', commands: { macos: 'open -a Charles', windows: 'start Charles', linux: 'charles' } },
      { name: 'Postman', category: 'API Testing', commands: { macos: 'open -a Postman', windows: 'start Postman', linux: 'postman' } },
      { name: 'Genymotion', category: 'Android Emulator', commands: { macos: 'open -a Genymotion', windows: 'start Genymotion', linux: 'genymotion' } }
    ],
    advanced: [
      { name: 'Appium', category: 'Mobile Test Automation', commands: { macos: 'appium', windows: 'appium', linux: 'appium' } },
      { name: 'Detox', category: 'E2E Testing', commands: { macos: 'detox test', windows: 'detox test', linux: 'detox test' } }
    ]
  },
  senior: {
    primary: [
      { name: 'App Store Connect API', category: 'iOS Distribution', commands: { macos: 'xcrun altool --upload-app', windows: 'N/A', linux: 'N/A' } },
      { name: 'Google Play Developer API', category: 'Android Distribution', commands: { macos: 'Use Google APIs Client Library', windows: 'Use Google APIs Client Library', linux: 'Use Google APIs Client Library' } },
      { name: 'Mobile DevOps Pipeline', category: 'CI/CD', commands: { macos: 'Configure GitHub Actions/Jenkins', windows: 'Configure Azure DevOps', linux: 'Configure GitLab CI/CD' } },
      { name: 'Performance Monitoring', category: 'Analytics', commands: { macos: 'Configure Firebase Performance', windows: 'Configure Firebase Performance', linux: 'Configure Firebase Performance' } }
    ],
    secondary: [
      { name: 'Crashlytics', category: 'Crash Reporting', commands: { macos: 'firebase crashlytics:symbols:upload', windows: 'firebase crashlytics:symbols:upload', linux: 'firebase crashlytics:symbols:upload' } },
      { name: 'Mobile Security Testing', category: 'Security', commands: { macos: 'Run OWASP Mobile Security tests', windows: 'Run OWASP Mobile Security tests', linux: 'Run OWASP Mobile Security tests' } }
    ],
    advanced: [
      { name: 'Enterprise Mobile Management', category: 'Enterprise', commands: { macos: 'Configure Apple Business Manager', windows: 'Configure Microsoft Intune', linux: 'Configure enterprise MDM' } },
      { name: 'Mobile Analytics Platform', category: 'Business Intelligence', commands: { macos: 'Configure advanced analytics', windows: 'Configure advanced analytics', linux: 'Configure advanced analytics' } }
    ]
  }
};

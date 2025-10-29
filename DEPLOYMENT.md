# Deployment Guide - StoryWriter

This guide covers building, testing, and deploying StoryWriter to production.

## Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [iOS Deployment](#ios-deployment)
3. [Android Deployment](#android-deployment)
4. [CI/CD Setup](#cicd-setup)
5. [App Store Submission](#app-store-submission)
6. [Troubleshooting](#troubleshooting)

## Pre-Deployment Checklist

- [ ] All tests passing (unit, integration, E2E)
- [ ] Code coverage >80%
- [ ] Performance benchmarks met (60fps, <100ms interactions)
- [ ] Memory profiling complete (<150MB average)
- [ ] Accessibility audit passed
- [ ] IAP products configured in App Store Connect / Play Console
- [ ] Version numbers updated (package.json, Info.plist, build.gradle)
- [ ] Changelog updated
- [ ] Privacy policy reviewed
- [ ] App Store screenshots prepared (all required sizes)

## iOS Deployment

### 1. Configure Code Signing

```bash
# In Xcode:
# 1. Open StoryWriter.xcworkspace
# 2. Select the project in navigator
# 3. Select StoryWriter target
# 4. Go to "Signing & Capabilities"
# 5. Select your Team
# 6. Ensure "Automatically manage signing" is checked
```

### 2. Update Version & Build Number

Edit `ios/StoryWriter/Info.plist`:
```xml
<key>CFBundleShortVersionString</key>
<string>1.0.0</string>
<key>CFBundleVersion</key>
<string>1</string>
```

### 3. Build Archive

```bash
# Clean build folder
cd ios
xcodebuild clean -workspace StoryWriter.xcworkspace -scheme StoryWriter

# Create archive
xcodebuild archive \
  -workspace StoryWriter.xcworkspace \
  -scheme StoryWriter \
  -configuration Release \
  -archivePath ./build/StoryWriter.xcarchive

# Export IPA
xcodebuild -exportArchive \
  -archivePath ./build/StoryWriter.xcarchive \
  -exportPath ./build \
  -exportOptionsPlist exportOptions.plist
```

### 4. Upload to App Store Connect

```bash
# Using Transporter app (recommended)
# Or use command line:
xcrun altool --upload-app \
  -f ./build/StoryWriter.ipa \
  -u YOUR_APPLE_ID \
  -p YOUR_APP_SPECIFIC_PASSWORD
```

### 5. TestFlight Distribution

1. Log into App Store Connect
2. Go to TestFlight section
3. Upload build (automatically after altool upload)
4. Add internal/external testers
5. Submit for TestFlight review if needed

## Android Deployment

### 1. Generate Signing Key

```bash
# Generate release keystore (first time only)
keytool -genkeypair -v \
  -storetype PKCS12 \
  -keystore release.keystore \
  -alias storywriter-key \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

### 2. Configure Signing

Edit `android/app/build.gradle`:
```gradle
android {
    signingConfigs {
        release {
            storeFile file('release.keystore')
            storePassword System.getenv('KEYSTORE_PASSWORD')
            keyAlias 'storywriter-key'
            keyPassword System.getenv('KEY_PASSWORD')
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

### 3. Update Version Code & Name

Edit `android/app/build.gradle`:
```gradle
defaultConfig {
    versionCode 1
    versionName "1.0.0"
}
```

### 4. Build Release Bundle

```bash
cd android

# Build app bundle (for Play Store)
./gradlew bundleRelease

# Output: android/app/build/outputs/bundle/release/app-release.aab

# Or build APK (for testing/manual distribution)
./gradlew assembleRelease

# Output: android/app/build/outputs/apk/release/app-release.apk
```

### 5. Upload to Play Console

1. Log into Google Play Console
2. Select your app
3. Go to "Release" > "Production"
4. Create new release
5. Upload AAB file
6. Fill out release notes
7. Review and rollout

## CI/CD Setup

### GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]
    tags: ['v*']

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check
      - run: npm test -- --coverage

  build-ios:
    needs: test
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: cd ios && pod install
      - run: xcodebuild build -workspace ios/StoryWriter.xcworkspace -scheme StoryWriter

  build-android:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - uses: actions/setup-java@v3
        with:
          distribution: 'temurin'
          java-version: '17'
      - run: npm ci
      - run: cd android && ./gradlew assembleRelease
```

## App Store Submission

### iOS App Store

#### Required Assets
- App icon (1024x1024)
- Screenshots:
  - 6.7" (iPhone 15 Pro Max): 1290x2796
  - 6.5" (iPhone 11 Pro Max): 1242x2688
  - 5.5" (iPhone 8 Plus): 1242x2208
  - 12.9" iPad Pro: 2048x2732
- App preview videos (optional)

#### Metadata
- App name: "StoryWriter"
- Subtitle: "Offline Writing for Authors"
- Description: (see MARKETING.md)
- Keywords: "writing, novel, screenplay, author, editor, offline"
- Category: Productivity
- Age rating: 4+
- Privacy policy URL
- Support URL

### Android Play Store

#### Required Assets
- Hi-res icon (512x512)
- Feature graphic (1024x500)
- Screenshots:
  - Phone: 1080x1920 minimum
  - 7" Tablet: 1200x1920 minimum
  - 10" Tablet: 1600x2560 minimum

#### Metadata
- App title: "StoryWriter"
- Short description: (140 chars)
- Full description: (4000 chars)
- Category: Productivity
- Content rating: Everyone
- Privacy policy URL

## Post-Deployment

### Monitoring

- Set up crash reporting (Sentry, Firebase Crashlytics)
- Monitor app performance metrics
- Track IAP revenue
- Monitor user reviews

### Rollout Strategy

1. **TestFlight/Internal Testing** (1-2 weeks)
   - Internal team testing
   - Fix critical bugs

2. **Beta Release** (2-4 weeks)
   - External beta testers
   - Gather feedback
   - Performance monitoring

3. **Phased Rollout** (1-2 weeks)
   - 10% → 25% → 50% → 100%
   - Monitor crash rates
   - Watch for critical issues

4. **Full Release**
   - 100% availability
   - Marketing push
   - Support readiness

## Troubleshooting

### iOS Build Failures

**"No signing identity found"**
```bash
# Ensure certificate is installed
security find-identity -v -p codesigning
```

**"Failed to find or create execution context"**
```bash
# Clean derived data
rm -rf ~/Library/Developer/Xcode/DerivedData
```

### Android Build Failures

**"Duplicate class"**
```bash
# Clean and rebuild
cd android
./gradlew clean
./gradlew assembleRelease
```

**"AAPT: error: resource not found"**
- Check resource files in `android/app/src/main/res/`
- Ensure all referenced resources exist

### Performance Issues

**Memory leaks**
- Profile with Xcode Instruments or Android Profiler
- Check for retain cycles in observers
- Verify database connections are closed

**Slow animations**
- Ensure Reanimated worklets are used
- Check for JS thread blocking
- Profile with Flipper

## Security Checklist

- [ ] No hardcoded secrets or API keys
- [ ] ProGuard/R8 enabled for Android
- [ ] Certificate pinning (if applicable)
- [ ] Secure keychain storage for sensitive data
- [ ] Proper entitlements/permissions requested
- [ ] Security audit completed

## Release Checklist

- [ ] Version bumped
- [ ] Changelog updated
- [ ] Tests passing
- [ ] Builds successfully
- [ ] Screenshots updated
- [ ] App Store metadata updated
- [ ] Privacy policy current
- [ ] IAP products active
- [ ] Support channels ready
- [ ] Marketing materials prepared

---

**Ready to ship! 🚀**

# StoryWriter - Offline Long-Form Writing App

A production-ready React Native application for drafting novels, screenplays, and long-form content. Completely offline-first with no external API dependencies.

## Features

- **Fully Offline**: All data stored locally with SQLite/WatermelonDB
- **Scene-Based Writing**: Organize your work into manageable scenes
- **Rich Editor**: Distraction-free writing experience with auto-save
- **Export Options**: Export to Markdown, JSON, and Plain Text
- **Dark Mode**: System-aware light/dark theming
- **In-App Purchases**: Pro features and theme packs
- **Local Notifications**: Writing reminders
- **Accessibility**: VoiceOver support, Dynamic Type, high contrast mode
- **Performance**: 60fps animations, <100ms interaction response

## Tech Stack

- **React Native** 0.75+ with New Architecture (Fabric/TurboModules)
- **TypeScript** for type safety
- **WatermelonDB** for local database with reactive queries
- **Zustand** for state management with MMKV persistence
- **React Navigation** for navigation
- **Reanimated 3** for smooth animations
- **React Native Skia** for custom visual effects
- **Hermes** engine for optimized performance

## Prerequisites

- Node.js 18+
- Xcode 15+ (for iOS)
- Android Studio (for Android)
- CocoaPods (for iOS dependencies)

## Installation

```bash
# Install dependencies
npm install

# iOS specific
cd ios && pod install && cd ..

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## Project Structure

```
StoryWriter/
├── src/
│   ├── components/        # Reusable UI components
│   ├── screens/          # Screen components
│   ├── navigation/       # Navigation configuration
│   ├── database/         # WatermelonDB models and schema
│   ├── store/            # Zustand stores
│   ├── services/         # IAP, notifications, export services
│   ├── utils/            # Utility functions
│   ├── hooks/            # Custom React hooks
│   ├── theme/            # Theme configuration
│   └── types/            # TypeScript types
├── ios/                  # iOS native code
├── android/              # Android native code
└── __tests__/           # Test files
```

## Database Schema

### Projects Table
- id, title, type, word_count, target_word_count, settings, cover_image, created_at, updated_at

### Scenes Table
- id, project_id, title, content, order, status, color, notes, word_count, created_at, updated_at

### Characters Table
- id, project_id, name, description, avatar, notes, created_at, updated_at

### Locations Table
- id, project_id, name, description, image, notes, created_at, updated_at

## Testing

```bash
# Run unit tests
npm test

# Run with coverage
npm run test:coverage

# Run E2E tests (iOS)
npm run detox:build:ios
npm run detox:test:ios
```

## Building for Production

### iOS

```bash
# Build release
cd ios
xcodebuild -workspace StoryWriter.xcworkspace -scheme StoryWriter -configuration Release
```

### Android

```bash
# Build release APK
cd android
./gradlew assembleRelease

# Build app bundle (for Play Store)
./gradlew bundleRelease
```

## Environment Variables

No environment variables required - app is fully offline!

## IAP Products

### Non-Consumables
- **Pro Unlock** (`com.storywriter.pro`): $9.99
- **Theme Pack 1** (`com.storywriter.themes.pack1`): $2.99

### Subscriptions
- **Pro Monthly** (`com.storywriter.pro.monthly`): $4.99/month
- **Pro Yearly** (`com.storywriter.pro.yearly`): $29.99/year

## Performance Budgets

- **Frame Rate**: 60fps for all animations
- **Interaction Response**: <100ms
- **Memory Usage**: <150MB average, <250MB peak
- **App Size**: <50MB binary

## Privacy

StoryWriter is privacy-first:
- No data collection
- No analytics or telemetry
- All data stays on device
- Export is user-initiated only

## License

Proprietary - All rights reserved

## Support

For issues and feature requests, contact: support@storywriter.app

## Version History

### v1.0.0 (Current)
- Initial release
- Scene-based editor
- Export to multiple formats
- Pro unlock and subscriptions
- Dark mode support

---

**Built with ❤️ using React Native**

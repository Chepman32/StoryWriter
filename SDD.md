# StoryWriter — Offline Long-Form Writing

> Production-ready Software Design Document for a **fully offline** iOS-first app built with **React Native**, **Reanimated**, and **React Native Skia**. This document emphasizes exhaustive **UI/UX**, gesture-first navigation, rich animated micro-interactions, local-only data, and IAP monetization. All features are implementable with JavaScript/React Native tooling. No external APIs required.

## 1. Product Overview

StoryWriter is a professional offline-first writing application for drafting novels, screenplays, and long-form content with scenes, corkboard view, and export capabilities to DOCX/Markdown/PDF formats.

### 1.1 Value Propositions
- **Fully Offline**: Works entirely offline with deterministic behavior regardless of connectivity
- **Gesture-First UX**: Physics-based animations and gesture-oriented navigation
- **Privacy-First**: User data never leaves device unless explicitly exported
- **Production-Ready**: Designed to be shippable with full testing coverage

### 1.2 Non-Goals
- No social graph, no cloud sync, no server-side compute
- No external API dependencies
- No time estimations in UI or docs

## 2. Platform & Stack

### 2.1 Core Technologies
- **React Native** 0.75+, TypeScript, New Architecture (Fabric/TurboModules)
- **Navigation**: react-navigation (native-stack + custom gesture pager)
- **Animation**: react-native-reanimated 3, react-native-gesture-handler
- **Rendering**: @shopify/react-native-skia for custom visuals, particles, charts
- **Storage**: SQLite (WatermelonDB) + RNFS for binary assets + MMKV for settings
- **Local Notifications**: @notifee/react-native
- **IAP**: react-native-iap (consumables, non-consumables, subscriptions)

### 2.2 Architecture Pattern
- **Offline-First**: All data stored locally in SQLite database
- **State Management**: Zustand with feature-based slices
- **Component Architecture**: Atomic design with reusable components
- **Database ORM**: WatermelonDB with reactive queries

## 3. Information Architecture

### 3.1 Core Sections
1. **Library** - List of all projects/documents
2. **Editor** - Scene-based writing interface
3. **Corkboard** - Visual overview of scenes
4. **Export** - Export to multiple formats
5. **Settings** - App configuration and preferences

### 3.2 Navigation Structure
```
Root Stack
├── Library (Tab Navigator)
│   ├── Projects List
│   └── Templates
├── Editor Stack
│   ├── Scene Editor
│   ├── Outline View
│   └── Corkboard
├── Export Modal
└── Settings Stack
    ├── General
    ├── Editor Preferences
    ├── Backup & Export
    └── In-App Purchases
```

## 4. Data Model

### 4.1 Core Entities

#### Project
```typescript
interface Project {
  id: string;
  title: string;
  type: 'novel' | 'screenplay' | 'general';
  createdAt: number;
  updatedAt: number;
  wordCount: number;
  targetWordCount?: number;
  settings: ProjectSettings;
  coverImage?: string;
}
```

#### Scene
```typescript
interface Scene {
  id: string;
  projectId: string;
  title: string;
  content: string;
  order: number;
  status: 'draft' | 'review' | 'final';
  color?: string;
  notes?: string;
  wordCount: number;
  createdAt: number;
  updatedAt: number;
}
```

#### Character
```typescript
interface Character {
  id: string;
  projectId: string;
  name: string;
  description: string;
  avatar?: string;
  notes: string;
  createdAt: number;
}
```

#### Location
```typescript
interface Location {
  id: string;
  projectId: string;
  name: string;
  description: string;
  image?: string;
  notes: string;
}
```

### 4.2 Database Schema (WatermelonDB)

```typescript
// Projects table
projects: {
  columns: [
    { name: 'title', type: 'string', isIndexed: true },
    { name: 'type', type: 'string' },
    { name: 'word_count', type: 'number' },
    { name: 'target_word_count', type: 'number', isOptional: true },
    { name: 'settings', type: 'string' }, // JSON
    { name: 'cover_image', type: 'string', isOptional: true },
    { name: 'created_at', type: 'number', isIndexed: true },
    { name: 'updated_at', type: 'number', isIndexed: true },
  ]
}

// Scenes table
scenes: {
  columns: [
    { name: 'project_id', type: 'string', isIndexed: true },
    { name: 'title', type: 'string' },
    { name: 'content', type: 'string' },
    { name: 'order', type: 'number', isIndexed: true },
    { name: 'status', type: 'string' },
    { name: 'color', type: 'string', isOptional: true },
    { name: 'notes', type: 'string', isOptional: true },
    { name: 'word_count', type: 'number' },
    { name: 'created_at', type: 'number' },
    { name: 'updated_at', type: 'number' },
  ]
}
```

## 5. Visual System

### 5.1 Color Tokens
Accessible palette with light/dark variants following iOS Human Interface Guidelines:
- **Primary**: Blue (#007AFF / #0A84FF)
- **Semantic**: Success (Green), Warning (Orange), Error (Red), Info (Blue)
- **Backgrounds**: 3-level hierarchy (primary, secondary, tertiary)
- **Text**: 4-level hierarchy with proper contrast ratios (WCAG AA)

### 5.2 Typography
- **Font**: SF Pro Text/Display on iOS, Roboto on Android
- **Dynamic Type**: Support for iOS accessibility text sizing
- **Scales**: Large Title (34pt) → Caption 2 (11pt)
- **Monospace**: Menlo/monospace for editor content

### 5.3 Spacing
- **8pt Grid System**: All spacing in multiples of 8
- **Hit Targets**: Minimum 44x44pt per iOS HIG
- **Safe Areas**: Respect device notches and home indicators

### 5.4 Iconography
- Vector icons rendered via Skia
- No emoji usage (accessibility concerns)
- Custom icons for domain-specific actions

## 6. Motion & Interactions

### 6.1 Gesture System
- **Edge Swipes**: Navigate back, reveal sidebars
- **Pan-to-Expand**: Cards expand to full screen
- **Pull-to-Reveal**: Refresh and contextual actions
- **Long Press**: Context menus and reordering

### 6.2 Micro-Interactions
- **Press Springs**: Scale 0.96→1 with spring physics
- **Card Morphs**: Smooth transitions between list and detail
- **Parallax Headers**: Depth on scroll
- **Focus States**: Clear visual feedback

### 6.3 Animations
- **Duration**: 220-360ms with cubic easing
- **Springs**: Stiffness 180-320, damping 14-22
- **Performance**: 60fps target, Reanimated worklets on UI thread

### 6.4 Splash Screen
Physics-based animated logo with particles that assemble/disassemble using Skia particle systems.

## 7. State Management

### 7.1 Zustand Slices

#### Editor Store
```typescript
interface EditorState {
  currentProjectId: string | null;
  currentSceneId: string | null;
  cursorPosition: number;
  selectionRange: [number, number] | null;
  isTyping: boolean;
  wordCount: number;

  // Actions
  setCurrentProject: (id: string) => void;
  setCurrentScene: (id: string) => void;
  updateCursorPosition: (pos: number) => void;
  updateContent: (content: string) => void;
}
```

#### UI Store
```typescript
interface UIState {
  theme: 'light' | 'dark' | 'auto';
  sidebarVisible: boolean;
  corkboardLayout: 'grid' | 'list';

  // Actions
  toggleTheme: () => void;
  toggleSidebar: () => void;
  setLayout: (layout: 'grid' | 'list') => void;
}
```

#### Settings Store
```typescript
interface SettingsState {
  editorFont: string;
  editorFontSize: number;
  lineSpacing: number;
  autoSave: boolean;
  autoSaveInterval: number;

  // Actions
  updateSettings: (settings: Partial<SettingsState>) => void;
}
```

## 8. Monetization (IAP)

### 8.1 Products

#### Pro Unlock (Non-consumable)
- Unlimited projects (free: 3 projects)
- All export formats
- Advanced formatting options
- Custom themes
- Price: $9.99

#### Theme Packs (Non-consumable)
- Additional editor themes
- Price: $2.99 each

#### Pro Subscription (Auto-renewable)
- All Pro features
- Priority support
- Cloud backup (future)
- Price: $4.99/month or $29.99/year

### 8.2 Implementation
Using `react-native-iap` with StoreKit 2 on iOS:
- Product validation
- Receipt verification
- Restore purchases
- Subscription management

## 9. Performance Budgets

### 9.1 Rendering
- **60fps**: All animations and interactions
- **<100ms**: Response to user input
- **<16ms**: Frame render time

### 9.2 Memory
- **<150MB**: Average memory usage
- **<250MB**: Peak memory usage
- Lazy loading for large documents

### 9.3 Storage
- **<50MB**: App binary size
- **<100MB**: Initial storage footprint
- Efficient document compression

## 10. Offline-First Guarantees

### 10.1 Data Persistence
- All writes to SQLite database
- Atomic transactions
- Data integrity checks
- Automatic backups

### 10.2 No Network Dependencies
- No API calls
- No external resources
- No telemetry/analytics
- Completely deterministic behavior

### 10.3 Export Only
User explicitly triggers export:
- Share sheet integration
- File system access
- Email/messaging apps
- Cloud storage apps (user-initiated)

## 11. Accessibility

### 11.1 VoiceOver Support
- Descriptive labels for all interactive elements
- Proper focus order
- Hints for complex gestures
- Announce state changes

### 11.2 Dynamic Type
- Support for iOS text size preferences
- Scalable UI layout
- Minimum and maximum bounds

### 11.3 High Contrast
- WCAG AA contrast ratios
- High contrast mode support
- Reduced transparency option

### 11.4 Keyboard Navigation
- External keyboard support
- Keyboard shortcuts
- Tab navigation

## 12. Testing Strategy

### 12.1 Unit Tests
- Business logic and utilities
- State management (Zustand stores)
- Data transformations
- Target: >80% coverage

### 12.2 Integration Tests
- Database operations
- Navigation flows
- State synchronization
- Component integration

### 12.3 E2E Tests (Detox)
Critical user journeys:
- Create new project
- Write and edit scene
- Reorder scenes
- Export document
- Purchase Pro unlock

### 12.4 Performance Testing
- Flipper profiling
- React DevTools profiling
- Memory leak detection
- Frame rate monitoring

## 13. Build & Deployment

### 13.1 iOS Configuration
- Xcode 15+
- iOS 14.0 minimum deployment target
- Swift 5.9
- CocoaPods dependencies

### 13.2 Android Configuration
- Gradle 8+
- Android SDK 23 minimum (Android 6.0)
- Target SDK 34 (Android 14)
- ProGuard optimization

### 13.3 Hermes Engine
- Enabled for both platforms
- Bytecode optimization
- Reduced app size
- Faster startup time

### 13.4 Code Signing
- iOS: App Store Connect provisioning
- Android: Keystore signing
- Fastlane automation

## 14. CI/CD Pipeline

### 14.1 GitHub Actions Workflow
```yaml
- Lint and type checking
- Unit tests with coverage
- Build iOS and Android
- E2E tests on simulators
- Deploy to TestFlight/Play Console (beta)
```

### 14.2 Release Process
1. Version bump
2. Changelog generation
3. Build production artifacts
4. Run full test suite
5. Submit to app stores
6. Tag release in Git

## 15. Privacy & Security

### 15.1 Privacy Policy
- No data collection
- All data stored locally
- Export is user-initiated
- No third-party SDKs with tracking

### 15.2 Data Security
- Device-level encryption (iOS Data Protection)
- Secure file storage
- No sensitive data in logs

## 16. Future Enhancements

### 16.1 Phase 2 Features
- Collaboration (local network only)
- Version history
- Writing statistics
- Goal tracking

### 16.2 Phase 3 Features
- Custom templates
- Find and replace
- Word frequency analysis
- Reading time estimates

---

## Appendix A: Component Catalog

### Component Categories
1. **Layout Components**: Container, Stack, Spacer, SafeArea
2. **Typography Components**: Text, Heading, Paragraph
3. **Input Components**: TextInput, SearchBar, TextArea
4. **Button Components**: Button, IconButton, FAB
5. **Card Components**: Card, SceneCard, ProjectCard
6. **List Components**: FlatList, SectionList
7. **Modal Components**: Modal, BottomSheet, ActionSheet
8. **Navigation Components**: Header, TabBar, Sidebar
9. **Editor Components**: RichTextEditor, ToolBar, FormatMenu
10. **Skia Components**: ParticleSystem, AnimatedBackground, CustomShadow

### Reanimated Worklets
- `onFocusTransition`: Smooth focus state changes
- `onPressScaleSpring`: Spring-based press feedback
- `onDismissSwipe`: Swipe-to-dismiss gesture
- `onRevealFling`: Fling-based reveal animation

### Gesture Handlers
- Tap, DoubleTap, LongPress
- Pan, Pinch, Rotation
- Fling, EdgeSwipe
- Simultaneous and exclusive gesture combinations

---

## Appendix B: Database Migrations

### Migration v1 → v2
```typescript
// Add character and location tables
{
  toVersion: 2,
  steps: [
    {
      type: 'create_table',
      schema: characterSchema,
    },
    {
      type: 'create_table',
      schema: locationSchema,
    },
  ],
}
```

### Migration v2 → v3
```typescript
// Add scene color and status fields
{
  toVersion: 3,
  steps: [
    {
      type: 'add_columns',
      table: 'scenes',
      columns: [
        { name: 'color', type: 'string', isOptional: true },
        { name: 'status', type: 'string' },
      ],
    },
  ],
}
```

---

## Appendix C: Performance Optimization Techniques

1. **Memoization**: React.memo, useMemo, useCallback
2. **Virtualization**: FlatList with optimized rendering
3. **Worklets**: Move animations to UI thread
4. **Lazy Loading**: Code splitting with React.lazy
5. **Image Optimization**: Compressed assets, proper sizes
6. **Database Indexing**: Strategic indexes on query columns
7. **Debouncing**: Auto-save and search operations
8. **Batch Updates**: Group database operations

---

*This SDD represents a complete, production-ready specification for an offline-first React Native writing application.*

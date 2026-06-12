# Frontend - Flutter Mobile & Web App

## 📱 Overview

Cross-platform mobile and web application built with Flutter.

## 🎯 Features

- **Responsive UI** - Adapts to all screen sizes
- **Dark/Light Mode** - Theme switching
- **Real-time Notifications** - Push notifications
- **Real-time Tracking** - Order and delivery tracking
- **Offline Support** - Local caching
- **Multi-language** - i18n support

## 📂 Structure

```
frontend/
├── android/          # Android-specific code
├── ios/              # iOS-specific code
├── web/              # Web-specific code
├── lib/
│   ├── main.dart
│   ├── models/       # Data models
│   ├── screens/      # UI screens
│   ├── widgets/      # Reusable widgets
│   ├── services/     # API & external services
│   ├── providers/    # State management (Provider/Riverpod)
│   ├── utils/        # Utilities
│   └── config/       # Configuration
├── assets/           # Images, fonts, animations
├── pubspec.yaml      # Dependencies
└── test/             # Unit & widget tests
```

## 🚀 Getting Started

### Prerequisites
- Flutter SDK (latest stable)
- Dart SDK
- Android Studio / Xcode (for mobile)

### Installation

```bash
cd frontend
flutter pub get
flutter run
```

## 📦 Key Dependencies

- **State Management**: Riverpod / Provider
- **HTTP Client**: Dio
- **Local Storage**: Hive / GetStorage
- **Real-time**: Socket.io-client
- **Notifications**: Firebase Cloud Messaging
- **Analytics**: Firebase Analytics
- **Payments**: Stripe / Razorpay

## 🔒 Security

- SSL Pinning
- Encrypted local storage
- Secure token management
- OTP verification

## 🎨 UI/UX

- Material Design 3
- Custom themes
- Smooth animations
- Accessibility (a11y)

## ⚡ Performance

- Code splitting
- Asset compression
- Lazy loading
- Target: < 2s app load time

## 🧪 Testing

```bash
flutter test
flutter test integration_test/
```

## 📦 Build & Deploy

### Android
```bash
flutter build apk --release
flutter build aab --release
```

### iOS
```bash
flutter build ios --release
```

### Web
```bash
flutter build web --release
```

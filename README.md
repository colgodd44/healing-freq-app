# HealingFreq - Healing Frequency / Sound Therapy App

A mobile app that plays healing frequencies (432Hz, 528Hz, etc.) with preset categories for sleep, focus, and anxiety. Features timer functionality with background audio playback support.

## Features

- **11 Healing Frequencies**: 174Hz, 285Hz, 396Hz, 417Hz, 432Hz, 440Hz, 528Hz, 639Hz, 741Hz, 852Hz, 963Hz
- **Preset Categories**: Sleep, Focus, Anxiety Relief, Full Healing
- **Sleep Timer**: Set custom duration (5-60 minutes) to auto-stop playback
- **Background Play**: Continue listening when app is minimized
- **Dark Theme**: Calming purple and green color palette

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (for native development)

### Installation

```bash
# Install dependencies
npm install

# Start the app
npx expo start
```

### Running on Devices

- **iOS**: Press `i` in the terminal or scan QR code with iPhone camera
- **Android**: Press `a` in the terminal or scan QR code with Android Expo app
- **Web**: Press `w` in the terminal

## App Screens

### Home
Select and play healing frequencies with real-time waveform visualization.

### Presets
Choose from curated frequency combinations:
- **Sleep**: 432Hz, 528Hz, 741Hz for deep relaxation
- **Focus**: 440Hz, 528Hz, 963Hz for concentration
- **Anxiety Relief**: 174Hz, 396Hz, 417Hz for stress reduction

### Timer
Set a sleep timer to automatically stop playback.

### Settings
- Toggle background playback
- View app information and frequency guide

## About Healing Frequencies

Healing frequencies are sound frequencies believed to promote physical and emotional well-being. Different frequencies are associated with various healing benefits:

| Frequency | Name | Benefit |
|-----------|------|---------|
| 174 Hz | Pain Relief | Foundation for pain relief |
| 285 Hz | Tissue Repair | Stimulates healing |
| 396 Hz | Liberation | Releases fear and trauma |
| 417 Hz | Transformation | Facilitates change |
| 432 Hz | Nature | Natural resonance |
| 528 Hz | DNA Repair | The "Love Frequency" |
| 639 Hz | Harmony | Enhances relationships |
| 741 Hz | Awakening | Expands intuition |
| 852 Hz | Clarity | Spiritual clarity |
| 963 Hz | Divine | Crown chakra activation |

## Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: React Navigation (Bottom Tabs)
- **Audio**: expo-av for sound playback
- **Styling**: React Native StyleSheet

## License

MIT License

## Disclaimer

This app is for informational and relaxation purposes only. It is not intended to diagnose, treat, cure, or prevent any disease. If you have health concerns, please consult a healthcare professional.

# FortiMorph - Mobile Device Optimization App

![FortiMorph Logo](./assets/icon.png)

A privacy-first, offline-first mobile utility that optimizes device performance, manages resources, protects and locally backs up user files, and verifies storage integrity. Includes an AI assistant that runs locally with optional cloud mode.

## 🚀 Features

### ✅ Implemented Features

#### **Dashboard Screen**
- Real-time device metrics (CPU, RAM, Storage, Battery)
- One-tap optimization button
- Visual health indicators with color-coded status
- Auto-refreshing metrics every 3 seconds

#### **Resource Manager**
- Memory usage visualization with progress bars
- Real-time memory trend charts (6-hour history)
- Running apps list with CPU/RAM usage
- Individual app force-stop functionality
- Bulk resource optimization

#### **Backup Center**
- Create, restore, and delete backups
- Multiple backup types (Full System, Photos, Documents)
- Optional password encryption
- Storage usage statistics
- Clean modal interface for backup creation

#### **Integrity Monitor**
- File scanning for duplicates and corruption
- Real-time scan progress tracking
- Visual integrity distribution charts
- Cleanup actions for problematic files
- Historical scan results

#### **AI Assistant**
- Conversational chat interface
- Context-aware optimization suggestions
- Quick action buttons for common tasks
- Interactive responses with system actions
- Realistic typing indicators

### 🔧 Technical Stack

- **Framework**: React Native with Expo (v54.0.13)
- **Navigation**: React Navigation with bottom tabs
- **Charts**: react-native-chart-kit for data visualization
- **Device APIs**: expo-device, expo-battery (ready for integration)
- **File System**: expo-file-system (ready for integration)
- **Security**: expo-secure-store (ready for integration)

## 📱 Screenshots

The app features a clean, modern interface with:
- Deep blue primary color scheme (#1E3A8A)
- Card-based layout with shadows and rounded corners
- Real-time data visualization
- Intuitive navigation between 5 main screens

## 🚧 Current Status

### What Works Now
- Complete UI/UX implementation
- Mock data simulation for all features
- Navigation between all screens
- Interactive buttons and forms
- Chart visualizations
- Chat interface with AI responses

### What Needs Implementation
- Real device API integration (CPU, RAM, Battery)
- Actual file system operations
- Database storage (SQLite/AsyncStorage)
- Encryption implementation (AES-256)
- Real backup/restore functionality
- Actual file integrity scanning

## 🛠️ Development Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Android Studio / Xcode (for device testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/SOyaGab/Forti.git
   cd Forti
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   # Using npm
   npm start
   
   # Or using the provided scripts
   # Windows Batch
   start-app.bat
   
   # PowerShell
   .\start-fortimorph.ps1
   ```

4. **Run on device**
   - Install Expo Go app on your phone
   - Scan the QR code from the terminal
   - Or use Android/iOS simulators

## 📁 Project Structure

```
FortiMorph-Clean/
├── src/
│   ├── components/
│   │   └── MetricCard.js          # Reusable metric display component
│   ├── screens/
│   │   ├── DashboardScreen.js     # Main dashboard with metrics
│   │   ├── ResourcesScreen.js     # Resource management
│   │   ├── BackupScreen.js       # Backup creation/restoration
│   │   ├── IntegrityScreen.js    # File integrity scanning
│   │   └── AssistantScreen.js    # AI chat assistant
│   ├── services/
│   │   └── DeviceService.js      # Device metrics service (mock)
│   └── store/
│       └── deviceStore.js        # State management (empty)
├── docs/
│   ├── PRD.md                    # Product Requirements Document
│   └── IMPLEMENTATION_PLAN.md    # Development roadmap
├── assets/                       # App icons and images
├── App.js                        # Main app component
├── package.json                  # Dependencies and scripts
└── app.json                      # Expo configuration
```

## 🎯 Roadmap

### Phase 1: Real Device Integration
- [ ] Connect expo-device APIs for real CPU/RAM monitoring
- [ ] Implement expo-battery for actual battery status
- [ ] Add real storage information
- [ ] Background app detection

### Phase 2: File Operations
- [ ] Implement expo-file-system for real file access
- [ ] Create actual backup/restore functionality
- [ ] Real duplicate file detection
- [ ] File integrity checking with checksums

### Phase 3: Data Persistence
- [ ] SQLite database for scan history
- [ ] AsyncStorage for app settings
- [ ] SecureStore for encryption keys
- [ ] Data persistence across restarts

### Phase 4: Security & Encryption
- [ ] AES-256 encryption implementation
- [ ] Biometric authentication
- [ ] Secure key management
- [ ] Password-protected backups

### Phase 5: AI Enhancement
- [ ] OpenAI GPT integration
- [ ] Firebase backend setup
- [ ] Cloud function deployment
- [ ] Advanced AI responses

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@fortimorph.com or create an issue in this repository.

## 🙏 Acknowledgments

- React Native community
- Expo team for the amazing development platform
- All contributors and testers

---

**FortiMorph** - Optimize your device, protect your data, enhance your mobile experience.

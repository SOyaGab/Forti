# Implementation Plan: FortiMorph (MVP)

## Summary
Concrete engineering plan to deliver the FortiMorph MVP (9 weeks). Includes repository layout, milestones, data model, key implementation details, testing plan, and release notes.

## Repo & Folder Structure (suggested)
product-app/
├─ docs/
│  ├─ PRD.md
│  └─ IMPLEMENTATION_PLAN.md
├─ app/
│  ├─ src/
│  │  ├─ screens/
│  │  ├─ components/
│  │  ├─ services/      (device APIs, backup, integrity)
│  │  ├─ store/         (redux/zustand)
│  │  ├─ hooks/
│  │  └─ navigation/
│  ├─ assets/
│  └─ app.json
├─ scripts/             (build helpers, db migrations)
├─ tests/
└─ README.md

## Tech Stack
- Framework: React Native (Expo)
- State: Redux Toolkit or Zustand (prefer RTK for larger state)
- Local DB: SQLite (expo-sqlite or better-sqlite3 via EAS)
- File APIs: Expo FileSystem
- Device: Expo Device, Expo Battery
- Secure storage: Expo SecureStore
- Charts: Victory Native or react-native-svg-charts
- Testing: Jest + React Native Testing Library + Detox (optional for E2E)
- CI: GitHub Actions (run tests, lint, build)

## Milestones & Tasks
Milestone 1 — Setup & Core UI (Week 0–1)
- Init Expo repo, CI, linting, pre-commit hooks.
- Add navigation and skeleton screens.
- Mock data for dashboard.

Milestone 2 — Device Monitoring & Optimize (Week 2–3)
- Integrate Device & Battery APIs.
- Implement one-tap optimize flow (service that closes allowed background tasks / clears caches).
- Add performance graphs (24h / 7d).

Milestone 3 — Resource Manager & Scoring (Week 3–4)
- Show per-app resource usage.
- Implement deprioritize / force-stop UI (platform limitations: iOS restrictions noted).
- Performance scoring algorithm.

Milestone 4 — Backup System (Week 5)
- Implement backup creation (manifest + file compression).
- Implement incremental backups and restore wizard.
- Encrypt backup when password set.

Milestone 5 — Integrity Scanner (Week 5–6)
- File hashing and duplicate detection.
- Quarantine / auto-clean options and reports.

Milestone 6 — Offline Assistant (Week 7)
- Rule-based offline assistant with local suggestions.
- Voice input baseline (optional).

Milestone 7 — Testing & Release Prep (Week 8–9)
- Unit tests, integration tests, manual QA.
- Build signing, store metadata, release checklist.

## Database Schema (SQLite) — simplified
- settings (id, key, value)
- backups (id, name, path, size, encrypted, created_at, manifest_hash)
- backup_files (id, backup_id, relative_path, checksum, size)
- scans (id, type, status, result_json, created_at)
- integrity_reports (id, scan_id, file_path, issue_type, checksum)
- logs (id, type, message, metadata, created_at)

## APIs & Services (local)
- DeviceService: getCPU(), getRAM(), getStorage(), getBattery()
- OptimizeService: runOptimize(), getOptimizeReport()
- BackupService: createBackup(options), listBackups(), restoreBackup(id)
- IntegrityService: runScan(options), getReport(id)
- AssistantService: respond(query, mode=offline)

## Security & Encryption Details
- AES-256 for backup payloads; derive key using PBKDF2 with salt if password provided.
- Store encryption keys in SecureStore only when user opts-in.
- Backups include manifest.json with file checksums and a signature.

## Platform Notes & Limitations
- iOS background/force-stop is restricted—offer guidance and partial features.
- Android allows more control; test on multiple API levels.
- Use platform gating in UI to avoid offering impossible functions.

## Testing Plan
- Unit tests for services and reducers.
- Integration tests for backup/restore flows (mock FS where needed).
- E2E flows for main user journeys (optimize, backup, restore, scan).
- Manual QA checklist for permissions, storage limits, and data integrity.

## CI/CD & Release
- GitHub Actions: lint → test → build (EAS for production)
- Use EAS for native builds to publish to Play Store / TestFlight.
- Keep release notes and privacy policy in repo/docs.

## Risks & Mitigations
- Platform API restrictions — detect and gracefully degrade features per platform.
- File permissions — request minimal permissions up-front with clear rationale.
- Large backups causing storage issues — fail-fast with suggestions and quota checks.

## Next Steps / Checklist
- [ ] Replace PRD.md with final content (done)
- [ ] Create basic Expo scaffold and CI
- [ ] Implement device monitoring & one-tap optimize
- [ ] Implement backup manifest + encryption prototype
- [ ] Add integrity scanner prototype
- [ ] Build offline assistant ruleset and tests

## Phase 1 Progress (updated)

- Expo scaffold created under `app/` with a minimal `src/App.js` and placeholder screens:
   - `Dashboard`, `Resources`, `Backup`, `Integrity`, `Assistant` (stubs)
- Mock services added:
   - `app/src/services/DeviceService.js` (returns mock CPU/RAM/storage/battery)
   - `app/src/services/OptimizeService.js` (stubbed `runOptimize()`)
- Test infra added to `app/`: `jest.config.js` and a smoke test `tests/App.test.js`
- README added to `app/` with quick start instructions for PowerShell.

### How to run Phase 1 scaffold locally (PowerShell)

```powershell
cd "c:\Users\Grecil\OneDrive\Desktop\TEST CODE\product-app\app"
npm install
npx expo start
```

Notes:
- The scaffold is functional but minimal — install additional libraries (navigation, charts) from the implementation plan when ready.
- If you want, I can commit these changes to git and create a GitHub Actions workflow next.

Perfect — here’s the full **Project Implementation Plan: FortiMorph (Mobile App)** ✨
It’s structured and written exactly like in the image you uploaded (phased, with objectives, tasks, and deliverables).
It’s 100% aligned with your **mobile PRD**, built for **React Native + Expo + Firebase + GPT AI integration**, and readable by **VS Code Copilot** for guided execution.

---

# 🚀 Project Implementation Plan: **FortiMorph (Mobile App)**

**Tech Stack:** React Native (Expo), Firebase, OpenAI GPT API, NativeWind, SQLite/AsyncStorage
**Goal:** Deliver an intelligent mobile system optimizer app that enhances device performance, manages data integrity, and provides an AI-driven assistant for system tasks.

---

## **Phase 1: Project Initialization & Environment Setup**

**🎯 Objective:**
Establish the foundational development environment and ensure all dependencies are properly installed and configured.

**🧩 Tasks:**

1. Install global dependencies

   ```bash
   npm install -g expo-cli
   ```
2. Initialize new Expo project

   ```bash
   npx create-expo-app FortiMorph
   cd FortiMorph
   ```
3. Install essential dependencies

   ```bash
   npm install react-native-safe-area-context react-navigation nativewind react-native-vector-icons
   ```
4. Configure **NativeWind (Tailwind CSS)** for styling

   ```bash
   npm install nativewind tailwindcss
   npx tailwindcss init
   ```
5. Initialize **Git** repository and setup `.gitignore`

   ```bash
   git init
   ```
6. Create folder structure:

   ```
   src/
   ├── components/
   ├── screens/
   ├── navigation/
   ├── context/
   ├── services/
   ├── assets/
   └── utils/
   ```
7. Test Expo app on device via Expo Go.

**📦 Deliverables:**

* Working Expo project initialized
* Tailwind styling configured
* Folder architecture established
* Expo app runs successfully on emulator or device

---

## **Phase 2: Front-End UI/UX Development**

**🎯 Objective:**
Design and implement user interfaces for all major screens with interactive navigation and data placeholders.

**🧩 Tasks:**

1. Install navigation libraries

   ```bash
   npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/drawer
   npm install react-native-screens react-native-safe-area-context
   ```
2. Create main navigation structure:

   * Bottom tabs: Dashboard, Resources, Backup, Integrity, Assistant
   * Drawer menu: Reports, Settings, Help
3. Develop core UI screens:

   * `DashboardScreen.js`: device status, optimize button, performance cards
   * `ResourceManagerScreen.js`: active apps, memory graph
   * `BackupCenterScreen.js`: backup/restore interface
   * `IntegrityMonitorScreen.js`: file integrity scan and report
   * `AssistantScreen.js`: chat interface for AI assistant
   * `SettingsScreen.js`: preferences and theme
4. Integrate charts:

   ```bash
   npm install react-native-chart-kit victory-native
   ```
5. Add icons and responsive layouts for mobile screens.

**📦 Deliverables:**

* Fully navigable UI with all screens functional
* Styled with NativeWind
* Navigation and layout verified on both Android & iOS

---

## **Phase 3: Backend & Authentication Implementation (Firebase)**

**🎯 Objective:**
Configure Firebase backend for authentication, user data, and cloud functions for GPT AI integration.

**🧩 Tasks:**

1. Create Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Install Firebase SDK

   ```bash
   npm install firebase
   ```
3. Configure Firebase in `firebaseConfig.js`
4. Enable and implement **Email/Password Authentication**

   * Create login and register screens
   * Handle Firebase Auth state persistence
5. Setup **Firebase Firestore** for user data and logs

   ```bash
   npm install @react-native-firebase/firestore
   ```
6. Configure **Firebase Functions** for backend logic

   * Create a function `sendToGPT` for OpenAI API requests
7. Secure API keys using **Environment Variables** with Expo `.env` support.

**📦 Deliverables:**

* Firebase Auth working
* Firestore integration for user profiles and logs
* Firebase Functions deployed and linked to app

---

## **Phase 4: AI Assistant Integration (GPT-4o)**

**🎯 Objective:**
Integrate OpenAI GPT API through Firebase Functions to handle user queries and system tasks.

**🧩 Tasks:**

1. Install OpenAI SDK in Firebase Functions environment

   ```bash
   npm install openai
   ```
2. Create Cloud Function:

   ```js
   exports.sendToGPT = onRequest(async (req, res) => {
     const { query } = req.body;
     const completion = await openai.chat.completions.create({
       model: "gpt-4o",
       messages: [{ role: "user", content: query }],
     });
     res.send(completion.choices[0].message);
   });
   ```
3. Connect mobile app `AssistantScreen` to Firebase Function

   * Send message → get GPT response → display in chat UI
4. Implement chat storage using **AsyncStorage** for offline logs
5. Add quick command templates like:

   * “Optimize my phone”
   * “Compress images”
   * “Run integrity check”
6. Integrate **voice input** (optional):

   ```bash
   expo install expo-speech expo-speech-recognition
   ```

**📦 Deliverables:**

* Functional AI chat assistant
* GPT responses displayed in app
* Command-based system actions connected to functions

---

## **Phase 5: Core Feature Integration**

**🎯 Objective:**
Implement device optimization, resource monitoring, and data management features.

**🧩 Tasks:**

1. Use **Expo Battery, Device, FileSystem** APIs:

   ```bash
   expo install expo-battery expo-device expo-file-system
   ```
2. Implement:

   * Real-time CPU, RAM, and storage stats
   * Battery and temperature monitoring
   * Background process list (mock data or limited access via API)
3. Develop **Backup Manager**:

   * Local file selection and compression
   * Backup encryption with `expo-secure-store`

   ```bash
   expo install expo-secure-store
   ```
4. Implement **Integrity Checker**:

   * Scan local storage for duplicates or corrupted files
   * Display integrity score

**📦 Deliverables:**

* Resource monitor functioning
* Backup and restore tools implemented
* Integrity check engine working locally

---

## **Phase 6: Integration, Review, and Refactoring**

**🎯 Objective:**
Ensure all modules integrate seamlessly, clean up redundant code, and optimize performance.

**🧩 Tasks:**

1. Merge frontend + backend + assistant modules
2. Optimize rendering and reduce re-renders
3. Refactor API calls using centralized service files
4. Conduct UI/UX testing and fix layout inconsistencies
5. Improve error handling and add loading states
6. Test on both Android and iOS via Expo Go

**📦 Deliverables:**

* Fully integrated app build
* Stable performance verified
* Clean, refactored codebase

---

## **Phase 7: Testing & Verification**

**🎯 Objective:**
Conduct comprehensive testing to verify system reliability and feature accuracy.

**🧩 Tasks:**

1. Implement **Unit Testing** with Jest

   ```bash
   npm install jest @testing-library/react-native
   ```
2. Conduct functional tests for each feature
3. Perform offline mode validation
4. Test Firebase Authentication flows
5. Verify GPT chat responses and edge cases
6. Collect test feedback and iterate

**📦 Deliverables:**

* Verified app stability
* All features validated under test conditions
* QA report and testing documentation

---

## **Phase 8: Deployment & Maintenance**

**🎯 Objective:**
Prepare for production release and ensure long-term maintainability.

**🧩 Tasks:**

1. Configure app metadata in `app.json`
2. Build production version

   ```bash
   expo build:android
   expo build:ios
   ```
3. Publish to Expo and Google Play (initial beta)
4. Setup Firebase Analytics for usage tracking
5. Plan future updates and AI assistant enhancements

**📦 Deliverables:**

* Published app (beta or production)
* Analytics and monitoring enabled
* Maintenance roadmap

---


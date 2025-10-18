# Product Requirements Document (PRD): FortiMorph (Mobile App)

## 1. Overview
App Name: FortiMorph  
Platforms: Android & iOS (React Native / Expo)  
Purpose: A privacy-first, offline-first mobile utility that optimizes device performance, manages resources, protects and locally backs up user files, and verifies storage integrity. Includes an AI assistant that runs locally (with optional cloud mode).

## 2. Goals & Objectives
- Deliver a lightweight, responsive mobile app that improves device stability and storage health.
- Provide local-only backups and integrity checks to preserve privacy.
- Offer actionable optimization suggestions via an offline-capable assistant.
- Ship an MVP that works fully offline with clear upgrade paths for optional cloud features.

## 3. Target Users
- Students wanting stable performance for study apps.
- Mobile professionals needing reliable app performance.
- Privacy-conscious users preferring no cloud by default.

## 4. Scope
In-scope (MVP)
- Device performance dashboard (CPU, RAM, storage, battery)
- One-tap optimize (close background tasks, clear caches)
- Local backup manager (compression, incremental backup, restore)
- Basic integrity checker (detect corrupted/duplicate files)
- Offline AI assistant (rule-based + local heuristics)
- Local DB (SQLite) and encrypted backups (AES-256)
- Opt-in biometric access for sensitive screens

Out-of-scope (v1 deferred)
- Full cloud sync, multi-device sync, advanced GPT cloud prompts, enterprise-level telemetry

## 5. Core Features (MVP)
1. Dashboard: real-time CPU / RAM / Storage / Battery with last-24hr chart.
2. Optimize: single action to free memory and close high-impact background processes.
3. Resource Manager: list of top memory/battery apps + deprioritize/force-stop.
4. Backup Center: local-only backups (full/incremental), compressed, optional password encryption.
5. Integrity Monitor: scan for corrupted/duplicate files and quarantine/auto-clean options.
6. AI Assistant: offline rule-based chat assistant + voice input; optional cloud GPT toggle.
7. Settings: backup schedule, encryption toggle, theme, alert thresholds.

## 6. Non-functional Requirements
- Offline-first: core flows work without network.
- Security & Privacy: no data sent by default; AES-256 encrypted backups; optional biometric doors.
- Performance: <200ms dashboard interactions; background tasks limited for battery.
- Storage: use effective compression and incremental storage to limit footprint.
- Accessibility: follow WCAG basics (labels, contrast, scalable text).

## 7. Data & Storage Model (high-level)
- Local DB: SQLite for metadata (backs, scans, settings, logs).
- Backup format: compressed archive (e.g., .fortimorphbak) with manifest.json + checksums.
- Integrity checks: file hashes stored in DB; incremental hash updates.

## 8. Security & Privacy
- Backups encrypted AES-256 when password enabled; SecureStore for storing keys.
- Biometric gating for restore and sensitive operations.
- No telemetry or 3rd-party trackers in MVP.

## 9. Acceptance Criteria (MVP)
- App installs and runs on Android & iOS (Expo).
- Dashboard displays live CPU/RAM/Storage and a 24h history graph.
- Optimize frees RAM and closes background tasks on supported devices.
- User can create and restore a local encrypted backup.
- Integrity scanner detects duplicate/corrupt files and can quarantine them.
- Offline assistant responds to common maintenance queries without network.
- Unit & integration tests cover core flows; manual QA passes.

## 10. UX / Screens
- Bottom tabs: Dashboard, Resources, Backup, Integrity, Assistant.
- Drawer: Reports, Settings, Help & Feedback.
- Key screens: Home/Dashboard, Resource detail, Backup center (create/restore), Scan results, Assistant chat.

## 11. Metrics for Success
- Daily active users (DAU) and retention at 7/30 days.
- Mean time to complete optimize / backup / restore flows.
- Backup success rate and integrity scan accuracy.
- User satisfaction via in-app feedback.

## 12. Timeline (MVP, 9 weeks)
- Week 0–1: Requirements + UI mockups + infra setup
- Week 2–4: Core implementation (dashboard, optimize, resources)
- Week 5–6: Backup & restore, integrity scanner
- Week 7: Offline assistant, secure storage
- Week 8: Testing, performance tuning, accessibility fixes
- Week 9: Release prep (builds, store metadata), soft launch

## 13. Future Roadmap (after MVP)
- Optional cloud sync & GPT-powered assistant mode
- Automated cleanup rules, advanced recovery tools
- Multi-region release & enterprise options
- Plugin system for extended device diagnostics

## 14. Glossary
- Optimize: combined actions to free memory, clear caches, deprioritize apps.
- Integrity scan: process that validates file checksums and looks for duplicates/corruption.
- Manifest: JSON describing backup contents and checksums.

heres my actual prd and can you insert it and improve if you can so it can really be understood by you. 


# **Product Requirements Document (PRD): FortiMorph (Mobile App)**

## **Overview**

**App Name:** FortiMorph
**Platform:** Mobile Application (Android & iOS)
**Development Framework:** React Native (Expo Go)

**FortiMorph** is a smart mobile application designed to optimize device performance, manage system resources, protect data, and ensure storage integrity — all while operating offline and securely.

The app serves as a personal device control hub, helping users clean, monitor, and maintain their phone’s health using intelligent automation and lightweight AI suggestions.

### **Target Users**

* Students who need stable and fast phone performance
* Professionals relying on mobile productivity apps
* Users who prefer local control without cloud dependency

---

## **Core Features**

### **1. Device Performance Dashboard**

* Real-time monitoring of CPU, RAM, and storage
* Battery health and temperature indicator
* One-tap **“Optimize”** button for clearing memory and closing background tasks
* Historical performance graph (last 24h or 7d)

### **2. Smart Resource Manager**

* App resource usage visualization (top memory & battery consumers)
* Option to force-stop or deprioritize background apps
* Performance scoring system
* Smart suggestions to extend battery life

### **3. Intelligent Backup Manager**

* Local-only backup for files, photos, and documents
* Backup compression and file integrity check
* Incremental or full backups
* Quick restore tool
* Optional password encryption for backup files

### **4. Data Integrity Checker**

* Detects corrupted or duplicate files
* Scans internal storage for integrity issues
* Auto-clean or quarantine options
* Integrity status reports and summaries

### **5. AI System Assistant**

* Chat-based assistant that gives optimization, cleaning, and troubleshooting tips
* Local logic (works offline) with optional GPT-powered cloud mode
* Smart recommendations after scans
* Voice query and quick command shortcuts

### **6. Offline Operation**

* 100% offline functionality (no internet required)
* Local data storage using SQLite/AsyncStorage
* No user data upload or third-party tracking
* Optional cloud sync toggle (for future versions)

---

## **Tech Stack**

**Framework:**

* **React Native (Expo Go)** — cross-platform mobile development

**Core Libraries & Tools:**

* **React Navigation** — for smooth page and tab navigation
* **Redux Toolkit / Zustand** — for global state management
* **Expo FileSystem** — for backup and file access
* **Expo Battery & Device APIs** — for system info and monitoring
* **SQLite / AsyncStorage** — for local database and offline data
* **Expo Notifications** — for performance alerts and backup reminders
* **React Native Charts Kit / Victory Native** — for performance visualization
* **Expo SecureStore** — for encrypted local data (backup passwords, settings)

**AI Integration:**

* Optional OpenAI GPT-4o API for online assistant mode
* Local rule-based assistant logic for offline use

**Security:**

* AES-256 encryption for backups
* Biometric (Face/Touch ID) protection for sensitive sections

---

## **Design Guidelines**

**Style:**

* Minimal, clean, and professional
* Inspired by system control and data visualization dashboards

**Color Palette:**

* **Primary:** Deep Blue `#1E3A8A`
* **Secondary:** Slate Gray `#6B7280`
* **Accent:** Green `#10B981`
* **Alerts:** Red `#EF4444`, Yellow `#F59E0B`

**Typography:**

* **Heading:** Inter / Poppins Bold
* **Body:** System UI font
* **Code/Stats:** JetBrains Mono

---

## **Main Screens**

### **1. Dashboard (Home)**

* Device health overview
* CPU, RAM, and Storage cards
* Battery status
* One-Tap Optimize button
* Recent activity feed

### **2. Resource Manager**

* Active apps list with resource usage
* Kill or deprioritize app option
* System load graph
* Performance score panel

### **3. Backup Center**

* Backup now button
* Schedule backup (daily, weekly)
* Select folders (Documents, Media, etc.)
* Storage usage visualization
* Restore wizard

### **4. Integrity Monitor**

* Scan for corrupted or duplicate files
* Integrity score and report
* Auto-clean toggle
* Repair or restore options

### **5. AI Assistant**

* Chat interface (text/voice)
* Optimization tips and device insights
* Offline/online toggle
* Export chat history option

### **6. Settings**

* General preferences
* Backup location and encryption
* Theme (light/dark)
* Alert threshold adjustments
* Data management and reset

---

## **User Flow**

### **First Launch**

1. Welcome screen → introduction to FortiMorph features
2. Permissions request (storage, device info, notifications)
3. Initial scan for device status baseline
4. Setup preferences (backup schedule, alerts)
5. Dashboard displayed

### **Daily Use**

1. Open app → see system health summary
2. Tap “Optimize” for quick cleanup
3. Check AI Assistant for recommendations
4. Run integrity scan or backup manually
5. Review weekly reports

### **Backup Recovery Flow**

1. Open Backup Center
2. Select previous backup file
3. Choose restore type (full / partial)
4. Confirm restore → success notification

---

## **App Navigation Structure**

**Navigation Type:**

* **Bottom tab navigation** for core features
* **Drawer menu** for secondary tools

**Tabs:**

* Dashboard
* Resources
* Backup
* Integrity
* Assistant

**Drawer Menu:**

* Reports
* Settings
* Help & Feedback

---

## **Unique Selling Points**

* Works fully **offline** — no account or internet required
* Combines **device optimization**, **data integrity**, and **local backup**
* **AI-driven assistant** for system maintenance
* **Privacy-first**, local-only data
* Built with **React Native + Expo**, lightweight and cross-platform

---



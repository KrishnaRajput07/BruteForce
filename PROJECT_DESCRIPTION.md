# BruteForced - Complete Project Description

## 🎯 Project Overview

**BruteForced** is a modern, gamified coding interview preparation platform built with React and Vite. It helps developers master programming languages through AI-powered assessments, interactive roadmaps, and progress tracking. The app is designed as a Progressive Web App (PWA) with Android support via Capacitor.

---

## 🏗️ Architecture & Tech Stack

### **Frontend Framework**
- **React 19.2.0** - Modern React with hooks
- **Vite 7.2.4** - Fast build tool and dev server
- **React Router DOM 7.11.0** - Client-side routing

### **UI & Styling**
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Framer Motion 12.23.26** - Animation library for smooth transitions
- **Lucide React 0.561.0** - Icon library
- **Recharts 3.6.0** - Data visualization (charts)

### **Backend & Services**
- **Firebase 12.7.0** - Authentication & Firestore database
- **Google Gemini AI (@google/generative-ai 0.24.1)** - AI-powered question generation

### **Mobile Support**
- **Capacitor 8.0.0** - Native mobile app wrapper (Android)

### **Additional Libraries**
- **React Markdown 10.1.0** - Markdown rendering
- **clsx & tailwind-merge** - Conditional styling utilities

---

## 📁 Project Structure

```
BruteForce2/
├── src/
│   ├── pages/              # Main application pages
│   │   ├── Home.jsx        # Landing page with splash screen
│   │   ├── Auth.jsx        # Authentication (login/signup)
│   │   ├── Dashboard.jsx   # Main dashboard with stats & charts
│   │   ├── LanguageSelection.jsx  # Choose programming language
│   │   ├── AssessmentMode.jsx     # Choose assessment type
│   │   ├── AssessmentTest.jsx     # Test taking interface
│   │   ├── Roadmap.jsx            # Learning roadmap/map view
│   │   ├── ModuleLevelView.jsx    # Module-specific level selection
│   │   ├── Profile.jsx            # User profile settings
│   │   ├── Notes.jsx              # Study notes
│   │   └── TopicSelection.jsx     # Manual topic selection
│   │
│   ├── components/        # Reusable UI components
│   │   ├── BottomNav.jsx  # Bottom navigation bar
│   │   ├── LevelMap.jsx    # Interactive level map visualization
│   │   └── SplashScreen.jsx # App splash screen
│   │
│   ├── context/           # React Context providers
│   │   ├── AuthContext.jsx        # Firebase authentication state
│   │   └── UserProgressContext.jsx # User progress & data management
│   │
│   ├── lib/               # Core libraries & utilities
│   │   ├── firebase.js     # Firebase configuration
│   │   └── gemini.js      # Gemini AI integration for question generation
│   │
│   ├── data/              # Static data & content
│   │   ├── banks/         # Question banks (mock questions)
│   │   │   ├── python.js
│   │   │   ├── javascript.js
│   │   │   ├── java.js
│   │   │   ├── cpp.js
│   │   │   ├── c.js
│   │   │   └── mysql.js
│   │   ├── *Syllabus.js   # Language-specific syllabus structures
│   │   └── studyNotes.js   # Study notes data
│   │
│   ├── hooks/             # Custom React hooks (currently empty)
│   ├── assets/            # Static assets
│   ├── App.jsx             # Main app component with routing
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
│
├── android/               # Android native project (Capacitor)
├── public/                 # Public static files
├── dist/                   # Production build output
├── package.json            # Dependencies & scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── capacitor.config.json   # Capacitor configuration
```

---

## 🎮 Core Features

### 1. **Authentication System**
- Firebase Authentication integration
- Email/password login and signup
- User session persistence
- Protected routes

### 2. **Language Selection**
Supports **6 programming languages**:
- **Python** - Full syllabus with 9 modules
- **JavaScript** - Modern JS concepts
- **Java** - OOP and enterprise patterns
- **C++** - Systems programming
- **C** - Low-level programming
- **MySQL/SQL** - Database management

### 3. **Assessment Modes**

#### **A. AI-Powered Adaptive Test (20 Min Blitz)**
- **15 questions** (10 MCQs + 3-5 coding challenges)
- AI-generated questions via Google Gemini
- Dynamic difficulty based on skill level
- Instant roadmap generation after completion
- **Fallback**: Uses mock questions if Gemini API fails/quota exceeded

#### **B. Module-Focused Tests**
- **5-7 questions** per module
- Topic-specific assessments
- **10 progressive levels** per module (1-10 difficulty)
- Score-based progression (25%+ to advance)
- Star rating system (1-3 stars based on score)

#### **C. Manual Topic Selection**
- User selects specific topics
- Customized learning path

### 4. **Learning Roadmap System**

#### **Module Structure**
- Each language has **9-12 modules** (varies by language)
- Each module has **10 sub-levels** (1 = Beginner, 10 = Master)
- Visual map interface showing:
  - **Locked** (🔒) - Not yet accessible
  - **Unlocked** (✨) - Current/available
  - **Completed** (✅) - Finished

#### **Progression Logic**
- Start at Level 1 of first module
- Pass test (≥25%) to unlock next level
- Complete Level 10 to unlock next module
- Track stars earned per level/module

### 5. **Dashboard & Analytics**

#### **Visual Charts**
- **Weekly Activity Graph** - XP earned per day (last 7 days)
- **Skill Radar Chart** - Skills breakdown (Algorithms, System Design, Coding, etc.)

#### **Statistics**
- **XP Points** - Earned from completing tests
- **Day Streak** - Consecutive days of activity
- **Total Tests** - Number of assessments taken
- **Average Score** - Overall performance
- **Modules Completed** - Progress tracking

#### **Recent Activity**
- Quick access to continue last language
- Multi-language progress tracking
- Activity log with timestamps

### 6. **Progress Tracking**

#### **Per-Language Progress**
- Current level (Beginner/Intermediate/Advanced)
- Overall score percentage
- Module completion status
- Star ratings per module
- Test history with dates/scores

#### **Data Persistence**
- **LocalStorage** - Fast local caching
- **Firebase Firestore** - Cloud sync (if authenticated)
- Automatic sync with 2-second debounce
- Graceful fallback if cloud unavailable

### 7. **Profile Management**
- Avatar customization (DiceBear API)
- Display name & college name
- Profile settings
- Achievement tracking

### 8. **Study Notes**
- Access to study materials
- Notes per language/topic
- Markdown support

---

## 🤖 AI Integration (Gemini)

### **Question Generation**
- Uses **Gemini 2.0 Flash** model
- Generates questions in JSON format:
  ```json
  {
    "id": 1,
    "type": "multiple-choice",
    "question": "...",
    "options": ["A", "B", "C", "D"],
    "correctAnswer": 0
  }
  ```
- Supports both **MCQ** and **coding** question types
- Difficulty scaling based on sub-level (1-10)

### **Analysis & Roadmap Generation**
- Analyzes test results
- Generates personalized learning roadmap
- Recommends next modules/topics
- Provides performance feedback

### **Error Handling**
- Automatic fallback to mock questions if API fails
- Rate limiting cooldown (prevents spam on 429 errors)
- Timeout protection (20-25 seconds)
- User-friendly error messages

---

## 🎨 UI/UX Features

### **Design System**
- **Dark theme** with neon accents
- **Primary Color**: Green (`#00ff9d`)
- **Secondary Color**: Purple (`#7c3aed`)
- **Background**: Deep black (`#0a0a0a`)
- **Surface**: Dark gray with transparency

### **Animations**
- Smooth page transitions (Framer Motion)
- Parallax scrolling effects
- Hover animations
- Loading states
- Success/error modals

### **Responsive Design**
- Mobile-first approach
- Tablet and desktop support
- Touch-friendly interactions
- Bottom navigation for mobile

### **Visual Elements**
- Gradient backgrounds
- Blur effects
- Glassmorphism cards
- Animated charts
- Interactive maps

---

## 📱 Mobile App (Capacitor)

### **Android Support**
- Native Android app via Capacitor
- APK generation support
- Native navigation
- Device integration

### **PWA Features**
- Installable on mobile/desktop
- Offline capability (with localStorage)
- Service worker support (via vite-plugin-pwa)

---

## 🔐 Environment Variables

Required `.env` file:

```bash
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Gemini AI (Optional - falls back to mock questions if missing)
VITE_GEMINI_API_KEY=your_gemini_api_key
```

---

## 🚀 Getting Started

### **Installation**
```bash
npm install
```

### **Development**
```bash
npm run dev
```
Runs on `http://localhost:5173` (or next available port)

### **Build**
```bash
npm run build
```
Outputs to `dist/` directory

### **Preview Production Build**
```bash
npm run preview
```

### **Linting**
```bash
npm run lint
```

---

## 📊 Data Flow

### **User Journey**
1. **Landing** → Splash screen → Home
2. **Auth** → Login/Signup (Firebase)
3. **Language Selection** → Choose programming language
4. **Assessment Mode** → Choose test type
5. **Test** → Take assessment (AI or mock questions)
6. **Results** → View score & generated roadmap
7. **Roadmap** → Navigate modules & levels
8. **Module Levels** → Select specific level (1-10)
9. **Dashboard** → View progress & stats

### **Progress Flow**
```
Test Completion → Score Calculation → XP Award → 
Level Advancement → Module Unlock → Roadmap Update → 
Firebase Sync → Dashboard Update
```

---

## 🎯 Key Algorithms

### **Progression System**
- **Level Advancement**: Score ≥ 25% → Next level
- **Module Completion**: Level 10 passed → Next module unlocked
- **Star Rating**: 
  - 100% = 3 stars ⭐⭐⭐
  - 55-99% = 2 stars ⭐⭐
  - 25-54% = 1 star ⭐

### **XP Calculation**
- Base: `score * 10` points
- Activity log: Daily XP aggregation
- Streak: Consecutive days bonus

### **Roadmap Status Logic**
- **Locked**: Not yet accessible
- **Unlocked**: Current active level/module
- **Completed**: Finished (all 10 levels done)

---

## 🐛 Known Issues & Limitations

### **Current Issues**
1. **Gemini API Quota**: If quota is 0, falls back to mock questions
2. **Firebase Permissions**: May require Firestore rules configuration
3. **Android Build**: Requires Android Studio setup

### **Future Enhancements**
- [ ] More languages (Go, Rust, etc.)
- [ ] Social features (leaderboards, friends)
- [ ] Code execution environment
- [ ] Video tutorials integration
- [ ] Interview simulation mode
- [ ] Certificate generation

---

## 📝 Code Quality

### **Best Practices**
- ✅ Component-based architecture
- ✅ Context API for state management
- ✅ Lazy loading for routes
- ✅ Error boundaries
- ✅ Responsive design
- ✅ Accessibility considerations

### **Performance**
- Code splitting (lazy imports)
- Memoization for expensive calculations
- Debounced cloud sync
- LocalStorage caching
- Optimized re-renders

---

## 🔧 Configuration Files

### **vite.config.js**
- React plugin
- Host configuration for network access

### **tailwind.config.js**
- Custom color palette
- Theme extensions
- Utility classes

### **capacitor.config.json**
- App ID: `com.bruteforced.app`
- Web directory: `dist`

---

## 📚 Dependencies Summary

### **Production**
- React ecosystem (React, React DOM, React Router)
- UI libraries (Framer Motion, Lucide, Recharts)
- Backend (Firebase, Gemini AI)
- Mobile (Capacitor)
- Utilities (clsx, tailwind-merge)

### **Development**
- Build tools (Vite, ESLint)
- Styling (Tailwind, PostCSS, Autoprefixer)
- TypeScript types (for React)

---

## 🎓 Educational Content

### **Syllabus Structure**
Each language includes:
- **Basics** - Fundamentals & syntax
- **Data Structures** - Arrays, Lists, Trees, etc.
- **Algorithms** - Sorting, Searching, DP, etc.
- **OOP Concepts** - Classes, Inheritance, Polymorphism
- **Advanced Topics** - Concurrency, System Design, etc.
- **FAANG-Level** - Interview-specific challenges

### **Question Types**
- **Multiple Choice** - Conceptual understanding
- **Coding Challenges** - Implementation tasks
- **Output Prediction** - Code analysis
- **Time Complexity** - Algorithm analysis

---

## 🌟 Unique Features

1. **Gamified Learning** - XP, stars, streaks
2. **AI-Powered** - Dynamic question generation
3. **Progressive Difficulty** - 10-level mastery system
4. **Visual Roadmaps** - Interactive map interface
5. **Multi-Language** - 6 programming languages
6. **Real-time Analytics** - Charts and progress tracking
7. **Mobile-First** - Native app support
8. **Offline Capable** - Works without internet (localStorage)

---

## 📞 Support & Documentation

- **README.md** - Setup instructions
- **PROJECT_DESCRIPTION.md** - This file
- **Code Comments** - Inline documentation
- **Component Structure** - Self-documenting architecture

---

## 🏆 Project Status

**Version**: 0.1.0 (Early Access)

**Current State**: 
- ✅ Core features implemented
- ✅ Firebase integration working
- ✅ Gemini AI integration (with fallback)
- ✅ Mobile app structure ready
- ⚠️ Requires API keys configuration
- 🔄 Active development

---

## 📄 License

Private project - All rights reserved

---

**Built with ❤️ for developers preparing for coding interviews**


import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { UserProgressProvider } from './context/UserProgressContext';

// Lazy Load Pages
const Home = lazy(() => import('./pages/Home'));
const Auth = lazy(() => import('./pages/Auth'));
const LanguageSelection = lazy(() => import('./pages/LanguageSelection'));
const AssessmentMode = lazy(() => import('./pages/AssessmentMode'));
const AssessmentTest = lazy(() => import('./pages/AssessmentTest'));
const Roadmap = lazy(() => import('./pages/Roadmap'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));
const ModuleLevelView = lazy(() => import('./pages/ModuleLevelView'));
const TopicSelection = lazy(() => import('./pages/TopicSelection'));
const Notes = lazy(() => import('./pages/Notes'));

// Loading Fallback
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <UserProgressProvider>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/language" element={<LanguageSelection />} />
            <Route path="/topics" element={<TopicSelection />} />
            <Route path="/assessment-mode" element={<AssessmentMode />} />
            <Route path="/test" element={<AssessmentTest />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/module-levels" element={<ModuleLevelView />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </Suspense>
      </UserProgressProvider>
    </AuthProvider>
  );
}

export default App;


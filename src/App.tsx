import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { ProfilePage } from './pages/ProfilePage';
import { AIMentorPage } from './pages/AIMentorPage';
import { ResumeBuilderPage } from './pages/ResumeBuilderPage';
import { LearningPathPage } from './pages/LearningPathPage';
import { RecommendationPage } from './pages/RecommendationPage';

const AppRoutes: React.FC = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route 
        path="/" 
        element={user ? <Navigate to="/profile" replace /> : <LandingPage />} 
      />
      {user ? (
        <Route path="/" element={<Layout />}>
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/ai-mentor" element={<AIMentorPage />} />
          <Route path="/resume-builder" element={<ResumeBuilderPage />} />
          <Route path="/learning-path" element={<LearningPathPage />} />
          <Route path="/recommendation" element={<RecommendationPage />} />
        </Route>
      ) : (
        <Route path="*" element={<Navigate to="/" replace />} />
      )}
    </Routes>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <AppRoutes />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
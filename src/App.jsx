import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import QuizPage from './pages/QuizPage';
import AnalysisPage from './pages/AnalysisPage';
import SignupPage from './pages/SignupPage';
import ResumePage from './pages/ResumePage';
import ResumeView from './pages/ResumeView';
import useClickSound from './hooks/useClickSound';
import { AuthProvider } from './context/AuthContext';
import VoiceAssistant from './components/VoiceAssistant';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  useClickSound(); // Initialize global click sound listener

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Load color settings on mount
  useEffect(() => {
    const color = localStorage.getItem('color-theme');
    if (color && color !== 'default') {
      document.documentElement.setAttribute('data-color', color);
    }
    const textColor = localStorage.getItem('text-color-theme');
    if (textColor && textColor !== 'default') {
      document.documentElement.setAttribute('data-text-color', textColor);
    }
  }, []);

  return (
    <Router>
      <AuthProvider>
        <div className="app">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/quiz/:topicId" element={<QuizPage />} />
            <Route path="/analysis" element={<AnalysisPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/resume-view" element={<ResumeView />} />
          </Routes>
          <VoiceAssistant
            setTheme={setTheme}
            setColorTheme={(c) => {
              document.documentElement.setAttribute('data-color', c);
              localStorage.setItem('color-theme', c);
            }}
            setTextColorTheme={(c) => {
              document.documentElement.setAttribute('data-text-color', c);
              localStorage.setItem('text-color-theme', c);
            }}
          />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;

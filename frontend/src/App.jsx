import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Dashboard from './pages/Dashboard';
import AptitudePractice from './pages/AptitudePractice';
import CodingPractice from './pages/CodingPractice';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import MockInterview from './pages/MockInterview';
import ProgressDashboard from './pages/ProgressDashboard';
import Profile from './pages/Profile';
import LearningRoadmap from './pages/LearningRoadmap';
import CompanyHub from './pages/CompanyHub';

function AppRoutes() {
  return (
    <Routes>
      {/* 1. Public Authentication Route */}
      <Route path="/login" element={<Login />} />

      {/* 2. Protected Core Application Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="roadmap" element={<LearningRoadmap />} />
          <Route path="company-hub" element={<CompanyHub />} />
          <Route path="aptitude" element={<AptitudePractice />} />
          <Route path="coding" element={<CodingPractice />} />
          <Route path="resume" element={<ResumeAnalyzer />} />
          <Route path="interview" element={<MockInterview />} />
          <Route path="progress" element={<ProgressDashboard />} />
          <Route path="profile" element={<Profile />} />
          
          {/* Fallback redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

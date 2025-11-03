import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';
import SubmitReportPage from './pages/SubmitReportPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import GovLoginPage from './pages/GovLoginPage.jsx';
import GovDashboardPage from './pages/GovDashboardPage.jsx';

function App() {
  return (
    <div>
      <Header />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/submit" element={<SubmitReportPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/gov/login" element={<GovLoginPage />} />
        <Route path="/gov/dashboard" element={<GovDashboardPage />} />
      </Routes>
    </div>
  );
}

export default App;
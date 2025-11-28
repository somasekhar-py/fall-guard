import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';
import { Dashboard } from './pages/Dashboard';
import { SensorActivity } from './pages/SensorActivity';
import { EventHistory } from './pages/EventHistory';
import { LiveLocation } from './pages/LiveLocation';
import { FallDetected } from './pages/FallDetected';
import { AlertSent } from './pages/AlertSent';
import { Profile } from './pages/Profile';
import { Landing } from './pages/Landing';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/sensors" element={<SensorActivity />} />
          <Route path="/history" element={<EventHistory />} />
          <Route path="/location" element={<LiveLocation />} />
          <Route path="/fall-detected" element={<FallDetected />} />
          <Route path="/alert-sent" element={<AlertSent />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </ThemeProvider>
  );
};

export default App;
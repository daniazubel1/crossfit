import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { CrossFitProvider, useCrossFit } from './context/CrossFitContext';
import Layout from './components/Layout';
import ProfileForm from './components/ProfileForm';
import Tracker from './components/Tracker';
import Dashboard from './components/Dashboard';
import WodTracker from './components/WodTracker';
import Settings from './components/Settings';

function App() {
  return (
    <CrossFitProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardWrapper />} />
            <Route path="/profile" element={<ProfileForm />} />
            <Route path="/tracker" element={<Tracker />} />
            <Route path="/wod" element={<WodTracker />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </Router>
    </CrossFitProvider>
  );
}

// Wrapper to handle redirect if profile is missing
const DashboardWrapper = () => {
    const { state } = useCrossFit();
    if (!state.profile.height) return <Navigate to="/profile" />;
    return <Dashboard />;
};

export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Landing from './pages/LandingPages';
import Login from './pages/Login';
import Signup from './pages/Signup';
import VerifyEmail from './pages/VerifyEmail';
import Dashboard from './pages/Dashboard';
import Labs from './pages/Labs';
import LabDetail from './pages/LabDetail';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import Training from './pages/Training';
import TrainingDetail from './pages/TrainingDetail';
import About from './pages/About';
import NotFound from './pages/NotFound';


const Layout: React.FC = () => (
  <div className="min-h-screen bg-cyber-dark text-cyber-text flex flex-col">
    <Navbar />
    <main className="flex-grow max-w-7xl mx-auto w-full px-4 py-8">
      <Outlet />
    </main>
    <Footer />
  </div>
);

const LoadingScreen = () => (
  <div className="min-h-screen flex items-center justify-center bg-cyber-dark">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-2 border-white/5 border-t-cyber-primary rounded-full animate-spin"></div>
      <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">
        Authenticating_Session
      </p>
    </div>
  </div>
);


const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, loading } = useAuth();

  if (loading) return <LoadingScreen />;

  if (currentUser) {
    if (currentUser.emailVerified) {
      return <Navigate to="/dashboard" replace />;
    }
    return <Navigate to="/verify-email" replace />;
  }

  return <>{children}</>;
};


const VerifyRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, loading } = useAuth();

  if (loading) return <LoadingScreen />;

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (currentUser.emailVerified) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};


const ProtectedRoute = () => {
  const { currentUser, loading } = useAuth();

  if (loading) return <LoadingScreen />;

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (!currentUser.emailVerified) {
    return <Navigate to="/verify-email" replace />;
  }

  return <Layout />;
};

const App = () => (
  <AuthProvider>
    <Router>
      <Routes>

        <Route
          path="/"
          element={
            <PublicRoute>
              <Landing />
              <Footer />
            </PublicRoute>
          }
        />

        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />

        <Route 
          path="/verify-email" 
          element={
            <VerifyRoute>
              <VerifyEmail />
            </VerifyRoute>
          } 
        />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/labs" element={<Labs />} />
          <Route path="/labs/:templateName" element={<LabDetail />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/training" element={<Training />} />
          <Route path="/training/:slug" element={<TrainingDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<Profile />} />

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>

        <Route path="*" element={<NotFound />} />

      </Routes>
    </Router>
  </AuthProvider>
);

export default App;
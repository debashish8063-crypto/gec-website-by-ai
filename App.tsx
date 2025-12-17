import React, { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Navbar } from './components/Layout/Navbar';
import { Footer } from './components/Layout/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Academics } from './pages/Academics';
import { Admissions } from './pages/Admissions';
import { Placements } from './pages/Placements';
import { Contact } from './pages/Contact';
import { AdminDashboard } from './pages/AdminDashboard';
import { Login } from './pages/Login';
import { StudentDashboard } from './pages/StudentDashboard';
import { AuthState, UserRole } from './types';

// Scroll to top wrapper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({
    isAuthenticated: false,
    role: UserRole.GUEST,
    user: null
  });

  const handleLogin = (role: UserRole, userData: any = null) => {
    setAuth({
      isAuthenticated: true,
      role,
      user: userData
    });
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-gray-50 font-sans text-gray-900">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/placements" element={<Placements />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Auth Routes */}
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            
            {/* Protected Student Route */}
            <Route 
              path="/student/dashboard" 
              element={
                auth.isAuthenticated && auth.role === UserRole.STUDENT && auth.user ? (
                  <StudentDashboard student={auth.user} />
                ) : (
                  <Navigate to="/login" replace />
                )
              } 
            />
            
            {/* Protected Admin Route */}
            <Route 
              path="/admin" 
              element={
                auth.isAuthenticated && auth.role === UserRole.ADMIN ? (
                  <AdminDashboard />
                ) : (
                  <Navigate to="/login" replace />
                )
              } 
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
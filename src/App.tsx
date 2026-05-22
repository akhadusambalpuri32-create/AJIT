import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/src/hooks/useAuth';
import Navbar from '@/src/components/Navbar';
import LandingPage from '@/src/pages/LandingPage';
import AdminDashboard from '@/src/pages/AdminDashboard';
import LoginPage from '@/src/pages/LoginPage';
import ProtectedRoute from '@/src/components/ProtectedRoute';
import WhatsAppFloatingButton from '@/src/components/WhatsAppFloatingButton';
import { useEffect } from 'react';

export default function App() {
  // Register Service Worker for PWA
  /*
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(
          (registration) => {
            console.log('SW registered: ', registration);
          },
          (registrationError) => {
            console.log('SW registration failed: ', registrationError);
          }
        );
      });
    }
  }, []);
  */

  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-surface font-sans selection:bg-accent-green/30 text-ink">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </main>
          <WhatsAppFloatingButton />
        </div>
      </AuthProvider>
    </Router>
  );
}

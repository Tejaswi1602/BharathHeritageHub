import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Monuments from './pages/Monuments';
import Tours from './pages/Tours';
import Culture from './pages/Culture';
import Discussions from './pages/Discussions';
import AdminDashboard from './pages/AdminDashboard';
import DashboardLayout from './components/DashboardLayout';

function ProtectedRoute({ children, role }: { children: React.ReactNode; role?: string }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return <>{children}</>;
}

function AppContent() {
  return (
    <div className="min-h-screen bg-[#f5f2ed] font-sans text-[#1a1a1a]">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/monuments" element={<Monuments />} />
        <Route path="/tours" element={<Tours />} />
        <Route path="/culture" element={<Culture />} />
        <Route path="/discussions" element={<Discussions />} />
        
        {/* Role-based Dashboards */}
        <Route 
          path="/dashboard/admin" 
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/dashboard/enthusiast" 
          element={
            <ProtectedRoute role="enthusiast">
              <DashboardLayout title="Enthusiast Dashboard" subtitle="Explore and engage with Indian culture">
                <div className="bg-white p-12 rounded-3xl border border-[#1a1a1a]/5 text-center">
                  <p className="text-[#1a1a1a]/60">Welcome to your cultural journey. Content coming soon!</p>
                </div>
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/dashboard/creator" 
          element={
            <ProtectedRoute role="creator">
              <DashboardLayout title="Creator Studio" subtitle="Share your cultural stories with the world">
                <div className="bg-white p-12 rounded-3xl border border-[#1a1a1a]/5 text-center">
                  <p className="text-[#1a1a1a]/60">Ready to create? Article editor coming soon!</p>
                </div>
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/dashboard/guide" 
          element={
            <ProtectedRoute role="guide">
              <DashboardLayout title="Guide Portal" subtitle="Lead others through Bharat's history">
                <div className="bg-white p-12 rounded-3xl border border-[#1a1a1a]/5 text-center">
                  <p className="text-[#1a1a1a]/60">Tour management tools coming soon!</p>
                </div>
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

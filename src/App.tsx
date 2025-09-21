import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Navbar from './components/layout/Navbar';

// Page components
import Home from './components/pages/Home';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import AdminRequest from './components/auth/AdminRequest';
import Donors from './components/pages/Donors';
import Notices from './components/pages/Notices';
import Forms from './components/pages/Forms';
import AdminDashboard from './components/pages/AdminDashboard';
import SuperAdminDashboard from './components/pages/SuperAdminDashboard';
import AdminNotices from './components/admin/AdminNotices';
import AdminForms from './components/admin/AdminForms';
import AdminDonors from './components/admin/AdminDonors';
import AdminRequests from './components/superadmin/AdminRequests';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin-request" element={<AdminRequest />} />
            
            {/* Protected User Routes */}
            <Route 
              path="/donors" 
              element={
                <ProtectedRoute allowedRoles={['user', 'normal', 'main']}>
                  <Donors />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/notices" 
              element={
                <ProtectedRoute allowedRoles={['user', 'normal', 'main']}>
                  <Notices />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/forms" 
              element={
                <ProtectedRoute allowedRoles={['user', 'normal', 'main']}>
                  <Forms />
                </ProtectedRoute>
              } 
            />
            
            {/* Protected Admin Routes */}
            <Route 
              path="/admin-dashboard" 
              element={
                <ProtectedRoute allowedRoles={['normal', 'main']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/notices" 
              element={
                <ProtectedRoute allowedRoles={['normal', 'main']}>
                  <AdminNotices />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/forms" 
              element={
                <ProtectedRoute allowedRoles={['normal', 'main']}>
                  <AdminForms />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/donors" 
              element={
                <ProtectedRoute allowedRoles={['normal', 'main']}>
                  <AdminDonors />
                </ProtectedRoute>
              } 
            />
            
            {/* Protected Super Admin Routes */}
            <Route 
              path="/superadmin-dashboard" 
              element={
                <ProtectedRoute allowedRoles={['main']}>
                  <SuperAdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/superadmin/requests" 
              element={
                <ProtectedRoute allowedRoles={['main']}>
                  <AdminRequests />
                </ProtectedRoute>
              } 
            />
            
            {/* 404 Route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
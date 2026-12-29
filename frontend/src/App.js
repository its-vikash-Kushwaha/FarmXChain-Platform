import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AuthService from './services/AuthService';
import AuthGuard from './utils/AuthGuard';
import Login from './pages/Login';
import Welcome from './pages/Welcome';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import FarmerProfile from './pages/FarmerProfile';
import CropManagement from './pages/CropManagement';
import UserManagement from './pages/UserManagement';
import FarmerVerification from './pages/FarmerVerification';
import AdminDashboard from './pages/AdminDashboard';
import FarmerList from './pages/FarmerList';
import Statistics from './pages/Statistics';
import UserList from './pages/UserList';
import Marketplace from './pages/Marketplace';
import Orders from './pages/Orders';
import Tracking from './pages/Tracking';
import UserProfile from './pages/UserProfile';
import FarmerDetails from './pages/FarmerDetails';
import AdminOrders from './pages/AdminOrders';
import DistributorDashboard from './pages/DistributorDashboard';
import EarningsHistory from './pages/EarningsHistory';
import AppNavigation from './components/AppNavigation';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(AuthService.isAuthenticated());
  const [currentUser, setCurrentUser] = useState(AuthService.getCurrentUser());

  useEffect(() => {
    const checkAuth = () => {
      setIsAuthenticated(AuthService.isAuthenticated());
      setCurrentUser(AuthService.getCurrentUser());
    };

    // Check auth on mount
    checkAuth();

    // Listen for storage changes (login/logout)
    const handleStorageChange = () => {
      checkAuth();
    };

    window.addEventListener('storage', handleStorageChange);

    // Custom event for auth changes within the same tab
    const handleAuthChange = () => {
      checkAuth();
    };

    window.addEventListener('authChange', handleAuthChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('authChange', handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    AuthService.logout();
    window.location.href = '/';
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {isAuthenticated && <AppNavigation user={currentUser} onLogout={handleLogout} />}

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={
            <AuthGuard>
              <Dashboard />
            </AuthGuard>
          } />
          <Route path="/marketplace" element={
            <AuthGuard>
              <Marketplace />
            </AuthGuard>
          } />
          <Route path="/farmer-profile" element={
            <AuthGuard requiredRole="FARMER">
              <FarmerProfile />
            </AuthGuard>
          } />
          <Route path="/crop-management" element={
            <AuthGuard requiredRole="FARMER">
              <CropManagement />
            </AuthGuard>
          } />
          <Route path="/admin-dashboard" element={
            <AuthGuard requiredRole="ADMIN">
              <AdminDashboard />
            </AuthGuard>
          } />
          <Route path="/user-management" element={
            <AuthGuard requiredRole="ADMIN">
              <UserManagement />
            </AuthGuard>
          } />
          <Route path="/farmer-verification" element={
            <AuthGuard requiredRole="ADMIN">
              <FarmerVerification />
            </AuthGuard>
          } />
          <Route path="/statistics" element={
            <AuthGuard requiredRole="ADMIN">
              <Statistics />
            </AuthGuard>
          } />
          <Route path="/admin/orders" element={
            <AuthGuard requiredRole="ADMIN">
              <AdminOrders />
            </AuthGuard>
          } />
          <Route path="/farmer-list" element={
            <AuthGuard>
              <FarmerList />
            </AuthGuard>
          } />
          <Route path="/farmers/:id" element={
            <AuthGuard>
              <FarmerDetails />
            </AuthGuard>
          } />
          <Route path="/profile" element={
            <AuthGuard>
              <UserProfile />
            </AuthGuard>
          } />
          <Route path="/orders" element={
            <AuthGuard>
              <Orders />
            </AuthGuard>
          } />
          <Route path="/tracking/:orderId" element={
            <AuthGuard>
              <Tracking />
            </AuthGuard>
          } />
          <Route path="/distributors" element={
            <AuthGuard>
              <UserList role="DISTRIBUTOR" title="Distributors" />
            </AuthGuard>
          } />
          <Route path="/distributor-dashboard" element={
            <AuthGuard requiredRole="DISTRIBUTOR">
              <DistributorDashboard />
            </AuthGuard>
          } />
          <Route path="/earnings" element={
            <AuthGuard requiredRole="DISTRIBUTOR">
              <EarningsHistory />
            </AuthGuard>
          } />
          <Route path="/retailers" element={
            <AuthGuard>
              <UserList role="RETAILER" title="Retailers" />
            </AuthGuard>
          } />
          <Route path="/consumers" element={
            <AuthGuard>
              <UserList role="CONSUMER" title="Consumers" />
            </AuthGuard>
          } />
          <Route path="/" element={<Welcome />} />
        </Routes>
      </div>
    </Router >
  );
}

export default App;

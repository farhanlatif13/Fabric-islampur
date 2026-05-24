import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import ErrorBoundary from './components/ErrorBoundary'
import { ToastContainer } from './components/Toast'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Marketplace from './pages/Marketplace'
import AdminDashboard from './pages/admin/AdminDashboard'
import SellerDashboardShell from './pages/seller/SellerDashboardShell'
import BuyerDashboard from './pages/buyer/BuyerDashboard'

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <ToastContainer />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute roles={['ADMIN']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/seller-dashboard/*"
              element={
                <ProtectedRoute roles={['SELLER', 'ADMIN']}>
                  <SellerDashboardShell />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buyer-dashboard/*"
              element={
                <ProtectedRoute roles={['BUYER', 'ADMIN']}>
                  <BuyerDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/" element={<Navigate to="/marketplace" replace />} />
            <Route path="*" element={<Navigate to="/marketplace" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  )
}

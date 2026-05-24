import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Marketplace from './pages/Marketplace'
import AdminDashboard from './pages/admin/AdminDashboard'
import SellerDashboardShell from './pages/seller/SellerDashboardShell'
import BuyerDashboard from './pages/buyer/BuyerDashboard'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/admin/*" element={<AdminDashboard />} />
        <Route path="/seller-dashboard/*" element={<SellerDashboardShell />} />
        <Route path="/buyer-dashboard/*" element={<BuyerDashboard />} />
        <Route path="/" element={<Navigate to="/marketplace" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

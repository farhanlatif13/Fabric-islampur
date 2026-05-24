import { useState } from 'react'
import {
  LayoutDashboard, Users, ShoppingBag, CreditCard, FileText,
  Settings, Shield, Handshake, LifeBuoy, User, Globe
} from 'lucide-react'
import DashboardHeader from '../../components/DashboardHeader'
import Sidebar from '../../components/Sidebar'

const TABS = [
  'Overview', 'User Management', 'Marketplace Approvals',
  'Monetization & Plans', 'Transaction Logs', 'Platform Settings',
  'Fraud Monitoring', 'Partner Applications', 'Support Tickets', 'My Profile'
] as const

const NAV_ICONS = [
  LayoutDashboard, Users, ShoppingBag, CreditCard, FileText,
  Settings, Shield, Handshake, LifeBuoy, User
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState(0)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const navItems = TABS.map((label, i) => ({
    label,
    icon: (() => { const Icon = NAV_ICONS[i]; return <Icon className="w-4 h-4" />; })(),
    active: activeTab === i,
    onClick: () => setActiveTab(i),
  }))

  return (
    <div className="sb-dashboard-page">
      <DashboardHeader
        onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        title="Fabricloop Admin"
      />
      <div className="flex pt-[64px]">
        <Sidebar
          items={navItems}
          collapsed={sidebarCollapsed}
          role="ADMIN"
          userName="Admin User"
          footer={
            <div className="flex items-center gap-2 text-xs text-[var(--sb-text-muted)]">
              <Globe className="w-3 h-3" />
              <span>EN / বাং</span>
            </div>
          }
        />
        <main className={`flex-1 transition-all duration-200 ${sidebarCollapsed ? 'md:ml-[80px]' : 'md:ml-[260px]'} p-6 md:p-8`}>
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl text-[var(--sb-text)]" style={{ letterSpacing: '-0.16px' }}>
                Admin Dashboard
              </h1>
              <span className="sb-role-pill">ADMIN</span>
            </div>
            <p className="text-sm text-[var(--sb-text-secondary)]">
              Welcome back. Here&apos;s your platform overview.
            </p>
          </div>

          {/* Tab content */}
          <div className="space-y-6">
            <h2 className="text-lg text-[var(--sb-text)]">{TABS[activeTab]}</h2>

            {activeTab === 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Users', value: '1,247', change: '+12%' },
                  { label: 'Active Sellers', value: '342', change: '+8%' },
                  { label: 'MRR (BDT)', value: '৳125K', change: '+15%' },
                  { label: 'Monthly GMV', value: '৳2.4M', change: '+22%' },
                ].map((stat) => (
                  <div key={stat.label} className="sb-card p-5">
                    <p className="sb-label mb-2">{stat.label}</p>
                    <p className="text-2xl text-[var(--sb-text)]">{stat.value}</p>
                    <p className="text-xs text-[var(--sb-green)] mt-1">{stat.change} this month</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab !== 0 && (
              <div className="sb-card p-8 text-center">
                <p className="text-[var(--sb-text-muted)]">
                  {TABS[activeTab]} content will be implemented here.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

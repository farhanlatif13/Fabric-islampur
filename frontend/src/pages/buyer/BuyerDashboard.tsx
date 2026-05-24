import { useState } from 'react'
import {
  LayoutDashboard, Search, CreditCard, CalendarRange, FileText,
  Clock, MessageSquare, Leaf, User, Settings, Globe, Upload
} from 'lucide-react'
import DashboardHeader from '../../components/DashboardHeader'
import Sidebar from '../../components/Sidebar'

const TABS = [
  'Overview', 'Marketplace & AI Search', 'Subscription',
  'Procurement Planner', 'My RFQs', 'Order History',
  'CRM & Quotes', 'Sustainability', 'My Profile', 'Settings'
] as const

const NAV_ICONS = [
  LayoutDashboard, Search, CreditCard, CalendarRange, FileText,
  Clock, MessageSquare, Leaf, User, Settings
]

export default function BuyerDashboard() {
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
        title="Fabricloop Buyer"
      />
      <div className="flex pt-[64px]">
        <Sidebar
          items={navItems}
          collapsed={sidebarCollapsed}
          role="BUYER"
          userName="Nasreen Ahmed"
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
                Buyer Dashboard
              </h1>
              <span className="sb-role-pill">BUYER</span>
            </div>
            <p className="text-sm text-[var(--sb-text-secondary)]">
              Welcome back, Nasreen. Find the perfect fabric for your needs.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg text-[var(--sb-text)]">{TABS[activeTab]}</h2>

            {activeTab === 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Active Orders', value: '5' },
                  { label: 'Watchlist Items', value: '23' },
                  { label: 'Open RFQs', value: '3' },
                  { label: 'Total Spent', value: '৳145K' },
                ].map((stat) => (
                  <div key={stat.label} className="sb-card p-5">
                    <p className="sb-label mb-2">{stat.label}</p>
                    <p className="text-2xl text-[var(--sb-text)]">{stat.value}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 1 && (
              <div className="space-y-4">
                {/* AI Search bar */}
                <div className="sb-card p-6">
                  <h3 className="text-base text-[var(--sb-text)] mb-3">AI-Powered Fabric Search</h3>
                  <div className="flex gap-3">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--sb-text-muted)]" />
                      <input
                        placeholder="Describe the fabric you're looking for..."
                        className="sb-input pl-10"
                      />
                    </div>
                    <button className="sb-btn-secondary flex items-center gap-2">
                      <Upload className="w-4 h-4" /> Visual Search
                    </button>
                    <button className="sb-btn-primary">Search</button>
                  </div>
                  <p className="text-xs text-[var(--sb-text-muted)] mt-2">
                    Drag & drop an image for visual search, or describe what you need.
                  </p>
                </div>
                <div className="sb-card p-8 text-center">
                  <p className="text-[var(--sb-text-muted)]">Search results will appear here.</p>
                </div>
              </div>
            )}

            {activeTab > 1 && (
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

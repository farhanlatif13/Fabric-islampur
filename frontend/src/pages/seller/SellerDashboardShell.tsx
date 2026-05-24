import { useState } from 'react'
import {
  LayoutDashboard, ShoppingCart, Users, FileText, Calculator,
  BarChart3, CreditCard, User, Settings, Globe, CheckCircle
} from 'lucide-react'
import DashboardHeader from '../../components/DashboardHeader'
import Sidebar from '../../components/Sidebar'

const TABS = [
  'Overview', 'POS & Inventory', 'Clients', 'Leads & RFQs',
  'Accounting', 'Analytics', 'Subscription', 'My Profile', 'Settings'
] as const

const NAV_ICONS = [
  LayoutDashboard, ShoppingCart, Users, FileText, Calculator,
  BarChart3, CreditCard, User, Settings
]

export default function SellerDashboardShell() {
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
        title="Fabricloop Seller"
      />
      <div className="flex pt-[64px]">
        <Sidebar
          items={navItems}
          collapsed={sidebarCollapsed}
          role="SELLER"
          userName="Rahim Fabrics"
          footer={
            <div className="space-y-3">
              <div className="sb-card-accent p-3 text-center">
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <CheckCircle className="w-3.5 h-3.5 text-[var(--sb-green)]" />
                  <span className="text-xs font-medium text-[var(--sb-green)]">Verified Supplier</span>
                </div>
                <p className="text-[10px] text-[var(--sb-text-muted)]">
                  Your store is live on FabricLoop marketplace.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-[var(--sb-text-muted)]">
                <Globe className="w-3 h-3" />
                <span>EN / বাং</span>
              </div>
            </div>
          }
        />
        <main className={`flex-1 transition-all duration-200 ${sidebarCollapsed ? 'md:ml-[80px]' : 'md:ml-[260px]'} p-6 md:p-8`}>
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl text-[var(--sb-text)]" style={{ letterSpacing: '-0.16px' }}>
                Seller Dashboard
              </h1>
              <span className="sb-role-pill">SELLER</span>
            </div>
            <p className="text-sm text-[var(--sb-text-secondary)]">
              Welcome back, Rahim. Manage your inventory and orders.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg text-[var(--sb-text)]">{TABS[activeTab]}</h2>

            {activeTab === 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Listings', value: '124' },
                  { label: 'Active Orders', value: '18' },
                  { label: 'Monthly Revenue', value: '৳85K' },
                  { label: 'Profile Views', value: '1,240' },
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
                <div className="flex gap-2">
                  {['Overview', 'POS Terminal', 'Product Management', 'Quotations', 'Sales & Returns', 'Purchases'].map((sub) => (
                    <button key={sub} className="sb-btn-secondary text-xs py-1.5 px-3">
                      {sub}
                    </button>
                  ))}
                </div>
                <div className="sb-card p-8 text-center">
                  <p className="text-[var(--sb-text-muted)]">POS & Inventory management interface.</p>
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

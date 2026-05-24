import { useState, useEffect } from 'react'
import {
  LayoutDashboard, Search, CreditCard, CalendarRange, FileText,
  Clock, MessageSquare, Leaf, User, Settings, Globe, Upload, LogOut,
  Plus, Loader2, Trash2,
} from 'lucide-react'
import DashboardHeader from '../../components/DashboardHeader'
import Sidebar from '../../components/Sidebar'
import { useAuth } from '../../contexts/AuthContext'
import { api } from '../../lib/api'
import { showToast } from '../../components/Toast'
import EmptyState from '../../components/EmptyState'
import LoadingSpinner from '../../components/LoadingSpinner'

interface WatchlistItem {
  id: string
  itemId: string
  name?: string
  price?: number
  createdAt?: string
}

interface RFQ {
  id: string
  fabricType: string
  quantity: number
  status: string
  createdAt?: string
}

interface Order {
  id: string
  status: string
  total?: number
  createdAt?: string
}

const TABS = [
  'Overview', 'Marketplace & AI Search', 'Subscription',
  'Procurement Planner', 'My RFQs', 'Order History',
  'CRM & Quotes', 'Sustainability', 'My Profile', 'Settings',
] as const

const NAV_ICONS = [
  LayoutDashboard, Search, CreditCard, CalendarRange, FileText,
  Clock, MessageSquare, Leaf, User, Settings,
]

export default function BuyerDashboard() {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState(0)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([])
  const [rfqs, setRfqs] = useState<RFQ[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [showRfqForm, setShowRfqForm] = useState(false)
  const [newRfq, setNewRfq] = useState({ fabricType: 'Cotton', quantity: 0, description: '' })
  const [submitting, setSubmitting] = useState(false)
  const [aiQuery, setAiQuery] = useState('')

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    setLoading(true)
    try {
      const [wRes, rRes, oRes] = await Promise.allSettled([
        api.get<{ watchlist: WatchlistItem[] }>('/watchlist'),
        api.get<{ rfqs: RFQ[] }>('/rfqs'),
        api.get<{ orders: Order[] }>('/orders'),
      ])
      if (wRes.status === 'fulfilled') setWatchlist(wRes.value.watchlist || [])
      if (rRes.status === 'fulfilled') setRfqs(rRes.value.rfqs || [])
      if (oRes.status === 'fulfilled') setOrders(oRes.value.orders || [])
    } catch { /* empty */ }
    setLoading(false)
  }

  async function handleCreateRfq(e: React.FormEvent) {
    e.preventDefault()
    if (!newRfq.quantity || newRfq.quantity <= 0) {
      showToast('error', 'Quantity is required')
      return
    }
    setSubmitting(true)
    try {
      const created = await api.post<RFQ>('/rfqs', {
        ...newRfq,
        status: 'OPEN',
      })
      setRfqs((prev) => [created, ...prev])
      setShowRfqForm(false)
      setNewRfq({ fabricType: 'Cotton', quantity: 0, description: '' })
      showToast('success', 'RFQ submitted')
    } catch {
      showToast('error', 'Failed to submit RFQ')
    }
    setSubmitting(false)
  }

  async function handleRemoveFromWatchlist(id: string) {
    try {
      await api.delete(`/watchlist/${id}`)
      setWatchlist((prev) => prev.filter((w) => w.id !== id))
      showToast('success', 'Removed from watchlist')
    } catch {
      showToast('error', 'Failed to remove item')
    }
  }

  const totalSpent = orders.reduce((sum, o) => sum + (o.total || 0), 0)

  const navItems = TABS.map((label, i) => ({
    label,
    icon: (() => { const Icon = NAV_ICONS[i]; return <Icon className="w-4 h-4" /> })(),
    active: activeTab === i,
    onClick: () => setActiveTab(i),
  }))

  return (
    <div className="sb-dashboard-page">
      <DashboardHeader onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} title="Fabricloop Buyer" />
      <div className="flex pt-[64px]">
        <Sidebar
          items={navItems}
          collapsed={sidebarCollapsed}
          role="BUYER"
          userName={user?.name || 'Buyer'}
          footer={
            <div className="space-y-3">
              <button onClick={logout} className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 w-full">
                <LogOut className="w-3 h-3" /> Sign Out
              </button>
              <div className="flex items-center gap-2 text-xs text-[var(--sb-text-muted)]">
                <Globe className="w-3 h-3" /><span>EN / বাং</span>
              </div>
            </div>
          }
        />
        <main className={`flex-1 transition-all duration-200 ${sidebarCollapsed ? 'md:ml-[80px]' : 'md:ml-[260px]'} p-6 md:p-8`}>
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl text-[var(--sb-text)]" style={{ letterSpacing: '-0.16px' }}>Buyer Dashboard</h1>
              <span className="sb-role-pill">BUYER</span>
            </div>
            <p className="text-sm text-[var(--sb-text-secondary)]">
              Welcome back, {user?.name || 'Buyer'}. Find the perfect fabric for your needs.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg text-[var(--sb-text)]">{TABS[activeTab]}</h2>

            {/* Overview */}
            {activeTab === 0 && (
              loading ? <LoadingSpinner text="Loading stats..." /> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Active Orders', value: orders.filter((o) => o.status !== 'COMPLETED').length },
                    { label: 'Watchlist Items', value: watchlist.length },
                    { label: 'Open RFQs', value: rfqs.filter((r) => r.status === 'OPEN').length },
                    { label: 'Total Spent', value: `৳${(totalSpent / 1000).toFixed(0)}K` },
                  ].map((stat) => (
                    <div key={stat.label} className="sb-card p-5">
                      <p className="sb-label mb-2">{stat.label}</p>
                      <p className="text-2xl text-[var(--sb-text)]">{stat.value}</p>
                    </div>
                  ))}
                </div>
              )
            )}

            {/* AI Search */}
            {activeTab === 1 && (
              <div className="space-y-4">
                <div className="sb-card p-6">
                  <h3 className="text-base text-[var(--sb-text)] mb-3">AI-Powered Fabric Search</h3>
                  <div className="flex gap-3">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--sb-text-muted)]" />
                      <input
                        value={aiQuery}
                        onChange={(e) => setAiQuery(e.target.value)}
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
                    Drag &amp; drop an image for visual search, or describe what you need.
                  </p>
                </div>
                <EmptyState title="Search for fabrics" message="Enter a query or upload an image to find matching fabrics." />
              </div>
            )}

            {/* My RFQs */}
            {activeTab === 4 && (
              <div className="space-y-4">
                <div className="flex justify-end">
                  <button onClick={() => setShowRfqForm(true)} className="sb-btn-primary text-sm py-2 px-4 flex items-center gap-2">
                    <Plus className="w-4 h-4" /> New RFQ
                  </button>
                </div>

                {showRfqForm && (
                  <form onSubmit={handleCreateRfq} className="sb-card p-6 space-y-4">
                    <h3 className="text-base text-[var(--sb-text)]">Create RFQ</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="sb-label block mb-1">Fabric Type</label>
                        <select className="sb-select" value={newRfq.fabricType} onChange={(e) => setNewRfq({ ...newRfq, fabricType: e.target.value })}>
                          {['Cotton', 'Denim', 'Silk', 'Polyester', 'Linen', 'Knit'].map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="sb-label block mb-1">Quantity (yards) *</label>
                        <input className="sb-input" type="number" value={newRfq.quantity || ''} onChange={(e) => setNewRfq({ ...newRfq, quantity: Number(e.target.value) })} required />
                      </div>
                    </div>
                    <div>
                      <label className="sb-label block mb-1">Description</label>
                      <textarea className="sb-textarea" rows={3} value={newRfq.description} onChange={(e) => setNewRfq({ ...newRfq, description: e.target.value })} placeholder="Describe your requirements..." />
                    </div>
                    <div className="flex gap-3">
                      <button type="submit" className="sb-btn-primary text-sm py-2 px-4" disabled={submitting}>
                        {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Submit RFQ'}
                      </button>
                      <button type="button" onClick={() => setShowRfqForm(false)} className="sb-btn-secondary text-sm py-2 px-4">Cancel</button>
                    </div>
                  </form>
                )}

                {rfqs.length === 0 ? (
                  <EmptyState title="No RFQs" message="Submit a Request for Quote to get started." />
                ) : (
                  <div className="space-y-3">
                    {rfqs.map((r) => (
                      <div key={r.id} className="sb-card p-4 flex items-center justify-between">
                        <div>
                          <p className="text-sm text-[var(--sb-text)]">{r.fabricType} - {r.quantity} yards</p>
                          <p className="text-xs text-[var(--sb-text-muted)]">{r.createdAt ? new Date(r.createdAt).toLocaleDateString() : ''}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${r.status === 'OPEN' ? 'bg-blue-500/10 text-blue-400' : 'bg-gray-500/10 text-gray-400'}`}>
                          {r.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Order History */}
            {activeTab === 5 && (
              orders.length === 0 ? (
                <EmptyState title="No orders yet" message="Your order history will appear here." />
              ) : (
                <div className="sb-card overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[var(--sb-border-subtle)]">
                        <th className="text-left p-4 sb-label">Order ID</th>
                        <th className="text-left p-4 sb-label">Status</th>
                        <th className="text-left p-4 sb-label">Total</th>
                        <th className="text-left p-4 sb-label">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((o) => (
                        <tr key={o.id} className="border-b border-[var(--sb-border-subtle)] last:border-0">
                          <td className="p-4 text-[var(--sb-text)]">{o.id.slice(0, 8)}...</td>
                          <td className="p-4"><span className="sb-role-pill">{o.status}</span></td>
                          <td className="p-4 text-[var(--sb-green)]">৳{o.total || 0}</td>
                          <td className="p-4 text-[var(--sb-text-muted)]">{o.createdAt ? new Date(o.createdAt).toLocaleDateString() : '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}

            {[2, 3, 6, 7, 8, 9].includes(activeTab) && (
              <EmptyState title={`${TABS[activeTab]}`} message={`${TABS[activeTab]} coming soon.`} />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

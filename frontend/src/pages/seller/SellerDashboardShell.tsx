import { useState, useEffect } from 'react'
import {
  LayoutDashboard, ShoppingCart, Users, FileText, Calculator,
  BarChart3, CreditCard, User, Settings, Globe, CheckCircle, LogOut,
  Plus, Loader2, Trash2, Edit,
} from 'lucide-react'
import DashboardHeader from '../../components/DashboardHeader'
import Sidebar from '../../components/Sidebar'
import { useAuth } from '../../contexts/AuthContext'
import { api } from '../../lib/api'
import { showToast } from '../../components/Toast'
import EmptyState from '../../components/EmptyState'
import LoadingSpinner from '../../components/LoadingSpinner'

interface InventoryItem {
  id: string
  name: string
  type: string
  gsm: number
  color: string
  price: number
  unit: string
  quantity?: number
  status?: string
  createdAt?: string
}

const TABS = [
  'Overview', 'POS & Inventory', 'Clients', 'Leads & RFQs',
  'Accounting', 'Analytics', 'Subscription', 'My Profile', 'Settings',
] as const

const NAV_ICONS = [
  LayoutDashboard, ShoppingCart, Users, FileText, Calculator,
  BarChart3, CreditCard, User, Settings,
]

export default function SellerDashboardShell() {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState(0)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [clients, setClients] = useState<Array<{ id: string; name: string; email: string; phone?: string }>>([])
  const [rfqs, setRfqs] = useState<Array<{ id: string; fabricType?: string; quantity?: number; status?: string; createdAt?: string }>>([])
  const [expenses, setExpenses] = useState<Array<{ id: string; description: string; amount: number; category?: string; createdAt?: string }>>([])
  const [loading, setLoading] = useState(true)
  const [showAddItem, setShowAddItem] = useState(false)
  const [newItem, setNewItem] = useState({ name: '', type: 'Cotton', gsm: 0, color: '', price: 0, unit: 'yard', quantity: 0 })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    setLoading(true)
    try {
      const [invRes, clientRes, rfqRes, expRes] = await Promise.allSettled([
        api.get<{ items: InventoryItem[] }>('/inventory'),
        api.get<{ clients: typeof clients }>('/clients'),
        api.get<{ rfqs: typeof rfqs }>('/rfqs'),
        api.get<{ expenses: typeof expenses }>('/expenses'),
      ])
      if (invRes.status === 'fulfilled') setInventory(invRes.value.items || [])
      if (clientRes.status === 'fulfilled') setClients(clientRes.value.clients || [])
      if (rfqRes.status === 'fulfilled') setRfqs(rfqRes.value.rfqs || [])
      if (expRes.status === 'fulfilled') setExpenses(expRes.value.expenses || [])
    } catch { /* empty */ }
    setLoading(false)
  }

  async function handleAddInventory(e: React.FormEvent) {
    e.preventDefault()
    if (!newItem.name.trim() || !newItem.price) {
      showToast('error', 'Name and price are required')
      return
    }
    setSubmitting(true)
    try {
      const created = await api.post<InventoryItem>('/inventory', {
        ...newItem,
        seller: user?.name || 'Seller',
      })
      setInventory((prev) => [created, ...prev])
      setShowAddItem(false)
      setNewItem({ name: '', type: 'Cotton', gsm: 0, color: '', price: 0, unit: 'yard', quantity: 0 })
      showToast('success', 'Item added to inventory')
    } catch {
      showToast('error', 'Failed to add item')
    }
    setSubmitting(false)
  }

  async function handleDeleteItem(id: string) {
    try {
      await api.delete(`/inventory/${id}`)
      setInventory((prev) => prev.filter((i) => i.id !== id))
      showToast('success', 'Item deleted')
    } catch {
      showToast('error', 'Failed to delete item')
    }
  }

  const totalRevenue = inventory.reduce((sum, i) => sum + (i.price * (i.quantity || 1)), 0)

  const navItems = TABS.map((label, i) => ({
    label,
    icon: (() => { const Icon = NAV_ICONS[i]; return <Icon className="w-4 h-4" /> })(),
    active: activeTab === i,
    onClick: () => setActiveTab(i),
  }))

  return (
    <div className="sb-dashboard-page">
      <DashboardHeader onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} title="Fabricloop Seller" />
      <div className="flex pt-[64px]">
        <Sidebar
          items={navItems}
          collapsed={sidebarCollapsed}
          role="SELLER"
          userName={user?.name || 'Seller'}
          footer={
            <div className="space-y-3">
              <div className="sb-card-accent p-3 text-center">
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <CheckCircle className="w-3.5 h-3.5 text-[var(--sb-green)]" />
                  <span className="text-xs font-medium text-[var(--sb-green)]">Verified Supplier</span>
                </div>
                <p className="text-[10px] text-[var(--sb-text-muted)]">Your store is live on FabricLoop marketplace.</p>
              </div>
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
              <h1 className="text-2xl text-[var(--sb-text)]" style={{ letterSpacing: '-0.16px' }}>Seller Dashboard</h1>
              <span className="sb-role-pill">SELLER</span>
            </div>
            <p className="text-sm text-[var(--sb-text-secondary)]">
              Welcome back, {user?.name || 'Seller'}. Manage your inventory and orders.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg text-[var(--sb-text)]">{TABS[activeTab]}</h2>

            {/* Overview */}
            {activeTab === 0 && (
              loading ? <LoadingSpinner text="Loading stats..." /> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Listings', value: inventory.length },
                    { label: 'Active Orders', value: 0 },
                    { label: 'Est. Revenue', value: `৳${(totalRevenue / 1000).toFixed(0)}K` },
                    { label: 'Clients', value: clients.length },
                  ].map((stat) => (
                    <div key={stat.label} className="sb-card p-5">
                      <p className="sb-label mb-2">{stat.label}</p>
                      <p className="text-2xl text-[var(--sb-text)]">{stat.value}</p>
                    </div>
                  ))}
                </div>
              )
            )}

            {/* POS & Inventory */}
            {activeTab === 1 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-[var(--sb-text-secondary)]">{inventory.length} items in inventory</p>
                  <button onClick={() => setShowAddItem(true)} className="sb-btn-primary text-sm py-2 px-4 flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Item
                  </button>
                </div>

                {showAddItem && (
                  <form onSubmit={handleAddInventory} className="sb-card p-6 space-y-4">
                    <h3 className="text-base text-[var(--sb-text)]">Add Inventory Item</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="sb-label block mb-1">Name *</label>
                        <input className="sb-input" value={newItem.name} onChange={(e) => setNewItem({ ...newItem, name: e.target.value })} placeholder="Fabric name" required />
                      </div>
                      <div>
                        <label className="sb-label block mb-1">Type</label>
                        <select className="sb-select" value={newItem.type} onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}>
                          {['Cotton', 'Denim', 'Silk', 'Polyester', 'Linen', 'Knit'].map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="sb-label block mb-1">GSM</label>
                        <input className="sb-input" type="number" value={newItem.gsm || ''} onChange={(e) => setNewItem({ ...newItem, gsm: Number(e.target.value) })} placeholder="0" />
                      </div>
                      <div>
                        <label className="sb-label block mb-1">Color</label>
                        <input className="sb-input" value={newItem.color} onChange={(e) => setNewItem({ ...newItem, color: e.target.value })} placeholder="Color" />
                      </div>
                      <div>
                        <label className="sb-label block mb-1">Price (BDT) *</label>
                        <input className="sb-input" type="number" value={newItem.price || ''} onChange={(e) => setNewItem({ ...newItem, price: Number(e.target.value) })} placeholder="0" required />
                      </div>
                      <div>
                        <label className="sb-label block mb-1">Quantity</label>
                        <input className="sb-input" type="number" value={newItem.quantity || ''} onChange={(e) => setNewItem({ ...newItem, quantity: Number(e.target.value) })} placeholder="0" />
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button type="submit" className="sb-btn-primary text-sm py-2 px-4" disabled={submitting}>
                        {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save Item'}
                      </button>
                      <button type="button" onClick={() => setShowAddItem(false)} className="sb-btn-secondary text-sm py-2 px-4">Cancel</button>
                    </div>
                  </form>
                )}

                {loading ? <LoadingSpinner /> : inventory.length === 0 ? (
                  <EmptyState title="No inventory items" message="Add your first fabric listing to get started." action={
                    <button onClick={() => setShowAddItem(true)} className="sb-btn-primary text-sm py-2 px-4"><Plus className="w-4 h-4" /> Add Item</button>
                  } />
                ) : (
                  <div className="sb-card overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-[var(--sb-border-subtle)]">
                          <th className="text-left p-4 sb-label">Name</th>
                          <th className="text-left p-4 sb-label">Type</th>
                          <th className="text-left p-4 sb-label">GSM</th>
                          <th className="text-left p-4 sb-label">Color</th>
                          <th className="text-left p-4 sb-label">Price</th>
                          <th className="text-left p-4 sb-label">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {inventory.map((item) => (
                          <tr key={item.id} className="border-b border-[var(--sb-border-subtle)] last:border-0">
                            <td className="p-4 text-[var(--sb-text)]">{item.name}</td>
                            <td className="p-4 text-[var(--sb-text-secondary)]">{item.type}</td>
                            <td className="p-4 text-[var(--sb-text-secondary)]">{item.gsm}</td>
                            <td className="p-4 text-[var(--sb-text-secondary)]">{item.color}</td>
                            <td className="p-4 text-[var(--sb-green)]">৳{item.price}/{item.unit}</td>
                            <td className="p-4">
                              <button onClick={() => handleDeleteItem(item.id)} className="text-red-400 hover:text-red-300 p-1">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* Clients */}
            {activeTab === 2 && (
              clients.length === 0 ? (
                <EmptyState title="No clients yet" message="Your client list will grow as you receive orders." />
              ) : (
                <div className="sb-card overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[var(--sb-border-subtle)]">
                        <th className="text-left p-4 sb-label">Name</th>
                        <th className="text-left p-4 sb-label">Email</th>
                        <th className="text-left p-4 sb-label">Phone</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clients.map((c) => (
                        <tr key={c.id} className="border-b border-[var(--sb-border-subtle)] last:border-0">
                          <td className="p-4 text-[var(--sb-text)]">{c.name}</td>
                          <td className="p-4 text-[var(--sb-text-secondary)]">{c.email}</td>
                          <td className="p-4 text-[var(--sb-text-secondary)]">{c.phone || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}

            {/* Leads & RFQs */}
            {activeTab === 3 && (
              rfqs.length === 0 ? (
                <EmptyState title="No RFQs yet" message="Quote requests from buyers will appear here." />
              ) : (
                <div className="space-y-3">
                  {rfqs.map((r) => (
                    <div key={r.id} className="sb-card p-4 flex items-center justify-between">
                      <div>
                        <p className="text-sm text-[var(--sb-text)]">{r.fabricType || 'RFQ'} - Qty: {r.quantity || 0}</p>
                        <p className="text-xs text-[var(--sb-text-muted)]">{r.createdAt ? new Date(r.createdAt).toLocaleDateString() : ''}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${r.status === 'OPEN' ? 'bg-blue-500/10 text-blue-400' : 'bg-gray-500/10 text-gray-400'}`}>
                        {r.status || 'OPEN'}
                      </span>
                    </div>
                  ))}
                </div>
              )
            )}

            {/* Accounting (Expenses) */}
            {activeTab === 4 && (
              expenses.length === 0 ? (
                <EmptyState title="No expenses recorded" message="Track your business expenses here." />
              ) : (
                <div className="sb-card overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[var(--sb-border-subtle)]">
                        <th className="text-left p-4 sb-label">Description</th>
                        <th className="text-left p-4 sb-label">Amount</th>
                        <th className="text-left p-4 sb-label">Category</th>
                        <th className="text-left p-4 sb-label">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {expenses.map((exp) => (
                        <tr key={exp.id} className="border-b border-[var(--sb-border-subtle)] last:border-0">
                          <td className="p-4 text-[var(--sb-text)]">{exp.description}</td>
                          <td className="p-4 text-red-400">৳{exp.amount}</td>
                          <td className="p-4 text-[var(--sb-text-secondary)]">{exp.category || '-'}</td>
                          <td className="p-4 text-[var(--sb-text-muted)]">{exp.createdAt ? new Date(exp.createdAt).toLocaleDateString() : '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}

            {[5, 6, 7, 8].includes(activeTab) && (
              <EmptyState title={`${TABS[activeTab]}`} message={`${TABS[activeTab]} coming soon.`} />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

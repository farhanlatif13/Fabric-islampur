import { useState, useEffect } from 'react'
import {
  LayoutDashboard, Users, ShoppingBag, CreditCard, FileText,
  Settings, Shield, Handshake, LifeBuoy, User, Globe, LogOut, Loader2,
} from 'lucide-react'
import DashboardHeader from '../../components/DashboardHeader'
import Sidebar from '../../components/Sidebar'
import { useAuth } from '../../contexts/AuthContext'
import { api } from '../../lib/api'
import { showToast } from '../../components/Toast'
import EmptyState from '../../components/EmptyState'
import LoadingSpinner from '../../components/LoadingSpinner'

interface DashboardStats {
  totalUsers: number
  activeSellers: number
  totalOrders: number
  totalInventory: number
}

interface UserRecord {
  id: string
  email: string
  name: string
  role: string
  status: string
  createdAt: string
}

const TABS = [
  'Overview', 'User Management', 'Marketplace Approvals',
  'Monetization & Plans', 'Transaction Logs', 'Platform Settings',
  'Fraud Monitoring', 'Partner Applications', 'Support Tickets', 'My Profile',
] as const

const NAV_ICONS = [
  LayoutDashboard, Users, ShoppingBag, CreditCard, FileText,
  Settings, Shield, Handshake, LifeBuoy, User,
]

export default function AdminDashboard() {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState(0)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [users, setUsers] = useState<UserRecord[]>([])
  const [approvals, setApprovals] = useState<Array<{ id: string; name?: string; sellerId?: string; status: string }>>([])
  const [transactions, setTransactions] = useState<Array<{ id: string; amount?: number; status?: string; createdAt?: string }>>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  async function loadDashboardData() {
    setLoading(true)
    try {
      const [usersRes, inventoryRes] = await Promise.allSettled([
        api.get<{ users: UserRecord[] }>('/admin/users'),
        api.get<{ items: Array<{ id: string }> }>('/inventory'),
      ])
      const usersList = usersRes.status === 'fulfilled' ? usersRes.value.users : []
      const inventoryList = inventoryRes.status === 'fulfilled' ? inventoryRes.value.items : []
      setUsers(usersList)
      setStats({
        totalUsers: usersList.length,
        activeSellers: usersList.filter((u) => u.role === 'SELLER').length,
        totalOrders: 0,
        totalInventory: inventoryList.length,
      })
    } catch {
      showToast('error', 'Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  async function loadTabData(tab: number) {
    if (tab === 2 && approvals.length === 0) {
      try {
        const data = await api.get<{ items: typeof approvals }>('/admin/approvals')
        setApprovals(data.items || [])
      } catch { /* empty */ }
    }
    if (tab === 4 && transactions.length === 0) {
      try {
        const data = await api.get<{ transactions: typeof transactions }>('/admin/transactions')
        setTransactions(data.transactions || [])
      } catch { /* empty */ }
    }
  }

  function handleTabChange(i: number) {
    setActiveTab(i)
    loadTabData(i)
  }

  async function handleUserStatusUpdate(userId: string, status: string) {
    try {
      await api.put(`/admin/users/${userId}/status`, { status })
      setUsers((prev) => prev.map((u) => u.id === userId ? { ...u, status } : u))
      showToast('success', `User ${status.toLowerCase()} successfully`)
    } catch {
      showToast('error', 'Failed to update user status')
    }
  }

  async function handleApprovalUpdate(itemId: string, status: string) {
    try {
      await api.put(`/admin/approvals/${itemId}`, { status })
      setApprovals((prev) => prev.map((a) => a.id === itemId ? { ...a, status } : a))
      showToast('success', `Item ${status.toLowerCase()}`)
    } catch {
      showToast('error', 'Failed to update approval')
    }
  }

  const navItems = TABS.map((label, i) => ({
    label,
    icon: (() => { const Icon = NAV_ICONS[i]; return <Icon className="w-4 h-4" /> })(),
    active: activeTab === i,
    onClick: () => handleTabChange(i),
  }))

  return (
    <div className="sb-dashboard-page">
      <DashboardHeader onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} title="Fabricloop Admin" />
      <div className="flex pt-[64px]">
        <Sidebar
          items={navItems}
          collapsed={sidebarCollapsed}
          role="ADMIN"
          userName={user?.name || 'Admin'}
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
              <h1 className="text-2xl text-[var(--sb-text)]" style={{ letterSpacing: '-0.16px' }}>Admin Dashboard</h1>
              <span className="sb-role-pill">ADMIN</span>
            </div>
            <p className="text-sm text-[var(--sb-text-secondary)]">
              Welcome back, {user?.name || 'Admin'}. Here&apos;s your platform overview.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg text-[var(--sb-text)]">{TABS[activeTab]}</h2>

            {activeTab === 0 && (
              loading ? <LoadingSpinner text="Loading stats..." /> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Users', value: stats?.totalUsers || 0 },
                    { label: 'Active Sellers', value: stats?.activeSellers || 0 },
                    { label: 'Inventory Items', value: stats?.totalInventory || 0 },
                    { label: 'Total Orders', value: stats?.totalOrders || 0 },
                  ].map((stat) => (
                    <div key={stat.label} className="sb-card p-5">
                      <p className="sb-label mb-2">{stat.label}</p>
                      <p className="text-2xl text-[var(--sb-text)]">{stat.value}</p>
                    </div>
                  ))}
                </div>
              )
            )}

            {activeTab === 1 && (
              loading ? <LoadingSpinner /> : users.length === 0 ? (
                <EmptyState title="No users" message="Users will appear here once they register." />
              ) : (
                <div className="sb-card overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[var(--sb-border-subtle)]">
                        <th className="text-left p-4 sb-label">Name</th>
                        <th className="text-left p-4 sb-label">Email</th>
                        <th className="text-left p-4 sb-label">Role</th>
                        <th className="text-left p-4 sb-label">Status</th>
                        <th className="text-left p-4 sb-label">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id} className="border-b border-[var(--sb-border-subtle)] last:border-0">
                          <td className="p-4 text-[var(--sb-text)]">{u.name || '-'}</td>
                          <td className="p-4 text-[var(--sb-text-secondary)]">{u.email}</td>
                          <td className="p-4"><span className="sb-role-pill">{u.role}</span></td>
                          <td className="p-4">
                            <span className={`text-xs px-2 py-1 rounded-full ${u.status === 'ACTIVE' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                              {u.status}
                            </span>
                          </td>
                          <td className="p-4">
                            {u.status === 'ACTIVE' ? (
                              <button onClick={() => handleUserStatusUpdate(u.id, 'SUSPENDED')} className="text-xs text-red-400 hover:underline">Suspend</button>
                            ) : (
                              <button onClick={() => handleUserStatusUpdate(u.id, 'ACTIVE')} className="text-xs text-green-400 hover:underline">Activate</button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}

            {activeTab === 2 && (
              approvals.length === 0 ? (
                <EmptyState title="No pending approvals" message="Marketplace items pending approval will show here." />
              ) : (
                <div className="space-y-3">
                  {approvals.map((item) => (
                    <div key={item.id} className="sb-card p-4 flex items-center justify-between">
                      <div>
                        <p className="text-sm text-[var(--sb-text)]">{item.name || item.id}</p>
                        <p className="text-xs text-[var(--sb-text-muted)]">Status: {item.status}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => handleApprovalUpdate(item.id, 'APPROVED')} className="sb-btn-primary text-xs py-1.5 px-3">Approve</button>
                        <button onClick={() => handleApprovalUpdate(item.id, 'REJECTED')} className="sb-btn-secondary text-xs py-1.5 px-3">Reject</button>
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}

            {activeTab === 4 && (
              transactions.length === 0 ? (
                <EmptyState title="No transactions" message="Transaction logs will appear here." />
              ) : (
                <div className="sb-card overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[var(--sb-border-subtle)]">
                        <th className="text-left p-4 sb-label">ID</th>
                        <th className="text-left p-4 sb-label">Amount</th>
                        <th className="text-left p-4 sb-label">Status</th>
                        <th className="text-left p-4 sb-label">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((t) => (
                        <tr key={t.id} className="border-b border-[var(--sb-border-subtle)] last:border-0">
                          <td className="p-4 text-[var(--sb-text)]">{t.id.slice(0, 8)}...</td>
                          <td className="p-4 text-[var(--sb-text)]">&#x09F3;{t.amount || 0}</td>
                          <td className="p-4 text-[var(--sb-text-secondary)]">{t.status || 'PENDING'}</td>
                          <td className="p-4 text-[var(--sb-text-muted)]">{t.createdAt ? new Date(t.createdAt).toLocaleDateString() : '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}

            {[3, 5, 6, 7, 8, 9].includes(activeTab) && (
              <EmptyState title={`${TABS[activeTab]}`} message={`${TABS[activeTab]} management coming soon.`} />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

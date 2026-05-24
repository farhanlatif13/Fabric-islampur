import { ReactNode } from 'react'

interface NavItem {
  label: string
  icon: ReactNode
  active?: boolean
  onClick?: () => void
}

interface SidebarProps {
  items: NavItem[]
  collapsed?: boolean
  footer?: ReactNode
  role?: string
  userName?: string
}

export default function Sidebar({ items, collapsed = false, footer, role, userName }: SidebarProps) {
  return (
    <aside
      className={`fixed left-0 top-[64px] bottom-0 bg-[var(--sb-bg-deep)] border-r border-[var(--sb-border-subtle)] transition-all duration-200 z-40 flex flex-col ${
        collapsed ? 'w-[80px]' : 'w-[260px]'
      }`}
    >
      {/* User info */}
      {!collapsed && (
        <div className="px-4 py-5 border-b border-[var(--sb-border-subtle)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[var(--sb-border-strong)] flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-[var(--sb-text)] truncate">
                {userName || 'User'}
              </p>
              {role && <span className="sb-role-pill mt-1">{role}</span>}
            </div>
          </div>
        </div>
      )}

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-1">
        {items.map((item) => (
          <button
            key={item.label}
            onClick={item.onClick}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-3xl text-sm transition-colors ${
              item.active
                ? 'sb-sidebar-item-active'
                : 'text-[var(--sb-text-secondary)] hover:bg-white/5'
            }`}
          >
            {item.icon}
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Footer */}
      {footer && !collapsed && (
        <div className="p-4 border-t border-[var(--sb-border-subtle)]">{footer}</div>
      )}
    </aside>
  )
}

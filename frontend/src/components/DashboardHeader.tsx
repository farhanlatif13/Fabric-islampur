import { Menu, Bell, Globe } from 'lucide-react'

interface DashboardHeaderProps {
  onToggleSidebar?: () => void
  title?: string
}

export default function DashboardHeader({ onToggleSidebar, title = 'Fabricloop' }: DashboardHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-[64px] bg-[#0f0f0f]/90 backdrop-blur-md border-b border-[var(--sb-border-subtle)] z-50 flex items-center px-4 md:px-6">
      <button
        onClick={onToggleSidebar}
        className="mr-4 p-2 rounded-lg hover:bg-white/5 transition-colors md:hidden"
      >
        <Menu className="w-5 h-5 text-[var(--sb-text)]" />
      </button>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[var(--sb-green)] flex items-center justify-center text-black font-semibold text-sm">
          FL
        </div>
        <span className="text-[var(--sb-text)] font-medium text-sm">{title}</span>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
          <Globe className="w-4 h-4 text-[var(--sb-text-muted)]" />
        </button>
        <button className="p-2 rounded-lg hover:bg-white/5 transition-colors relative">
          <Bell className="w-4 h-4 text-[var(--sb-text-muted)]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--sb-green)] rounded-full" />
        </button>
        <div className="w-8 h-8 rounded-full bg-[var(--sb-border-strong)] ml-2" />
      </div>
    </header>
  )
}

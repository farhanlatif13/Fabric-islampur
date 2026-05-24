import { Inbox } from 'lucide-react'

interface EmptyStateProps {
  title?: string
  message?: string
  action?: React.ReactNode
}

export default function EmptyState({
  title = 'No data yet',
  message = 'Data will appear here once available.',
  action,
}: EmptyStateProps) {
  return (
    <div className="sb-card p-12 text-center">
      <Inbox className="w-12 h-12 text-[var(--sb-text-muted)] mx-auto mb-4" />
      <h3 className="text-base text-[var(--sb-text)] mb-1">{title}</h3>
      <p className="text-sm text-[var(--sb-text-muted)] mb-4">{message}</p>
      {action}
    </div>
  )
}

import { cn } from '@/utils/cn'

interface QuickAction {
  id: string
  label: string
  icon: React.ReactNode
  color: string
  onClick?: () => void
}

interface QuickActionCardProps {
  actions: QuickAction[]
  className?: string
}

function QuickActionCard({ actions, className }: QuickActionCardProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      {actions.map((action) => (
        <QuickActionButton key={action.id} {...action} />
      ))}
    </div>
  )
}

function QuickActionButton({ label, icon, color, onClick }: QuickAction) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white shadow-sm border border-gray-100 hover:shadow-md transition-all"
    >
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center"
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>
      <span className="text-sm font-medium text-text-primary">{label}</span>
    </button>
  )
}

// Preset Icons
function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14.667 1.333L7.333 8.667M14.667 1.333l-4 13.334-3.334-6-6-3.334 13.334-4z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export { QuickActionCard, SendIcon }

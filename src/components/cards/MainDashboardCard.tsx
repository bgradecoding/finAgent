import { cn } from '@/utils/cn'

interface AgentStatus {
  id: string
  label: string
  status: 'active' | 'pending' | 'warning' | 'error'
  color: string
}

interface MainDashboardCardProps {
  title?: string
  description?: string
  personaName: string
  personaTags: string[]
  totalAsset: string
  targetAsset: string
  agentStatuses: AgentStatus[]
  analysisText: string
  highlightText: string
  className?: string
}

function MainDashboardCard({
  title = "DASHBOARD",
  description,
  personaName,
  personaTags,
  totalAsset,
  targetAsset,
  agentStatuses,
  analysisText,
  highlightText,
  className,
}: MainDashboardCardProps) {
  const activeCount = agentStatuses.filter(a => a.status === 'active').length

  return (
    <div className={cn('', className)}>
      {/* Header - NewsSection style */}
      <div className="flex items-center gap-3 mb-4">
        <div className="px-3 py-1.5 bg-gray-900 rounded-full">
          <span className="text-xs text-white font-semibold tracking-wide">{title}</span>
        </div>
        {description && (
          <span className="text-sm text-gray-600">{description}</span>
        )}
      </div>

      {/* Single Dashboard Card */}
      <div className="relative w-full rounded-3xl overflow-hidden shadow-lg">
        {/* Background - NewsSection 스타일 */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-200 via-purple-200 to-fuchsia-200">
          {/* Decorative Shape */}
          <DashboardDecoration />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/50 to-transparent" style={{ top: '40%' }} />

        {/* Content */}
        <div className="relative p-5">
          {/* Top Section: Asset Display */}
          <div className="flex items-center gap-4 mb-4">
            {/* Total Asset Circle */}
            <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-sm flex flex-col items-center justify-center border border-white/50 flex-shrink-0">
              <span className="text-[10px] text-gray-700">총 자산</span>
              <span className="text-lg font-bold text-gray-900">{totalAsset}</span>
            </div>

            {/* AI Agent Status List */}
            <div className="flex-1">
              {/* Section Header */}
              <div className="flex items-center gap-1.5 mb-2">
                <div className="w-5 h-5 rounded-full bg-purple-600 flex items-center justify-center">
                  <SparklesIcon className="w-3 h-3 text-white" />
                </div>
                <span className="text-[11px] font-semibold text-gray-800">AI 에이전트</span>
                <span className="text-[10px] text-emerald-600 font-medium ml-auto">{activeCount}/{agentStatuses.length} 활성</span>
              </div>
              {/* Agent Grid */}
              <div className="grid grid-cols-2 gap-1.5">
                {agentStatuses.map((agent) => (
                  <div
                    key={agent.id}
                    className="flex items-center gap-1.5 px-2 py-1 bg-white/50 backdrop-blur-sm rounded-full"
                  >
                    <div
                      className={cn(
                        "w-2 h-2 rounded-full flex-shrink-0",
                        agent.status === 'active' && "animate-pulse"
                      )}
                      style={{ backgroundColor: agent.color }}
                    />
                    <span className="text-[9px] text-gray-700 font-medium truncate">
                      {agent.label.replace(' 에이전트', '')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mt-auto">
            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-2">
              <div className="px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full">
                <span className="text-[10px] text-white font-medium">{personaName}</span>
              </div>
              {personaTags.map((tag) => (
                <div key={tag} className="px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full">
                  <span className="text-[10px] text-white font-medium">{tag}</span>
                </div>
              ))}
            </div>

            {/* Analysis Text */}
            <div className="text-xs text-white leading-relaxed">
              <p className="line-clamp-2">{analysisText}</p>
              <p className="text-yellow-400 font-medium mt-1">{highlightText}</p>
            </div>

            {/* Target */}
            <p className="text-[10px] text-white/60 mt-2">
              목표 자산: <span className="text-white/80">{targetAsset}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function DashboardDecoration() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Central decorative element */}
      <div className="relative">
        {/* Outer ring */}
        <div className="w-32 h-32 rounded-full border-4 border-white/30" />
        {/* Inner elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white/20" />
        {/* Chart bars */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-end gap-1">
          <div className="w-2 h-4 bg-purple-400/60 rounded-sm" />
          <div className="w-2 h-7 bg-purple-500/60 rounded-sm" />
          <div className="w-2 h-5 bg-purple-400/60 rounded-sm" />
          <div className="w-2 h-8 bg-purple-600/60 rounded-sm" />
        </div>
      </div>
    </div>
  )
}

function SparklesIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10 1.667l1.545 4.788 4.788 1.545-4.788 1.545L10 14.333l-1.545-4.788L3.667 8l4.788-1.545L10 1.667z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export { MainDashboardCard }

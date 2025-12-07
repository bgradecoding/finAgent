import { cn } from '@/utils/cn'

interface Recommendation {
  id: string
  title: string
  description: string
  tag?: string
  tagColor?: string
  imageType?: 'chart' | 'coin' | 'default'
}

interface AIRecommendationCardProps {
  title: string
  description?: string
  recommendations: Recommendation[]
  className?: string
}

function AIRecommendationCard({
  title,
  description,
  recommendations,
  className,
}: AIRecommendationCardProps) {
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

      {/* Recommendation Cards - 2 Column Grid */}
      <div className="grid grid-cols-2 gap-3">
        {recommendations.map((rec, index) => (
          <RecommendationCard
            key={rec.id}
            {...rec}
            imageType={rec.imageType || (index === 0 ? 'chart' : 'coin')}
          />
        ))}
      </div>
    </div>
  )
}

function RecommendationCard({ title, description, tag, tagColor, imageType = 'default' }: Recommendation) {
  return (
    <div className="relative w-full h-56 rounded-3xl overflow-hidden shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
      {/* Background */}
      <div className={cn(
        "absolute inset-0",
        imageType === 'chart' && "bg-gradient-to-br from-blue-100 via-indigo-200 to-purple-300",
        imageType === 'coin' && "bg-gradient-to-br from-emerald-50 via-teal-100 to-cyan-200",
        imageType === 'default' && "bg-gradient-to-br from-gray-200 to-gray-400"
      )}>
        {/* Decorative elements */}
        {imageType === 'chart' && <ChartDecoration />}
        {imageType === 'coin' && <CoinDecoration />}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/50 to-transparent" style={{ top: '40%' }} />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        {/* Tag */}
        {tag && (
          <div className="flex flex-wrap gap-1.5 mb-2">
            <div
              className="px-2 py-0.5 backdrop-blur-sm rounded-full"
              style={{ backgroundColor: tagColor ? `${tagColor}40` : 'rgba(255,255,255,0.2)' }}
            >
              <span
                className="text-[10px] font-medium"
                style={{ color: tagColor || 'white' }}
              >
                {tag}
              </span>
            </div>
          </div>
        )}

        {/* Title & Description */}
        <div className="text-white">
          <h4 className="text-sm font-medium mb-1 line-clamp-1">{title}</h4>
          <p className="text-xs text-white/80 leading-relaxed line-clamp-2">{description}</p>
        </div>
      </div>
    </div>
  )
}

function ChartDecoration() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-24 h-20 transform translate-y-[-10px]">
        {/* Chart bars */}
        <div className="absolute bottom-0 left-0 w-4 h-8 bg-indigo-400/60 rounded-t" />
        <div className="absolute bottom-0 left-6 w-4 h-14 bg-indigo-500/60 rounded-t" />
        <div className="absolute bottom-0 left-12 w-4 h-10 bg-indigo-400/60 rounded-t" />
        <div className="absolute bottom-0 left-18 w-4 h-16 bg-indigo-600/60 rounded-t" />
        {/* Trend line */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 96 80">
          <path
            d="M8 60 L26 40 L44 50 L62 25 L80 15"
            stroke="white"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            opacity="0.6"
          />
          <circle cx="80" cy="15" r="4" fill="white" opacity="0.8" />
        </svg>
      </div>
    </div>
  )
}

function CoinDecoration() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative transform translate-y-[-10px]">
        {/* Stacked coins */}
        <div className="w-16 h-16 bg-gradient-to-br from-yellow-300 to-amber-500 rounded-full shadow-lg flex items-center justify-center">
          <div className="w-12 h-12 border-2 border-yellow-200/50 rounded-full flex items-center justify-center">
            <span className="text-xl font-bold text-yellow-800/70">₩</span>
          </div>
        </div>
        {/* Small coins */}
        <div className="absolute -bottom-2 -left-4 w-8 h-8 bg-gradient-to-br from-yellow-200 to-amber-400 rounded-full shadow" />
        <div className="absolute -bottom-1 -right-3 w-6 h-6 bg-gradient-to-br from-yellow-200 to-amber-400 rounded-full shadow" />
      </div>
    </div>
  )
}

export { AIRecommendationCard }

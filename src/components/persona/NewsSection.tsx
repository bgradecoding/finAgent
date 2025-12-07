import { cn } from '@/utils/cn'

interface NewsItem {
  id: string
  tags: string[]
  content: string[]
  imageUrl?: string
  imageType?: 'card' | 'piggy' | 'default'
}

interface NewsSectionProps {
  userName: string
  description: string
  newsItems: NewsItem[]
  className?: string
}

function NewsSection({ userName, description, newsItems, className }: NewsSectionProps) {
  return (
    <div className={cn('px-6', className)}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="px-3 py-1.5 bg-gray-900 rounded-full">
          <span className="text-xs text-white font-semibold tracking-wide">NEWS</span>
        </div>
        <span className="text-sm text-gray-600">
          {description.replace('{userName}', userName)}
        </span>
      </div>

      {/* News Cards - 2 Column Grid */}
      <div className="grid grid-cols-2 gap-3">
        {newsItems.map((item, index) => (
          <NewsCard key={item.id} {...item} imageType={index === 0 ? 'card' : 'piggy'} />
        ))}
      </div>
    </div>
  )
}

interface NewsCardProps extends NewsItem {}

function NewsCard({ tags, content, imageType = 'default' }: NewsCardProps) {
  return (
    <div className="relative w-full h-56 rounded-3xl overflow-hidden shadow-lg">
      {/* Background Image */}
      <div className={cn(
        "absolute inset-0",
        imageType === 'card' && "bg-gradient-to-br from-amber-100 via-amber-200 to-amber-300",
        imageType === 'piggy' && "bg-gradient-to-br from-rose-50 via-pink-100 to-pink-200",
        imageType === 'default' && "bg-gradient-to-br from-gray-300 to-gray-500"
      )}>
        {/* Decorative elements based on image type */}
        {imageType === 'card' && <CardDecoration />}
        {imageType === 'piggy' && <PiggyDecoration />}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/50 to-transparent" style={{ top: '40%' }} />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          {tags.map((tag) => (
            <div key={tag} className="px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full">
              <span className="text-[10px] text-white font-medium">{tag}</span>
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="text-xs text-white leading-relaxed tracking-tight">
          {content.map((line, index) => (
            <p key={index} className="mb-0">
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}

function CardDecoration() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-28 h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg shadow-lg transform rotate-[-8deg] translate-y-[-20px]">
        <div className="absolute top-3 left-3 w-8 h-6 bg-yellow-300/60 rounded" />
        <div className="absolute bottom-3 right-3 flex gap-0.5">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-white/40" />
          ))}
        </div>
      </div>
    </div>
  )
}

function PiggyDecoration() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative">
        {/* Piggy body */}
        <div className="w-20 h-16 bg-gradient-to-br from-pink-300 to-pink-400 rounded-full transform translate-y-[-10px]">
          {/* Ears */}
          <div className="absolute -top-2 left-3 w-4 h-4 bg-pink-400 rounded-full" />
          <div className="absolute -top-2 right-3 w-4 h-4 bg-pink-400 rounded-full" />
          {/* Snout */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-6 h-4 bg-pink-200 rounded-full">
            <div className="flex justify-center gap-1 pt-1">
              <div className="w-1 h-1 bg-pink-400 rounded-full" />
              <div className="w-1 h-1 bg-pink-400 rounded-full" />
            </div>
          </div>
          {/* Eyes */}
          <div className="absolute top-4 left-4 w-2 h-2 bg-gray-800 rounded-full" />
          <div className="absolute top-4 right-4 w-2 h-2 bg-gray-800 rounded-full" />
        </div>
        {/* Coin slot */}
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-6 h-1.5 bg-pink-500 rounded-full" />
      </div>
    </div>
  )
}

export { NewsSection }
export type { NewsItem }

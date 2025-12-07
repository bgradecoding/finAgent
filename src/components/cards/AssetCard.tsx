import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui'
import { cn } from '@/utils/cn'

interface AssetItem {
  label: string
  value: string
  percentage?: number
  color: string
}

interface AssetCardProps {
  title: string
  subtitle?: string
  items: AssetItem[]
  totalValue?: string
  className?: string
  variant?: 'default' | 'chart'
}

function AssetCard({
  title,
  subtitle,
  items,
  totalValue,
  className,
  variant = 'default',
}: AssetCardProps) {
  return (
    <Card className={cn('overflow-hidden', className)}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base">{title}</CardTitle>
            {subtitle && (
              <p className="text-sm text-text-secondary mt-1">{subtitle}</p>
            )}
          </div>
          {totalValue && (
            <span className="text-lg font-bold text-primary">{totalValue}</span>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {variant === 'chart' ? (
          <ChartView items={items} />
        ) : (
          <ListView items={items} />
        )}
      </CardContent>
    </Card>
  )
}

function ListView({ items }: { items: AssetItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={index} className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-text-secondary">{item.label}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{item.value}</span>
            {item.percentage !== undefined && (
              <span className="text-xs text-text-secondary">
                ({item.percentage}%)
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function ChartView({ items }: { items: AssetItem[] }) {
  const total = items.reduce((acc, item) => acc + (item.percentage || 0), 0)

  return (
    <div className="space-y-4">
      {/* Progress Bar */}
      <div className="h-3 rounded-full bg-gray-100 overflow-hidden flex">
        {items.map((item, index) => (
          <div
            key={index}
            className="h-full transition-all"
            style={{
              width: `${((item.percentage || 0) / total) * 100}%`,
              backgroundColor: item.color,
            }}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs text-text-secondary">{item.label}</span>
            <span className="text-xs font-medium ml-auto">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export { AssetCard }

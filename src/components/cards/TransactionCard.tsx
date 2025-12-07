import { Card, CardContent, CardHeader, CardTitle, Badge } from '@/components/ui'
import { cn } from '@/utils/cn'

interface Transaction {
  id: string
  title: string
  category: string
  amount: string
  type: 'income' | 'expense'
  date: string
  icon?: React.ReactNode
}

interface TransactionCardProps {
  title: string
  transactions: Transaction[]
  className?: string
}

function TransactionCard({ title, transactions, className }: TransactionCardProps) {
  return (
    <Card className={cn('overflow-hidden', className)}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{title}</CardTitle>
          <button className="text-sm text-primary hover:underline">
            전체보기
          </button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {transactions.map((transaction) => (
          <TransactionItem key={transaction.id} {...transaction} />
        ))}
      </CardContent>
    </Card>
  )
}

function TransactionItem({ title, category, amount, type, date }: Transaction) {
  const isIncome = type === 'income'

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
      <div
        className={cn(
          'w-10 h-10 rounded-full flex items-center justify-center',
          isIncome ? 'bg-green-100' : 'bg-gray-200'
        )}
      >
        {isIncome ? <ArrowDownIcon /> : <ArrowUpIcon />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium truncate">{title}</span>
          <Badge variant="secondary" className="text-xs">
            {category}
          </Badge>
        </div>
        <span className="text-xs text-text-secondary">{date}</span>
      </div>
      <span
        className={cn(
          'text-sm font-medium',
          isIncome ? 'text-green-600' : 'text-gray-900'
        )}
      >
        {isIncome ? '+' : '-'}{amount}
      </span>
    </div>
  )
}

function ArrowDownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 3v10m0 0l4-4m-4 4l-4-4" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowUpIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 13V3m0 0l4 4m-4-4L4 7" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export { TransactionCard }

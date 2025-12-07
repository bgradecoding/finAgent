import { useState } from 'react'
import { Alert, AlertIcon, Badge } from '@/components/ui'
import { cn } from '@/utils/cn'

interface AlertBannerProps {
  title: string
  description: string
  percentage?: string
  variant?: 'destructive' | 'warning' | 'success'
  className?: string
  onDismiss?: () => void
}

function AlertBanner({
  title,
  description,
  percentage,
  variant = 'destructive',
  className,
  onDismiss,
}: AlertBannerProps) {
  const [isVisible, setIsVisible] = useState(true)

  const handleDismiss = () => {
    setIsVisible(false)
    onDismiss?.()
  }

  if (!isVisible) {
    return null
  }

  return (
    <Alert variant={variant} className={cn('shadow-card relative', className)}>
      <button
        type="button"
        onClick={handleDismiss}
        className="absolute top-2 right-2 p-1 rounded-full hover:bg-red-200 transition-colors"
        aria-label="닫기"
      >
        <CloseIcon />
      </button>
      <AlertIcon>
        <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center">
          <AlertCircleIcon />
        </div>
      </AlertIcon>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium text-gray-900">{title}</span>
          <span className="text-sm text-gray-600">{description}</span>
        </div>
      </div>
      {percentage && (
        <Badge variant="destructive" className="ml-auto">
          {percentage}
        </Badge>
      )}
    </Alert>
  )
}

function AlertCircleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10 18.333a8.333 8.333 0 100-16.666 8.333 8.333 0 000 16.666z"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 6.667V10"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 13.333h.008"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 4L4 12M4 4l8 8"
        stroke="#6B7280"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export { AlertBanner }

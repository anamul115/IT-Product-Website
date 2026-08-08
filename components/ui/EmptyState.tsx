import { cn } from '@/lib/utils'
import { SearchX, PackageOpen } from 'lucide-react'
import { Button } from './Button'

interface EmptyStateProps {
  icon?: 'search' | 'package'
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
  className?: string
}

export function EmptyState({ icon = 'package', title, description, actionLabel, onAction, className }: EmptyStateProps) {
  const Icon = icon === 'search' ? SearchX : PackageOpen

  return (
    <div className={cn('flex flex-col items-center justify-center py-16 px-4 text-center', className)}>
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-muted" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted max-w-md mb-6">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

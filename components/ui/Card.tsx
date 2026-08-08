import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export function Card({ children, className, hover = true, padding = 'none' }: CardProps) {
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-border shadow-card',
        'transition-all duration-300',
        hover && 'hover:shadow-card-hover hover:-translate-y-1',
        paddings[padding],
        className
      )}
    >
      {children}
    </div>
  )
}

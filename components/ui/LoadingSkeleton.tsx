import { cn } from '@/lib/utils'

interface LoadingSkeletonProps {
  className?: string
  variant?: 'text' | 'card' | 'image' | 'circle'
  count?: number
}

export function LoadingSkeleton({ className, variant = 'text', count = 1 }: LoadingSkeletonProps) {
  const variants = {
    text: 'h-4 rounded',
    card: 'h-64 rounded-xl',
    image: 'h-48 rounded-lg',
    circle: 'h-12 w-12 rounded-full',
  }

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={cn(
            'shimmer-bg animate-shimmer',
            variants[variant],
            className
          )}
        />
      ))}
    </>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-border p-4 space-y-4">
      <LoadingSkeleton variant="image" className="w-full" />
      <LoadingSkeleton className="w-3/4 h-4" />
      <LoadingSkeleton className="w-1/2 h-3" />
      <div className="flex gap-2">
        <LoadingSkeleton className="w-16 h-5 rounded-full" />
        <LoadingSkeleton className="w-20 h-5 rounded-full" />
      </div>
      <div className="flex justify-between items-center">
        <LoadingSkeleton className="w-24 h-6" />
        <LoadingSkeleton className="w-20 h-8 rounded-lg" />
      </div>
    </div>
  )
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}

import { cn } from '@/lib/utils'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  centered?: boolean
  actionLabel?: string
  actionHref?: string
  className?: string
}

export function SectionHeading({ title, subtitle, centered = true, actionLabel, actionHref, className }: SectionHeadingProps) {
  return (
    <div className={cn('mb-10 md:mb-12', centered ? 'text-center' : 'text-left', className)}>
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-heading text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-muted text-base md:text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1.5 mt-4 text-secondary font-medium hover:gap-2.5 transition-all duration-200"
        >
          {actionLabel}
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  )
}

'use client'

import { Headphones } from 'lucide-react'
import Link from 'next/link'

export function FloatingSupport() {
  return (
    <Link
      href="/contact"
      className="fixed bottom-24 right-6 z-50 w-12 h-12 bg-secondary rounded-full flex items-center justify-center shadow-float hover:scale-110 transition-transform duration-200 cursor-pointer group"
      aria-label="Contact support"
    >
      <Headphones className="w-6 h-6 text-white" />
      <span className="absolute right-full mr-3 px-3 py-1.5 bg-foreground text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        Need Help?
      </span>
    </Link>
  )
}

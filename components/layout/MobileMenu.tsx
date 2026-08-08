'use client'

import { useState } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { mainNavigation } from '@/data/navigation'
import { ChevronDown, Phone, Mail } from 'lucide-react'
import { COMPANY } from '@/lib/constants'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const toggleExpand = (label: string) => {
    setExpandedItems(prev =>
      prev.includes(label) ? prev.filter(i => i !== label) : [...prev, label]
    )
  }

  return (
    <div
      className={cn(
        'fixed inset-0 z-40 lg:hidden transition-all duration-300',
        isOpen ? 'visible' : 'invisible'
      )}
    >
      {/* Overlay */}
      <div
        className={cn(
          'absolute inset-0 bg-black/50 transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0'
        )}
        onClick={onClose}
      />

      {/* Menu panel */}
      <div
        className={cn(
          'absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl transition-transform duration-300 overflow-y-auto',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="p-6 pt-20">
          {/* Search */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Search products, services..."
              className="input-base"
            />
          </div>

          {/* Nav items */}
          <nav className="space-y-1">
            {mainNavigation.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <button
                      onClick={() => toggleExpand(item.label)}
                      className="flex items-center justify-between w-full px-4 py-3 text-foreground font-medium rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          'w-4 h-4 transition-transform duration-200',
                          expandedItems.includes(item.label) && 'rotate-180'
                        )}
                      />
                    </button>
                    {expandedItems.includes(item.label) && (
                      <div className="ml-4 space-y-1 animate-fade-in">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={onClose}
                            className="block px-4 py-2.5 text-sm text-muted hover:text-secondary transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block px-4 py-3 text-foreground font-medium rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* CTA */}
          <div className="mt-6 space-y-3">
            <Link
              href="/service-booking"
              onClick={onClose}
              className="btn-primary w-full text-center"
            >
              Book IT Service
            </Link>
            <Link
              href="/contact"
              onClick={onClose}
              className="btn-outline w-full text-center"
            >
              Contact Us
            </Link>
          </div>

          {/* Contact info */}
          <div className="mt-8 pt-6 border-t border-border space-y-3 text-sm text-muted">
            <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Phone className="w-4 h-4" /> {COMPANY.phone}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Mail className="w-4 h-4" /> {COMPANY.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

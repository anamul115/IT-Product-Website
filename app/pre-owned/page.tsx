'use client'

import { useState, useMemo } from 'react'
import { getPreOwnedProducts } from '@/data/demo-products'
import { ProductCard } from '@/components/products/ProductCard'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EmptyState } from '@/components/ui/EmptyState'
import { Search, ShieldCheck, CheckCircle, Award } from 'lucide-react'

export default function PreOwnedPage() {
  const [search, setSearch] = useState('')
  const allProducts = getPreOwnedProducts()

  const filtered = useMemo(() => {
    if (!search) return allProducts
    const q = search.toLowerCase()
    return allProducts.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q))
  }, [search, allProducts])

  return (
    <div className="bg-light-bg min-h-screen">
      <div className="container-custom">
        <Breadcrumb items={[{ label: 'Pre-Owned Products' }]} />

        <div className="pb-16">
          {/* Hero */}
          <div className="bg-gradient-to-r from-preowned/10 to-preowned/5 rounded-2xl p-8 md:p-12 mb-10">
            <SectionHeading
              title="Certified Pre-Owned IT Products"
              subtitle="Save 40-60% on expert-tested, quality-assured IT products. Every item comes with TechBD warranty."
              centered={false}
            />
            <div className="flex flex-wrap gap-6 mt-6">
              {[
                { icon: ShieldCheck, text: 'TechBD Warranty' },
                { icon: CheckCircle, text: 'Expert Tested' },
                { icon: Award, text: 'Condition Graded' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Icon className="w-5 h-5 text-preowned" /> {text}
                </div>
              ))}
            </div>
          </div>

          {/* Search */}
          <div className="relative max-w-md mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search pre-owned products..."
              className="input-base pl-10"
            />
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} basePath="/pre-owned" />
              ))}
            </div>
          ) : (
            <EmptyState
              icon="search"
              title="No pre-owned products found"
              description="Try a different search term."
            />
          )}
        </div>
      </div>
    </div>
  )
}

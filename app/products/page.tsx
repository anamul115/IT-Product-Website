'use client'

import { useState, useMemo } from 'react'
import { demoProducts } from '@/data/demo-products'
import { demoCategories } from '@/data/demo-categories'
import { ProductCard } from '@/components/products/ProductCard'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EmptyState } from '@/components/ui/EmptyState'
import { Pagination } from '@/components/ui/Pagination'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const ITEMS_PER_PAGE = 12

export default function ProductsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [condition, setCondition] = useState('ALL')
  const [sortBy, setSortBy] = useState('newest')
  const [currentPage, setCurrentPage] = useState(1)
  const [showFilters, setShowFilters] = useState(false)

  const filteredProducts = useMemo(() => {
    let result = [...demoProducts]

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      )
    }

    if (category !== 'all') {
      result = result.filter(p => p.categorySlug === category)
    }

    if (condition !== 'ALL') {
      result = result.filter(p => p.condition === condition)
    }

    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price)); break
      case 'price-desc': result.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price)); break
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break
    }

    return result
  }, [search, category, condition, sortBy])

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  const clearFilters = () => {
    setSearch('')
    setCategory('all')
    setCondition('ALL')
    setSortBy('newest')
    setCurrentPage(1)
  }

  return (
    <div className="bg-light-bg min-h-screen">
      <div className="container-custom">
        <Breadcrumb items={[{ label: 'Products' }]} />

        <div className="pb-16">
          <SectionHeading
            title="All IT Products"
            subtitle="Browse our complete range of new, pre-owned, and refurbished IT products."
            centered={false}
          />

          {/* Search & Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                type="text"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
                placeholder="Search products by name, brand, or category..."
                className="input-base pl-10"
              />
            </div>
            <div className="flex gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-base w-auto"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name A-Z</option>
              </select>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden inline-flex items-center gap-2 px-4 py-3 border border-border rounded-lg bg-white cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
            </div>
          </div>

          <div className="flex gap-8">
            {/* Sidebar filters */}
            <aside className={cn(
              'w-64 flex-shrink-0',
              showFilters ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto md:relative md:inset-auto md:z-auto md:bg-transparent md:p-0' : 'hidden md:block'
            )}>
              {showFilters && (
                <div className="flex items-center justify-between mb-4 md:hidden">
                  <h3 className="font-heading font-semibold">Filters</h3>
                  <button onClick={() => setShowFilters(false)} className="p-2 cursor-pointer"><X className="w-5 h-5" /></button>
                </div>
              )}
              <div className="space-y-6">
                {/* Category filter */}
                <div className="bg-white rounded-xl border border-border p-4">
                  <h4 className="font-semibold text-sm mb-3">Category</h4>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="radio" name="category" checked={category === 'all'} onChange={() => { setCategory('all'); setCurrentPage(1) }} className="accent-secondary" />
                      All Categories
                    </label>
                    {demoCategories.filter(c => c.slug !== 'all').map(cat => (
                      <label key={cat.id} className="flex items-center gap-2 text-sm cursor-pointer">
                        <input type="radio" name="category" checked={category === cat.slug} onChange={() => { setCategory(cat.slug); setCurrentPage(1) }} className="accent-secondary" />
                        {cat.name}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Condition filter */}
                <div className="bg-white rounded-xl border border-border p-4">
                  <h4 className="font-semibold text-sm mb-3">Condition</h4>
                  <div className="space-y-2">
                    {[{ value: 'ALL', label: 'All' }, { value: 'NEW', label: 'New' }, { value: 'PRE_OWNED', label: 'Pre-Owned' }, { value: 'REFURBISHED', label: 'Refurbished' }].map(opt => (
                      <label key={opt.value} className="flex items-center gap-2 text-sm cursor-pointer">
                        <input type="radio" name="condition" checked={condition === opt.value} onChange={() => { setCondition(opt.value); setCurrentPage(1) }} className="accent-secondary" />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Clear */}
                <button onClick={clearFilters} className="w-full text-sm text-secondary font-medium hover:underline cursor-pointer">
                  Clear All Filters
                </button>
              </div>
            </aside>

            {/* Product grid */}
            <div className="flex-1">
              <p className="text-sm text-muted mb-4">{filteredProducts.length} products found</p>

              {paginatedProducts.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {paginatedProducts.map(product => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                  <div className="mt-10">
                    <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                  </div>
                </>
              ) : (
                <EmptyState
                  icon="search"
                  title="No products found"
                  description="Try adjusting your search or filter criteria."
                  actionLabel="Clear Filters"
                  onAction={clearFilters}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

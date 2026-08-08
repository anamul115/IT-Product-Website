export type ProductCondition = 'NEW' | 'PRE_OWNED' | 'REFURBISHED'

export interface ProductSpecification {
  label: string
  value: string
}

export interface Product {
  id: string
  name: string
  slug: string
  category: string
  categorySlug: string
  brand: string
  model: string
  shortDescription: string
  description: string
  price: number
  salePrice?: number
  condition: ProductCondition
  stock: number
  warranty: string
  image: string
  images?: string[]
  specifications: ProductSpecification[]
  featured: boolean
  availability: 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK'
  tags?: string[]
  createdAt?: string
}

export interface ProductCategory {
  id: string
  name: string
  slug: string
  icon: string
  description?: string
  productCount: number
  image?: string
}

export interface ProductFilterState {
  search: string
  category: string
  brand: string
  condition: ProductCondition | 'ALL'
  priceRange: [number, number]
  availability: string
  warranty: string
  sortBy: 'price-asc' | 'price-desc' | 'name' | 'newest'
}

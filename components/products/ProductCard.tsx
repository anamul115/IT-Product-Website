import Link from 'next/link'
import { Product } from '@/types'
import { formatPrice, getDiscountPercentage, getProductWhatsAppUrl, getConditionLabel } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'
import { Eye, MessageCircle, ShieldCheck } from 'lucide-react'

interface ProductCardProps {
  product: Product
  basePath?: string
}

export function ProductCard({ product, basePath = '/products' }: ProductCardProps) {
  const conditionVariant = product.condition === 'NEW' ? 'new' : product.condition === 'PRE_OWNED' ? 'preowned' : 'refurbished'
  const hasDiscount = product.salePrice && product.salePrice < product.price
  const discount = hasDiscount ? getDiscountPercentage(product.price, product.salePrice!) : 0
  const stockColor = product.availability === 'IN_STOCK' ? 'text-accent' : product.availability === 'LOW_STOCK' ? 'text-preowned' : 'text-destructive'
  const stockLabel = product.availability === 'IN_STOCK' ? 'In Stock' : product.availability === 'LOW_STOCK' ? 'Low Stock' : 'Out of Stock'

  return (
    <div className="card-base overflow-hidden group">
      {/* Image */}
      <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-gray-300">
          <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        {/* Badges overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <Badge variant={conditionVariant}>{getConditionLabel(product.condition)}</Badge>
          {hasDiscount && (
            <Badge variant="danger">-{discount}%</Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category & Brand */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs text-muted">{product.category}</span>
          <span className="text-xs text-muted/40">•</span>
          <span className="text-xs text-secondary font-medium">{product.brand}</span>
        </div>

        {/* Name */}
        <Link href={`${basePath}/${product.slug}`}>
          <h3 className="font-semibold text-foreground text-sm leading-snug mb-2 line-clamp-2 group-hover:text-secondary transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Warranty & Stock */}
        <div className="flex items-center gap-3 mb-3 text-xs">
          {product.warranty && (
            <span className="flex items-center gap-1 text-muted">
              <ShieldCheck className="w-3.5 h-3.5 text-accent" />
              {product.warranty.split(' ').slice(0, 2).join(' ')}
            </span>
          )}
          <span className={`font-medium ${stockColor}`}>{stockLabel}</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          {hasDiscount ? (
            <>
              <span className="text-lg font-bold text-secondary">{formatPrice(product.salePrice!)}</span>
              <span className="text-sm text-muted line-through">{formatPrice(product.price)}</span>
            </>
          ) : (
            <span className="text-lg font-bold text-secondary">{formatPrice(product.price)}</span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            href={`${basePath}/${product.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-secondary text-white text-sm font-medium rounded-lg hover:bg-secondary-600 transition-colors"
          >
            <Eye className="w-4 h-4" />
            View Details
          </Link>
          <a
            href={getProductWhatsAppUrl(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-3 py-2.5 bg-accent text-white rounded-lg hover:bg-accent-600 transition-colors"
            aria-label="WhatsApp inquiry"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  )
}

import { demoProducts, getProductBySlug, getRelatedProducts } from '@/data/demo-products'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ProductCard } from '@/components/products/ProductCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { formatPrice, getDiscountPercentage, getConditionLabel, getProductWhatsAppUrl } from '@/lib/utils'
import { ShieldCheck, MessageCircle, FileText, Package, Truck } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { generatePageMetadata } from '@/lib/metadata'

export function generateStaticParams() {
  return demoProducts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return {}
  return generatePageMetadata({
    title: product.name,
    description: product.shortDescription,
    url: `/products/${slug}`,
    type: 'website',
  })
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  const relatedProducts = getRelatedProducts(product)
  const conditionVariant = product.condition === 'NEW' ? 'new' : product.condition === 'PRE_OWNED' ? 'preowned' : 'refurbished'
  const hasDiscount = product.salePrice && product.salePrice < product.price
  const discount = hasDiscount ? getDiscountPercentage(product.price, product.salePrice!) : 0
  const stockColor = product.availability === 'IN_STOCK' ? 'text-accent' : product.availability === 'LOW_STOCK' ? 'text-preowned' : 'text-destructive'
  const stockLabel = product.availability === 'IN_STOCK' ? 'In Stock' : product.availability === 'LOW_STOCK' ? 'Low Stock' : 'Out of Stock'

  return (
    <div className="bg-light-bg min-h-screen">
      <div className="container-custom">
        <Breadcrumb items={[{ label: 'Products', href: '/products' }, { label: product.name }]} />

        <div className="pb-16">
          {/* Product detail */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
            {/* Image */}
            <div className="bg-white rounded-2xl border border-border p-8 flex items-center justify-center aspect-square">
              <div className="text-gray-300">
                <svg className="w-32 h-32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant={conditionVariant}>{getConditionLabel(product.condition)}</Badge>
                <Badge variant="default">{product.category}</Badge>
                <Badge variant="info">{product.brand}</Badge>
              </div>

              <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-2">
                {product.name}
              </h1>
              <p className="text-muted mb-6">{product.shortDescription}</p>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                {hasDiscount ? (
                  <>
                    <span className="text-3xl font-bold text-secondary">{formatPrice(product.salePrice!)}</span>
                    <span className="text-xl text-muted line-through">{formatPrice(product.price)}</span>
                    <Badge variant="danger">-{discount}% OFF</Badge>
                  </>
                ) : (
                  <span className="text-3xl font-bold text-secondary">{formatPrice(product.price)}</span>
                )}
              </div>

              {/* Status */}
              <div className="flex flex-wrap items-center gap-4 mb-8 text-sm">
                <span className={`flex items-center gap-1.5 font-medium ${stockColor}`}>
                  <Package className="w-4 h-4" />
                  {stockLabel} ({product.stock} units)
                </span>
                {product.warranty && (
                  <span className="flex items-center gap-1.5 text-accent">
                    <ShieldCheck className="w-4 h-4" />
                    {product.warranty}
                  </span>
                )}
                <span className="flex items-center gap-1.5 text-muted">
                  <Truck className="w-4 h-4" />
                  Bangladesh Delivery
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 mb-8">
                <a href={getProductWhatsAppUrl(product.name)} target="_blank" rel="noopener noreferrer">
                  <Button variant="accent" size="lg">
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp Inquiry
                  </Button>
                </a>
                <Link href="/contact">
                  <Button variant="outline" size="lg">
                    <FileText className="w-5 h-5" />
                    Request Quote
                  </Button>
                </Link>
              </div>

              {/* Description */}
              <div className="border-t border-border pt-6">
                <h2 className="font-heading font-semibold text-lg mb-3">Description</h2>
                <p className="text-muted text-sm leading-relaxed">{product.description}</p>
              </div>
            </div>
          </div>

          {/* Specifications */}
          {product.specifications.length > 0 && (
            <div className="bg-white rounded-2xl border border-border p-6 md:p-8 mb-16">
              <h2 className="font-heading font-semibold text-xl mb-6">Specifications</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                {product.specifications.map((spec, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
                    <span className="text-sm text-muted">{spec.label}</span>
                    <span className="text-sm font-medium text-foreground">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related */}
          {relatedProducts.length > 0 && (
            <div>
              <SectionHeading title="Related Products" centered={false} />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

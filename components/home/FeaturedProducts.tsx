'use client'

import { getFeaturedProducts } from '@/data/demo-products'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProductCard } from '@/components/products/ProductCard'
import { motion } from 'framer-motion'

export function FeaturedProducts() {
  const products = getFeaturedProducts().filter(p => p.condition === 'NEW').slice(0, 4)

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeading
          title="Featured New Products"
          subtitle="Genuine IT products with manufacturer warranty, competitive prices, and Bangladesh-wide delivery."
          actionLabel="View All Products"
          actionHref="/products"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

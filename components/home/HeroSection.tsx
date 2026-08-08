'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ShoppingBag, Wrench, FileText } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative bg-hero-pattern text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.15) 1px, transparent 1px),
                           radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container-custom relative z-10">
        <div className="py-20 md:py-28 lg:py-36 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-sm font-medium mb-6 backdrop-blur-sm border border-white/10">
              🇧🇩 Trusted IT Partner in Bangladesh
            </span>
          </motion.div>

          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Buy New & Pre-Owned{' '}
            <span className="text-secondary-200">IT Products</span>{' '}
            in Bangladesh
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Professional IT Service, Upgrade, Software, CCTV, Networking & Server Solutions
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link href="/products" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-all duration-200 active:scale-[0.98]">
              <ShoppingBag className="w-5 h-5" />
              Shop Products
            </Link>
            <Link href="/service-booking" className="inline-flex items-center gap-2 px-7 py-3.5 bg-secondary text-white font-semibold rounded-lg hover:bg-secondary-600 transition-all duration-200 active:scale-[0.98]">
              <Wrench className="w-5 h-5" />
              Book IT Service
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-200 active:scale-[0.98]">
              <FileText className="w-5 h-5" />
              Request Quotation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}

'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Cpu, ArrowRight } from 'lucide-react'

export function CustomPcCTA() {
  return (
    <section className="section-padding bg-light-bg">
      <div className="container-custom">
        <motion.div
          className="relative overflow-hidden rounded-2xl bg-hero-pattern text-white p-8 md:p-12 lg:p-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-sm font-medium mb-6">
              <Cpu className="w-4 h-4" /> Custom PC Build Service
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold mb-4">
              Build Your Dream PC
            </h2>
            <p className="text-white/80 text-base md:text-lg mb-8 leading-relaxed">
              Gaming, content creation, AI workstation, or office — we build custom PCs tailored to your exact needs and budget. Expert component selection, professional assembly, and stress testing included.
            </p>
            <Link
              href="/custom-pc-build"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-all duration-200 active:scale-[0.98]"
            >
              Request Custom Build
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          {/* Decorative element */}
          <div className="absolute right-0 top-0 w-96 h-96 opacity-5">
            <Cpu className="w-full h-full" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

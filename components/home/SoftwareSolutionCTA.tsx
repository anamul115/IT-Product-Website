'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Code, ArrowRight } from 'lucide-react'

export function SoftwareSolutionCTA() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          className="grid md:grid-cols-2 gap-8 items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              <Code className="w-4 h-4" /> Software Solutions
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
              Custom Software for Your Business
            </h2>
            <p className="text-muted text-base leading-relaxed mb-6">
              ERP systems, inventory management, mobile apps, websites, and business automation — tailored to Bangladeshi businesses. Modern technology, competitive pricing.
            </p>
            <ul className="space-y-3 mb-8">
              {['ERP & Inventory Software', 'Website & Web App Development', 'Mobile App (iOS & Android)', 'Business Automation Solutions'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                  <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/software-solutions"
              className="inline-flex items-center gap-2 btn-primary"
            >
              Explore Solutions
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-secondary/5 to-accent/5 border border-border flex items-center justify-center">
              <Code className="w-24 h-24 text-secondary/20" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import { getFeaturedServices } from '@/data/demo-services'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ServiceCard } from '@/components/services/ServiceCard'
import { motion } from 'framer-motion'

export function ServiceSection() {
  const services = getFeaturedServices().slice(0, 6)

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeading
          title="Professional IT Services"
          subtitle="From laptop repair to enterprise solutions — expert IT services for individuals and businesses across Bangladesh."
          actionLabel="View All Services"
          actionHref="/services"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

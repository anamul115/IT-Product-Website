'use client'

import { trustBadges } from '@/data/navigation'
import { ShieldCheck, CheckCircle, Award, Users, Truck, Building2 } from 'lucide-react'
import { motion } from 'framer-motion'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck, CheckCircle, Award, Users, Truck, Building2,
}

export function TrustBadges() {
  return (
    <section className="py-10 md:py-14 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {trustBadges.map((badge, index) => {
            const Icon = iconMap[badge.icon] || ShieldCheck
            return (
              <motion.div
                key={badge.id}
                className="flex flex-col items-center text-center group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
              >
                <div className="w-14 h-14 rounded-xl bg-secondary/5 flex items-center justify-center mb-3 group-hover:bg-secondary/10 transition-colors duration-200">
                  <Icon className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">{badge.title}</h3>
                <p className="text-xs text-muted">{badge.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Camera, Network, ArrowRight } from 'lucide-react'

export function CctvNetworkingCTA() {
  return (
    <section className="section-padding bg-light-bg">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            className="card-base p-8 md:p-10"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-14 h-14 rounded-xl bg-secondary/5 flex items-center justify-center mb-5">
              <Camera className="w-7 h-7 text-secondary" />
            </div>
            <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-3">
              CCTV & Security Solutions
            </h3>
            <p className="text-muted mb-6 leading-relaxed">
              Professional CCTV installation for homes, offices, and businesses. Free site survey, HD/4K cameras, remote monitoring, and annual maintenance.
            </p>
            <Link href="/cctv-networking" className="inline-flex items-center gap-2 text-secondary font-semibold hover:gap-3 transition-all duration-200">
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            className="card-base p-8 md:p-10"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-14 h-14 rounded-xl bg-accent/5 flex items-center justify-center mb-5">
              <Network className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-3">
              Networking Solutions
            </h3>
            <p className="text-muted mb-6 leading-relaxed">
              Enterprise-grade networking — structured cabling, Wi-Fi, switches, routers, firewalls, and VPN. Scalable design for growing businesses.
            </p>
            <Link href="/cctv-networking" className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all duration-200">
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

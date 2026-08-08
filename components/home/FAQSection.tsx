'use client'

import { useState } from 'react'
import { faqs } from '@/data/faqs'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null)

  return (
    <section id="faq" className="section-padding bg-light-bg">
      <div className="container-custom">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Quick answers to common questions about our products, services, and policies."
        />

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq) => (
            <motion.div
              key={faq.id}
              className="bg-white rounded-xl border border-border overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="flex items-center justify-between w-full px-6 py-5 text-left cursor-pointer"
              >
                <span className="font-medium text-foreground pr-4">{faq.question}</span>
                <ChevronDown
                  className={cn(
                    'w-5 h-5 text-muted flex-shrink-0 transition-transform duration-200',
                    openId === faq.id && 'rotate-180'
                  )}
                />
              </button>
              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-sm text-muted leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { CITIES } from '@/lib/constants'
import { CheckCircle } from 'lucide-react'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      console.log('Contact form submitted')
      setLoading(false)
      setSubmitted(true)
    }, 1000)
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-accent" />
        </div>
        <h3 className="text-xl font-heading font-semibold mb-2">Message Sent!</h3>
        <p className="text-muted">We will get back to you within 24 hours.</p>
        <Button variant="outline" className="mt-6" onClick={() => setSubmitted(false)}>
          Send Another Message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Input label="Full Name" name="name" placeholder="Enter your full name" required />
        <Input label="Phone Number" name="phone" type="tel" placeholder="01XXXXXXXXX" required />
      </div>
      <Input label="Email Address" name="email" type="email" placeholder="your@email.com" required />
      <Select
        label="City / District"
        name="city"
        placeholder="Select your city"
        options={CITIES.map(c => ({ value: c, label: c }))}
        required
      />
      <Textarea label="Message" name="message" placeholder="How can we help you?" required />
      <Button type="submit" loading={loading} fullWidth size="lg">
        Send Message
      </Button>
    </form>
  )
}

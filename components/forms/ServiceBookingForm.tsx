'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { CITIES } from '@/lib/constants'
import { demoServices } from '@/data/demo-services'
import { CheckCircle } from 'lucide-react'

export function ServiceBookingForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      console.log('Service booking submitted')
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
        <h3 className="text-xl font-heading font-semibold mb-2">Booking Request Received!</h3>
        <p className="text-muted">Our team will contact you within 2 hours to confirm your booking.</p>
        <Button variant="outline" className="mt-6" onClick={() => setSubmitted(false)}>
          Book Another Service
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
        label="Select Service"
        name="service"
        placeholder="Choose a service"
        options={demoServices.map(s => ({ value: s.slug, label: s.name }))}
        required
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Input label="Preferred Date" name="preferredDate" type="date" required />
        <Select
          label="City / District"
          name="city"
          placeholder="Select your city"
          options={CITIES.map(c => ({ value: c, label: c }))}
          required
        />
      </div>
      <Input label="Address" name="address" placeholder="Your address for pickup/delivery" />
      <Textarea label="Describe Your Issue / Requirement" name="message" placeholder="Tell us about the problem or service you need..." required />
      <Button type="submit" loading={loading} fullWidth size="lg">
        Submit Booking Request
      </Button>
    </form>
  )
}

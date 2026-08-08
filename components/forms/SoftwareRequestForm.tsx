'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { CITIES, BUDGET_RANGES, BUSINESS_TYPES } from '@/lib/constants'
import { CheckCircle } from 'lucide-react'

export function SoftwareRequestForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      console.log('Software request submitted')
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
        <h3 className="text-xl font-heading font-semibold mb-2">Request Received!</h3>
        <p className="text-muted">Our software team will reach out within 48 hours to discuss your requirements.</p>
        <Button variant="outline" className="mt-6" onClick={() => setSubmitted(false)}>
          Submit Another Request
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Input label="Full Name" name="name" placeholder="Your name" required />
        <Input label="Phone Number" name="phone" type="tel" placeholder="01XXXXXXXXX" required />
      </div>
      <Input label="Email Address" name="email" type="email" placeholder="your@email.com" required />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Select
          label="Business Type"
          name="businessType"
          placeholder="Select your industry"
          options={BUSINESS_TYPES.map(b => ({ value: b, label: b }))}
          required
        />
        <Select
          label="Budget Range"
          name="budgetRange"
          placeholder="Select budget"
          options={BUDGET_RANGES.map(b => ({ value: b, label: b }))}
        />
      </div>
      <Select
        label="City / District"
        name="city"
        placeholder="Select your city"
        options={CITIES.map(c => ({ value: c, label: c }))}
        required
      />
      <Textarea
        label="Project Requirements"
        name="requirements"
        placeholder="Describe the software you need, features, workflows..."
        required
      />
      <Textarea label="Additional Message" name="message" placeholder="Any other details..." />
      <Button type="submit" loading={loading} fullWidth size="lg">
        Request Software Quotation
      </Button>
    </form>
  )
}

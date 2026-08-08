'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { CITIES, BUDGET_RANGES, USAGE_TYPES } from '@/lib/constants'
import { CheckCircle } from 'lucide-react'

export function CustomPcRequestForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      console.log('Custom PC request submitted')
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
        <p className="text-muted">Our PC build specialist will contact you within 24 hours with a custom quotation.</p>
        <Button variant="outline" className="mt-6" onClick={() => setSubmitted(false)}>
          Submit Another Request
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Select
          label="Usage Type"
          name="usageType"
          placeholder="What will this PC be used for?"
          options={USAGE_TYPES.map(u => ({ value: u, label: u }))}
          required
        />
        <Select
          label="Budget Range"
          name="budget"
          placeholder="Select your budget"
          options={BUDGET_RANGES.map(b => ({ value: b, label: b }))}
          required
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
        label="Preferred Specifications / Requirements"
        name="preferredSpecs"
        placeholder="E.g., I want RTX 4060, 32GB RAM, white theme build..."
        helperText="Share any specific component or brand preferences"
      />
      <Textarea label="Additional Message" name="message" placeholder="Any other details or questions..." />
      <Button type="submit" loading={loading} fullWidth size="lg">
        Request Custom PC Quotation
      </Button>
    </form>
  )
}

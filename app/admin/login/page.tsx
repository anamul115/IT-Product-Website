'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Lock, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function AdminLoginPage() {
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate — redirect after delay
    setTimeout(() => {
      setLoading(false)
      window.location.href = '/admin/dashboard'
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-light-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-12 h-12 bg-hero-pattern rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">T</span>
            </div>
          </Link>
          <h1 className="text-2xl font-heading font-bold text-foreground mb-2">Admin Login</h1>
          <p className="text-sm text-muted">Sign in to manage your TechBD dashboard</p>
        </div>

        <div className="bg-white rounded-2xl border border-border p-6 md:p-8 shadow-card">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="Email Address" name="email" type="email" placeholder="admin@techbd.com.bd" required />
            <Input label="Password" name="password" type="password" placeholder="Enter your password" required />
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded accent-secondary" />
                <span className="text-muted">Remember me</span>
              </label>
              <button type="button" className="text-secondary hover:underline cursor-pointer">Forgot password?</button>
            </div>
            <Button type="submit" loading={loading} fullWidth size="lg">
              <Lock className="w-4 h-4" />
              Sign In
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        </div>

        <p className="text-center text-xs text-muted mt-6">
          <Link href="/" className="text-secondary hover:underline">← Back to Website</Link>
        </p>
      </div>
    </div>
  )
}

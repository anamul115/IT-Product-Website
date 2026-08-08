import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { generatePageMetadata } from '@/lib/metadata'
import { COMPANY, CONTACT_INFO } from '@/lib/constants'
import { Award, Users, Target, History, ShieldCheck, CheckCircle } from 'lucide-react'

export const metadata = generatePageMetadata({ title: 'About Us', description: 'Learn about TechBD — your trusted IT partner in Bangladesh for products, services, and solutions.', url: '/about' })

export default function AboutPage() {
  const stats = [
    { value: '5+', label: 'Years Experience' },
    { value: '2,000+', label: 'Happy Customers' },
    { value: '500+', label: 'Projects Completed' },
    { value: '50+', label: 'Team Members' },
  ]

  const values = [
    { icon: ShieldCheck, title: 'Quality Assurance', desc: 'Every product tested, every service delivered with precision.' },
    { icon: Users, title: 'Customer First', desc: 'Your success is our priority. We listen, understand, and deliver.' },
    { icon: Target, title: 'Innovation', desc: 'Staying ahead with the latest technology and best practices.' },
    { icon: Award, title: 'Trust & Integrity', desc: 'Transparent pricing, honest advice, and genuine products.' },
  ]

  return (
    <div className="bg-light-bg min-h-screen">
      <div className="container-custom">
        <Breadcrumb items={[{ label: 'About Us' }]} />
        <div className="pb-16">
          {/* Hero */}
          <div className="bg-hero-pattern text-white rounded-2xl p-8 md:p-12 lg:p-16 mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">About {COMPANY.name}</h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed">{COMPANY.description}</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map(s => (
              <div key={s.label} className="card-base p-6 text-center">
                <p className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-1">{s.value}</p>
                <p className="text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Story */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <History className="w-5 h-5 text-secondary" />
                <h2 className="text-2xl font-heading font-bold text-foreground">Our Story</h2>
              </div>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>TechBD started with a simple mission: to make quality IT products and services accessible and affordable for everyone in Bangladesh.</p>
                <p>We noticed a gap in the market — businesses and individuals often had to choose between affordable but unreliable options or premium but overpriced solutions. We decided to bridge that gap.</p>
                <p>Today, we serve thousands of customers across Bangladesh, from university students buying their first laptop to large corporations setting up their entire IT infrastructure. Our team of certified technicians and engineers ensures every product is genuine and every service is delivered with expertise.</p>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-accent" />
                <h2 className="text-2xl font-heading font-bold text-foreground">Our Mission</h2>
              </div>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>To be Bangladesh&apos;s most trusted IT solutions provider by offering genuine products, expert services, and innovative software solutions at fair prices.</p>
                <p>We believe technology should empower, not complicate. That&apos;s why we focus on understanding your needs first, then recommending the right solution — whether it&apos;s a budget-friendly pre-owned laptop for a student or an enterprise ERP system for a manufacturing company.</p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="mb-16">
            <h2 className="text-2xl font-heading font-bold text-foreground mb-8 text-center">Our Values</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="card-base p-6 text-center">
                  <div className="w-14 h-14 rounded-xl bg-secondary/5 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-2">{title}</h3>
                  <p className="text-sm text-muted">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Warranty & Returns */}
          <div id="warranty" className="bg-white rounded-2xl border border-border p-6 md:p-8 mb-8">
            <h2 className="text-xl font-heading font-bold text-foreground mb-4">Warranty Policy</h2>
            <ul className="space-y-3">
              {['New products come with manufacturer warranty as specified.', 'Pre-owned products include 3-6 months TechBD warranty.', 'Warranty covers hardware defects and malfunctions.', 'Physical damage, water damage, and misuse are not covered.', 'Warranty claims are processed within 3-5 business days.'].map(item => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted"><CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />{item}</li>
              ))}
            </ul>
          </div>

          <div id="returns" className="bg-white rounded-2xl border border-border p-6 md:p-8">
            <h2 className="text-xl font-heading font-bold text-foreground mb-4">Return & Exchange Policy</h2>
            <ul className="space-y-3">
              {['New products: 7-day exchange if unused and in original packaging.', 'Pre-owned products: 3-day exchange if defect found.', 'Refunds processed within 7-10 business days.', 'Custom-order and built-to-order products are non-returnable.', 'Contact support with your order details to initiate a return.'].map(item => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted"><CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

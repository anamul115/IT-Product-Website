import { demoServices, getServiceBySlug, getRelatedServices } from '@/data/demo-services'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { Button } from '@/components/ui/Button'
import { ServiceCard } from '@/components/services/ServiceCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { formatPrice, getServiceWhatsAppUrl } from '@/lib/utils'
import { MessageCircle, Clock, CheckCircle, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { generatePageMetadata } from '@/lib/metadata'

export function generateStaticParams() {
  return demoServices.map(s => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return {}
  return generatePageMetadata({ title: service.name, description: service.shortDescription, url: `/services/${slug}` })
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()
  const related = getRelatedServices(service)

  return (
    <div className="bg-light-bg min-h-screen">
      <div className="container-custom">
        <Breadcrumb items={[{ label: 'Services', href: '/services' }, { label: service.name }]} />
        <div className="pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
            {/* Main content */}
            <div className="lg:col-span-2">
              <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">{service.name}</h1>
              <p className="text-muted leading-relaxed mb-8">{service.description}</p>

              {/* Benefits */}
              <div className="bg-white rounded-2xl border border-border p-6 mb-8">
                <h2 className="font-heading font-semibold text-lg mb-4">Benefits</h2>
                <ul className="space-y-3">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Process */}
              <div className="bg-white rounded-2xl border border-border p-6">
                <h2 className="font-heading font-semibold text-lg mb-6">Our Process</h2>
                <div className="space-y-6">
                  {service.process.map((step) => (
                    <div key={step.step} className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                        <span className="font-bold text-secondary text-sm">{step.step}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
                        <p className="text-sm text-muted">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="bg-white rounded-2xl border border-border p-6">
                  <div className="mb-6">
                    {service.startingPrice ? (
                      <div>
                        <span className="text-sm text-muted">Starting from</span>
                        <p className="text-3xl font-bold text-secondary">{formatPrice(service.startingPrice)}</p>
                      </div>
                    ) : (
                      <p className="text-xl font-bold text-secondary">Request a Quote</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted mb-6">
                    <Clock className="w-4 h-4" />
                    Estimated: {service.estimatedTime}
                  </div>
                  <div className="space-y-3">
                    <Link href="/service-booking">
                      <Button fullWidth size="lg">
                        <ArrowRight className="w-5 h-5" />
                        Book This Service
                      </Button>
                    </Link>
                    <a href={getServiceWhatsAppUrl(service.name)} target="_blank" rel="noopener noreferrer">
                      <Button variant="accent" fullWidth size="lg">
                        <MessageCircle className="w-5 h-5" />
                        WhatsApp Us
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div>
              <SectionHeading title="Related Services" centered={false} />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map(s => <ServiceCard key={s.id} service={s} />)}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

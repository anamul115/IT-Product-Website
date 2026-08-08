import Link from 'next/link'
import { Service } from '@/types'
import { formatPrice, getServiceWhatsAppUrl } from '@/lib/utils'
import { MessageCircle, Clock, ArrowRight, Laptop, Monitor, Camera, Cpu, Printer, Server, Network, Code, Shield, BarChart3, Smartphone, Package, Globe, Settings, Brain, Wrench } from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Apple: Laptop, Laptop, Monitor, Camera, Cpu, Printer, Server, Network,
  Code, Shield, BarChart3, Smartphone, Package, Globe, Workflow: Settings, Settings, Brain, Wrench,
}

interface ServiceCardProps {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Wrench

  return (
    <div className="card-base p-6 flex flex-col h-full">
      <div className="w-12 h-12 rounded-xl bg-secondary/5 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-secondary" />
      </div>

      <Link href={`/services/${service.slug}`}>
        <h3 className="font-heading font-semibold text-foreground text-lg mb-2 hover:text-secondary transition-colors">
          {service.name}
        </h3>
      </Link>

      <p className="text-sm text-muted leading-relaxed mb-4 flex-1">
        {service.shortDescription}
      </p>

      <div className="flex items-center gap-3 mb-5 text-xs text-muted">
        {service.startingPrice ? (
          <span className="font-semibold text-secondary text-sm">From {formatPrice(service.startingPrice)}</span>
        ) : (
          <span className="font-semibold text-secondary text-sm">Request Quote</span>
        )}
        <span className="text-muted/40">•</span>
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          {service.estimatedTime}
        </span>
      </div>

      <div className="flex gap-2">
        <Link
          href={`/services/${service.slug}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-secondary text-white text-sm font-medium rounded-lg hover:bg-secondary-600 transition-colors"
        >
          Book Service
          <ArrowRight className="w-4 h-4" />
        </Link>
        <a
          href={getServiceWhatsAppUrl(service.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-3 py-2.5 bg-accent text-white rounded-lg hover:bg-accent-600 transition-colors"
          aria-label="WhatsApp inquiry"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
      </div>
    </div>
  )
}

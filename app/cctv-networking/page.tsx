import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { Button } from '@/components/ui/Button'
import { generatePageMetadata } from '@/lib/metadata'
import { Camera, Network, Shield, Wifi, Monitor, Server, CheckCircle, ArrowRight, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import { getWhatsAppUrl } from '@/lib/utils'

export const metadata = generatePageMetadata({ title: 'CCTV & Networking', description: 'Professional CCTV installation, networking solutions, Wi-Fi setup, and security systems.', url: '/cctv-networking' })

export default function CctvNetworkingPage() {
  return (
    <div className="bg-light-bg min-h-screen">
      <div className="container-custom">
        <Breadcrumb items={[{ label: 'CCTV & Networking' }]} />
        <div className="pb-16">
          {/* Hero */}
          <div className="bg-hero-pattern text-white rounded-2xl p-8 md:p-12 mb-12">
            <h1 className="text-3xl md:text-4xl font-heading font-bold mb-4">CCTV & Networking Solutions</h1>
            <p className="text-white/80 max-w-2xl leading-relaxed mb-8">Complete security and networking infrastructure for homes, offices, factories, and enterprises. Professional installation with ongoing support.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/service-booking"><Button variant="accent" size="lg"><ArrowRight className="w-5 h-5" />Book Free Survey</Button></Link>
              <a href={getWhatsAppUrl('I need CCTV/networking solution')} target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="lg" className="text-white border-white/30 border-2 hover:bg-white/10"><MessageCircle className="w-5 h-5" />WhatsApp Us</Button>
              </a>
            </div>
          </div>

          {/* CCTV */}
          <div className="mb-12">
            <h2 className="text-2xl font-heading font-bold text-foreground mb-6 flex items-center gap-3"><Camera className="w-7 h-7 text-secondary" />CCTV Security Solutions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Home Security', desc: '2-8 camera packages for residential', icon: Shield },
                { title: 'Office Security', desc: '8-32 camera solutions for offices', icon: Monitor },
                { title: 'Factory / Enterprise', desc: '32-100+ camera industrial CCTV', icon: Server },
              ].map(({ title, desc, icon: Icon }) => (
                <div key={title} className="card-base p-6">
                  <Icon className="w-8 h-8 text-secondary mb-4" />
                  <h3 className="font-heading font-semibold mb-2">{title}</h3>
                  <p className="text-sm text-muted mb-4">{desc}</p>
                  <ul className="space-y-1.5">
                    {['Free site survey', 'HD/4K cameras', 'Remote monitoring', 'Night vision'].map(f => (
                      <li key={f} className="flex items-center gap-2 text-xs text-muted"><CheckCircle className="w-3.5 h-3.5 text-accent" />{f}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Networking */}
          <div>
            <h2 className="text-2xl font-heading font-bold text-foreground mb-6 flex items-center gap-3"><Network className="w-7 h-7 text-accent" />Networking Solutions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Structured Cabling', desc: 'Cat6/Cat6A certified cabling', icon: Network },
                { title: 'Wi-Fi Solutions', desc: 'Enterprise access points & mesh', icon: Wifi },
                { title: 'Firewall & VPN', desc: 'Network security infrastructure', icon: Shield },
              ].map(({ title, desc, icon: Icon }) => (
                <div key={title} className="card-base p-6">
                  <Icon className="w-8 h-8 text-accent mb-4" />
                  <h3 className="font-heading font-semibold mb-2">{title}</h3>
                  <p className="text-sm text-muted">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

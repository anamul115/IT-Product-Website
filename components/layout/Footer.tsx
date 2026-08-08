import Link from 'next/link'
import { COMPANY, CONTACT_INFO } from '@/lib/constants'
import { footerNavigation } from '@/data/navigation'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

function SocialIcon({ type }: { type: string }) {
  const paths: Record<string, string> = {
    facebook: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z',
    linkedin: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z',
    youtube: 'M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.43zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z',
    instagram: 'M16 4H8a4 4 0 00-4 4v8a4 4 0 004 4h8a4 4 0 004-4V8a4 4 0 00-4-4zm-4 11a3 3 0 110-6 3 3 0 010 6zm3.5-7.5a1 1 0 110-2 1 1 0 010 2z',
  }
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[type] || ''} />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      {/* Main footer */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Company info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <div>
                <span className="font-heading font-bold text-lg leading-tight block">TechBD</span>
                <span className="text-xs text-white/60 leading-tight block">IT Solutions</span>
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-sm">
              {COMPANY.description}
            </p>
            <div className="space-y-3 text-sm text-white/70">
              <a href={`tel:${CONTACT_INFO.phones[0]}`} className="flex items-center gap-2.5 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-secondary" /> {CONTACT_INFO.phones[0]}
              </a>
              <a href={`mailto:${CONTACT_INFO.emails[0]}`} className="flex items-center gap-2.5 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-secondary" /> {CONTACT_INFO.emails[0]}
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                <span>{COMPANY.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-secondary" />
                <span>{CONTACT_INFO.hours}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-base mb-4">Company</h3>
            <ul className="space-y-2.5">
              {footerNavigation.company.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-white/70 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-heading font-semibold text-base mb-4">Products</h3>
            <ul className="space-y-2.5">
              {footerNavigation.products.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-white/70 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-base mb-4">Services</h3>
            <ul className="space-y-2.5">
              {footerNavigation.services.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-white/70 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[
              { type: 'facebook', href: COMPANY.socialLinks.facebook },
              { type: 'linkedin', href: COMPANY.socialLinks.linkedin },
              { type: 'youtube', href: COMPANY.socialLinks.youtube },
              { type: 'instagram', href: COMPANY.socialLinks.instagram },
            ].map(social => (
              <a key={social.type} href={social.href} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" aria-label={social.type}>
                <SocialIcon type={social.type} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

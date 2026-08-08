import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { ContactForm } from '@/components/forms/ContactForm'
import { generatePageMetadata } from '@/lib/metadata'
import { COMPANY, CONTACT_INFO } from '@/lib/constants'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/utils'

export const metadata = generatePageMetadata({ title: 'Contact Us', description: 'Get in touch with TechBD for product inquiries, service requests, and quotations.', url: '/contact' })

export default function ContactPage() {
  return (
    <div className="bg-light-bg min-h-screen">
      <div className="container-custom">
        <Breadcrumb items={[{ label: 'Contact Us' }]} />
        <div className="pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Contact info */}
            <div>
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Contact Us</h1>
              <p className="text-muted leading-relaxed mb-8">Have questions about a product, service, or need a quotation? We are here to help.</p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/5 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">Phone</h3>
                    {CONTACT_INFO.phones.map(p => (
                      <a key={p} href={`tel:${p}`} className="block text-sm text-muted hover:text-secondary transition-colors">{p}</a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/5 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">Email</h3>
                    {CONTACT_INFO.emails.map(e => (
                      <a key={e} href={`mailto:${e}`} className="block text-sm text-muted hover:text-secondary transition-colors">{e}</a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/5 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">Address</h3>
                    <p className="text-sm text-muted">{COMPANY.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/5 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">Business Hours</h3>
                    <p className="text-sm text-muted">{CONTACT_INFO.hours}</p>
                  </div>
                </div>
              </div>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-medium rounded-lg hover:bg-accent-600 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-border p-6 md:p-8">
                <h2 className="font-heading font-semibold text-xl mb-6">Send Us a Message</h2>
                <ContactForm />
              </div>

              {/* Map placeholder */}
              <div className="mt-6 bg-white rounded-2xl border border-border p-4">
                <div className="aspect-[16/7] bg-gray-100 rounded-xl flex items-center justify-center text-muted text-sm">
                  <MapPin className="w-5 h-5 mr-2" />
                  Google Maps will be embedded here — {COMPANY.address}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

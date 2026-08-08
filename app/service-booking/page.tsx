import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { ServiceBookingForm } from '@/components/forms/ServiceBookingForm'
import { generatePageMetadata } from '@/lib/metadata'
import { CalendarCheck, Phone, Clock, MapPin } from 'lucide-react'
import { CONTACT_INFO } from '@/lib/constants'

export const metadata = generatePageMetadata({ title: 'Book IT Service', description: 'Book professional IT services — laptop repair, CCTV installation, networking, software development, and more.', url: '/service-booking' })

export default function ServiceBookingPage() {
  return (
    <div className="bg-light-bg min-h-screen">
      <div className="container-custom">
        <Breadcrumb items={[{ label: 'Service Booking' }]} />
        <div className="pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Book an IT Service</h1>
              <p className="text-muted mb-8">Fill out the form below and our team will contact you within 2 hours to confirm your booking.</p>
              <div className="bg-white rounded-2xl border border-border p-6 md:p-8">
                <ServiceBookingForm />
              </div>
            </div>
            <div>
              <div className="sticky top-24 space-y-6">
                <div className="bg-white rounded-2xl border border-border p-6">
                  <h3 className="font-heading font-semibold mb-4 flex items-center gap-2"><CalendarCheck className="w-5 h-5 text-secondary" />Booking Info</h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3"><Clock className="w-4 h-4 text-muted mt-0.5" /><div><p className="font-medium">Response Time</p><p className="text-muted">Within 2 hours</p></div></div>
                    <div className="flex items-start gap-3"><Phone className="w-4 h-4 text-muted mt-0.5" /><div><p className="font-medium">Call Us</p><p className="text-muted">{CONTACT_INFO.phones[0]}</p></div></div>
                    <div className="flex items-start gap-3"><MapPin className="w-4 h-4 text-muted mt-0.5" /><div><p className="font-medium">Service Area</p><p className="text-muted">Dhaka (on-site) / All Bangladesh (remote)</p></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

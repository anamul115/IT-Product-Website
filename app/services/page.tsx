import { demoServices } from '@/data/demo-services'
import { ServiceCard } from '@/components/services/ServiceCard'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { generatePageMetadata } from '@/lib/metadata'

export const metadata = generatePageMetadata({
  title: 'IT Services',
  description: 'Professional IT services — laptop repair, custom PC build, CCTV installation, networking, software development, and more.',
  url: '/services',
})

export default function ServicesPage() {
  return (
    <div className="bg-light-bg min-h-screen">
      <div className="container-custom">
        <Breadcrumb items={[{ label: 'Services' }]} />
        <div className="pb-16">
          <SectionHeading
            title="Our IT Services"
            subtitle="Expert IT services for individuals and businesses across Bangladesh. From hardware repair to enterprise software solutions."
            centered={false}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {demoServices.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { SoftwareRequestForm } from '@/components/forms/SoftwareRequestForm'
import { generatePageMetadata } from '@/lib/metadata'
import { Code, BarChart3, Smartphone, Package, Globe, Settings, CheckCircle } from 'lucide-react'

export const metadata = generatePageMetadata({ title: 'Software Solutions', description: 'Custom software development — ERP, inventory, mobile apps, websites, and business automation.', url: '/software-solutions' })

export default function SoftwareSolutionsPage() {
  const solutions = [
    { icon: BarChart3, title: 'ERP Software', desc: 'Complete enterprise resource planning' },
    { icon: Package, title: 'Inventory Management', desc: 'Stock tracking with barcode/POS' },
    { icon: Smartphone, title: 'Mobile Apps', desc: 'iOS & Android applications' },
    { icon: Globe, title: 'Web Development', desc: 'Modern responsive websites' },
    { icon: Settings, title: 'Business Automation', desc: 'Automate repetitive processes' },
    { icon: Code, title: 'Custom Software', desc: 'Bespoke solutions for unique needs' },
  ]

  return (
    <div className="bg-light-bg min-h-screen">
      <div className="container-custom">
        <Breadcrumb items={[{ label: 'Software Solutions' }]} />
        <div className="pb-16">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Software Solutions</h1>
          <p className="text-muted leading-relaxed mb-10 max-w-2xl">Custom software development tailored to Bangladeshi businesses. ERP, inventory, mobile apps, websites, and business automation.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {solutions.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card-base p-6">
                <div className="w-12 h-12 rounded-xl bg-secondary/5 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted">{desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-2xl border border-border p-6 md:p-8 max-w-2xl mx-auto">
            <h2 className="font-heading font-semibold text-xl mb-6 text-center">Request Software Quotation</h2>
            <SoftwareRequestForm />
          </div>
        </div>
      </div>
    </div>
  )
}

import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { CustomPcRequestForm } from '@/components/forms/CustomPcRequestForm'
import { generatePageMetadata } from '@/lib/metadata'
import { Cpu, Monitor, Gamepad2, Brain, Building2, CheckCircle } from 'lucide-react'

export const metadata = generatePageMetadata({ title: 'Custom PC Build', description: 'Get a custom-built PC tailored to your needs — gaming, workstation, AI, or office.', url: '/custom-pc-build' })

export default function CustomPcBuildPage() {
  const useCases = [
    { icon: Gamepad2, title: 'Gaming PC', desc: 'High-FPS gaming builds with latest GPUs' },
    { icon: Monitor, title: 'Content Creation', desc: 'Video editing, 3D rendering workstations' },
    { icon: Brain, title: 'AI / ML Workstation', desc: 'Multi-GPU deep learning machines' },
    { icon: Building2, title: 'Office / Business', desc: 'Reliable, efficient office desktops' },
    { icon: Cpu, title: 'Server Build', desc: 'Enterprise-grade server configurations' },
  ]

  return (
    <div className="bg-light-bg min-h-screen">
      <div className="container-custom">
        <Breadcrumb items={[{ label: 'Custom PC Build' }]} />
        <div className="pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Build Your Custom PC</h1>
              <p className="text-muted leading-relaxed mb-8">Tell us your requirements and budget. Our experts will select the best components, build your dream PC, stress-test it, and deliver it ready to use.</p>
              <div className="space-y-4 mb-8">
                {useCases.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4 bg-white rounded-xl border border-border p-4">
                    <div className="w-10 h-10 rounded-lg bg-secondary/5 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">{title}</h3>
                      <p className="text-xs text-muted">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-accent/5 rounded-xl p-6 border border-accent/20">
                <h3 className="font-heading font-semibold mb-3">What&apos;s Included</h3>
                <ul className="space-y-2">
                  {['Expert component selection advice', 'Professional assembly & cable management', 'OS installation & driver setup', 'Stress testing & benchmarking', 'Post-build warranty & support'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-accent" />{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-border p-6 md:p-8">
              <h2 className="font-heading font-semibold text-xl mb-6">Request Custom Build</h2>
              <CustomPcRequestForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

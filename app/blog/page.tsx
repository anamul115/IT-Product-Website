import { demoBlogs } from '@/data/demo-blogs'
import { BlogCard } from '@/components/blog/BlogCard'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { generatePageMetadata } from '@/lib/metadata'

export const metadata = generatePageMetadata({ title: 'Blog', description: 'IT tips, buying guides, and tech insights from TechBD.', url: '/blog' })

export default function BlogPage() {
  return (
    <div className="bg-light-bg min-h-screen">
      <div className="container-custom">
        <Breadcrumb items={[{ label: 'Blog' }]} />
        <div className="pb-16">
          <SectionHeading title="TechBD Blog" subtitle="IT tips, buying guides, and industry insights to help you make better tech decisions." centered={false} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {demoBlogs.map(post => <BlogCard key={post.id} post={post} />)}
          </div>
        </div>
      </div>
    </div>
  )
}

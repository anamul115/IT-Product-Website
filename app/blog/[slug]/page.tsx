import { demoBlogs, getBlogBySlug } from '@/data/demo-blogs'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { Badge } from '@/components/ui/Badge'
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { generatePageMetadata } from '@/lib/metadata'

export function generateStaticParams() {
  return demoBlogs.map(b => ({ slug: b.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogBySlug(slug)
  if (!post) return {}
  return generatePageMetadata({ title: post.title, description: post.excerpt, url: `/blog/${slug}`, type: 'article' })
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogBySlug(slug)
  if (!post) notFound()

  return (
    <div className="bg-light-bg min-h-screen">
      <div className="container-custom">
        <Breadcrumb items={[{ label: 'Blog', href: '/blog' }, { label: post.title }]} />
        <div className="pb-16">
          <div className="max-w-3xl mx-auto">
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-secondary mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>
            <Badge variant="info" size="md" className="mb-4">{post.category}</Badge>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted mb-8">
              <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{post.author}</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{new Date(post.publishedAt).toLocaleDateString('en-BD', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{post.readTime}</span>
            </div>
            {/* Image placeholder */}
            <div className="aspect-video bg-gray-100 rounded-2xl mb-10 flex items-center justify-center text-gray-300">
              <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>
            {/* Content */}
            <div className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:text-foreground prose-p:text-muted prose-a:text-secondary prose-strong:text-foreground">
              {post.content.split('\n\n').map((paragraph, i) => {
                if (paragraph.startsWith('## ')) return <h2 key={i} className="text-xl font-heading font-bold text-foreground mt-8 mb-4">{paragraph.replace('## ', '')}</h2>
                if (paragraph.startsWith('**')) return <p key={i} className="text-foreground font-medium mb-4">{paragraph.replace(/\*\*/g, '')}</p>
                if (paragraph.includes('|')) return <div key={i} className="overflow-x-auto mb-6"><pre className="text-sm text-muted bg-gray-50 p-4 rounded-lg">{paragraph}</pre></div>
                return <p key={i} className="text-muted leading-relaxed mb-4">{paragraph}</p>
              })}
            </div>
            {/* Tags */}
            <div className="mt-10 pt-6 border-t border-border flex flex-wrap gap-2">
              {post.tags.map(tag => <Badge key={tag} variant="default" size="md">{tag}</Badge>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

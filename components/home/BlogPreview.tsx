'use client'

import { getRecentBlogs } from '@/data/demo-blogs'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { BlogCard } from '@/components/blog/BlogCard'
import { motion } from 'framer-motion'

export function BlogPreview() {
  const blogs = getRecentBlogs(3)

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeading
          title="Latest from Our Blog"
          subtitle="IT tips, buying guides, and industry insights."
          actionLabel="View All Posts"
          actionHref="/blog"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <BlogCard post={blog} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  author: string
  authorImage?: string
  category: string
  image: string
  publishedAt: string
  readTime: string
  tags: string[]
  featured: boolean
}

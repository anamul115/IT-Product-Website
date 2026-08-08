import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-7xl md:text-9xl font-heading font-bold text-secondary/20 mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3">Page Not Found</h2>
        <p className="text-muted mb-8 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved. Let us get you back on track.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="inline-flex items-center gap-2 btn-primary">
            <Home className="w-5 h-5" />
            Go to Home
          </Link>
          <Link href="/products" className="inline-flex items-center gap-2 btn-outline">
            <ArrowLeft className="w-5 h-5" />
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  )
}

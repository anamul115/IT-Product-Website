import { Metadata } from 'next'
import { META } from './constants'

interface PageMetadataOptions {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: 'website' | 'article'
  noIndex?: boolean
}

export function generatePageMetadata({
  title,
  description,
  image,
  url,
  type = 'website',
  noIndex = false,
}: PageMetadataOptions = {}): Metadata {
  const fullTitle = title ? `${title} | ${META.siteName}` : META.defaultTitle
  const desc = description || META.defaultDescription
  const img = image || META.defaultImage
  const pageUrl = url ? `${META.siteUrl}${url}` : META.siteUrl

  return {
    title: fullTitle,
    description: desc,
    ...(noIndex && { robots: { index: false, follow: false } }),
    openGraph: {
      title: fullTitle,
      description: desc,
      url: pageUrl,
      siteName: META.siteName,
      images: [{ url: img, width: 1200, height: 630, alt: fullTitle }],
      locale: META.locale,
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
      images: [img],
      creator: META.twitterHandle,
    },
    alternates: {
      canonical: pageUrl,
    },
  }
}

import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { CURRENCY, WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from './constants'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return `${CURRENCY.symbol}${price.toLocaleString('en-BD')}`
}

export function formatPriceRange(min: number, max: number): string {
  return `${formatPrice(min)} - ${formatPrice(max)}`
}

export function getWhatsAppUrl(message?: string): string {
  const msg = encodeURIComponent(message || WHATSAPP_MESSAGE)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`
}

export function getProductWhatsAppUrl(productName: string): string {
  const msg = encodeURIComponent(`Hi TechBD! I'm interested in: ${productName}. Please share details and availability.`)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`
}

export function getServiceWhatsAppUrl(serviceName: string): string {
  const msg = encodeURIComponent(`Hi TechBD! I want to inquire about: ${serviceName}. Please share details.`)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trimEnd() + '...'
}

export function getDiscountPercentage(price: number, salePrice: number): number {
  return Math.round(((price - salePrice) / price) * 100)
}

export function getConditionLabel(condition: string): string {
  switch (condition) {
    case 'NEW': return 'New'
    case 'PRE_OWNED': return 'Pre-Owned'
    case 'REFURBISHED': return 'Refurbished'
    default: return condition
  }
}

export function getStockLabel(availability: string): string {
  switch (availability) {
    case 'IN_STOCK': return 'In Stock'
    case 'LOW_STOCK': return 'Low Stock'
    case 'OUT_OF_STOCK': return 'Out of Stock'
    default: return availability
  }
}

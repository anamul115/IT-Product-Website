export type { Product, ProductCondition, ProductCategory, ProductSpecification, ProductFilterState } from './product'
export type { Service, ServiceProcess, ServiceCategory } from './service'
export type { BlogPost } from './blog'

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
  icon?: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  content: string
  avatar: string
  rating: number
}

export interface FAQ {
  id: string
  question: string
  answer: string
  category?: string
}

export interface TrustBadge {
  id: string
  icon: string
  title: string
  description: string
}

export interface ContactFormData {
  name: string
  phone: string
  email: string
  city: string
  message: string
}

export interface ServiceBookingFormData {
  name: string
  phone: string
  email: string
  service: string
  preferredDate: string
  city: string
  address: string
  message: string
}

export interface CustomPcFormData {
  name: string
  phone: string
  email: string
  budget: string
  usageType: string
  preferredSpecs: string
  city: string
  message: string
}

export interface SoftwareRequestFormData {
  name: string
  phone: string
  email: string
  businessType: string
  requirements: string
  budgetRange: string
  city: string
  message: string
}

export interface OrderFormData {
  name: string
  phone: string
  email: string
  productId: string
  quantity: number
  city: string
  address: string
  message: string
}

export interface DashboardStat {
  label: string
  value: number | string
  icon: string
  change?: string
  changeType?: 'up' | 'down' | 'neutral'
}

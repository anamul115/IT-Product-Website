export interface ServiceProcess {
  step: number
  title: string
  description: string
}

export interface Service {
  id: string
  name: string
  slug: string
  category: string
  icon: string
  shortDescription: string
  description: string
  benefits: string[]
  process: ServiceProcess[]
  startingPrice: number | null
  estimatedTime: string
  image: string
  featured: boolean
  tags?: string[]
}

export interface ServiceCategory {
  id: string
  name: string
  slug: string
  icon: string
  description: string
  serviceCount: number
}

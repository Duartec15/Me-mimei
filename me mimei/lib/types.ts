export interface Product {
  id: string
  title: string
  price: number
  originalPrice?: number
  image: string
  link: string
  category: Category
  platform: Platform
  badge?: 'bestseller' | 'secret' | 'trending' | 'limited'
  createdAt: Date
}

export type Category = 'moda' | 'beleza' | 'eletronicos' | 'casa' | 'acessorios'

export type Platform = 'shopee' | 'magalu' | 'mercadolivre' | 'natura' | 'shein'

export interface CategoryInfo {
  id: Category
  name: string
  icon: string
  count: number
}

export interface DailyOffer extends Product {
  endsAt: Date
  stock: number
}

export interface AffiliateLink {
  id: string
  title: string
  image: string
  link: string
  category: Category
  platform: Platform
  price: number
  originalPrice?: number
  badge?: Product['badge']
  active: boolean
  clicks: number
  createdAt: Date
}

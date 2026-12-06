export type CurrencyCode = 'USD' | 'AFN' | 'IRT'
export type Lang = 'en' | 'fa' | 'ps'
export type CategoryId =
  | 'fashion'
  | 'beauty'
  | 'home'
  | 'rugs'
  | 'baby'
  | 'electronics'
  | 'accessories'
  | 'dryFruits'
  | 'nuts'

export type Tag = 'best' | 'new' | 'trending' | 'recommended' | 'deal'
export type ProductStatus = 'approved' | 'pending' | 'rejected'

export interface ColorOption {
  name: string
  hex: string
  nameFa?: string
  namePs?: string
}

export interface Product {
  id: string
  slug: string
  name: string
  nameFa: string
  namePs: string
  blurb: string
  blurbFa: string
  blurbPs: string
  description: string
  descriptionFa: string
  descriptionPs: string
  priceUSD: number
  compareAtUSD?: number
  images: string[]
  category: CategoryId
  sellerId: string
  rating: number
  reviews: number
  tags: Tag[]
  sizes?: string[]
  colors?: ColorOption[]
  stock: number
  status: ProductStatus
  createdAt: string
  /** Present when the product comes from the live WooCommerce store. */
  wcId?: number
  wcType?: string
  wcVariations?: { id: number; attributes: { name: string; value: string }[] }[]
}

export interface Seller {
  id: string
  slug: string
  name: string
  nameFa: string
  namePs: string
  city: string
  cityFa: string
  cityPs: string
  tagline: string
  taglineFa: string
  taglinePs: string
  cover: string
  logo: string
  rating: number
  since: number
  verified: boolean
  commission: number
}

export interface CartLine {
  id: string
  productId: string
  qty: number
  size?: string
  color?: string
}

export type OrderStatus = 'processing' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderItem {
  productId: string
  name: string
  priceUSD: number
  qty: number
  image: string
  size?: string
  color?: string
}

export interface Order {
  id: string
  code: string
  items: OrderItem[]
  totalUSD: number
  currency: CurrencyCode
  placedAt: string
  status: OrderStatus
  city: string
  address: string
  payment: string
}

export interface User {
  name: string
  email: string
  since: string
}

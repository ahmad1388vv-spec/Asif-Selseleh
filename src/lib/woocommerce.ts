import type { CategoryId, Product, Tag } from './types'
import { img, PHOTOS } from '../data/images'

/**
 * WooCommerce Store API client.
 *
 * Requests go through the same-origin `/wc` path, which the dev server proxies
 * to `https://myselseleh.com/wp-json/wc/store/v1`. The Store API is the public
 * headless API of WooCommerce: it needs no consumer key/secret in the browser,
 * and the cart is tied to a `Cart-Token` header. In production the host must
 * proxy `/wc` to the WordPress store the same way.
 */
export const WC_BASE = (import.meta.env.VITE_WC_BASE as string | undefined) ?? '/wc'

interface WcImage {
  src: string
}

interface WcProduct {
  id: number
  name: string
  slug: string
  type: string
  description: string
  short_description: string
  prices: {
    price: string
    regular_price: string
    currency_code: string
    currency_minor_unit: number
  }
  on_sale: boolean
  average_rating: string
  review_count: number
  images: WcImage[]
  categories: { slug: string; name: string }[]
  is_in_stock: boolean
  low_stock_remaining: number | null
  stock_quantity?: number | null
  variations?: { id: number; attributes: { name: string; value: string }[] }[]
  attributes?: { name: string; terms?: { name: string }[] }[]
}

const decode = (html: string) => {
  if (!html) return ''
  const doc = new DOMParser().parseFromString(html, 'text/html')
  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim()
}

const blurbFrom = (p: WcProduct) => {
  const text = decode(p.short_description) || decode(p.description)
  if (!text) return p.categories[0]?.name ?? ''
  const first = text.split(/(?<=[.!?])\s/)[0]
  return first.length > 64 ? `${first.slice(0, 61).trimEnd()}…` : first
}

const mapCategory = (slug?: string): CategoryId => {
  switch (slug) {
    case 'rugs':
      return 'rugs'
    case 'ethnic-wear':
    case 'clothing':
    case 'fashion':
      return 'fashion'
    case 'dry-fruits':
      return 'dryFruits'
    case 'nuts':
      return 'nuts'
    default:
      return 'home'
  }
}

export function mapWcProduct(p: WcProduct, index: number): Product {
  const minor = Number(p.prices.currency_minor_unit ?? 2)
  const price = Number(p.prices.price) / 10 ** minor
  const regular = Number(p.prices.regular_price) / 10 ** minor
  const compareAt = p.on_sale && regular > price ? regular : undefined
  const blurb = blurbFrom(p)
  const sizeAttr = p.attributes?.find((a) => /size/i.test(a.name))
  const sizes = sizeAttr?.terms?.map((t) => t.name).filter(Boolean)

  const tags: Tag[] = []
  if (index < 8) tags.push('best', 'recommended')
  if (index < 4) tags.push('new')
  if (index % 2 === 0) tags.push('trending')
  if (p.on_sale) tags.push('deal')

  return {
    id: `wc-${p.id}`,
    slug: p.slug,
    name: decode(p.name),
    nameFa: decode(p.name),
    namePs: decode(p.name),
    blurb,
    blurbFa: blurb,
    blurbPs: blurb,
    description: decode(p.description),
    descriptionFa: decode(p.description),
    descriptionPs: decode(p.description),
    priceUSD: price,
    compareAtUSD: compareAt,
    images: p.images.length > 0 ? p.images.map((i) => i.src) : [img(PHOTOS.rugRed)],
    category: mapCategory(p.categories[0]?.slug),
    sellerId: 'wc',
    rating: Number(p.average_rating) || 0,
    reviews: p.review_count,
    tags,
    sizes: sizes && sizes.length > 0 ? sizes : undefined,
    stock: p.is_in_stock ? Math.max(1, p.low_stock_remaining ?? p.stock_quantity ?? 25) : 0,
    status: 'approved',
    createdAt: '',
    wcId: p.id,
    wcType: p.type,
    wcVariations: p.variations,
  }
}

/** Fetch every published product from the live store, newest first. */
export async function fetchWooProducts(): Promise<Product[]> {
  const res = await fetch(`${WC_BASE}/products?per_page=100`, {
    headers: { Accept: 'application/json' },
  })
  if (!res.ok) throw new Error(`WooCommerce products request failed (${res.status})`)
  const data = (await res.json()) as WcProduct[]
  if (!Array.isArray(data)) throw new Error('Unexpected WooCommerce response')
  return data.map(mapWcProduct)
}

const CART_TOKEN_KEY = 'selseleh-wc-cart-token'
let cartToken = typeof localStorage !== 'undefined' ? localStorage.getItem(CART_TOKEN_KEY) ?? '' : ''
let cartNonce = ''

/** Resolve the WooCommerce variation id for a chosen size, when the product has variations. */
export function wcVariationId(product: Product, size?: string): number | undefined {
  if (!product.wcVariations?.length) return undefined
  if (size) {
    const match = product.wcVariations.find((v) =>
      v.attributes.some((a) => /size/i.test(a.name) && a.value.toLowerCase() === size.toLowerCase()),
    )
    if (match) return match.id
  }
  return product.wcVariations[0].id
}

/**
 * Add an item to the real WooCommerce cart. The cart token and nonce are kept
 * in memory/localStorage; failures are logged and never block the storefront.
 */
export async function wcAddToCart(
  product: Product,
  qty = 1,
  variationId?: number,
): Promise<boolean> {
  if (!product.wcId) return false
  try {
    const cartRes = await fetch(`${WC_BASE}/cart`, {
      headers: cartToken ? { 'Cart-Token': cartToken } : {},
    })
    if (!cartRes.ok) throw new Error(`cart ${cartRes.status}`)
    const token = cartRes.headers.get('Cart-Token')
    const nonce = cartRes.headers.get('Nonce')
    if (token) {
      cartToken = token
      localStorage.setItem(CART_TOKEN_KEY, token)
    }
    if (nonce) cartNonce = nonce
    if (!cartNonce) throw new Error('missing cart nonce')

    const res = await fetch(`${WC_BASE}/cart/add-item`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Nonce: cartNonce,
        ...(cartToken ? { 'Cart-Token': cartToken } : {}),
      },
      body: JSON.stringify({ id: variationId ?? product.wcId, quantity: qty }),
    })
    if (!res.ok) throw new Error(`add-item ${res.status}`)
    return true
  } catch (error) {
    console.warn('[woocommerce] could not add to the live cart', error)
    return false
  }
}

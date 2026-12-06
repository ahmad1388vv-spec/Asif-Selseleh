import { useMemo } from 'react'
import { useAppStore, useApprovedProducts } from '../store/useStore'

export const FREE_SHIPPING_USD = 120
export const STANDARD_SHIPPING_USD = 12
export const EXPRESS_SHIPPING_USD = 28

export function useCartDetails() {
  const cart = useAppStore((s) => s.cart)
  const products = useApprovedProducts()

  return useMemo(() => {
    const lines = cart
      .map((line) => ({ ...line, product: products.find((p) => p.id === line.productId) }))
      .filter((l): l is typeof l & { product: NonNullable<typeof l.product> } => Boolean(l.product))
    const subtotal = lines.reduce((sum, l) => sum + l.product.priceUSD * l.qty, 0)
    const count = lines.reduce((sum, l) => sum + l.qty, 0)
    return { lines, subtotal, count }
  }, [cart, products])
}

export function shippingFor(subtotal: number, express = false) {
  if (express) return EXPRESS_SHIPPING_USD
  return subtotal >= FREE_SHIPPING_USD || subtotal === 0 ? 0 : STANDARD_SHIPPING_USD
}

export const PROMO_CODES: Record<string, number> = { SELS10: 0.1, SILKROAD: 0.15 }

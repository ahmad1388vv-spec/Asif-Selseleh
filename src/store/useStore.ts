import { useMemo } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartLine, CurrencyCode, Lang, Order, Product, ProductStatus, User } from '../lib/types'
import { translate } from '../lib/i18n'
import { PRODUCTS } from '../data/products'
import { fetchWooProducts } from '../lib/woocommerce'

interface PlaceOrderInput {
  items: Order['items']
  totalUSD: number
  city: string
  address: string
  payment: string
}

interface AppState {
  lang: Lang
  currency: CurrencyCode
  cart: CartLine[]
  wishlist: string[]
  user: User | null
  orders: Order[]
  submissions: Product[]
  overrides: Record<string, ProductStatus>
  prices: Record<string, number>
  credits: number
  /** Live catalogue from the WooCommerce Store API (never persisted). */
  wcProducts: Product[]
  wcStatus: 'idle' | 'loading' | 'ready' | 'error'
  loadWooProducts: () => Promise<void>

  setLang: (lang: Lang) => void
  setCurrency: (currency: CurrencyCode) => void
  addToCart: (productId: string, qty?: number, size?: string, color?: string) => void
  setQty: (lineId: string, qty: number) => void
  removeLine: (lineId: string) => void
  clearCart: () => void
  toggleWishlist: (productId: string) => void
  signIn: (name: string, email: string) => void
  signOut: () => void
  placeOrder: (input: PlaceOrderInput) => Order
  submitProduct: (product: Product) => void
  setProductStatus: (id: string, status: ProductStatus) => void
  setProductPrice: (id: string, usd: number) => void
}

const uid = () => Math.random().toString(36).slice(2, 9)

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      lang: 'en',
      currency: 'USD',
      cart: [],
      wishlist: [],
      user: null,
      orders: [],
      submissions: [],
      overrides: {},
      prices: {},
      credits: 0,
      wcProducts: [],
      wcStatus: 'idle',

      loadWooProducts: async () => {
        if (get().wcStatus === 'loading' || get().wcStatus === 'ready') return
        set({ wcStatus: 'loading' })
        try {
          const products = await fetchWooProducts()
          set({ wcProducts: products, wcStatus: products.length > 0 ? 'ready' : 'error' })
        } catch (error) {
          console.warn('[woocommerce] live catalogue unavailable, using local catalogue', error)
          set({ wcStatus: 'error' })
        }
      },

      setLang: (lang) => set({ lang }),
      setCurrency: (currency) => set({ currency }),

      addToCart: (productId, qty = 1, size, color) =>
        set((state) => {
          const existing = state.cart.find(
            (l) => l.productId === productId && l.size === size && l.color === color,
          )
          if (existing) {
            return {
              cart: state.cart.map((l) =>
                l.id === existing.id ? { ...l, qty: Math.min(l.qty + qty, 99) } : l,
              ),
            }
          }
          return { cart: [...state.cart, { id: uid(), productId, qty, size, color }] }
        }),

      setQty: (lineId, qty) =>
        set((state) => ({
          cart: state.cart
            .map((l) => (l.id === lineId ? { ...l, qty: Math.max(0, Math.min(qty, 99)) } : l))
            .filter((l) => l.qty > 0),
        })),

      removeLine: (lineId) => set((state) => ({ cart: state.cart.filter((l) => l.id !== lineId) })),
      clearCart: () => set({ cart: [] }),

      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),

      signIn: (name, email) =>
        set({ user: { name, email, since: String(new Date().getFullYear()) } }),
      signOut: () => set({ user: null }),

      placeOrder: ({ items, totalUSD, city, address, payment }) => {
        const n = 2400 + get().orders.length + 81
        const order: Order = {
          id: uid(),
          code: `SLS-${n}-AF`,
          items,
          totalUSD,
          currency: get().currency,
          placedAt: new Date().toISOString(),
          status: 'processing',
          city,
          address,
          payment,
        }
        set((state) => ({
          orders: [order, ...state.orders],
          cart: [],
          credits: state.credits + Math.round(totalUSD * 0.02),
        }))
        return order
      },

      submitProduct: (product) => set((state) => ({ submissions: [product, ...state.submissions] })),
      setProductStatus: (id, status) =>
        set((state) => ({ overrides: { ...state.overrides, [id]: status } })),
      setProductPrice: (id, usd) => set((state) => ({ prices: { ...state.prices, [id]: usd } })),
    }),
    {
      name: 'selseleh-store-v1',
      version: 1,
      partialize: (state) => ({
        lang: state.lang,
        currency: state.currency,
        cart: state.cart,
        wishlist: state.wishlist,
        user: state.user,
        orders: state.orders,
        submissions: state.submissions,
        overrides: state.overrides,
        prices: state.prices,
        credits: state.credits,
      }),
    },
  ),
)

/** UI-only state (never persisted). */
interface UIState {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  fold: number
  foldDir: 'ltr' | 'rtl'
  triggerFold: (dir: 'ltr' | 'rtl') => void
  toast: { id: number; message: string } | null
  pushToast: (message: string) => void
}

export const useUI = create<UIState>((set) => ({
  sidebarOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  fold: 0,
  foldDir: 'ltr',
  triggerFold: (dir) => set((s) => ({ fold: s.fold + 1, foldDir: dir })),
  toast: null,
  pushToast: (message) => {
    const id = Date.now()
    set({ toast: { id, message } })
    window.setTimeout(() => {
      set((s) => (s.toast?.id === id ? { toast: null } : s))
    }, 2600)
  },
}))

export function useT() {
  const lang = useAppStore((s) => s.lang)
  return useMemo(
    () => (key: string, vars?: Record<string, string | number>) => translate(lang, key, vars),
    [lang],
  )
}

/** Seed catalogue merged with seller submissions, admin status overrides and price edits. */
export function useCatalog(): Product[] {
  const submissions = useAppStore((s) => s.submissions)
  const overrides = useAppStore((s) => s.overrides)
  const prices = useAppStore((s) => s.prices)
  const wcProducts = useAppStore((s) => s.wcProducts)
  return useMemo(() => {
    // The live WooCommerce catalogue wins whenever it is available; the seeded
    // catalogue is only a fallback while the store cannot be reached.
    const source = wcProducts.length > 0 ? wcProducts : PRODUCTS
    const base = source.map((p) => ({
      ...p,
      priceUSD: prices[p.id] ?? p.priceUSD,
      status: overrides[p.id] ?? p.status,
    }))
    return [...submissions.map((p) => ({ ...p, status: overrides[p.id] ?? p.status })), ...base]
  }, [submissions, overrides, prices, wcProducts])
}

export function useApprovedProducts(): Product[] {
  const catalog = useCatalog()
  return useMemo(() => catalog.filter((p) => p.status === 'approved'), [catalog])
}

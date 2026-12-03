import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  BadgeCheck,
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { clsx } from 'clsx'
import { useApprovedProducts, useAppStore, useT, useUI } from '../store/useStore'
import { productText, sellerText } from '../lib/i18n'
import { wcAddToCart, wcVariationId } from '../lib/woocommerce'
import { sellerById } from '../data/sellers'
import { REVIEW_POOL } from '../data/content'
import Price from '../components/ui/Price'
import Stars from '../components/ui/Stars'
import ProductCard from '../components/shop/ProductCard'
import SectionHeading from '../components/shop/SectionHeading'

export default function ProductDetail() {
  const { slug } = useParams()
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const wishlist = useAppStore((s) => s.wishlist)
  const toggleWishlist = useAppStore((s) => s.toggleWishlist)
  const addToCart = useAppStore((s) => s.addToCart)
  const pushToast = useUI((s) => s.pushToast)
  const wcStatus = useAppStore((s) => s.wcStatus)
  const products = useApprovedProducts()

  const product = products.find((p) => p.slug === slug)
  const [image, setImage] = useState(0)
  const [qty, setQty] = useState(1)
  const [size, setSize] = useState<string | undefined>(product?.sizes?.[0])
  const [color, setColor] = useState<string | undefined>(product?.colors?.[0]?.name)
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    setSize(product?.sizes?.[0])
    setColor(product?.colors?.[0]?.name)
    setImage(0)
  }, [product?.id])

  const related = useMemo(
    () =>
      products
        .filter((p) => p.id !== product?.id && (p.category === product?.category || p.sellerId === product?.sellerId))
        .slice(0, 4),
    [products, product],
  )

  if (!product) {
    // Wait for the live WooCommerce catalogue before treating a slug as missing.
    if (wcStatus === 'idle' || wcStatus === 'loading') {
      return (
        <div className="shell flex justify-center py-24" aria-busy="true">
          <span className="h-6 w-6 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
        </div>
      )
    }
    return <Navigate to="/products" replace />
  }

  const text = productText(product, lang)
  const seller = sellerById(product.sellerId)
  const sellerCopy = sellerText(seller, lang)
  const saved = wishlist.includes(product.id)
  const discount = product.compareAtUSD
    ? Math.round(((product.compareAtUSD - product.priceUSD) / product.compareAtUSD) * 100)
    : 0

  const add = () => {
    addToCart(product.id, qty, size, color)
    void wcAddToCart(product, qty, wcVariationId(product, size))
    pushToast(`${text.name} · ${t('misc.added')}`)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1800)
  }

  return (
    <div className="pb-8">
      {/* breadcrumb */}
      <div className="shell flex flex-wrap items-center gap-1.5 pt-6 text-[11.5px] text-ink-faint">
        <Link to="/" className="hover:text-ink">
          {t('nav.home')}
        </Link>
        <ChevronRight size={11} className="rtl:rotate-180" />
        <Link to={`/products?category=${product.category}`} className="hover:text-ink">
          {t(`cat.${product.category}`)}
        </Link>
        <ChevronRight size={11} className="rtl:rotate-180" />
        <span className="text-ink-muted">{text.name}</span>
      </div>

      <div className="shell mt-5 grid gap-8 lg:grid-cols-[1.02fr_1fr] lg:gap-14">
        {/* gallery */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative overflow-hidden rounded-[26px] bg-sand">
            <div className="aspect-[4/5] w-full sm:aspect-[5/5]">
              <img
                key={product.images[image]}
                src={product.images[image]}
                alt={text.name}
                className="h-full w-full object-cover"
              />
            </div>
            {discount > 0 && (
              <span className="absolute start-4 top-4 rounded-full bg-ink px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ivory">
                −{discount}%
              </span>
            )}
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label={t('common.wishlist')}
              aria-pressed={saved}
              className={clsx(
                'absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/60 backdrop-blur transition-colors',
                saved ? 'bg-ink text-gold' : 'bg-white/85 text-ink hover:bg-white',
              )}
            >
              <Heart size={16} className={saved ? 'fill-gold' : ''} />
            </button>
          </div>

          <div className="mt-3 flex gap-2.5">
            {product.images.map((src, i) => (
              <button
                key={src}
                onClick={() => setImage(i)}
                className={clsx(
                  'h-16 w-16 overflow-hidden rounded-xl border-2 transition-all sm:h-20 sm:w-20',
                  i === image ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100',
                )}
                aria-label={`Image ${i + 1}`}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* info */}
        <div>
          <Link
            to={`/sellers/${seller.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-3 py-1.5 text-[11px] font-medium text-ink transition-colors hover:border-gold"
          >
            <img src={seller.logo} alt="" className="h-5 w-5 rounded-full object-cover" />
            {sellerCopy.name}
            {seller.verified && <BadgeCheck size={12} className="text-gold-deep" />}
          </Link>

          <h1 className="h-serif mt-4 text-[34px] leading-[0.98] text-ink sm:text-[44px]">{text.name}</h1>
          <p className="mt-2 text-[13.5px] text-ink-muted">{text.blurb}</p>

          <div className="mt-3 flex items-center gap-3">
            <Stars rating={product.rating} count={product.reviews} size={13} />
            <span className="h-3 w-px bg-ink/10" />
            <span className="text-[11.5px] text-ink-faint">
              {t('product.shipFrom', { city: sellerCopy.city })}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-end gap-3">
            <Price usd={product.priceUSD} className="text-[28px] sm:text-[32px]" showCode />
            {product.compareAtUSD && (
              <Price usd={product.compareAtUSD} strike className="pb-1 text-[15px]" />
            )}
          </div>

          <p className="mt-5 max-w-xl text-[13.5px] leading-relaxed text-ink-muted">{text.description}</p>

          {product.sizes && (
            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
                {t('product.chooseSize')}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={clsx(
                      'h-10 min-w-[54px] rounded-full border px-4 text-[12px] font-medium transition-all',
                      size === s
                        ? 'border-ink bg-ink text-ivory'
                        : 'border-ink/15 bg-white text-ink hover:border-ink/40',
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.colors && (
            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
                {t('product.chooseColor')}
                <span className="ms-2 font-normal normal-case tracking-normal text-ink-muted">
                  {lang === 'fa'
                    ? product.colors.find((c) => c.name === color)?.nameFa
                    : lang === 'ps'
                      ? product.colors.find((c) => c.name === color)?.namePs
                      : color}
                </span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    aria-label={c.name}
                    aria-pressed={color === c.name}
                    className={clsx(
                      'flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all',
                      color === c.name ? 'border-ink' : 'border-transparent hover:border-ink/25',
                    )}
                  >
                    <span
                      className="h-6 w-6 rounded-full border border-black/10"
                      style={{ backgroundColor: c.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <div className="flex h-12 items-center rounded-full border border-ink/12 bg-white">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-12 w-11 items-center justify-center rounded-s-full text-ink hover:bg-sand"
              >
                <Minus size={14} />
              </button>
              <span className="tabular w-8 text-center text-[13px] font-semibold">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                aria-label="Increase quantity"
                className="flex h-12 w-11 items-center justify-center rounded-e-full text-ink hover:bg-sand"
              >
                <Plus size={14} />
              </button>
            </div>

            <button onClick={add} className={clsx('btn-ink h-12 flex-1 px-7 text-[13px] sm:flex-none')}>
              {justAdded ? (
                <>
                  <Check size={15} /> {t('product.addedToBag')}
                </>
              ) : (
                t('common.addToCart')
              )}
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              className={clsx(
                'flex h-12 w-12 items-center justify-center rounded-full border transition-colors',
                saved ? 'border-gold bg-gold/15 text-gold-deep' : 'border-ink/12 bg-white text-ink hover:border-ink/30',
              )}
              aria-label={t('common.wishlist')}
            >
              <Heart size={17} className={saved ? 'fill-gold-deep' : ''} />
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2 text-[11.5px] text-ink-muted">
            <span
              className={clsx(
                'h-1.5 w-1.5 rounded-full',
                product.stock > 10 ? 'bg-emerald-500' : 'bg-amber-500',
              )}
            />
            {product.stock > 10
              ? t('product.stockNote', { n: product.stock })
              : t('common.lowStock', { n: product.stock })}
          </div>

          <div className="mt-6 grid gap-2.5 rounded-2xl border border-line bg-white p-4 sm:grid-cols-3">
            {[
              { icon: Truck, label: t('product.shippingNote') },
              { icon: RotateCcw, label: t('product.returnsNote') },
              { icon: ShieldCheck, label: t('product.authenticNote') },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-start gap-2 text-[11px] leading-snug text-ink-muted">
                <Icon size={15} className="mt-0.5 shrink-0 text-gold-deep" strokeWidth={1.7} />
                {label}
              </div>
            ))}
          </div>

          {!product.wcId && (
            <Link
              to={`/sellers/${seller.slug}`}
              className="mt-3 flex items-center gap-3 rounded-2xl border border-line bg-white p-3 transition-colors hover:border-gold/50"
            >
              <img src={seller.logo} alt="" className="h-11 w-11 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink">
                  {sellerCopy.name}
                  {seller.verified && <BadgeCheck size={12} className="text-gold-deep" />}
                </p>
                <p className="truncate text-[11px] text-ink-muted">
                  {sellerCopy.tagline} · {t('product.sellerSince', { y: seller.since })}
                </p>
              </div>
              <ChevronRight size={15} className="text-ink-faint rtl:rotate-180" />
            </Link>
          )}
        </div>
      </div>

      {/* reviews */}
      <section className="shell mt-16 lg:mt-24">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-14">
          <div>
            <p className="eyebrow">{t('product.reviewsTitle')}</p>
            <div className="mt-3 flex items-end gap-3">
              <span className="font-display text-[52px] font-medium leading-none text-ink">
                {product.rating.toFixed(1)}
              </span>
              <div className="pb-1.5">
                <Stars rating={product.rating} size={13} />
                <p className="mt-1 text-[11px] text-ink-faint">
                  {t('product.basedOn', { n: product.reviews })}
                </p>
              </div>
            </div>
            <button className="btn-ghost mt-5 h-10 px-5 text-[12px]">{t('product.writeReview')}</button>
          </div>

          <ul className="divide-y divide-line">
            {REVIEW_POOL.slice(0, 3).map((r) => (
              <li key={r.name} className="py-5 first:pt-0">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sand text-[11px] font-semibold text-ink">
                      {r.name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold text-ink">{r.name}</p>
                      <p className="text-[10.5px] text-ink-faint">{r.date}</p>
                    </div>
                  </div>
                  <Stars rating={r.rating} size={11} />
                </div>
                <p className="mt-2.5 text-[12.5px] leading-relaxed text-ink-muted">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* related */}
      {related.length > 0 && (
        <section className="shell mt-16 lg:mt-24">
          <SectionHeading title={t('common.related')} viewAllTo={`/products?category=${product.category}`} />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

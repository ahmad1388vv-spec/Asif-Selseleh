import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Instagram, Mail, Send, Twitter } from 'lucide-react'
import Logo from '../brand/Logo'
import { useT } from '../../store/useStore'
import { CATEGORIES } from '../../data/categories'

export default function Footer() {
  const t = useT()
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  return (
    <footer className="mt-16 border-t border-line bg-sand/50 lg:mt-24">
      <div className="shell py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-24">
          <div>
            <p className="eyebrow">{t('footer.newsletter')}</p>
            <h2 className="h-serif mt-3 text-[34px] text-ink sm:text-[42px]">
              {t('footer.newsletter')}
            </h2>
            <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-ink-muted">
              {t('footer.newsletterSub')}
            </p>
            <form
              className="mt-6 flex max-w-md items-center gap-2 rounded-full border border-ink/12 bg-white/80 p-1.5 ps-5 transition-colors focus-within:border-gold"
              onSubmit={(e) => {
                e.preventDefault()
                if (email.trim()) setDone(true)
              }}
            >
              <Mail size={16} className="shrink-0 text-gold-deep" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-9 min-w-0 flex-1 bg-transparent text-[13px] text-ink placeholder:text-ink-faint focus:outline-none"
              />
              <button type="submit" className="btn-gold h-9 shrink-0 px-5 text-[12px]">
                {done ? t('common.saved') : t('footer.subscribe')}
              </button>
            </form>
            <div className="mt-6 flex items-center gap-2">
              {[Instagram, Twitter, Send].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink-muted transition-all duration-300 hover:border-gold hover:text-gold-deep"
                >
                  <Icon size={15} strokeWidth={1.8} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-faint">
                {t('footer.shop')}
              </p>
              <ul className="mt-4 space-y-2.5">
                {CATEGORIES.slice(0, 6).map((c) => (
                  <li key={c.id}>
                    <Link
                      to={c.id === 'offers' ? '/deals' : `/products?category=${c.id}`}
                      className="text-[12.5px] text-ink-muted transition-colors hover:text-ink"
                    >
                      {t(c.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-faint">
                {t('footer.help')}
              </p>
              <ul className="mt-4 space-y-2.5">
                {[
                  { to: '/order-tracking', label: t('nav.tracking') },
                  { to: '/orders', label: t('common.orders') },
                  { to: '/request-product', label: t('nav.request') },
                  { to: '/order-tracking', label: t('footer.shippingPolicy') },
                  { to: '/order-tracking', label: t('footer.returns') },
                ].map((l, i) => (
                  <li key={i}>
                    <Link to={l.to} className="text-[12.5px] text-ink-muted transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-faint">
                {t('footer.company')}
              </p>
              <ul className="mt-4 space-y-2.5">
                {[
                  { to: '/about', label: t('nav.about') },
                  { to: '/become-a-seller', label: t('nav.seller') },
                  { to: '/careers', label: t('nav.careers') },
                  { to: '/affiliate', label: t('affiliate.title') },
                  { to: '/blog', label: t('nav.blog') },
                ].map((l, i) => (
                  <li key={i}>
                    <Link to={l.to} className="text-[12.5px] text-ink-muted transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-line pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <Logo size="sm" />
            <span className="hidden text-[11px] text-ink-faint sm:block">{t('footer.tagline')}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-ink-faint">
            <span>{t('footer.rights', { y: 2026 })}</span>
            <Link to="/about" className="hover:text-ink">
              {t('footer.privacy')}
            </Link>
            <Link to="/about" className="hover:text-ink">
              {t('footer.terms')}
            </Link>
            <Link to="/about" className="inline-flex items-center gap-1 hover:text-ink">
              {t('footer.contact')} <ArrowUpRight size={11} />
            </Link>
          </div>
          <div className="flex items-center gap-1.5">
            {['VISA', 'MC', 'AMEX', 'COD'].map((p) => (
              <span
                key={p}
                className="rounded-md border border-ink/10 bg-white/70 px-2 py-1 text-[9px] font-semibold tracking-[0.1em] text-ink-muted"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

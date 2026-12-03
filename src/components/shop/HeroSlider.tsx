import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { clsx } from 'clsx'
import { img, PHOTOS } from '../../data/images'
import { useT } from '../../store/useStore'

const SLIDES = [
  {
    key: 'hero1',
    image: img(PHOTOS.rugRoom, 1800),
    to: '/products?category=rugs',
    word: 'Lineage',
    align: 'start',
  },
  {
    key: 'hero2',
    image: img(PHOTOS.rugRed, 1800),
    to: '/sellers/herat-weavers',
    word: 'Herat',
    align: 'start',
  },
  {
    key: 'hero3',
    image: img(PHOTOS.vanity, 1800),
    to: '/products?category=beauty',
    word: 'Nūr',
    align: 'end',
  },
]

export default function HeroSlider() {
  const t = useT()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const timer = useRef<number | null>(null)

  const go = useCallback((next: number) => {
    setIndex(((next % SLIDES.length) + SLIDES.length) % SLIDES.length)
  }, [])

  useEffect(() => {
    if (paused) return
    timer.current = window.setTimeout(() => go(index + 1), 6800)
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [index, paused, go])

  const slide = SLIDES[index]

  return (
    <section
      className="relative"
      aria-roledescription="carousel"
      aria-label="Featured collections"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="shell">
        <div className="relative overflow-hidden rounded-[26px] bg-sand sm:rounded-[32px]">
          <div className="relative h-[490px] sm:h-[560px] lg:h-[640px]">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={slide.key}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: 'linear' } }}
                className="absolute inset-0"
              >
                <img
                  src={slide.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-ink/5" />
            <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-ink/45 via-transparent to-transparent" />

            {/* oversized serif watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 start-4 select-none font-display text-[92px] leading-none text-ivory/15 sm:start-8 sm:text-[150px] lg:text-[190px]"
            >
              {slide.word}
            </span>

            <div
              className={clsx(
                'absolute inset-x-0 bottom-0 flex flex-col p-6 pb-16 sm:p-10 sm:pb-20 lg:p-14 lg:pb-24',
                slide.align === 'end' ? 'items-end text-end' : 'items-start text-start',
              )}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${slide.key}-copy`}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={clsx('max-w-xl', slide.align === 'end' && 'ms-auto')}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-ivory/10 px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-ivory backdrop-blur">
                    <span className="h-1 w-1 rounded-full bg-gold" />
                    {t(`home.${slide.key}.kicker`)}
                  </span>
                  <h1 className="h-serif mt-4 text-balance text-[40px] leading-[0.92] text-ivory sm:text-[58px] lg:text-[76px]">
                    {t(`home.${slide.key}.title`)}
                  </h1>
                  <p className="mt-4 max-w-md text-[13px] leading-relaxed text-ivory/80 sm:text-[14px]">
                    {t(`home.${slide.key}.sub`)}
                  </p>
                  <div className="mt-7 flex items-center gap-3">
                    <Link to={slide.to} className="btn-gold h-11 px-6 text-[12.5px]">
                      {t(`home.${slide.key}.cta`)}
                      <ArrowRight size={14} className="rtl:rotate-180" />
                    </Link>
                    <Link
                      to="/products"
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-ivory/25 px-5 text-[12.5px] font-medium text-ivory transition-colors hover:bg-ivory/10"
                    >
                      {t('common.viewAll')}
                      <ArrowUpRight size={13} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* controls */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 pb-4 sm:px-10 sm:pb-5 lg:px-14">
            <div className="flex items-center gap-2">
              {SLIDES.map((s, i) => (
                <button
                  key={s.key}
                  onClick={() => go(i)}
                  aria-label={`Slide ${i + 1}`}
                  aria-current={i === index}
                  className="group relative h-1 overflow-hidden rounded-full bg-ivory/25 transition-all duration-500"
                  style={{ width: i === index ? 44 : 18 }}
                >
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      initial={{ width: '0%' }}
                      animate={{ width: paused ? '35%' : '100%' }}
                      transition={{ duration: paused ? 0.3 : 6.8, ease: 'linear' }}
                      className="absolute inset-y-0 start-0 rounded-full bg-gold"
                    />
                  )}
                </button>
              ))}
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <button
                onClick={() => go(index - 1)}
                aria-label="Previous slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:bg-ivory/15"
              >
                <ChevronLeft size={15} className="rtl:rotate-180" />
              </button>
              <button
                onClick={() => go(index + 1)}
                aria-label="Next slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:bg-ivory/15"
              >
                <ChevronRight size={15} className="rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

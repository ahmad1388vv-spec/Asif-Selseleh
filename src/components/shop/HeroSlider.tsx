import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { clsx } from 'clsx'
import { img, PHOTOS } from '../../data/images'
import { useT } from '../../store/useStore'

const SLIDES = [
  { key: 'hero1', image: img(PHOTOS.rugRoom, 2000), to: '/products?category=rugs', align: 'start' },
  { key: 'hero2', image: img(PHOTOS.rugRed, 2000), to: '/sellers/herat-weavers', align: 'start' },
  { key: 'hero3', image: img(PHOTOS.shirtLine, 2000), to: '/products?category=fashion', align: 'end' },
  { key: 'hero4', image: img(PHOTOS.makeup, 2000), to: '/products?category=dryFruits', align: 'start' },
  { key: 'hero5', image: img(PHOTOS.jewelry, 2000), to: '/products?category=nuts', align: 'end' },
]

const AUTOPLAY_MS = 5000
const FADE_S = 0.5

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
    timer.current = window.setTimeout(() => go(index + 1), AUTOPLAY_MS)
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [index, paused, go])

  const slide = SLIDES[index]

  return (
    <section
      className="relative mx-5 mt-3 overflow-hidden rounded-[26px] bg-ink sm:mx-0 sm:mt-0 sm:rounded-none"
      aria-roledescription="carousel"
      aria-label="Featured collections"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        className="relative h-[330px] w-full sm:h-[460px] lg:h-[560px] xl:h-[620px]"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.08}
        onDragEnd={(_, info) => {
          if (info.offset.x < -50) go(index + 1)
          else if (info.offset.x > 50) go(index - 1)
        }}
      >
        {SLIDES.map((s, i) => (
          <motion.div
            key={s.key}
            initial={false}
            animate={{ opacity: i === index ? 1 : 0 }}
            transition={{ duration: FADE_S, ease: 'easeInOut' }}
            className={clsx('absolute inset-0', i === index ? 'z-[1]' : 'pointer-events-none z-0')}
            aria-hidden={i !== index}
          >
            <img
              src={s.image}
              alt=""
              draggable={false}
              className="h-full w-full select-none object-cover object-center"
            />
          </motion.div>
        ))}

        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-ink/80 via-ink/25 to-ink/5" />
        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-ink/50 via-transparent to-transparent rtl:bg-gradient-to-l" />

        <div
          className={clsx(
            'absolute inset-x-0 bottom-0 z-[3] flex flex-col px-5 pb-14 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24',
            slide.align === 'end' ? 'items-end text-end' : 'items-start text-start',
          )}
        >
          <motion.div
            key={`${slide.key}-copy`}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: FADE_S, ease: [0.22, 1, 0.36, 1] }}
            className={clsx('max-w-xl', slide.align === 'end' && 'ms-auto')}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-ivory/10 px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-ivory backdrop-blur">
              <span className="h-1 w-1 rounded-full bg-gold" />
              {t(`home.${slide.key}.kicker`)}
            </span>
            <h1 className="h-serif mt-3 text-balance text-[32px] leading-[0.96] text-ivory sm:mt-4 sm:text-[56px] sm:leading-[0.94] lg:text-[72px]">
              {t(`home.${slide.key}.title`)}
            </h1>
            <p className="mt-2.5 max-w-md text-[11.5px] leading-relaxed text-ivory/80 sm:mt-3 sm:text-[14px]">
              {t(`home.${slide.key}.sub`)}
            </p>
            <Link to={slide.to} className="btn-gold mt-4 h-10 px-5 text-[11.5px] sm:mt-6 sm:h-11 sm:px-6 sm:text-[12.5px]">
              {t(`home.${slide.key}.cta`)}
              <ArrowRight size={14} className="rtl:rotate-180" />
            </Link>
          </motion.div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-[4] flex items-center justify-center gap-2.5 px-5 pb-5 sm:justify-between sm:px-10 lg:px-16">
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

          <div className="flex items-center gap-2">
            {SLIDES.map((s, i) => (
              <button
                key={s.key}
                onClick={() => go(i)}
                aria-label={`Slide ${i + 1}`}
                aria-current={i === index}
                className={clsx(
                  'rounded-full transition-all duration-500',
                  i === index ? 'h-2 w-7 bg-gold' : 'h-2 w-2 bg-ivory/45 hover:bg-ivory/80',
                )}
              />
            ))}
          </div>

          <div className="hidden w-[82px] sm:block" aria-hidden="true" />
        </div>
      </motion.div>
    </section>
  )
}

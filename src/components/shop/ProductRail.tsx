import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Product } from '../../lib/types'
import ProductCard from './ProductCard'

export default function ProductRail({ products }: { products: Product[] }) {
  const ref = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 640), behavior: 'smooth' })
  }

  return (
    <div className="relative">
      <div
        ref={ref}
        className="rail gap-2.5 px-5 pb-2 sm:gap-5 sm:px-8 lg:px-12"
        style={{ scrollPaddingInline: '1.25rem' }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            className="w-[30vw] max-w-[124px] shrink-0 sm:w-[220px] sm:max-w-none lg:w-[248px]"
          >
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-y-0 end-0 hidden w-24 bg-gradient-to-l from-ivory to-transparent lg:block" />
      <div className="mt-4 hidden justify-end gap-2 px-12 lg:flex">
        <button
          onClick={() => scrollBy(-1)}
          aria-label="Scroll left"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/12 bg-white text-ink transition-colors hover:border-gold hover:text-gold-deep"
        >
          <ChevronLeft size={15} className="rtl:rotate-180" />
        </button>
        <button
          onClick={() => scrollBy(1)}
          aria-label="Scroll right"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/12 bg-white text-ink transition-colors hover:border-gold hover:text-gold-deep"
        >
          <ChevronRight size={15} className="rtl:rotate-180" />
        </button>
      </div>
    </div>
  )
}

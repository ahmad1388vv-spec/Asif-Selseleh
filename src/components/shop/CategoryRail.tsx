import { Link } from 'react-router-dom'
import { clsx } from 'clsx'
import { CATEGORIES } from '../../data/categories'
import { useT } from '../../store/useStore'

export default function CategoryRail({ active }: { active?: string }) {
  const t = useT()
  return (
    <div className="rail gap-4 px-5 pb-1 sm:gap-6 sm:px-8 lg:justify-center lg:gap-14 lg:overflow-visible lg:px-12">
      {CATEGORIES.map((cat) => {
        const isActive = active === cat.id
        return (
          <Link
            key={cat.id}
            to={`/products?category=${cat.id}`}
            className="group flex w-[76px] shrink-0 flex-col items-center gap-2.5 sm:w-[104px] lg:w-[124px]"
          >
            <span
              className={clsx(
                'relative flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-sand transition-all duration-500 ease-silk sm:h-[96px] sm:w-[96px] lg:h-[112px] lg:w-[112px]',
                isActive
                  ? 'ring-2 ring-gold ring-offset-2 ring-offset-ivory'
                  : 'ring-1 ring-ink/10 group-hover:ring-gold/70 group-hover:ring-offset-2 group-hover:ring-offset-ivory',
                'group-hover:-translate-y-1',
              )}
            >
              <img
                src={cat.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 rounded-full bg-gradient-to-t from-ink/15 to-transparent" />
            </span>
            <span
              className={clsx(
                'text-center text-[11px] font-medium leading-tight transition-colors sm:text-[12px]',
                isActive ? 'text-ink' : 'text-ink-muted group-hover:text-ink',
              )}
            >
              {t(cat.labelKey)}
            </span>
          </Link>
        )
      })}
    </div>
  )
}

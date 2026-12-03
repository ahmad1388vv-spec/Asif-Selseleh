import { Link } from 'react-router-dom'
import { clsx } from 'clsx'
import { CATEGORIES } from '../../data/categories'
import { useT } from '../../store/useStore'

export default function CategoryRail({ active }: { active?: string }) {
  const t = useT()
  return (
    <div className="rail gap-3 px-5 pb-1 sm:gap-5 sm:px-8 lg:justify-center lg:gap-8 lg:overflow-visible lg:px-12">
      {CATEGORIES.map((cat) => {
        const isActive = active === cat.id
        const isOffer = cat.id === 'offers'
        return (
          <Link
            key={cat.id}
            to={cat.id === 'offers' ? '/deals' : `/products?category=${cat.id}`}
            className="group flex w-[74px] shrink-0 flex-col items-center gap-2 sm:w-[92px]"
          >
            <span
              className={clsx(
                'relative flex h-[70px] w-[70px] items-center justify-center overflow-hidden rounded-full transition-all duration-500 ease-silk sm:h-[88px] sm:w-[88px]',
                isActive ? 'ring-2 ring-gold ring-offset-2 ring-offset-ivory' : 'ring-1 ring-ink/8',
                'group-hover:-translate-y-1 group-hover:ring-gold/70 group-hover:ring-offset-2 group-hover:ring-offset-ivory',
              )}
            >
              <img
                src={cat.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 rounded-full bg-gradient-to-t from-ink/20 to-transparent" />
              {isOffer && (
                <span className="absolute inset-0 rounded-full ring-2 ring-inset ring-gold" aria-hidden="true" />
              )}
            </span>
            <span
              className={clsx(
                'line-clamp-2 text-center text-[10.5px] font-medium leading-tight transition-colors sm:text-[11.5px]',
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

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useT } from '../../store/useStore'

export default function SearchBar() {
  const t = useT()
  const navigate = useNavigate()
  const [value, setValue] = useState('')

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        navigate(value.trim() ? `/products?q=${encodeURIComponent(value.trim())}` : '/products')
      }}
      className="shell"
    >
      <div className="flex items-center gap-2.5">
        <div className="flex h-12 flex-1 items-center gap-2.5 rounded-full border border-ink/10 bg-white px-4 shadow-[0_10px_40px_-30px_rgba(37,37,37,0.6)] transition-all duration-300 focus-within:border-gold/70 focus-within:shadow-[0_14px_44px_-26px_rgba(234,181,51,0.7)]">
          <Search size={17} className="shrink-0 text-ink-faint" strokeWidth={1.9} />
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={t('common.searchPh')}
            aria-label={t('common.search')}
            className="h-11 min-w-0 flex-1 bg-transparent text-[13px] text-ink placeholder:text-ink-faint focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={() => navigate('/products')}
          aria-label={t('common.filters')}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white text-ink shadow-[0_10px_40px_-30px_rgba(37,37,37,0.6)] transition-colors duration-300 hover:border-gold/70 hover:text-gold-deep"
        >
          <SlidersHorizontal size={17} strokeWidth={1.9} />
        </button>
      </div>
    </form>
  )
}

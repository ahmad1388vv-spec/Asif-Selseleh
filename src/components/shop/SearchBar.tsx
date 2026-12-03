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
      <div className="flex items-center gap-2.5 rounded-full border border-ink/10 bg-white p-2 ps-5 shadow-[0_10px_40px_-30px_rgba(37,37,37,0.6)] transition-all duration-300 focus-within:border-gold/70 focus-within:shadow-[0_14px_44px_-26px_rgba(234,181,51,0.7)] sm:ps-6">
        <Search size={18} className="shrink-0 text-gold-deep" strokeWidth={1.9} />
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={t('common.searchPh')}
          aria-label={t('common.search')}
          className="h-11 min-w-0 flex-1 bg-transparent text-[14px] text-ink placeholder:text-ink-faint focus:outline-none sm:text-[15px]"
        />
        <button
          type="button"
          onClick={() => navigate('/products')}
          className="hidden h-10 items-center gap-2 rounded-full px-4 text-[12px] font-medium text-ink-muted transition-colors hover:bg-sand hover:text-ink sm:flex"
        >
          <SlidersHorizontal size={14} strokeWidth={1.9} />
          {t('common.filters')}
        </button>
        <button
          type="submit"
          aria-label={t('common.search')}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-ink transition-all duration-300 hover:bg-gold-deep hover:shadow-gold active:scale-95"
        >
          <Search size={17} strokeWidth={2.2} />
        </button>
      </div>
    </form>
  )
}

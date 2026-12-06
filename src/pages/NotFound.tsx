import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Logo from '../components/brand/Logo'
import { useT } from '../store/useStore'

export default function NotFound() {
  const t = useT()
  return (
    <div className="shell flex min-h-[62vh] flex-col items-center justify-center py-20 text-center">
      <Logo size="lg" withWord={false} />
      <p className="mt-6 font-display text-[86px] leading-none text-gold sm:text-[120px]">404</p>
      <h1 className="h-serif mt-2 max-w-lg text-[30px] text-ink sm:text-[40px]">{t('misc.notFoundTitle')}</h1>
      <p className="mt-3 max-w-md text-[13px] leading-relaxed text-ink-muted">{t('misc.notFoundSub')}</p>
      <Link to="/" className="btn-ink mt-7 h-11 px-6 text-[12.5px]">
        {t('misc.backHome')} <ArrowRight size={14} className="rtl:rotate-180" />
      </Link>
    </div>
  )
}

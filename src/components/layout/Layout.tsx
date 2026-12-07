import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'
import WhatsAppButton from './WhatsAppButton'
import Toaster from './Toaster'
import PageFold from './PageFold'
import { useAppStore } from '../../store/useStore'
import { dirOf } from '../../lib/i18n'

export default function Layout() {
  const lang = useAppStore((s) => s.lang)
  const loadWooProducts = useAppStore((s) => s.loadWooProducts)
  const { pathname } = useLocation()

  useEffect(() => {
    void loadWooProducts()
  }, [loadWooProducts])

  useEffect(() => {
    const dir = dirOf(lang)
    document.documentElement.lang = lang
    document.documentElement.dir = dir
  }, [lang])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pb-24 lg:pb-0">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
      <WhatsAppButton />
      <Sidebar />
      <Toaster />
      <PageFold />
    </div>
  )
}

import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import TopBar from './components/TopBar/TopBar'
import TabBar from './components/TabBar/TabBar'
import Footer from './components/Footer/Footer'
import Menu from './pages/Menu'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import OrderTrack from './pages/OrderTrack'
import Shop from './pages/Shop'
import Complaint from './pages/Complaint'
import Privacy from './pages/Privacy'
import AppDownload from './pages/AppDownload'
import { useUI } from './context/UIContext'
import NativeBridge from './native/NativeBridge'
import './App.css'

/**
 * كل ما نغيّر صفحة نرجع لفوق، ونقفل البون والنوافذ.
 * لو الرابط فيه #قسم بننزل على القسم ده بدل ما نرجع لفوق.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  const { closeItem } = useUI()

  useEffect(() => {
    closeItem()
    if (hash) {
      const timer = setTimeout(
        () => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
        60
      )
      return () => clearTimeout(timer)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <div className="app">
      <a className="skip-link" href="#main">
        تخطَّ للمحتوى
      </a>

      <ScrollManager />
      <NativeBridge />
      <TopBar />

      <main id="main">
        <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:code" element={<OrderTrack />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/complaint" element={<Complaint />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/app" element={<AppDownload />} />
          {/* أي رابط تاني بيرجع للمنيو */}
          <Route path="*" element={<Menu />} />
        </Routes>
      </main>

      <Footer />
      <TabBar />
    </div>
  )
}

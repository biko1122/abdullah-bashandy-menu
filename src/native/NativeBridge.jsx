import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { App as CapApp } from '@capacitor/app'
import { PushNotifications } from '@capacitor/push-notifications'
import { SplashScreen } from '@capacitor/splash-screen'
import { StatusBar, Style } from '@capacitor/status-bar'
import { useUI } from '../context/UIContext'
import { isNativeApp } from '../utils/platform'

/**
 * الحاجات اللي بتشتغل جوه أبلكيشن الموبايل بس (مبتعملش حاجة في المتصفح):
 *  - شريط الحالة بلون المحل، وشاشة البداية بتختفي أول ما الصفحة تجهز
 *  - زرار الرجوع في أندرويد: يقفل النافذة أو البون الأول، وبعدين يرجع صفحة،
 *    ومن المنيو بيقفل الأبلكيشن
 *  - الدوسة على إشعار الطلب بتفتح صفحة متابعته
 */
export default function NativeBridge() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { activeItem, closeItem, slipOpen, setSlipOpen } = useUI()

  /* الـ listener بيتسجّل مرة واحدة، فبيقرا آخر حالة من الـ ref */
  const state = useRef({})
  state.current = { pathname, activeItem, closeItem, slipOpen, setSlipOpen, navigate }

  useEffect(() => {
    if (!isNativeApp()) return undefined

    StatusBar.setBackgroundColor({ color: '#360606' }).catch(() => {})
    StatusBar.setStyle({ style: Style.Dark }).catch(() => {})
    SplashScreen.hide().catch(() => {})

    PushNotifications.createChannel({
      id: 'orders',
      name: 'حالة الطلب',
      description: 'لما طلبك يتقبل ويجهز ويخرج مع المندوب',
      importance: 5,
      sound: 'default',
      vibration: true,
    }).catch(() => {})

    const handles = [
      CapApp.addListener('backButton', () => {
        const s = state.current
        if (s.activeItem) return s.closeItem()
        if (s.slipOpen) return s.setSlipOpen(false)
        if (s.pathname !== '/' && s.pathname !== '/menu') return s.navigate(-1)
        return CapApp.exitApp()
      }),
      PushNotifications.addListener('pushNotificationActionPerformed', ({ notification }) => {
        const url = notification?.data?.url
        if (typeof url === 'string' && url.startsWith('/orders/')) state.current.navigate(url)
      }),
    ]

    return () => {
      handles.forEach((handle) => handle.then((h) => h.remove()).catch(() => {}))
    }
  }, [])

  return null
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon/Icon'
import { BrandMark } from '../Ornaments/Ornaments'
import { restaurant } from '../../data/restaurant'
import { isAndroidBrowser, isInstalledWebApp, isIOSBrowser } from '../../utils/platform'
import './AppBanner.css'

const DISMISS_KEY = 'bashandy.appBanner.dismissed'

/**
 * شريط صغير فوق المنيو لزباين أندرويد اللي فاتحين من المتصفح:
 * «اطلب أسرع من الأبلكيشن». بيتقفل بـ × وميرجعش تاني على الجهاز ده.
 * مبيظهرش جوه الأبلكيشن نفسه، ولا لو الأبلكيشن لسه مش جاهز للتحميل.
 */
export default function AppBanner() {
  const { apkUrl, playStoreUrl } = restaurant.app
  const [hidden, setHidden] = useState(() => {
    try {
      return window.localStorage.getItem(DISMISS_KEY) === '1'
    } catch {
      return false
    }
  })

  const android = isAndroidBrowser() && Boolean(apkUrl || playStoreUrl)
  /* آيفون: مفيش ملف ينزل، بس ينفع يضيف الموقع للشاشة الرئيسية */
  const iphone = isIOSBrowser() && !isInstalledWebApp()
  if (hidden || !(android || iphone)) return null

  const dismiss = () => {
    setHidden(true)
    try {
      window.localStorage.setItem(DISMISS_KEY, '1')
    } catch {
      /* تجاهل */
    }
  }

  return (
    <div className="appbanner" role="region" aria-label="أبلكيشن بشندي">
      <span className="appbanner__icon" aria-hidden="true">
        <BrandMark size={34} />
      </span>
      <span className="appbanner__text">
        <b>{iphone ? 'ضيف بشندي على شاشتك' : 'اطلب أسرع من الأبلكيشن'}</b>
        <small>وإشعار بكل خطوة في طلبك</small>
      </span>
      <Link to="/app" className="appbanner__go">
        {iphone ? 'إزاي؟' : 'نزّله'}
      </Link>
      <button type="button" className="appbanner__close" onClick={dismiss} aria-label="اقفل">
        <Icon name="close" size={18} />
      </button>
    </div>
  )
}

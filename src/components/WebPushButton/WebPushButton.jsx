import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon/Icon'
import { isInstalledWebApp, isIOSBrowser } from '../../utils/platform'
import {
  alreadySubscribed,
  enableWebPush,
  loadWebPushKey,
  webPushSupported,
} from '../../web/webPush'
import './WebPushButton.css'

/**
 * «ابعتلي إشعار بكل خطوة» — للموقع بس (الأبلكيشن ليه إشعاراته).
 * آيفون من سفاري مبيدعمش إشعارات المواقع، فبنقوله يضيف بشندي للشاشة الرئيسية.
 */
export default function WebPushButton({ trackingToken }) {
  const supported = webPushSupported()
  const [key, setKey] = useState(null)
  const [state, setState] = useState(() =>
    trackingToken && alreadySubscribed(trackingToken)
      ? 'on'
      : supported && Notification.permission === 'denied'
        ? 'denied'
        : 'idle'
  )

  useEffect(() => {
    if (supported) loadWebPushKey().then(setKey)
  }, [supported])

  if (!trackingToken) return null

  if (!supported) {
    if (isIOSBrowser() && !isInstalledWebApp()) {
      return (
        <Link to="/app" className="wpush wpush--hint">
          <Icon name="bell" size={18} />
          عايز إشعار بكل خطوة؟ ضيف بشندي على شاشة الآيفون
        </Link>
      )
    }
    return null
  }

  if (!key && state === 'idle') return null

  if (state === 'on') {
    return (
      <p className="wpush wpush--on" role="status">
        <Icon name="check" size={18} strokeWidth={2.6} />
        هيوصلك إشعار مع كل خطوة في طلبك
      </p>
    )
  }

  if (state === 'denied') {
    return (
      <p className="wpush wpush--off" role="status">
        الإشعارات مقفولة للموقع ده — تقدر تفتحها من إعدادات الموبايل
      </p>
    )
  }

  const turnOn = async () => {
    setState('busy')
    const result = await enableWebPush(trackingToken, key)
    setState(result === 'error' ? 'idle' : result)
  }

  return (
    <button type="button" className="wpush wpush--btn" onClick={turnOn} disabled={state === 'busy'}>
      <Icon name="bell" size={18} />
      {state === 'busy' ? 'لحظة…' : 'ابعتلي إشعار بكل خطوة في طلبي'}
    </button>
  )
}

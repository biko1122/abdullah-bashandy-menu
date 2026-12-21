import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon/Icon'
import { fetchTracking, ApiError } from '../utils/api'
import { formatNumber, formatPrice } from '../utils/currency'
import { displayName } from '../utils/words'
import { restaurant } from '../data/restaurant'
import WebPushButton from '../components/WebPushButton/WebPushButton'
import './OrderTrack.css'

/* كل قد إيه نسأل عن الحالة وإحنا مستنيين */
const POLL_MS = 15000

const timeFormat = new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
  timeZone: 'Africa/Cairo',
  hour: 'numeric',
  minute: '2-digit',
})

/* رقم المندوب بالصيغة اللي الموبايل يتصل بيها: 2010… → 010… */
const localPhone = (phone) => (phone?.startsWith('20') ? `0${phone.slice(2)}` : phone)

/**
 * متابعة الطلب — الحالة خطوة بخطوة، واسم المندوب ورقمه أول ما يخرج.
 * بتسأل السيرفر كل ربع دقيقة لحد ما الطلب يخرج أو يتلغي.
 */
export default function OrderTrack() {
  const { code } = useParams()
  const [order, setOrder] = useState(null)
  const [error, setError] = useState(null)
  const [checkedAt, setCheckedAt] = useState(null)
  const finished = useRef(false)

  const load = useCallback(async () => {
    try {
      const data = await fetchTracking(code)
      setOrder(data)
      setError(null)
      setCheckedAt(new Date())
      finished.current = data.status === 'COMPLETED' || data.cancelled
    } catch (err) {
      setError(err instanceof ApiError ? err : new ApiError('حصل خطأ. جرّب تاني.'))
    }
  }, [code])

  useEffect(() => {
    load()
    const tick = () => {
      if (!finished.current && document.visibilityState === 'visible') load()
    }
    const timer = setInterval(tick, POLL_MS)
    /* أول ما يرجع للصفحة (أو الأبلكيشن) بنسأل على طول */
    document.addEventListener('visibilitychange', tick)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [load])

  useEffect(() => {
    document.title = order
      ? `طلب #${order.orderNumber} — ${order.statusTitle}`
      : `متابعة الطلب — ${restaurant.name}`
  }, [order])

  /* ------------------------- مفيش طلب بالكود ده ------------------------- */
  if (!order && error?.status === 404) {
    return (
      <div className="track shell">
        <div className="empty-state">
          <p className="empty-state__title">مش لاقيين الطلب ده</p>
          <p className="empty-state__text">ممكن يكون اللينك ناقص. طلباتك القديمة موجودة في «طلباتي».</p>
          <Link to="/orders" className="btn">
            طلباتي
          </Link>
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="track shell">
        <p className="track__loading" role="status">
          {error ? error.message : 'بنجيب حالة طلبك…'}
        </p>
        {error ? (
          <button type="button" className="btn" onClick={load}>
            جرّب تاني
          </button>
        ) : null}
      </div>
    )
  }

  const activeIndex = order.cancelled
    ? -1
    : order.steps.findIndex((step) => step.key === order.status)

  return (
    <div className="track shell">
      <p className="track__number">
        طلب <span className="num" dir="ltr">#{order.orderNumber}</span>
      </p>

      <section className={`track__status ${order.cancelled ? 'is-cancelled' : ''}`} aria-live="polite">
        <h1>{order.statusTitle}</h1>
        <p>{order.statusNote}</p>
      </section>

      {order.rider ? (
        <a className="track__rider" href={`tel:${localPhone(order.rider.phone)}`}>
          <span className="track__rider-icon">
            <Icon name="phone" size={22} />
          </span>
          <span>
            <b>{order.rider.name}</b>
            <small className="num" dir="ltr">
              {localPhone(order.rider.phone)}
            </small>
          </span>
          <span className="track__rider-call">كلّم المندوب</span>
        </a>
      ) : null}

      {!order.cancelled && order.status !== 'COMPLETED' ? (
        <div className="track__push">
          <WebPushButton trackingToken={code} />
        </div>
      ) : null}

      {!order.cancelled ? (
        <ol className="track__steps">
          {order.steps.map((step, index) => {
            const state = index < activeIndex ? 'done' : index === activeIndex ? 'now' : 'next'
            return (
              <li key={step.key} className={`is-${state}`}>
                <span className="track__dot" aria-hidden="true">
                  {state === 'done' ? <Icon name="check" size={14} strokeWidth={2.6} /> : null}
                </span>
                <span className="track__step-title">{step.title}</span>
                {step.at ? (
                  <span className="track__step-time num">{timeFormat.format(new Date(step.at))}</span>
                ) : null}
              </li>
            )
          })}
        </ol>
      ) : null}

      <div className="track__slip">
        <div className="paper track__paper">
          <ul className="track__items">
            {order.items.map((item, index) => (
              <li key={index}>
                <span className="num">{formatNumber(item.quantity)} ×</span>
                <span>
                  {displayName(item.name)}
                  {item.choices.length ? <small> · {item.choices.join(' · ')}</small> : null}
                  {item.note ? <small className="track__note">«{item.note}»</small> : null}
                </span>
                <span className="num">{formatPrice(item.lineTotal)}</span>
              </li>
            ))}
          </ul>
          {order.note ? <p className="track__order-note">ملاحظتك: «{order.note}»</p> : null}
          <div className="track__total">
            <span>الإجمالي</span>
            <b className="num">{formatPrice(order.total)}</b>
          </div>
          {!order.deliveryFee ? <p className="track__fee">+ التوصيل بيأكده معاك المطعم</p> : null}
        </div>
        <div className="torn" aria-hidden="true" />
      </div>

      <p className="track__meta">
        {error ? 'مش قادرين نحدّث دلوقتي — هنحاول تاني لوحدنا.' : null}
        {!error && checkedAt && !(order.status === 'COMPLETED' || order.cancelled)
          ? `بتتحدّث لوحدها · آخر مرة ${timeFormat.format(checkedAt)}`
          : null}
      </p>

      <div className="track__actions">
        <a className="btn btn--ghost" href={restaurant.contact.phone.href}>
          <Icon name="phone" size={20} />
          كلّم المحل
        </a>
        <Link to="/orders" className="track__link">
          كل طلباتي
        </Link>
      </div>
    </div>
  )
}

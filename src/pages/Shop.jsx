import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon/Icon'
import { restaurant } from '../data/restaurant'
import tableImage from '../assets/images/atmosphere/shopfront.jpg'
import './Shop.css'

/** المحل — العنوان والمواعيد والتليفون والاتجاهات. */
export default function Shop() {
  const { location, contact } = restaurant

  useEffect(() => {
    document.title = `المحل — ${restaurant.name}`
  }, [])

  return (
    <div className="shop shell">
      <figure className="shop__photo">
        <img src={tableImage} alt="سفرة فول وطعمية وسلطات وعيش من عبد الله بشندي" />
      </figure>

      <h1 className="shop__title">{restaurant.name}</h1>
      <p className="shop__lead">{restaurant.microCopy.noBranches} — بس إحنا بنوصّل.</p>

      <dl className="shop__facts">
        <div>
          <dt>
            <Icon name="pin" size={20} />
            العنوان
          </dt>
          <dd>
            {location.address}، {location.district}، {location.area}، {location.city}
          </dd>
        </div>
        <div>
          <dt>
            <Icon name="clock" size={20} />
            الطلب أونلاين
          </dt>
          <dd>كل يوم من 6 الصبح لحد 1 بالليل · توصيل بس · كاش عند الاستلام</dd>
        </div>
        <div>
          <dt>
            <Icon name="phone" size={20} />
            التليفون
          </dt>
          <dd>
            <a href={contact.phone.href} className="num" dir="ltr">
              {contact.phone.value}
            </a>
          </dd>
        </div>
      </dl>

      <div className="shop__actions">
        <a className="btn" href={location.mapsUrl} target="_blank" rel="noreferrer noopener">
          <Icon name="pin" size={20} />
          الاتجاهات
        </a>
        <a className="btn btn--ghost" href={contact.phone.href}>
          <Icon name="phone" size={20} />
          اتصل بالمحل
        </a>
      </div>

      <p className="shop__complaint">
        عندك ملاحظة أو مشكلة في طلب؟ <Link to="/complaint">ابعتلنا شكوى</Link>
      </p>
    </div>
  )
}

import { Link } from 'react-router-dom'
import Icon from '../Icon/Icon'
import { restaurant } from '../../data/restaurant'
import { isNativeApp } from '../../utils/platform'
import './Footer.css'

/** فوتر صغير: العنوان والمواعيد والتليفون، ولينكات. */
export default function Footer() {
  const { location, contact } = restaurant

  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <ul className="footer__facts">
          <li>
            <Icon name="pin" size={20} />
            {location.address}، {location.district} — {location.area}
          </li>
          <li>
            <Icon name="clock" size={20} />
            الطلب من 6 الصبح لحد 1 بالليل · توصيل بس · كاش عند الاستلام
          </li>
          <li>
            <Icon name="phone" size={20} />
            <a href={contact.phone.href} className="num" dir="ltr">
              {contact.phone.value}
            </a>
          </li>
        </ul>

        <nav className="footer__links" aria-label="روابط">
          <Link to="/orders">طلباتي</Link>
          <a href={location.mapsUrl} target="_blank" rel="noreferrer noopener">
            الاتجاهات
          </a>
          <Link to="/complaint">شكوى</Link>
          <Link to="/privacy">الخصوصية</Link>
          {!isNativeApp() ? <Link to="/app">الأبلكيشن</Link> : null}
        </nav>

        <p className="footer__copy">
          © <span className="num">{new Date().getFullYear()}</span> {restaurant.name} ·{' '}
          {restaurant.microCopy.noBranches}
        </p>
      </div>
    </footer>
  )
}

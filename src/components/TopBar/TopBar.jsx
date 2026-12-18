import { Link, NavLink } from 'react-router-dom'
import { BrandMark } from '../Ornaments/Ornaments'
import { useOrderingOpen } from '../ClosedNotice/ClosedNotice'
import { restaurant } from '../../data/restaurant'
import './TopBar.css'

/** الشريط اللاصق فوق: الشعار والاسم، والصفحات (كمبيوتر)، وحالة المحل. */
export default function TopBar() {
  const open = useOrderingOpen()

  return (
    <header className="topbar">
      <div className="shell topbar__inner">
        <Link to="/" className="topbar__brand" aria-label={`${restaurant.name} — المنيو`}>
          <BrandMark size={38} />
          <span className="topbar__name">{restaurant.name}</span>
        </Link>

        <nav className="topbar__links" aria-label="الصفحات">
          <NavLink to="/" end>
            المنيو
          </NavLink>
          <NavLink to="/orders">طلباتي</NavLink>
          <NavLink to="/shop">المحل</NavLink>
        </nav>

        <p className={`topbar__status ${open ? '' : 'is-closed'}`} role="status">
          {open ? 'مفتوح للطلب' : 'الطلب مقفول'}
          <span className="topbar__status-note">
            {open ? ' · لحد 1 بالليل' : ' · بيفتح 6 الصبح'}
          </span>
        </p>
      </div>
    </header>
  )
}

import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import Icon from '../Icon/Icon'
import { useSelection } from '../../context/SelectionContext'
import { useUI } from '../../context/UIContext'
import { formatNumber } from '../../utils/currency'
import './TabBar.css'

/** التابات اللي تحت على الموبايل — نفس شكل الأبلكيشن. */
export default function TabBar() {
  const { itemCount } = useSelection()
  const { slipOpen, setSlipOpen } = useUI()
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const onMenu = pathname === '/' || pathname === '/menu'

  /* «طلبك» بيفتح البون — ولو إحنا مش في المنيو بنرجعله الأول */
  const openSlip = () => {
    if (!onMenu) navigate('/')
    setSlipOpen(onMenu ? !slipOpen : true)
  }

  return (
    <nav className="tabbar" aria-label="التنقل">
      <NavLink to="/" end className={() => (onMenu && !slipOpen ? 'active' : '')} onClick={() => setSlipOpen(false)}>
        <Icon name="menu" />
        المنيو
      </NavLink>

      <button
        type="button"
        className={slipOpen ? 'active' : ''}
        onClick={openSlip}
        aria-expanded={slipOpen}
      >
        <Icon name="bag" />
        طلبك
        {itemCount ? <span className="tabbar__badge num">{formatNumber(itemCount)}</span> : null}
      </button>

      <NavLink to="/orders" onClick={() => setSlipOpen(false)}>
        <Icon name="orders" />
        طلباتي
      </NavLink>

      <NavLink to="/shop" onClick={() => setSlipOpen(false)}>
        <Icon name="shop" />
        المحل
      </NavLink>
    </nav>
  )
}

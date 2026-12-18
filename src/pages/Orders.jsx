import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon/Icon'
import { useMenu } from '../context/MenuContext'
import { useSelection } from '../context/SelectionContext'
import { useUI } from '../context/UIContext'
import { readOrders } from '../utils/orderHistory'
import { formatNumber, formatPrice } from '../utils/currency'
import { restaurant } from '../data/restaurant'
import { displayName } from '../utils/words'
import './Orders.css'

const dateFormat = new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
  timeZone: 'Africa/Cairo',
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  hour: 'numeric',
  minute: '2-digit',
})

/** طلباتي — الطلبات القديمة من الجهاز ده، وزرار «اطلبه تاني». */
export default function Orders() {
  const [orders] = useState(readOrders)
  const { getItemById } = useMenu()
  const { addItem } = useSelection()
  const { setSlipOpen } = useUI()
  const navigate = useNavigate()
  const [missing, setMissing] = useState(null)

  useEffect(() => {
    document.title = `طلباتي — ${restaurant.name}`
  }, [])

  /* بنرجّع نفس الأصناف للبون — اللي اتشال من المنيو أو خلص بنقول عليه */
  const reorder = (order) => {
    const skipped = []
    for (const line of order.lines) {
      const item = getItemById(line.itemId)
      if (!item || !item.available || item.dineInOnly) {
        skipped.push(line.name)
        continue
      }
      addItem(item, { quantity: line.quantity, choiceIds: line.choiceIds, note: line.note })
    }
    if (skipped.length === order.lines.length) {
      setMissing({ id: order.id, names: skipped, all: true })
      return
    }
    setMissing(skipped.length ? { id: order.id, names: skipped } : null)
    navigate('/')
    setSlipOpen(true)
  }

  return (
    <div className="orders shell">
      <h1 className="orders__title">طلباتي</h1>

      {orders.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state__title">لسه مطلبتش حاجة من الجهاز ده</p>
          <p className="empty-state__text">أول ما تطلب، طلبك هيتحفظ هنا وتقدر تطلبه تاني بضغطة.</p>
          <Link to="/" className="btn">
            افتح المنيو
          </Link>
        </div>
      ) : (
        <ul className="orders__list">
          {orders.map((order) => (
            <li key={order.id} className="order-slip">
              <div className="paper order-slip__paper">
                <div className="order-slip__head">
                  <b>
                    طلب <span className="num" dir="ltr">#{order.orderNumber}</span>
                  </b>
                  <span>{dateFormat.format(new Date(order.createdAt))}</span>
                </div>

                <ul className="order-slip__lines">
                  {order.lines.map((line, index) => (
                    <li key={index}>
                      <span className="num">{formatNumber(line.quantity)} ×</span>
                      <span>
                        {displayName(line.name)}
                        {line.choiceSummary ? <small> · {line.choiceSummary}</small> : null}
                        {line.note ? <small> · «{line.note}»</small> : null}
                      </span>
                    </li>
                  ))}
                </ul>

                {order.trackingToken ? (
                  <Link to={`/orders/${order.trackingToken}`} className="order-slip__track">
                    تابع حالة الطلب
                  </Link>
                ) : null}

                <div className="order-slip__foot">
                  <span>
                    الإجمالي <b className="num">{formatPrice(order.total)}</b>
                  </span>
                  <button type="button" className="btn btn--ink" onClick={() => reorder(order)}>
                    <Icon name="repeat" size={20} />
                    اطلبه تاني
                  </button>
                </div>

                {missing?.id === order.id ? (
                  <p className="order-slip__missing" role="status">
                    {missing.all ? 'الأصناف دي مش متاحة دلوقتي: ' : 'اتضاف الباقي، ومش متاح دلوقتي: '}
                    {missing.names.join('، ')}
                  </p>
                ) : null}
              </div>
              <div className="torn" aria-hidden="true" />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

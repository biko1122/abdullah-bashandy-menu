import { useRef } from 'react'
import Icon from '../Icon/Icon'
import { useSelection } from '../../context/SelectionContext'
import { useUI } from '../../context/UIContext'
import { formatNumber, formatPriceParts } from '../../utils/currency'
import { displayName } from '../../utils/words'
import './MenuLine.css'

/**
 * سطر صنف زي المنيو المطبوع: الاسم …… السعر، وزرار + في الآخر.
 * الصنف اللي ليه اختيار إجباري (العيش، حجم العلبة) بيفتح نافذة الاختيار،
 * والباقي بيتضاف على طول.
 */
export default function MenuLine({ item }) {
  const { addItem, quantityOfItem } = useSelection()
  const { openItem } = useUI()
  const lineRef = useRef(null)

  const count = quantityOfItem(item.id)
  const needsChoices = (item.options || []).some((group) => group.required)
  const { amount, currency } = formatPriceParts(item.price)
  const orderable = item.available && !item.dineInOnly

  const bump = () => {
    const el = lineRef.current
    if (!el) return
    el.classList.remove('is-bumped')
    void el.offsetWidth // نعيد تشغيل الأنيميشن
    el.classList.add('is-bumped')
  }

  const handleAdd = () => {
    if (!orderable) return
    if (needsChoices) {
      openItem(item)
      return
    }
    addItem(item, { quantity: 1 })
    bump()
  }

  return (
    <li className={`mline ${orderable ? '' : 'is-off'}`} ref={lineRef}>
      {/* الكلمات والنقط والسعر في سطر واحد بيلف: النقط بتبدأ من آخر كلمة
          وتملا اللي فاضل لحد السعر، حتى لو الاسم لفّ لسطرين */}
      <button type="button" className="mline__label" onClick={() => openItem(item)}>
        {displayName(item.name)
          .split(' ')
          .map((word, index) => (
            <span key={index} className="mline__word">
              {word}
            </span>
          ))}
        {/* النقط والسعر مع بعض: يا يكمّلوا آخر سطر، يا ينزلوا سوا */}
        <span className="mline__tail">
          <span className="mline__dots" aria-hidden="true" />
          <span className="mline__price">
            <span className="num">{amount}</span>
            <small>{currency}</small>
          </span>
        </span>
        {item.description ? <span className="mline__desc">{item.description}</span> : null}
      </button>

      {!item.available ? (
        <span className="mline__tag">خلص النهاردة</span>
      ) : item.dineInOnly ? (
        <span className="mline__tag">في المحل بس</span>
      ) : count > 0 ? (
        <button
          type="button"
          className="mline__qty num"
          onClick={handleAdd}
          aria-label={`ضيف ${item.name} كمان — معاك ${count}`}
        >
          {formatNumber(count)}
        </button>
      ) : (
        <button type="button" className="mline__add" onClick={handleAdd} aria-label={`ضيف ${item.name}`}>
          <Icon name="plus" size={20} />
        </button>
      )}
    </li>
  )
}

import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../Icon/Icon'
import { useSelection } from '../../context/SelectionContext'
import { useUI } from '../../context/UIContext'
import { useOrderingOpen } from '../ClosedNotice/ClosedNotice'
import { formatNumber, formatPrice } from '../../utils/currency'
import { displayName, itemsLabel } from '../../utils/words'
import './Slip.css'

/**
 * البون — طلبك بيتكتب فيه زي بون الكاشير.
 * كمبيوتر: لازق جنب المنيو. موبايل: شريط صغير تحت بيطلع لفوق لما تدوس عليه.
 */
export default function Slip() {
  const { lines, total, itemCount, isEmpty, increaseQuantity, decreaseQuantity } = useSelection()
  const { slipOpen, setSlipOpen } = useUI()
  const orderingOpen = useOrderingOpen()
  const navigate = useNavigate()

  /* على الموبايل البون المفتوح بيقفل تمرير الصفحة اللي وراه */
  useEffect(() => {
    if (!slipOpen) return
    const mobile = window.matchMedia('(max-width: 959px)').matches
    if (!mobile) return
    document.body.classList.add('is-locked')
    return () => document.body.classList.remove('is-locked')
  }, [slipOpen])

  const send = () => {
    setSlipOpen(false)
    navigate('/checkout')
  }

  return (
    <>
      {slipOpen ? (
        <div className="slip-backdrop" onClick={() => setSlipOpen(false)} aria-hidden="true" />
      ) : null}

      <aside className={`slip ${slipOpen ? 'is-open' : ''}`} aria-label="طلبك">
        <button
          type="button"
          className="slip__peek"
          onClick={() => setSlipOpen(!slipOpen)}
          aria-expanded={slipOpen}
        >
          <span className="slip__grip" aria-hidden="true" />
          <b>طلبك</b>
          <span className="slip__count">{isEmpty ? 'لسه فاضي' : itemsLabel(itemCount)}</span>
          {isEmpty ? null : <span className="slip__peek-total num">{formatPrice(total)}</span>}
        </button>

        <div className="slip__body">
          <p className="slip__meta">توصيل · كاش عند الاستلام</p>

          {isEmpty ? (
            <p className="slip__empty">دوس + جنب أي صنف يتكتب هنا.</p>
          ) : (
            <ul className="slip__lines">
              {lines.map((line) => (
                <li key={line.key}>
                  <span className="slip__stepper">
                    <button
                      type="button"
                      onClick={() => increaseQuantity(line.key)}
                      aria-label={`زوّد ${line.item.name}`}
                    >
                      <Icon name="plus" size={15} strokeWidth={2.2} />
                    </button>
                    <span className="num">{formatNumber(line.quantity)}</span>
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(line.key)}
                      aria-label={line.quantity === 1 ? `شيل ${line.item.name}` : `قلّل ${line.item.name}`}
                    >
                      <Icon name="minus" size={15} strokeWidth={2.2} />
                    </button>
                  </span>
                  <span className="slip__name">
                    {displayName(line.item.name)}
                    {line.choiceSummary ? <small>{line.choiceSummary}</small> : null}
                    {line.note ? <small className="slip__note">«{line.note}»</small> : null}
                  </span>
                  <span className="slip__sum num">{formatPrice(line.lineTotal)}</span>
                </li>
              ))}
            </ul>
          )}

          <dl className="slip__totals">
            <div>
              <dt>الأصناف</dt>
              <dd className="num">{formatPrice(total)}</dd>
            </div>
            <div>
              <dt>التوصيل</dt>
              <dd>بيحددها المطعم</dd>
            </div>
            <div className="slip__grand">
              <dt>الإجمالي</dt>
              <dd className="num">{formatPrice(total)}</dd>
            </div>
          </dl>

          <button
            type="button"
            className="btn btn--ink btn--block slip__send"
            onClick={send}
            disabled={isEmpty || !orderingOpen}
          >
            {orderingOpen ? 'كمّل الطلب' : 'الطلب مقفول دلوقتي'}
          </button>
          {!orderingOpen ? (
            <p className="slip__closed">بنستقبل الطلبات من 6 الصبح لحد 1 بالليل.</p>
          ) : null}
        </div>

        <div className="torn" aria-hidden="true" />
      </aside>
    </>
  )
}

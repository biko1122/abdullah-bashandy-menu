import { useEffect, useMemo, useState } from 'react'
import Sheet from '../Sheet/Sheet'
import Icon from '../Icon/Icon'
import { useSelection } from '../../context/SelectionContext'
import { formatNumber, formatPrice } from '../../utils/currency'
import { displayName } from '../../utils/words'
import './ItemModal.css'

/** الاختيار الافتراضي لكل مجموعة (أول اختيار في المجموعات الإجبارية). */
const defaultChoices = (item) => {
  const initial = {}
  for (const group of item?.options || []) {
    if (group.required && group.choices?.length) initial[group.id] = group.choices[0].id
  }
  return initial
}

/**
 * تفاصيل الصنف واختياراته (العيش، الحجم…) — ورقة من تحت على الموبايل،
 * ونافذة في النص على الكمبيوتر.
 */
export default function ItemModal({ item, open, onClose }) {
  const { addItem } = useSelection()

  const [quantity, setQuantity] = useState(1)
  const [choices, setChoices] = useState({})
  const [note, setNote] = useState('')

  /* بنمسك آخر صنف اتفتح عشان النافذة تكمّل أنيميشن القفل */
  const [shown, setShown] = useState(item)

  useEffect(() => {
    if (item) setShown(item)
  }, [item])

  useEffect(() => {
    if (open && item) {
      setQuantity(1)
      setChoices(defaultChoices(item))
      setNote('')
    }
  }, [open, item])

  const unitPrice = useMemo(() => {
    if (!shown) return 0
    const extras = (shown.options || []).reduce((sum, group) => {
      const choice = group.choices.find((c) => c.id === choices[group.id])
      return sum + (choice?.priceDelta || 0)
    }, 0)
    return shown.price + extras
  }, [shown, choices])

  if (!shown) return null

  const orderable = shown.available && !shown.dineInOnly

  const handleAdd = () => {
    addItem(shown, { quantity, choiceIds: choices, note })
    onClose()
  }

  return (
    <Sheet open={open} onClose={onClose} labelledBy="item-title" variant="modal">
      <div className="item">
        <h2 className="item__title" id="item-title">
          {displayName(shown.name)}
        </h2>
        {shown.description ? <p className="item__desc">{shown.description}</p> : null}

        {(shown.options || []).map((group) => (
          <fieldset className="item__group" key={group.id}>
            <legend className="item__group-title">
              {group.name}
              {group.required ? null : <span className="item__optional">اختياري</span>}
            </legend>

            <div className="item__choices">
              {group.choices.map((choice) => {
                const checked = choices[group.id] === choice.id
                return (
                  <label key={choice.id} className={`choice ${checked ? 'is-on' : ''}`}>
                    <input
                      type="radio"
                      name={`${shown.id}-${group.id}`}
                      value={choice.id}
                      checked={checked}
                      onChange={() =>
                        setChoices((current) => ({ ...current, [group.id]: choice.id }))
                      }
                    />
                    <span>{choice.name}</span>
                    {choice.priceDelta ? (
                      <span className="choice__delta num" dir="ltr">+{formatNumber(choice.priceDelta)}</span>
                    ) : null}
                  </label>
                )
              })}
            </div>
          </fieldset>
        ))}

        {orderable ? (
          <label className="item__note">
            <span>
              ملاحظة على الصنف ده <small>اختياري</small>
            </span>
            <input
              type="text"
              value={note}
              maxLength={120}
              onChange={(e) => setNote(e.target.value)}
              placeholder="مثلًا: من غير طحينة، زوّد شطة"
              enterKeyHint="done"
            />
          </label>
        ) : null}

        {orderable ? (
          <div className="item__actions">
            <span className="item__qty" role="group" aria-label="الكمية">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                aria-label="زوّد الكمية"
              >
                <Icon name="plus" size={18} strokeWidth={2.2} />
              </button>
              <span className="num" aria-live="polite">
                {formatNumber(quantity)}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="قلّل الكمية"
              >
                <Icon name="minus" size={18} strokeWidth={2.2} />
              </button>
            </span>

            <button type="button" className="btn btn--ink item__add" onClick={handleAdd}>
              <span>ضيف لطلبك</span>
              <span className="num">{formatPrice(unitPrice * quantity)}</span>
            </button>
          </div>
        ) : (
          <p className="item__off">
            {shown.dineInOnly ? 'الصنف ده بيتقدّم في المحل بس، مش بيتوصّل.' : 'الصنف ده خلص النهاردة.'}
          </p>
        )}
      </div>
    </Sheet>
  )
}

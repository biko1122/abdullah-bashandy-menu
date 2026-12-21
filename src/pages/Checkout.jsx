import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon/Icon'
import { saveOrder } from '../utils/orderHistory'
import { subscribeOrderPush } from '../native/push'
import { isAndroidBrowser } from '../utils/platform'
import WebPushButton from '../components/WebPushButton/WebPushButton'
import {
  forgetAddress,
  formatSavedAddress,
  readProfile,
  rememberCustomer,
} from '../utils/customerProfile'
import { useSelection } from '../context/SelectionContext'
import { formatPrice } from '../utils/currency'
import { MIN_ORDER_TOTAL, calculateTotals } from '../data/ordering'
import { createOrder, ApiError } from '../utils/api'
import ClosedNotice, { useOrderingOpen } from '../components/ClosedNotice/ClosedNotice'
import { restaurant } from '../data/restaurant'
import { displayName } from '../utils/words'
import './Checkout.css'

/**
 * صفحة تأكيد الطلب — **ديليفري بس** (قرار المطعم: مفيش استلام من الفرع).
 * خطوتين: بياناتك ← راجع واطلب. رسوم التوصيل بيحددها المطعم في المكالمة.
 */

/* ----------------------------- التحقق ----------------------------- */

/** الموبايل المصري: 11 رقم بيبدأ بـ 010/011/012/015 */
const PHONE_PATTERN = /^01[0125]\d{8}$/

const validate = ({ name, phone, area, address }) => {
  const errors = {}

  if (!name.trim()) errors.name = 'اكتب اسمك'
  else if (name.trim().length < 2) errors.name = 'الاسم قصير أوي'

  const digits = phone.replace(/\D/g, '')
  if (!digits) errors.phone = 'اكتب رقم تليفونك'
  else if (!PHONE_PATTERN.test(digits))
    errors.phone = 'الرقم لازم يكون 11 رقم ويبدأ بـ 010 أو 011 أو 012 أو 015'

  if (!area.trim()) errors.area = 'اكتب المنطقة (مثلاً: المنيرة، السيدة زينب)'
  else if (area.trim().length < 3) errors.area = 'اكتب اسم المنطقة كامل'

  if (!address.trim()) errors.address = 'اكتب عنوانك عشان نعرف نوصّلك'
  else if (address.trim().length < 10)
    errors.address = 'اكتب العنوان بالتفصيل (الشارع والعمارة والدور)'

  return errors
}

/* ================================================================== */

export default function Checkout() {
  const { lines, total: subtotal, isEmpty, clearSelection } = useSelection()
  const navigate = useNavigate()

  /* البيانات المحفوظة من آخر طلب على الجهاز ده — بتملا الفورم لوحدها */
  const [profile] = useState(readProfile)
  const [savedAddresses, setSavedAddresses] = useState(profile.addresses)
  const [name, setName] = useState(profile.name)
  const [phone, setPhone] = useState(profile.phone)
  /* العنوان: واحد من المحفوظين (رقمه في القايمة) أو 'new' = عنوان جديد */
  const [addressChoice, setAddressChoice] = useState(profile.addresses.length ? 0 : 'new')
  const [newArea, setNewArea] = useState('')
  const [newAddress, setNewAddress] = useState('')
  /* عنوان محفوظ من قبل خانة المنطقة: بنطلب المنطقة بس ونسيب التفاصيل زي ما هي */
  const [missingArea, setMissingArea] = useState('')
  const savedChoice = addressChoice === 'new' ? null : savedAddresses[addressChoice] ?? null
  const needsArea = addressChoice === 'new' || !savedChoice?.area
  const area = addressChoice === 'new' ? newArea : savedChoice?.area || missingArea
  const address = addressChoice === 'new' ? newAddress : savedChoice?.address ?? ''
  const areaValue = addressChoice === 'new' ? newArea : missingArea
  const setAreaValue = addressChoice === 'new' ? setNewArea : setMissingArea
  const [remember, setRemember] = useState(true)
  const [note, setNote] = useState('')

  const removeSaved = (index) => {
    const next = forgetAddress(savedAddresses[index]).addresses
    setSavedAddresses(next)
    setAddressChoice(next.length ? 0 : 'new')
  }

  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState(null)
  const [placed, setPlaced] = useState(null)

  useEffect(() => {
    document.title = `تأكيد الطلب — ${restaurant.name}`
  }, [])

  const totals = useMemo(() => calculateTotals(subtotal, 'DELIVERY'), [subtotal])
  const belowMinimum = MIN_ORDER_TOTAL > 0 && subtotal < MIN_ORDER_TOTAL
  /* بنستقبل طلبات دلوقتي؟ السيرفر بيرفض برضه لو الوقت غلط —
     ده بس عشان الزبون ميملاش الفورم على الفاضي */
  const orderingOpen = useOrderingOpen()

  /* ------------------------- الإرسال ------------------------- */

  const handleSubmit = async (event) => {
    event.preventDefault()
    setServerError(null)

    if (!orderingOpen) return

    const found = validate({ name, phone, area, address })
    setErrors(found)
    if (Object.keys(found).length > 0) {
      document.querySelector(`[data-field="${Object.keys(found)[0]}"]`)?.focus()
      return
    }

    setSubmitting(true)
    try {
      /* بنبعت الأكواد والكميات بس — السيرفر بيحسب من قاعدة البيانات */
      const order = await createOrder({
        type: 'DELIVERY',
        customer: {
          name: name.trim(),
          phone: phone.replace(/\D/g, ''),
          area: area.trim(),
          address: address.trim(),
        },
        note: note.trim() || null,
        items: lines.map((line) => ({
          sku: line.itemId,
          quantity: line.quantity,
          choices: line.choiceIds ?? {},
          note: line.note || null,
        })),
      })

      saveOrder(order, lines)
      if (remember) rememberCustomer({ name, phone, area, address })
      /* جوه الأبلكيشن بس: إشعارات بحالة الطلب (في الخلفية) */
      subscribeOrderPush(order.trackingToken)
      setPlaced(order)
      window.scrollTo({ top: 0, behavior: 'auto' })
      clearSelection()
    } catch (error) {
      setServerError(
        error instanceof ApiError ? error : new ApiError('حصل خطأ مش متوقع. جرّب تاني.')
      )
    } finally {
      setSubmitting(false)
    }
  }

  /* ==================== شاشة التأكيد بعد الطلب ==================== */

  if (placed) {
    return (
      <div className="checkout shell checkout--done">
        <div className="cslip">
          <div className="paper cslip__paper checkout-done">
            <span className="checkout-done__mark" aria-hidden="true">
              <Icon name="check" size={30} strokeWidth={2.4} />
            </span>
            <h1 className="checkout-done__title">طلبك وصلنا</h1>
            <p className="checkout-done__number">
              رقم الطلب <b className="num" dir="ltr">#{placed.orderNumber}</b>
            </p>
            <p className="checkout-done__text">
              هنكلّمك على <span className="num">{phone}</span> نأكّد الطلب، وبعدها نجهّزه ونبعته
              لحد عندك.
            </p>
            <p className="checkout-done__total">
              الإجمالي <b className="num">{formatPrice(placed.total)}</b>
              {!placed.deliveryFee ? <small>+ التوصيل بيأكده معاك المطعم</small> : null}
            </p>
            <div className="checkout-done__actions">
              <WebPushButton trackingToken={placed.trackingToken} />
              {placed.trackingToken ? (
                <Link to={`/orders/${placed.trackingToken}`} className="btn btn--ink">
                  تابع طلبك
                </Link>
              ) : (
                <Link to="/orders" className="btn btn--ink">
                  طلباتي
                </Link>
              )}
              <Link to="/" className="checkout-done__back">
                ارجع للمنيو
              </Link>
              {isAndroidBrowser() && restaurant.app.apkUrl ? (
                <Link to="/app" className="checkout-done__app">
                  عايز إشعار بكل خطوة في طلبك؟ نزّل أبلكيشن بشندي
                </Link>
              ) : null}
            </div>
          </div>
          <div className="torn" aria-hidden="true" />
        </div>
      </div>
    )
  }

  /* ==================== الاختيارات فاضية ==================== */

  if (isEmpty) {
    return (
      <div className="checkout">
        <div className="shell">
          <div className="empty-state">
            <h1 className="empty-state__title">مفيش حاجة في طلبك لسه</h1>
            <p className="empty-state__text">افتح المنيو واختار اللي نفسك فيه.</p>
            <Link to="/" className="btn">
              افتح المنيو
            </Link>
          </div>
        </div>
      </div>
    )
  }

  /* ==================== صفحة الطلب ==================== */

  return (
    <div className="checkout">
      <div className="shell checkout__inner">
        <header className="checkout__head">
          <button type="button" className="checkout__back" onClick={() => navigate(-1)}>
            <Icon name="back" size={20} />
            رجوع للمنيو
          </button>
          <h1 className="checkout__title">تأكيد الطلب</h1>
        </header>

        <form className="checkout__form" onSubmit={handleSubmit} noValidate>
          <div className="checkout__closed">
            <ClosedNotice />
          </div>

          {/* ------------------ بياناتك ------------------ */}
          <section className="cbox paper">
            <h2 className="cbox__title">بياناتك</h2>

            <div className="cfield">
              <label htmlFor="name">الاسم</label>
              <input
                id="name"
                data-field="name"
                type="text"
                value={name}
                autoComplete="name"
                placeholder="اسمك كامل"
                aria-invalid={Boolean(errors.name)}
                onChange={(e) => {
                  setName(e.target.value)
                  setErrors((x) => ({ ...x, name: undefined }))
                }}
              />
              {errors.name ? <p className="cerr">{errors.name}</p> : null}
            </div>

            <div className="cfield">
              <label htmlFor="phone">رقم التليفون</label>
              <input
                id="phone"
                data-field="phone"
                type="tel"
                inputMode="numeric"
                dir="ltr"
                value={phone}
                autoComplete="tel"
                placeholder="01xxxxxxxxx"
                aria-invalid={Boolean(errors.phone)}
                onChange={(e) => {
                  setPhone(e.target.value)
                  setErrors((x) => ({ ...x, phone: undefined }))
                }}
              />
              {errors.phone ? (
                <p className="cerr">{errors.phone}</p>
              ) : (
                <p className="chint">هنكلّمك عليه نأكّد الطلب</p>
              )}
            </div>

            <div className="cfield">
              {savedAddresses.length ? (
                <fieldset className="caddr">
                  <legend>عنوان التوصيل</legend>
                  {savedAddresses.map((saved, index) => (
                    <div
                      key={formatSavedAddress(saved)}
                      className={`caddr__row ${addressChoice === index ? 'is-on' : ''}`}
                    >
                      <label className="caddr__option">
                        <input
                          type="radio"
                          name="address-choice"
                          checked={addressChoice === index}
                          onChange={() => {
                            setAddressChoice(index)
                            setErrors((x) => ({ ...x, area: undefined, address: undefined }))
                          }}
                        />
                        <span>
                          {saved.area ? <b className="caddr__area">{saved.area}</b> : null}
                          {saved.address}
                        </span>
                      </label>
                      <button
                        type="button"
                        className="caddr__remove"
                        onClick={() => removeSaved(index)}
                        aria-label={`امسح العنوان: ${formatSavedAddress(saved)}`}
                      >
                        <Icon name="close" size={16} />
                      </button>
                    </div>
                  ))}
                  <div className={`caddr__row ${addressChoice === 'new' ? 'is-on' : ''}`}>
                    <label className="caddr__option">
                      <input
                        type="radio"
                        name="address-choice"
                        checked={addressChoice === 'new'}
                        onChange={() => setAddressChoice('new')}
                      />
                      <span>عنوان تاني</span>
                    </label>
                  </div>
                </fieldset>
              ) : null}

              {needsArea ? (
                <div className="carea">
                  <label htmlFor="area">
                    {addressChoice === 'new' ? 'المنطقة' : 'العنوان ده في منطقة إيه؟'}
                  </label>
                  <input
                    id="area"
                    data-field="area"
                    type="text"
                    value={areaValue}
                    maxLength={60}
                    autoComplete="address-level3"
                    placeholder="اكتب منطقتك — مثلاً: المنيرة"
                    aria-invalid={Boolean(errors.area)}
                    onChange={(e) => {
                      setAreaValue(e.target.value)
                      setErrors((x) => ({ ...x, area: undefined }))
                    }}
                  />
                  {errors.area ? <p className="cerr">{errors.area}</p> : null}
                </div>
              ) : null}

              {addressChoice === 'new' ? (
                <label htmlFor="address" className="carea__next">
                  العنوان بالتفصيل
                </label>
              ) : null}

              {addressChoice === 'new' ? (
                <textarea
                  id="address"
                  data-field="address"
                  rows={3}
                  value={newAddress}
                  autoComplete="street-address"
                  placeholder="الشارع، رقم العمارة، الدور، الشقة، وأي علامة مميزة"
                  aria-invalid={Boolean(errors.address)}
                  onChange={(e) => {
                    setNewAddress(e.target.value)
                    setErrors((x) => ({ ...x, address: undefined }))
                  }}
                />
              ) : null}
              {errors.address ? <p className="cerr">{errors.address}</p> : null}
            </div>

            <div className="cfield">
              <label htmlFor="note">
                ملاحظات <span className="cfield__optional">اختياري</span>
              </label>
              <textarea
                id="note"
                rows={2}
                value={note}
                maxLength={300}
                placeholder="مثلاً: من غير شطة، أو العيش سخن"
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <label className="cremember">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>احفظ اسمي وتليفوني وعنواني على الجهاز ده للطلب الجاي</span>
            </label>
          </section>

          {/* ------------------ البون ------------------ */}
          <div className="checkout__side">
          <div className="cslip">
          <section className="cbox paper cslip__paper">
            <h2 className="cbox__title">طلبك</h2>

            <ul className="creview">
              {lines.map((line) => (
                <li className="creview__line" key={line.key}>
                  <div className="creview__info">
                    <p className="creview__name">{displayName(line.item.name)}</p>
                    {line.choiceSummary ? (
                      <p className="creview__choices">{line.choiceSummary}</p>
                    ) : null}
                    {line.note ? <p className="creview__note">«{line.note}»</p> : null}
                    <p className="creview__unit num">
                      {line.quantity} × {formatPrice(line.unitPrice)}
                    </p>
                  </div>

                  <p className="creview__total num">{formatPrice(line.lineTotal)}</p>
                </li>
              ))}
            </ul>

            <dl className="csum">
              <div>
                <dt>حساب الأصناف</dt>
                <dd className="num">{formatPrice(totals.subtotal)}</dd>
              </div>

              <div>
                <dt>التوصيل</dt>
                <dd className={totals.deliveryFee > 0 ? 'num' : 'csum__policy'}>
                  {totals.deliveryFee > 0 ? formatPrice(totals.deliveryFee) : 'بيحددها المطعم'}
                </dd>
              </div>

              <div className="csum__total">
                <dt>الإجمالي</dt>
                <dd className="num">{formatPrice(totals.total)}</dd>
              </div>
            </dl>

            {totals.deliveryFee === 0 ? (
              <p className="chint">
                الإجمالي ده حساب الأكل بس — رسوم التوصيل بيأكدها معاك المطعم في المكالمة.
              </p>
            ) : null}

            {belowMinimum ? (
              <p className="cerr">
                أقل طلب هو {formatPrice(MIN_ORDER_TOTAL)} — زوّد شوية عشان نقدر نبعتلك.
              </p>
            ) : null}
          </section>
          <div className="torn" aria-hidden="true" />
          </div>


          {/* ------------------ الأخطاء والإرسال ------------------ */}

          {serverError ? (
            <div className="calert" role="alert">
              <p className="calert__title">الطلب ماتبعتش</p>
              <p className="calert__text">{serverError.message}</p>
              {serverError.details?.length ? (
                <ul className="calert__list">
                  {serverError.details.map((detail, index) => (
                    <li key={index}>{detail.message}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}

          <button
            type="submit"
            className="btn checkout__submit"
            disabled={submitting || belowMinimum || !orderingOpen}
          >
            {submitting ? 'بنبعت الطلب…' : orderingOpen ? 'اطلب دلوقتي' : 'قافلين دلوقتي'}
            {!submitting ? (
              <span className="checkout__submit-total num">{formatPrice(totals.total)}</span>
            ) : null}
          </button>

          <p className="checkout__note">
            الدفع كاش عند الاستلام. هنكلّمك نأكّد الطلب قبل ما نجهّزه.
          </p>
          </div>
        </form>
      </div>
    </div>
  )
}

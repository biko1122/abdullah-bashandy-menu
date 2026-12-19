import { useEffect, useState } from 'react'
import { restaurant } from '../data/restaurant'
import { forgetCustomer } from '../utils/customerProfile'
import './Privacy.css'

const ORDERS_KEY = 'bashandy.orders.v1'

/**
 * سياسة الخصوصية — Google Play بيطلب لينك ليها قبل نشر الأبلكيشن.
 * مكتوبة بالكلام اللي الأبلكيشن بيعمله فعلًا: لو غيّرت إيه اللي بيتجمع
 * (إشعارات، حسابات…) لازم تعدّل الصفحة دي معاه.
 */
export default function Privacy() {
  const [cleared, setCleared] = useState(false)

  useEffect(() => {
    document.title = `سياسة الخصوصية — ${restaurant.name}`
  }, [])

  const clearDevice = () => {
    forgetCustomer()
    try {
      window.localStorage.removeItem(ORDERS_KEY)
    } catch {
      /* تجاهل */
    }
    setCleared(true)
  }

  return (
    <article className="privacy shell">
      <h1>سياسة الخصوصية</h1>
      <p className="privacy__lead">
        موقع وأبلكيشن {restaurant.name} للطلب أونلاين. هنا بنقول بوضوح إحنا بناخد إيه منك وبنعمل بيه
        إيه.
      </p>

      <h2>بناخد إيه</h2>
      <ul>
        <li>اسمك ورقم تليفونك وعنوان التوصيل اللي بتكتبهم وإنت بتطلب.</li>
        <li>الأصناف اللي طلبتها وملاحظاتك عليها.</li>
        <li>مفيش حسابات ولا باسوردات، ومش بنجمع موقعك الجغرافي ولا بيانات دفع (الدفع كاش عند الاستلام).</li>
      </ul>

      <h2>بنستخدمه في إيه</h2>
      <ul>
        <li>نجهّز طلبك ونوصّله، ونكلّمك نأكده لو احتجنا.</li>
        <li>المندوب بياخد العنوان ورقم التليفون عشان يوصلك.</li>
        <li>لو بعتلنا شكوى، بنستخدم رقمك عشان نرد عليك.</li>
      </ul>
      <p>مش بنبيع بياناتك ولا بنديها لأي حد برّه المحل.</p>

      <h2>بتتحفظ فين</h2>
      <ul>
        <li>الطلبات بتتحفظ عندنا على سيرفر آمن عشان حسابات المحل وأي شكوى بعدين.</li>
        <li>
          على جهازك إنت بس: اسمك وتليفونك وعناوينك (لو سبت «احفظ بياناتي» متعلّمة) وقايمة طلباتك، عشان
          تطلب أسرع المرة الجاية.
        </li>
      </ul>

      <h2>تمسح بياناتك إزاي</h2>
      <p>تقدر تمسح اللي متحفوظ على جهازك دلوقتي من الزرار ده:</p>
      <button type="button" className="btn btn--ghost" onClick={clearDevice} disabled={cleared}>
        {cleared ? 'اتمسحت من الجهاز ده' : 'امسح بياناتي وطلباتي من الجهاز ده'}
      </button>
      <p>
        ولو عايز نمسح طلباتك من عندنا كمان، كلّمنا على{' '}
        <a href={restaurant.contact.phone.href} className="num" dir="ltr">
          {restaurant.contact.phone.value}
        </a>
        .
      </p>

      <p className="privacy__updated">آخر تحديث: ديسمبر 2026</p>
    </article>
  )
}

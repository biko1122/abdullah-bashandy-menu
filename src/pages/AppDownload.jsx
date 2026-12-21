import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon/Icon'
import { BrandMark } from '../components/Ornaments/Ornaments'
import { restaurant } from '../data/restaurant'
import { isAndroidBrowser, isInstalledWebApp, isIOSBrowser } from '../utils/platform'
import qrImage from '../assets/qr-app.svg'
import './AppDownload.css'

const PERKS = [
  { title: 'إشعار بكل خطوة', text: 'اتقبل، جاهز، خرج مع المندوب — من غير ما تفتح حاجة.' },
  { title: 'طلبك في ضغطة', text: 'اسمك وعنوانك محفوظين، والطلب القديم يتعاد بزرار.' },
  { title: 'نفس المنيو ونفس الأسعار', text: 'زي الموقع بالظبط، بس أسرع على موبايلك.' },
]

/** «نزّل الأبلكيشن» — Google Play لو نزل عليه، والتحميل المباشر لحد ما ينزل. */
export default function AppDownload() {
  const { apkUrl, playStoreUrl } = restaurant.app
  const iPhone = isIOSBrowser()
  /* فاتح من كمبيوتر؟ الأسهل يصوّر الكود بموبايله بدل ما ينزّل ملف أندرويد على الكمبيوتر */
  const computer = !iPhone && !isAndroidBrowser()
  const ready = Boolean(apkUrl || playStoreUrl)

  useEffect(() => {
    document.title = `الأبلكيشن — ${restaurant.name}`
  }, [])

  return (
    <div className="appdl shell">
      <div className="appdl__icon" aria-hidden="true">
        <BrandMark size={84} />
      </div>
      <h1 className="appdl__title">
        أبلكيشن <span className="appdl__name">{restaurant.name}</span>
      </h1>
      <p className="appdl__lead">اطلب من موبايلك وتابع طلبك لحد ما يوصلك.</p>

      {!ready ? (
        <p className="appdl__soon">الأبلكيشن بيتجهّز وهينزل هنا قريب. لحد ما ينزل اطلب من الموقع عادي.</p>
      ) : iPhone ? (
        isInstalledWebApp() ? (
          <p className="appdl__installed">
            <Icon name="check" size={20} strokeWidth={2.6} />
            إنت فاتح بشندي من الشاشة الرئيسية — كده تمام
          </p>
        ) : (
          <section className="appdl__ios" aria-labelledby="appdl-ios">
            <h2 id="appdl-ios">ضيف بشندي على شاشة الآيفون</h2>
            <ol>
              <li>
                <span className="appdl__step-icon" aria-hidden="true">
                  <Icon name="share" size={22} />
                </span>
                <span>
                  دوس زرار <b>المشاركة</b> تحت في سفاري
                </span>
              </li>
              <li>
                <span className="appdl__step-icon" aria-hidden="true">
                  <Icon name="plusSquare" size={22} />
                </span>
                <span>
                  انزل واختار <b>«إضافة إلى الشاشة الرئيسية»</b>، وبعدين <b>«إضافة»</b>
                </span>
              </li>
              <li>
                <span className="appdl__step-icon appdl__step-icon--brand" aria-hidden="true">
                  <BrandMark size={26} />
                </span>
                <span>
                  افتح <b>بشندي</b> من الأيقونة، وبعد ما تطلب دوس «ابعتلي إشعار بكل خطوة»
                </span>
              </li>
            </ol>
            <p className="appdl__ios-note">
              لو فاتح الصفحة من فيسبوك أو واتساب، افتحها الأول في سفاري. الإشعارات محتاجة آيفون بنظام
              iOS 16.4 أو أحدث.
            </p>
          </section>
        )
      ) : computer ? (
        <div className="appdl__qr">
          <img src={qrImage} alt="كود QR لصفحة تحميل الأبلكيشن" width="200" height="200" />
          <p>صوّر الكود بكاميرا موبايلك — أندرويد هيحمّل الأبلكيشن، وآيفون هيوريك تضيفه إزاي.</p>
          {apkUrl ? (
            <a className="appdl__qr-direct" href={apkUrl} download>
              أو نزّل الملف هنا وانقله للموبايل
            </a>
          ) : null}
        </div>
      ) : (
        <div className="appdl__actions">
          {playStoreUrl ? (
            <a className="btn appdl__store" href={playStoreUrl} target="_blank" rel="noreferrer noopener">
              نزّله من Google Play
            </a>
          ) : null}
          {apkUrl ? (
            <a className={`btn ${playStoreUrl ? 'btn--ghost' : ''}`} href={apkUrl} download>
              نزّل الأبلكيشن (أندرويد)
            </a>
          ) : null}
        </div>
      )}

      <ul className="appdl__perks">
        {PERKS.map((perk) => (
          <li key={perk.title}>
            <Icon name="check" size={20} strokeWidth={2.4} />
            <span>
              <b>{perk.title}</b>
              {perk.text}
            </span>
          </li>
        ))}
      </ul>

      {apkUrl && !playStoreUrl && !iPhone ? (
        <section className="appdl__how" aria-labelledby="appdl-how">
          <h2 id="appdl-how">بعد ما يتحمّل</h2>
          <ol>
            <li>افتح الملف من الإشعارات أو من «التنزيلات».</li>
            <li>لو الموبايل سألك، اسمح بالتثبيت من المتصفح ده مرة واحدة.</li>
            <li>دوس «تثبيت»، وافتح أبلكيشن بشندي من الشاشة الرئيسية.</li>
          </ol>
        </section>
      ) : null}

      <Link to="/" className="appdl__back">
        ارجع للمنيو
      </Link>
    </div>
  )
}

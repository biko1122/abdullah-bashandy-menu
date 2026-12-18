import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import MenuLine from '../components/MenuLine/MenuLine'
import Slip from '../components/Slip/Slip'
import AppBanner from '../components/AppBanner/AppBanner'
import ItemModal from '../components/ItemModal/ItemModal'
import ClosedNotice from '../components/ClosedNotice/ClosedNotice'
import Icon from '../components/Icon/Icon'
import { BrandMark } from '../components/Ornaments/Ornaments'
import { categories } from '../data/categories'
import { useMenu } from '../context/MenuContext'
import { useUI } from '../context/UIContext'
import { restaurant } from '../data/restaurant'
import { formatNumber } from '../utils/currency'
import { searchItems } from '../utils/search'
import './Menu.css'

const POPULAR_ID = 'popular'

/**
 * الصفحة الرئيسية هي المنيو نفسه: الاسم والبحث فوق،
 * والأصناف سطور زي المنيو المطبوع، وطلبك بيتكتب في البون.
 */
export default function Menu() {
  const { menu, popularItems } = useMenu()
  const { activeItem, closeItem } = useUI()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [activeSection, setActiveSection] = useState(null)
  const chipsRef = useRef(null)

  useEffect(() => {
    document.title = `${restaurant.name} — اطلب أونلاين`
  }, [])

  const searching = query.trim().length > 0
  const results = useMemo(() => searchItems(menu, query), [menu, query])

  /* الأقسام اللي هتتعرض بأصنافها — والأكتر طلبًا الأول لو موجودة */
  const sections = useMemo(() => {
    const list = categories
      .map((category) => ({
        id: category.id,
        name: category.name,
        items: results.filter((item) => item.category === category.id),
      }))
      .filter((section) => section.items.length > 0)

    if (!searching && popularItems.length) {
      list.unshift({ id: POPULAR_ID, name: 'الأكتر طلبًا', items: popularItems })
    }
    return list
  }, [results, searching, popularItems])

  const counts = useMemo(
    () =>
      Object.fromEntries(
        categories.map((c) => [c.id, menu.filter((item) => item.category === c.id).length])
      ),
    [menu]
  )

  /* الروابط القديمة (?cat=foul) بتنزل على القسم على طول */
  useEffect(() => {
    const cat = searchParams.get('cat')
    if (!cat) return
    const timer = setTimeout(
      () => document.getElementById(`cat-${cat}`)?.scrollIntoView({ block: 'start' }),
      80
    )
    return () => clearTimeout(timer)
  }, [searchParams])

  /* القسم اللي قدامك دلوقتي بيتعلّم في الشريط اللاصق */
  useEffect(() => {
    const nodes = sections.map((s) => document.getElementById(`cat-${s.id}`)).filter(Boolean)
    if (!nodes.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActiveSection(visible[0].target.dataset.section)
      },
      { rootMargin: '-130px 0px -60% 0px' }
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [sections])

  /* الشريط بيلف لوحده عشان القسم الحالي يفضل باين.
     ⚠️ بنحرّك الشريط نفسه بس (scrollBy) — مش scrollIntoView، لأنها كانت
     بتحرّك الصفحة كلها كمان وتشد السكرول لورا وإنت نازل في المنيو. */
  useEffect(() => {
    const row = chipsRef.current
    const chip = row?.querySelector(`[data-chip="${activeSection}"]`)
    if (!row || !chip) return
    const rowBox = row.getBoundingClientRect()
    const chipBox = chip.getBoundingClientRect()
    const offset = chipBox.left + chipBox.width / 2 - (rowBox.left + rowBox.width / 2)
    if (Math.abs(offset) > 4) row.scrollBy({ left: offset, behavior: 'smooth' })
  }, [activeSection])

  const jumpTo = (id) => {
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const onSearch = (value) => {
    setQuery(value)
    if (value.trim() && window.scrollY < 200) {
      document.getElementById('menu-start')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="menu-page">
      <AppBanner />
      <section className="mhero">
        <div className="shell mhero__inner">
          <BrandMark size={92} className="mhero__mark" />
          <h1 className="mhero__title">{restaurant.name}</h1>
          <p className="mhero__lead">فول وطعمية وسندوتشات من سنة 1948. اختار، وإحنا نوصّل.</p>

          <label className="mhero__search">
            <Icon name="search" size={22} />
            <input
              type="search"
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="عايز تاكل إيه؟"
              aria-label="دوّر على صنف"
              enterKeyHint="search"
            />
            {query ? (
              <button type="button" onClick={() => setQuery('')} aria-label="امسح البحث">
                <Icon name="close" size={20} />
              </button>
            ) : null}
          </label>

          <ClosedNotice compact />

          <nav className="mindex" aria-label="أقسام المنيو">
            {categories.map((c) => (
              <a key={c.id} href={`#cat-${c.id}`} onClick={(e) => (e.preventDefault(), jumpTo(c.id))}>
                {c.name}
                <small className="num">{formatNumber(counts[c.id] || 0)}</small>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mchips" id="menu-start">
        <div className="shell">
          <div className="mchips__row" ref={chipsRef}>
            {sections.map((s) => (
              <button
                key={s.id}
                type="button"
                data-chip={s.id}
                aria-current={(activeSection ?? sections[0]?.id) === s.id ? 'true' : undefined}
                onClick={() => jumpTo(s.id)}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="shell mlayout">
        <div className="mlayout__menu" aria-live={searching ? 'polite' : undefined}>
          {searching ? (
            <p className="mresults">
              {results.length ? (
                <>
                  <span className="num">{formatNumber(results.length)}</span> نتيجة لـ «{query}»
                </>
              ) : null}
            </p>
          ) : null}

          {sections.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state__title">مش لاقيين «{query}»</p>
              <p className="empty-state__text">جرّب كلمة تانية، زي «فول» أو «طعمية».</p>
              <button type="button" className="btn" onClick={() => setQuery('')}>
                امسح البحث
              </button>
            </div>
          ) : (
            sections.map((section) => (
              <section
                key={section.id}
                className="msection"
                id={`cat-${section.id}`}
                data-section={section.id}
                aria-labelledby={`h-${section.id}`}
              >
                <h2 className="msection__title" id={`h-${section.id}`}>
                  {section.name}
                </h2>
                <ul className="msection__lines">
                  {section.items.map((item) => (
                    <MenuLine key={`${section.id}-${item.id}`} item={item} />
                  ))}
                </ul>
              </section>
            ))
          )}
        </div>

        <Slip />
      </div>

      <ItemModal item={activeItem} open={Boolean(activeItem)} onClose={closeItem} />
    </div>
  )
}

/**
 * ==========================================================================
 *  البحث في المنيو
 * ==========================================================================
 *  البحث بيشتغل على: اسم الصنف + الوصف + اسم القسم + الكلمات المفتاحية (tags).
 *
 *  وقبل المقارنة بنبسّط النص عشان الكتابة السريعة تلاقي برضه:
 *    "طعميه" تلاقي "طعمية"   |   "اسكندراني" تلاقي "إسكندراني"
 */

import { getCategory } from '../data/categories'
import { displayName } from './words'

/** تبسيط النص العربي: تشكيل، همزات، تاء مربوطة، ألف مقصورة. */
export const normalizeArabic = (text) =>
  String(text)
    .toLowerCase()
    .replace(/[ً-ْـ]/g, '') // تشكيل + تطويل
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim()

/** النص اللي بندوّر جوّاه لكل صنف. */
const haystackFor = (item) =>
  normalizeArabic(
    [item.name, displayName(item.name), item.description, getCategory(item.category)?.name, ...(item.tags || [])].join(' ')
  )

/**
 * كلمات بتتقال بأكتر من شكل — زي اللي البوت كان بيفهمه.
 * المفتاح والقيمة متبسّطين بـ normalizeArabic.
 */
const SYNONYMS = [
  ['طعميه', 'فلافل'],
  ['بطاطا', 'بطاطس'],
  ['سندوتش', 'ساندوتش'],
  /* المنيو بيكتبه «بتنجان» — والناس بتكتبه بأكتر من شكل */
  ['بتنجان', 'باذنجان', 'بالانجان', 'بدنجان'],
]

const variantsOf = (term) => {
  const variants = new Set([term])
  for (const group of SYNONYMS) {
    for (const word of group) {
      if (!term.includes(word)) continue
      for (const other of group) variants.add(term.replace(word, other))
    }
  }
  return [...variants]
}

/**
 * يرجّع الأصناف اللي فيها كلمة البحث (أو مرادفها: طعمية = فلافل).
 * لو البحث فاضي بيرجّع المنيو كله زي ما هو.
 */
export const searchItems = (items, query) => {
  const term = normalizeArabic(query)
  if (!term) return items
  const terms = variantsOf(term)
  return items.filter((item) => {
    const haystack = haystackFor(item)
    return terms.some((t) => haystack.includes(t))
  })
}

/**
 * ==========================================================================
 *  بيانات الزبون المحفوظة — على الجهاز ده بس (مفيش حسابات)
 * --------------------------------------------------------------------------
 *  الاسم والتليفون وآخر ٥ عناوين. بتتحفظ بعد أول طلب ناجح لو الزبون
 *  سايب «احفظ بياناتي» متعلّمة، وبتملا صفحة الطلب لوحدها المرة الجاية.
 *  الزبون يقدر يمسح أي عنوان، أو يشيل العلامة فمتتحفظش أصلًا.
 *
 *  كل عنوان = { area, address } — المنطقة لوحدها والتفاصيل لوحدها.
 *  العناوين القديمة (قبل خانة المنطقة) كانت نص بس، فبتتقري { area: '' }
 *  وصفحة الطلب بتطلب المنطقة لما الزبون يختار واحد منهم.
 * ==========================================================================
 */

const KEY = 'bashandy.profile.v1'
const MAX_ADDRESSES = 5

const empty = () => ({ name: '', phone: '', addresses: [] })

const toEntry = (value) => {
  if (typeof value === 'string') return value.trim() ? { area: '', address: value.trim() } : null
  if (value && typeof value === 'object' && typeof value.address === 'string' && value.address.trim()) {
    return {
      area: typeof value.area === 'string' ? value.area.trim() : '',
      address: value.address.trim(),
    }
  }
  return null
}

const sameEntry = (a, b) => a.area === b.area && a.address === b.address

/** للعرض: «المنيرة — 12 ش …» */
export const formatSavedAddress = ({ area, address }) => (area ? `${area} — ${address}` : address)

export const readProfile = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY) || 'null')
    if (!saved || typeof saved !== 'object') return empty()
    return {
      name: typeof saved.name === 'string' ? saved.name : '',
      phone: typeof saved.phone === 'string' ? saved.phone : '',
      addresses: Array.isArray(saved.addresses)
        ? saved.addresses.map(toEntry).filter(Boolean).slice(0, MAX_ADDRESSES)
        : [],
    }
  } catch {
    return empty()
  }
}

const write = (profile) => {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(profile))
  } catch {
    /* المتصفح مانع التخزين — الطلب شغال عادي */
  }
  return profile
}

/** بعد طلب ناجح: الاسم والتليفون، والعنوان بيطلع أول القايمة.
 *  لو كان محفوظ من غير منطقة، النسخة القديمة بتتشال والجديدة (بالمنطقة) مكانها. */
export const rememberCustomer = ({ name, phone, area, address }) => {
  const current = readProfile()
  const entry = { area: area.trim(), address: address.trim() }
  const rest = current.addresses.filter(
    (a) => !sameEntry(a, entry) && !(a.address === entry.address && !a.area)
  )
  return write({
    name: name.trim(),
    phone: phone.trim(),
    addresses: [entry, ...rest].slice(0, MAX_ADDRESSES),
  })
}

export const forgetAddress = (entry) => {
  const current = readProfile()
  return write({ ...current, addresses: current.addresses.filter((a) => !sameEntry(a, entry)) })
}

/** «امسح بياناتي» — بيشيل كل حاجة محفوظة عن الزبون من الجهاز */
export const forgetCustomer = () => {
  try {
    window.localStorage.removeItem(KEY)
  } catch {
    /* تجاهل */
  }
  return empty()
}

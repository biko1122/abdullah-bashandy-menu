/**
 * ==========================================================================
 *  بيانات الزبون المحفوظة — على الجهاز ده بس (مفيش حسابات)
 * --------------------------------------------------------------------------
 *  الاسم والتليفون وآخر ٥ عناوين. بتتحفظ بعد أول طلب ناجح لو الزبون
 *  سايب «احفظ بياناتي» متعلّمة، وبتملا صفحة الطلب لوحدها المرة الجاية.
 *  الزبون يقدر يمسح أي عنوان، أو يشيل العلامة فمتتحفظش أصلًا.
 * ==========================================================================
 */

const KEY = 'bashandy.profile.v1'
const MAX_ADDRESSES = 5

const empty = () => ({ name: '', phone: '', addresses: [] })

export const readProfile = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY) || 'null')
    if (!saved || typeof saved !== 'object') return empty()
    return {
      name: typeof saved.name === 'string' ? saved.name : '',
      phone: typeof saved.phone === 'string' ? saved.phone : '',
      addresses: Array.isArray(saved.addresses)
        ? saved.addresses.filter((a) => typeof a === 'string' && a.trim()).slice(0, MAX_ADDRESSES)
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

/** بعد طلب ناجح: الاسم والتليفون، والعنوان بيطلع أول القايمة */
export const rememberCustomer = ({ name, phone, address }) => {
  const current = readProfile()
  const clean = address.trim()
  const addresses = [clean, ...current.addresses.filter((a) => a !== clean)].slice(0, MAX_ADDRESSES)
  return write({ name: name.trim(), phone: phone.trim(), addresses })
}

export const forgetAddress = (address) => {
  const current = readProfile()
  return write({ ...current, addresses: current.addresses.filter((a) => a !== address) })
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

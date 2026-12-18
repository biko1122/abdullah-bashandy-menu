import { PushNotifications } from '@capacitor/push-notifications'
import { subscribePush } from '../utils/api'
import { isNativeApp } from '../utils/platform'

const TOKEN_KEY = 'bashandy.fcmToken'

/* توكن الموبايل بيتجاب مرة واحدة من Firebase وبيتحفظ */
const getDeviceToken = () =>
  new Promise((resolve, reject) => {
    const cached = window.localStorage.getItem(TOKEN_KEY)
    if (cached) return resolve(cached)

    let done = false
    const finish = (fn, value) => {
      if (done) return
      done = true
      fn(value)
    }
    PushNotifications.addListener('registration', ({ value }) => {
      try {
        window.localStorage.setItem(TOKEN_KEY, value)
      } catch {
        /* تجاهل */
      }
      finish(resolve, value)
    })
    PushNotifications.addListener('registrationError', (error) => finish(reject, error))
    PushNotifications.register().catch((error) => finish(reject, error))
    setTimeout(() => finish(reject, new Error('Firebase مردّش')), 15000)
  })

/**
 * بعد ما الطلب يتبعت من الأبلكيشن: نستأذن الزبون في الإشعارات (أول مرة بس)
 * ونربط الموبايل بالطلب ده. أي فشل هنا مبيأثرش على الطلب نفسه —
 * الزبون لسه يقدر يتابع من صفحة المتابعة.
 */
export const subscribeOrderPush = async (trackingToken) => {
  if (!isNativeApp() || !trackingToken) return false
  try {
    let permission = await PushNotifications.checkPermissions()
    if (permission.receive === 'prompt' || permission.receive === 'prompt-with-rationale') {
      permission = await PushNotifications.requestPermissions()
    }
    if (permission.receive !== 'granted') return false

    const token = await getDeviceToken()
    await subscribePush(trackingToken, token)
    return true
  } catch (error) {
    console.warn('الإشعارات مش شغالة:', error?.message ?? error)
    return false
  }
}

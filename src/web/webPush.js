/**
 * ==========================================================================
 *  إشعارات الموقع — للآيفون (بعد «إضافة للشاشة الرئيسية») وأي متصفح بيدعمها
 * --------------------------------------------------------------------------
 *  أبلكيشن الأندرويد ليه طريقته (src/native/push.js). هنا Web Push العادي:
 *  الزبون بيدوس زرار ← المتصفح يسأله ← بنبعت الاشتراك للسيرفر مع كود المتابعة.
 *  ⚠️ آيفون: لازم requestPermission تتنادى أول حاجة في الضغطة نفسها،
 *  عشان كده المفتاح بيتجاب قبلها وقت فتح الصفحة.
 * ==========================================================================
 */

import { fetchWebPushKey, subscribeWebPush } from '../utils/api'
import { isNativeApp } from '../utils/platform'

const DONE_KEY = (token) => `bashandy.webpush.${token}`

export const webPushSupported = () =>
  !isNativeApp() &&
  typeof window !== 'undefined' &&
  'serviceWorker' in navigator &&
  'PushManager' in window &&
  'Notification' in window

/** بيتسجل مرة لما الموقع يفتح — الـ worker ده للإشعارات بس، مفيهوش كاش */
export const registerServiceWorker = () => {
  if (!webPushSupported()) return
  navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
    /* مش مشكلة — الزرار مش هيظهر وخلاص */
  })
}

let keyPromise = null
export const loadWebPushKey = () => {
  if (!keyPromise) keyPromise = fetchWebPushKey().catch(() => null)
  return keyPromise
}

export const alreadySubscribed = (token) => {
  try {
    return window.localStorage.getItem(DONE_KEY(token)) === '1'
  } catch {
    return false
  }
}

const toUint8 = (base64) => {
  const padded = (base64 + '='.repeat((4 - (base64.length % 4)) % 4))
    .replace(/-/g, '+')
    .replace(/_/g, '/')
  const raw = window.atob(padded)
  return Uint8Array.from(raw, (c) => c.charCodeAt(0))
}

/** لازم تتنادى من ضغطة زرار. بترجّع 'on' أو 'denied' أو 'error'. */
export const enableWebPush = async (token, key) => {
  const permission = await Notification.requestPermission()
  if (permission !== 'granted') return 'denied'
  try {
    const registration = await navigator.serviceWorker.ready
    const subscription =
      (await registration.pushManager.getSubscription()) ||
      (await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: toUint8(key),
      }))
    await subscribeWebPush(token, subscription.toJSON())
    try {
      window.localStorage.setItem(DONE_KEY(token), '1')
    } catch {
      /* تجاهل */
    }
    return 'on'
  } catch {
    return 'error'
  }
}

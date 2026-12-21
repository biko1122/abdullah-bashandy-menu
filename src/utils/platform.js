import { Capacitor } from '@capacitor/core'

/** إحنا جوه أبلكيشن الموبايل (مش المتصفح)؟ */
export const isNativeApp = () => Capacitor.isNativePlatform()

/** متصفح على موبايل أندرويد — اللي ينفع نقوله «نزّل الأبلكيشن» */
export const isAndroidBrowser = () =>
  !isNativeApp() && typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent)

/** آيفون/آيباد — الأبلكيشن أندرويد بس، والآيفون بيضيف الموقع للشاشة الرئيسية */
export const isIOSBrowser = () =>
  !isNativeApp() &&
  typeof navigator !== 'undefined' &&
  (/iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))

/** الموقع مفتوح كأبلكيشن من الشاشة الرئيسية (مش جوه سفاري/كروم) */
export const isInstalledWebApp = () =>
  typeof window !== 'undefined' &&
  (window.navigator.standalone === true ||
    window.matchMedia?.('(display-mode: standalone)').matches === true)

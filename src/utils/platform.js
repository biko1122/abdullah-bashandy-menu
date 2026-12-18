import { Capacitor } from '@capacitor/core'

/** إحنا جوه أبلكيشن الموبايل (مش المتصفح)؟ */
export const isNativeApp = () => Capacitor.isNativePlatform()

/** متصفح على موبايل أندرويد — اللي ينفع نقوله «نزّل الأبلكيشن» */
export const isAndroidBrowser = () =>
  !isNativeApp() && typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent)

/** آيفون/آيباد — الأبلكيشن لسه أندرويد بس */
export const isIOSBrowser = () =>
  !isNativeApp() &&
  typeof navigator !== 'undefined' &&
  (/iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))

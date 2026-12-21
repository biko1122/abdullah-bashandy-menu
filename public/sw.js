/*
 * Service worker بتاع موقع بشندي — للإشعارات بس.
 * عمدًا مفيهوش fetch ولا كاش: المنيو والأسعار لازم تيجي من السيرفر دايمًا.
 * (آيفون: الإشعارات بتشتغل لما الموقع يتضاف للشاشة الرئيسية — iOS 16.4+)
 */
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

self.addEventListener('push', (event) => {
  let data = {}
  try {
    data = event.data ? event.data.json() : {}
  } catch {
    data = { title: 'بشندي', body: event.data ? event.data.text() : '' }
  }
  event.waitUntil(
    self.registration.showNotification(data.title || 'بشندي', {
      body: data.body || '',
      icon: '/pwa-192.png',
      badge: '/pwa-192.png',
      dir: 'rtl',
      lang: 'ar',
      tag: data.tag || undefined,
      data: { url: data.url || '/orders' },
    })
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = (event.notification.data && event.notification.data.url) || '/orders'
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((wins) => {
      for (const win of wins) {
        if ('focus' in win) {
          win.navigate(url)
          return win.focus()
        }
      }
      return self.clients.openWindow(url)
    })
  )
})

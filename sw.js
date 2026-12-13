// Service worker: only for phone notifications (no offline cache).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let m = {};
  try { m = e.data.json(); } catch (x) { /* empty push */ }
  e.waitUntil(self.registration.showNotification(m.title || 'เตือนความจำ', { body: m.body || '', icon: 'icon-192.png' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then(l => l.length ? l[0].focus() : self.clients.openWindow('./')));
});

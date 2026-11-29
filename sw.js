self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).catch(() => new Response('इंटरनेट नहीं है। नेट चालू करके फिर खोलिए।', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }))
    );
  }
});

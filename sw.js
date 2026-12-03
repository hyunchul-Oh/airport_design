self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // 기밀 도면 보안상 오프라인 캐싱 없이 네트워크 직접 처리
  event.respondWith(fetch(event.request));
});
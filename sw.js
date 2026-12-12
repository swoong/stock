// 단타 상황판: 홈 화면 앱 설치용 서비스 워커. 저장(캐시)은 하지 않고 항상 최신 화면을 받아요.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { });

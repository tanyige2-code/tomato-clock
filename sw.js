const CACHE_NAME = 'pomodoro-v1';
const ASSETS = [
  './',
  './index.html',
  // './alarm.mp3', // 你的音效
  './manifest.json'
];

// 1. 安装时：把文件存进缓存
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// 2. 运行时：拦截请求，优先使用缓存
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
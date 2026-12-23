// Cache only Väderkoll's fixed shell. External weather requests use browser caching.
const VERSION = 'vaderkoll-shell-v5';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
const TIMEOUT_MS = 4000;   // dålig mobiltäckning: vänta högst så här länge innan cachen används

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {   // städa bort gamla versioner
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter(k => ['vk-v1', 'vk-v2', 'vaderkoll-shell-v3', 'vaderkoll-shell-v4'].includes(k)).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  url.search = url.hash = '';
  const key = url.href;
  if (!SHELL.some(path => new URL(path, self.registration.scope).href === key)) return;
  let saved;
  e.waitUntil(new Promise(resolve => { saved = resolve; }));
  const netReq = fetch(key, { cache: req.mode === 'navigate' ? 'no-cache' : 'default', credentials: 'same-origin' });
  const net = netReq.then((res) => {
    saved(res.ok && !res.redirected ? caches.open(VERSION).then((c) => c.put(key, res.clone())).catch(() => {}) : null);
    return res;
  }, (err) => { saved(); throw err; });
  e.respondWith(networkFirst({ url: key, mode: req.mode }, net));
});

async function networkFirst(req, net) {
  const timeout = new Promise((resolve) => setTimeout(resolve, TIMEOUT_MS));
  try {
    const res = await Promise.race([net, timeout]);
    if (res) return res;
  } catch (err) { /* inget nät – faller tillbaka på cachen */ }
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req.url)
    || (req.mode === 'navigate' ? await cache.match('./index.html') : null);
  return hit || net;   // ingen kopia: vänta in nätet (eller dess fel)
}

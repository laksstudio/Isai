// Keeps the app itself on the phone so it opens with no signal.
// Songs live in the browser's database, not here.
// You don't need to edit this file for a new version: add an entry at the top of CHANGELOG.md instead.
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'font.woff2', 'icon-180.png', 'icon-512.png', 'CHANGELOG.md'];
const POINT = 'isai-now';                       // remembers which complete copy is in use
const topVersion = t => t.match(/^##\s*\[?v?(\d+\.\d+\.\d+(?:-[a-z]+\.\d+)?)/m)?.[1];

// Which copy to open. If the noted one is gone, use any complete copy, so Isai always opens.
const current = async () => {
  const v = await (await (await caches.open(POINT)).match('now'))?.text(); if (v && await caches.has('isai-' + v)) return v;
  return (await caches.keys()).find(k => k.startsWith('isai-') && k !== POINT)?.slice(5);
};

// Isai only runs the script named by its fingerprint. A page whose two don't match wouldn't open, so never switch to it.
const sameMark = async t => {
  const want = t.match(/script-src '(sha256-[^']+)'/)?.[1]; if (!want) return true;
  const code = t.slice(t.lastIndexOf('<script>') + 8, t.lastIndexOf('</scr' + 'ipt>')).replace(/\r\n?/g, '\n');
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code))); return want === 'sha256-' + btoa(String.fromCharCode(...h));
};

// Download a whole version first, and only switch to it when every file has arrived.
const fill = async want => {
  const tag = '?v=' + (want || Date.now()), got = await Promise.all(FILES.map(async f => {
    const r = await fetch(f + tag, { cache: 'no-store' }); if (!r.ok || r.redirected) throw new Error(f + ' ' + r.status); return [f, r];
  }));
  const log = got.find(g => g[0] === 'CHANGELOG.md')[1], v = topVersion(await log.clone().text());
  if (!v || (want && v !== want && !v.startsWith(want + '-')))   // versions before the betas ask for 15.3.0 and get 15.3.0-beta.1
    throw new Error('That version isn’t complete yet');
  if (!await sameMark(await got.find(g => g[0] === 'index.html')[1].clone().text())) throw new Error('That version isn’t complete yet');
  const c = await caches.open('isai-' + v); for (const [f, r] of got) await c.put(f, r);
  await (await caches.open(POINT)).put('now', new Response(v)); return v;
};
const tidy = async () => { const v = await current(); if (!v) return; for (const k of await caches.keys()) if (/^(sleeve|isai)-/.test(k) && k !== POINT && k !== 'isai-' + v) await caches.delete(k); };

self.addEventListener('install', e => e.waitUntil(fill().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(tidy().then(() => self.clients.claim())));

// The app asks for a new version only after you tap Update.
self.addEventListener('message', e => {
  if (!e.data?.update) return; const back = m => e.ports[0]?.postMessage(m);
  e.waitUntil(fill(e.data.update).then(tidy).then(() => back({ ok: true }), x => back({ ok: false, why: String(x.message || x) })));
});

// Open from the saved copy. Anything that isn't part of the app goes to the network.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || /[?&](v|fresh)=/.test(url.search)) return;
  e.respondWith((async () => {
    const v = await current(), hit = v && await (await caches.open('isai-' + v)).match(e.request, { ignoreSearch: true });
    return hit || fetch(e.request);
  })());
});

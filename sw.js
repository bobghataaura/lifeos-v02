'use strict';

const cacheName = 'lifeos-pwa-v02.1.0';
const base = new URL('./',self.location);
const documents = new Map([
  [base.pathname, './index.html'],
  [base.pathname+'index.html', './index.html'],
  [base.pathname+'one-touch.html', './one-touch.html']
]);
const shell = [
  './index.html','./one-touch.html','./style.css','./app.js','./manifest.webmanifest',
  './icons/apple-touch-icon.png','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png'
].map(path => new URL(path,base).href);

self.addEventListener('install',event => {
  event.waitUntil(caches.open(cacheName)
    .then(cache => cache.addAll(shell.map(url => new Request(url,{cache:'reload'}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate',event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('lifeos-pwa-') && key !== cacheName)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
async function openDocument(request, path) {
  try {
    const response = await fetch(request);
    if (response.status < 500) return response;
  } catch {
    // An installed app can still open its cached pages when the network is unavailable.
  }
  return (await caches.open(cacheName)).match(new URL(path,base).href).then(cached => cached || Response.error());
}
self.addEventListener('fetch',event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return;

  if (event.request.mode === 'navigate' && documents.has(url.pathname)) {
    event.respondWith(openDocument(event.request,documents.get(url.pathname)));
    return;
  }
  if (shell.includes(url.href)) {
    event.respondWith(caches.open(cacheName).then(cache => cache.match(event.request)).then(cached => cached || fetch(event.request)));
  }
});

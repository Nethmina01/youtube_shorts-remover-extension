// Lightweight service worker for Manifest V3.
// Currently no runtime background logic is required, but the worker
// ensures the extension can claim clients and activate immediately.

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  self.clients.claim();
});

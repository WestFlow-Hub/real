// PR.Social Assistant Android v5.9.0 — Anti-veille & synchro réseau WebView
(function () {
  'use strict';
  if (window.__prAndroidMainHooksInstalled) return;
  window.__prAndroidMainHooksInstalled = true;

  const isPrSocial = /(?:^|\.)pr\.social$/i.test(location.hostname);

  // 1. Empêcher PR.Social et Instagram de détecter la mise en arrière-plan
  try {
    const DocProto = Document && Document.prototype;
    if (DocProto) {
      Object.defineProperty(DocProto, 'hidden', { configurable: true, get: () => false });
      Object.defineProperty(DocProto, 'webkitHidden', { configurable: true, get: () => false });
      Object.defineProperty(DocProto, 'visibilityState', { configurable: true, get: () => 'visible' });
      Object.defineProperty(DocProto, 'webkitVisibilityState', { configurable: true, get: () => 'visible' });
      DocProto.hasFocus = function () { return true; };
      const origDocAdd = DocProto.addEventListener;
      if (typeof origDocAdd === 'function') {
        DocProto.addEventListener = function (type, listener, options) {
          const t = String(type || '').toLowerCase();
          if ((t === 'visibilitychange' || t === 'webkitvisibilitychange') && !(options && options.__prBotInternal)) {
            return;
          }
          return origDocAdd.call(this, type, listener, options);
        };
      }
    }
    const origWinAdd = window.addEventListener;
    if (typeof origWinAdd === 'function') {
      window.addEventListener = function (type, listener, options) {
        const t = String(type || '').toLowerCase();
        if ((t === 'visibilitychange' || t === 'webkitvisibilitychange' || t === 'pagehide' || t === 'freeze') && !(options && options.__prBotInternal)) {
          return;
        }
        return origWinAdd.call(this, type, listener, options);
      };
    }
  } catch (_) {}

  if (!isPrSocial) return;

  // 2. Interception passive fetch/XHR pour la synchro En vérification -> Payée
  const NET_RE = /task|verify|check|complete|confirm|submit|history|worker|earned|submission|status|\/api\//i;
  const ASSET_RE = /\.(?:png|jpe?g|webp|svg|woff2?|css|js|ico)(?:\?|$)/i;

  function forwardPayload(url, body) {
    try {
      if (typeof globalThis.__prExtIngestNetPayload === 'function') {
        globalThis.__prExtIngestNetPayload(url, body);
      }
    } catch (_) {}
  }

  try {
    if (typeof window.fetch === 'function' && !window.__prAndroidFetchHooked) {
      window.__prAndroidFetchHooked = true;
      const origFetch = window.fetch;
      window.fetch = function () {
        const reqArg = arguments[0];
        const reqUrl = typeof reqArg === 'string' ? reqArg : (reqArg && reqArg.url) || '';
        const p = origFetch.apply(this, arguments);
        try {
          if (reqUrl && !ASSET_RE.test(reqUrl) && NET_RE.test(reqUrl)) {
            p.then((res) => {
              try {
                if (!res || !res.ok || typeof res.clone !== 'function') return;
                const ct = (res.headers && res.headers.get('content-type')) || '';
                if (!ct || /json|text\/plain|x-component/i.test(ct)) {
                  res.clone().text().then((txt) => {
                    if (txt && txt.length <= 250000) forwardPayload(reqUrl, txt);
                  }).catch(() => {});
                }
              } catch (_) {}
            }).catch(() => {});
          }
        } catch (_) {}
        return p;
      };
    }
  } catch (_) {}

  try {
    if (typeof XMLHttpRequest !== 'undefined' && XMLHttpRequest.prototype && !XMLHttpRequest.prototype.__prAndroidXhrHooked) {
      XMLHttpRequest.prototype.__prAndroidXhrHooked = true;
      const origOpen = XMLHttpRequest.prototype.open;
      const origSend = XMLHttpRequest.prototype.send;
      XMLHttpRequest.prototype.open = function (_method, url) {
        this.__prAndroidUrl = url ? String(url) : '';
        return origOpen.apply(this, arguments);
      };
      XMLHttpRequest.prototype.send = function () {
        const xhr = this;
        const urlStr = xhr.__prAndroidUrl || '';
        if (urlStr && !ASSET_RE.test(urlStr) && NET_RE.test(urlStr)) {
          xhr.addEventListener('load', () => {
            try {
              const txt = xhr.responseText || '';
              if (txt && txt.length <= 250000) forwardPayload(urlStr, txt);
            } catch (_) {}
          });
        }
        return origSend.apply(this, arguments);
      };
    }
  } catch (_) {}
})();

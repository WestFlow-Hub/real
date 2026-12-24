// PR.Social Assistant Android v5.9.0 — Bridge GM_* vers Kotlin @JavascriptInterface
(function () {
  'use strict';
  if (globalThis.__PR_ANDROID_BRIDGE_LOADED__) return;
  globalThis.__PR_ANDROID_BRIDGE_LOADED__ = true;

  const native = globalThis.PRSocialAndroid;
  const listeners = new Map();
  const pendingXhr = new Map();
  let xhrSeq = 1;

  function notifyKey(key, oldVal, newVal, remote) {
    const list = listeners.get(key);
    if (!list || list.length === 0) return;
    for (const fn of list.slice()) {
      try {
        fn(key, oldVal, newVal, Boolean(remote));
      } catch (_) {}
    }
  }

  function gmGetValue(key, defaultValue) {
    try {
      if (native && typeof native.getValue === 'function') {
        const raw = native.getValue(String(key));
        if (raw === null || raw === undefined || raw === '__PR_MISSING__') {
          return defaultValue;
        }
        try {
          return JSON.parse(raw);
        } catch (_) {
          return raw;
        }
      }
    } catch (_) {}
    return defaultValue;
  }

  function gmSetValue(key, value) {
    const k = String(key);
    const oldVal = gmGetValue(k, undefined);
    try {
      if (native && typeof native.setValue === 'function') {
        if (value === null || value === undefined) {
          native.removeValue(k);
        } else {
          native.setValue(k, JSON.stringify(value));
        }
      }
    } catch (_) {}
    notifyKey(k, oldVal, value === undefined ? null : value, false);
  }

  function gmAddValueChangeListener(key, callback) {
    if (typeof callback !== 'function') return '';
    const k = String(key);
    if (!listeners.has(k)) listeners.set(k, []);
    listeners.get(k).push(callback);
    return k + ':' + listeners.get(k).length;
  }

  function gmOpenInTab(url, opts) {
    const options = typeof opts === 'boolean' ? { active: !opts } : (opts || {});
    const proxy = {
      closed: false,
      close() {
        if (proxy.closed) return;
        proxy.closed = true;
        try {
          if (native && typeof native.closeIgTab === 'function') native.closeIgTab();
        } catch (_) {}
      },
      focus() {
        try {
          if (native && typeof native.showIgTab === 'function') native.showIgTab();
        } catch (_) {}
      },
    };
    try {
      if (native && typeof native.openIgTab === 'function') {
        native.openIgTab(String(url || ''), Boolean(options.active));
      }
    } catch (_) {}
    return proxy;
  }

  function gmXmlhttpRequest(opts) {
    const o = opts || {};
    const id = 'xhr_' + xhrSeq++;
    pendingXhr.set(id, o);
    try {
      if (native && typeof native.xmlHttpRequest === 'function') {
        native.xmlHttpRequest(
          id,
          String(o.method || 'GET'),
          String(o.url || ''),
          JSON.stringify(o.headers || {}),
          o.data != null ? String(o.data) : '',
          Number(o.timeout || 8000)
        );
        return;
      }
    } catch (_) {}
    pendingXhr.delete(id);
    if (typeof o.onerror === 'function') {
      o.onerror({ status: 0, responseText: '', responseHeaders: '', finalUrl: o.url || '' });
    }
  }

  // Callbacks appelés depuis Kotlin (WebViewEngine / BotBridge)
  globalThis.__prAndroidOnValueChanged = function (key, rawNewVal) {
    let parsed = null;
    if (rawNewVal !== null && rawNewVal !== undefined && rawNewVal !== '__PR_MISSING__') {
      try {
        parsed = JSON.parse(rawNewVal);
      } catch (_) {
        parsed = rawNewVal;
      }
    }
    notifyKey(String(key), undefined, parsed, true);
  };

  globalThis.__prAndroidOnXhrResult = function (id, payloadJson) {
    const req = pendingXhr.get(id);
    if (!req) return;
    pendingXhr.delete(id);
    let data = { status: 0, responseText: '', responseHeaders: '', finalUrl: '' };
    try {
      data = JSON.parse(payloadJson);
    } catch (_) {}
    if (data.error) {
      if (data.timeout && typeof req.ontimeout === 'function') req.ontimeout(data);
      else if (typeof req.onerror === 'function') req.onerror(data);
      return;
    }
    if (typeof req.onload === 'function') req.onload(data);
  };

  globalThis.GM_getValue = gmGetValue;
  globalThis.GM_setValue = gmSetValue;
  globalThis.GM_addValueChangeListener = gmAddValueChangeListener;
  globalThis.GM_openInTab = gmOpenInTab;
  globalThis.GM_xmlhttpRequest = gmXmlhttpRequest;
  globalThis.__prExtCloseSelf = function () {
    try {
      if (native && typeof native.closeIgTab === 'function') native.closeIgTab();
    } catch (_) {}
  };
  globalThis.__prExtIsAndroid = true;
  globalThis.__PR_EXT_READY__ = Promise.resolve(true);
})();

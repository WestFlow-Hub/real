// PR.Social Assistant Android v5.9.0 — Moteur unifié WebView
(function () {
  'use strict';
  if (globalThis.__PR_ANDROID_ENGINE_STARTED__) return;
  globalThis.__PR_ANDROID_ENGINE_STARTED__ = true;

  const STORAGE_KEY_STATS = 'prsocial_bot_v4_ig_stats';
  const STORAGE_KEY_POS = 'prsocial_bot_v4_hud_pos';
  const STORAGE_KEY_CFG = 'prsocial_bot_v4_ig_cfg';
  const STORAGE_KEY_LAST_RELOAD = 'prsocial_bot_v4_last_reload';
  const KEY_PENDING_ACTION = 'prsocial_bot_v4_pending_action';
  const KEY_IG_HEARTBEAT = 'prsocial_bot_v4_ig_heartbeat';
  const KEY_ACTION_DONE = 'prsocial_bot_v4_action_done';
  const KEY_COMMITTED_TASK = 'prsocial_bot_v5_committed_task';
  const KEY_BG_PING = 'prsocial_bot_v5_bg_ping';
  const KEY_IG_AUTH = 'prsocial_bot_v5_ig_auth';
  const KEY_REFERRAL_VERIFIED = 'prsocial_bot_v5_referral_check';
  const KEY_REFERRAL_CLAIMED_USER = 'prsocial_bot_v5_referral_claimed_user';
  const KEY_SPONSOR_FRIENDS = 'prsocial_bot_v5_sponsor_friends';
  function __prUtf8(s){
    if(typeof TextEncoder!=='undefined')return new TextEncoder().encode(String(s));
    const u=unescape(encodeURIComponent(String(s))),o=new Uint8Array(u.length);
    for(let i=0;i<u.length;i++)o[i]=u.charCodeAt(i);
    return o;
  }
  function __prSha256Hex(str){
    const K=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298];
    const r=(x,n)=>(x>>>n)|(x<<(32-n));
    const b=__prUtf8(str);
    const bl=b.length*8,pl=Math.ceil((b.length+9)/64)*64;
    const p=new Uint8Array(pl);p.set(b);p[b.length]=0x80;
    const dv=new DataView(p.buffer);
    dv.setUint32(pl-8,Math.floor(bl/0x100000000),false);
    dv.setUint32(pl-4,bl>>>0,false);
    let h0=0x6a09e667,h1=0xbb67ae85,h2=0x3c6ef372,h3=0xa54ff53a,h4=0x510e527f,h5=0x9b05688c,h6=0x1f83d9ab,h7=0x5be0cd19;
    const w=new Uint32Array(64);
    for(let o=0;o<pl;o+=64){
      for(let i=0;i<16;i++)w[i]=dv.getUint32(o+i*4,false);
      for(let i=16;i<64;i++){const s0=r(w[i-15],7)^r(w[i-15],18)^(w[i-15]>>>3);const s1=r(w[i-2],17)^r(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)>>>0;}
      let a=h0,bb=h1,c=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
      for(let i=0;i<64;i++){
        const S1=r(e,6)^r(e,11)^r(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+w[i])>>>0;
        const S0=r(a,2)^r(a,13)^r(a,22),mj=(a&bb)^(a&c)^(bb&c),t2=(S0+mj)>>>0;
        h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=bb;bb=a;a=(t1+t2)>>>0;
      }
      h0=(h0+a)>>>0;h1=(h1+bb)>>>0;h2=(h2+c)>>>0;h3=(h3+d)>>>0;h4=(h4+e)>>>0;h5=(h5+f)>>>0;h6=(h6+g)>>>0;h7=(h7+h)>>>0;
    }
    return [h0,h1,h2,h3,h4,h5,h6,h7].map(n=>n.toString(16).padStart(8,'0')).join('');
  }
  const SPONSOR_LOCK = {"enabled":false,"sponsor":"drthe","referralUrl":"","verifyUrl":"","allowedUsers":["randi5","soniar12","jojob12","tax04"],"allowedHashes":["1a6c8f2cfedd37f7517003df5b6ab521887ac8cec0df42279e4260dfbc46848b","242264b8810b7d452cd0f57383cb7d7557e7dc670333520290669d032b21d66b","4c6557462103beb9fbf456b3c50135b84bdabfa6e038402e13ddf91df603c5ea","9a615dcadc671591f2bfee79a5991f16b84006f193801355254678aa89d6f72d"]};
  const SPONSOR_LOCK_SIG = "05795114ccdaf3233242177b54e2c7040d8ca82ec92b5b26c2c20fe993039a4a";
  function __prHashRefUser(s, u) {
    const sc = String(s || '').trim().replace(/^@+/, '').toLowerCase().replace(/[^a-z0-9_.-]/g, '') || 'global';
    const uc = String(u || '').trim().replace(/^@+/, '').toLowerCase().replace(/[^a-z0-9_.-]/g, '');
    return __prSha256Hex('prref:' + sc + ':' + uc);
  }
  function __prVerifySponsorIntegrity() {
    try {
      const hs = Array.isArray(SPONSOR_LOCK && SPONSOR_LOCK.allowedHashes) ? Array.from(new Set(SPONSOR_LOCK.allowedHashes)).sort() : [];
      const sp = String((SPONSOR_LOCK && SPONSOR_LOCK.sponsor) || '').trim().replace(/^@+/, '').toLowerCase().replace(/[^a-z0-9_.-]/g, '');
      const canonical = [
        SPONSOR_LOCK && SPONSOR_LOCK.enabled ? '1' : '0',
        sp,
        String((SPONSOR_LOCK && SPONSOR_LOCK.referralUrl) || '').trim(),
        String((SPONSOR_LOCK && SPONSOR_LOCK.verifyUrl) || '').trim(),
        ...hs,
      ].join('|');
      return __prSha256Hex('prsig:v59:' + canonical) === SPONSOR_LOCK_SIG;
    } catch (_) {
      return false;
    }
  }

  const BG_PRESETS = [{"id":"light","name":"Blanc Pur","bg":"#ffffff"},{"id":"cream","name":"Crème Doux","bg":"#faf8f5"},{"id":"sky","name":"Bleu Brume","bg":"#f0f7ff"},{"id":"slate","name":"Ardoise","bg":"#0f172a"},{"id":"midnight","name":"Noir Minuit","bg":"#09090b"},{"id":"ocean","name":"Océan Nuit","bg":"#0b1d36"},{"id":"forest","name":"Vert Forêt","bg":"#06261d"},{"id":"plum","name":"Prune Sombre","bg":"#1e102e"}];
  const ACCENT_PRESETS = [{"id":"emerald","name":"Émeraude","hex":"#059669"},{"id":"blue","name":"Bleu","hex":"#2563eb"},{"id":"indigo","name":"Indigo","hex":"#4f46e5"},{"id":"violet","name":"Violet","hex":"#7c3aed"},{"id":"rose","name":"Rose","hex":"#db2777"},{"id":"amber","name":"Ambre","hex":"#d97706"},{"id":"teal","name":"Sarcelle","hex":"#0d9488"},{"id":"crimson","name":"Corail","hex":"#e11d48"}];

  const DEFAULT_CONFIG = {
    "cfgVersion": "5.2",
    "botTitle": "PR.Social Assistant",
    "hudTheme": "light",
    "hudBgColor": "#ffffff",
    "hudAccentColor": "#059669",
    "executionMode": "background_tab",
    "strictNoDrop": true,
    "backgroundKeepAlive": true,
    "filters": {
      "igFollow": true,
      "igLike": true
    },
    "autoExecuteSocialTab": true,
    "autoCloseSocialTab": true,
    "autoPauseOnIgError": true,
    "autoRefreshOnEmpty": true,
    "delays": {
      "searchSec": 0.4,
      "openSec": 0.3,
      "socialActionSec": 0.8,
      "postActionDwellSec": 1.8,
      "verifySec": 0.9,
      "slowNetMaxWaitSec": 18,
      "confirmMaxWaitSec": 18,
      "interTaskCooldownSec": 5,
      "emptyRefreshSec": 8,
      "jitterPercent": 5
    },
    "minPlacesLeft": 1,
    "startLine": 1,
    "maxDailyTasks": 1000,
    "selectors": {
      "taskCard": "[data-task-id], .task-card, .task-item",
      "startButton": "button.start-task, button[data-action=\"start\"]",
      "verifyButton": "button.verify-task, button[data-action=\"verify\"]",
      "skipButton": "button.skip-task, button[data-action=\"skip\"]",
      "rewardText": ".task-reward, .reward-amount",
      "balanceText": ".today-earnings, .user-balance"
    }
  };

  function loadConfig() {
    try {
      const saved = GM_getValue(STORAGE_KEY_CFG, null);
      if (saved) {
        const parsed = typeof saved === 'string' ? JSON.parse(saved) : saved;
        const merged = {
          ...DEFAULT_CONFIG,
          ...parsed,
          filters: { ...DEFAULT_CONFIG.filters, ...(parsed.filters || {}) },
          delays: { ...DEFAULT_CONFIG.delays, ...(parsed.delays || {}) },
          selectors: { ...DEFAULT_CONFIG.selectors, ...(parsed.selectors || {}) },
        };
        if (merged.autoRefreshOnEmpty == null) merged.autoRefreshOnEmpty = true;
        if (merged.strictNoDrop == null) merged.strictNoDrop = true;
        if (merged.backgroundKeepAlive == null) merged.backgroundKeepAlive = true;
        if (!merged.delays.emptyRefreshSec) merged.delays.emptyRefreshSec = 8;
        if (!merged.hudBgColor) {
          merged.hudBgColor = merged.hudTheme === 'slate' ? '#0f172a' : '#ffffff';
        }
        if (!merged.hudAccentColor) {
          merged.hudAccentColor = '#059669';
        }
        if (parsed.cfgVersion !== '5.2') {
          merged.cfgVersion = '5.2';
          merged.strictNoDrop = true;
          merged.minPlacesLeft = Math.max(1, Number(merged.minPlacesLeft) || 1);
          merged.autoRefreshOnEmpty = true;
          merged.delays.interTaskCooldownSec = Math.max(5.0, Number(merged.delays.interTaskCooldownSec) || 5.0);
          merged.delays.slowNetMaxWaitSec = Math.max(12, Number(merged.delays.slowNetMaxWaitSec) || 18);
          merged.delays.socialActionSec = 0.8;
          merged.delays.postActionDwellSec = Math.max(1.5, Number(merged.delays.postActionDwellSec) || 1.8);
          merged.delays.verifySec = 1.0;
          merged.delays.emptyRefreshSec = Math.max(4, Number(merged.delays.emptyRefreshSec) || 8);
          merged.delays.searchSec = 0.4;
          merged.delays.openSec = 0.3;
          if (!parsed.executionMode) merged.executionMode = 'background_tab';
          GM_setValue(STORAGE_KEY_CFG, JSON.stringify(merged));
        }
        return merged;
      }
    } catch (e) {
      console.warn('[PR.Social Assistant] Config fallback:', e);
    }
    return structuredClone(DEFAULT_CONFIG);
  }

  let cfg = loadConfig();
  const hostName = location.hostname.toLowerCase();

  const nativeSetTimeout = window.setTimeout.bind(window);
  const nativeClearTimeout = window.clearTimeout.bind(window);

  // --- Moteur anti-veille navigateur (document-start + Web Worker + Audio + Web Lock) ---
  const bgTimer = (function createBgTimer() {
    let nextId = 1;
    let worker = null;
    let workerReady = false;
    let workerFailed = false;
    const callbacks = new Map();
    const fallbackIds = new Map();

    try {
      const workerCode = [
        'const t=new Map();',
        'self.onmessage=function(e){',
        '  const d=e.data||{};',
        '  if(d.c==="ping"){self.postMessage({c:"pong"});return;}',
        '  if(d.c==="set"){',
        '    if(t.has(d.i)){clearTimeout(t.get(d.i));}',
        '    t.set(d.i,setTimeout(function(){t.delete(d.i);self.postMessage({c:"fire",i:d.i});},Math.max(0,d.ms||0)));',
        '  }else if(d.c==="clr"){',
        '    if(t.has(d.i)){clearTimeout(t.get(d.i));t.delete(d.i);}',
        '  }',
        '};',
      ].join('');
      const blob = new Blob([workerCode], { type: 'application/javascript' });
      const blobUrl = URL.createObjectURL(blob);
      worker = new Worker(blobUrl);
      worker.onmessage = (ev) => {
        const msg = ev && ev.data ? ev.data : {};
        if (msg.c === 'pong') {
          workerReady = true;
          try { URL.revokeObjectURL(blobUrl); } catch (_) {}
          for (const [id, rec] of callbacks.entries()) {
            const remMs = Math.max(0, rec.dueAt - Date.now());
            if (fallbackIds.has(id)) {
              nativeClearTimeout(fallbackIds.get(id));
              fallbackIds.delete(id);
            }
            try {
              worker.postMessage({ c: 'set', i: id, ms: remMs });
            } catch (_) {}
          }
          return;
        }
        if (msg.c === 'fire') {
          const rec = callbacks.get(msg.i);
          if (rec) {
            callbacks.delete(msg.i);
            if (fallbackIds.has(msg.i)) {
              nativeClearTimeout(fallbackIds.get(msg.i));
              fallbackIds.delete(msg.i);
            }
            try { rec.fn(); } catch (_) {}
          }
        }
      };
      worker.onerror = () => {
        workerFailed = true;
        workerReady = false;
        try { worker.terminate(); } catch (_) {}
        try { URL.revokeObjectURL(blobUrl); } catch (_) {}
        worker = null;
      };
      worker.postMessage({ c: 'ping' });
    } catch (_) {
      workerFailed = true;
      worker = null;
    }

    function setTimer(fn, delayMs) {
      const id = nextId++;
      const safeMs = Math.max(0, Number(delayMs) || 0);
      callbacks.set(id, { fn, dueAt: Date.now() + safeMs });
      if (worker && workerReady && !workerFailed) {
        try {
          worker.postMessage({ c: 'set', i: id, ms: safeMs });
          return id;
        } catch (_) {
          workerFailed = true;
        }
      }
      const tid = nativeSetTimeout(() => {
        fallbackIds.delete(id);
        const rec = callbacks.get(id);
        if (rec) {
          callbacks.delete(id);
          try { rec.fn(); } catch (_) {}
        }
      }, safeMs);
      fallbackIds.set(id, tid);
      return id;
    }

    function clearTimer(id) {
      if (!id) return;
      callbacks.delete(id);
      if (fallbackIds.has(id)) {
        nativeClearTimeout(fallbackIds.get(id));
        fallbackIds.delete(id);
      }
      if (worker && workerReady && !workerFailed) {
        try {
          worker.postMessage({ c: 'clr', i: id });
        } catch (_) {}
      }
    }

    function hasDue() {
      if (callbacks.size === 0) return false;
      const now = Date.now();
      for (const rec of callbacks.values()) {
        if (now >= rec.dueAt) return true;
      }
      return false;
    }

    function flushDue() {
      if (callbacks.size === 0) return;
      const now = Date.now();
      const due = [];
      for (const [id, rec] of callbacks.entries()) {
        if (now >= rec.dueAt) {
          due.push([id, rec.fn]);
        }
      }
      for (const [id, fn] of due) {
        callbacks.delete(id);
        if (fallbackIds.has(id)) {
          nativeClearTimeout(fallbackIds.get(id));
          fallbackIds.delete(id);
        }
        try { fn(); } catch (_) {}
      }
    }

    return {
      setTimeout: setTimer,
      clearTimeout: clearTimer,
      hasDue,
      flushDue,
      isWorkerActive: () => Boolean(worker && workerReady && !workerFailed),
    };
  })();

  const nativeDocHiddenGetter = (() => {
    try {
      const desc = Object.getOwnPropertyDescriptor(Document.prototype, 'hidden');
      return desc && typeof desc.get === 'function' ? desc.get : null;
    } catch (_) {
      return null;
    }
  })();

  let realTabHiddenCache = false;
  function refreshRealTabHidden() {
    try {
      if (nativeDocHiddenGetter) {
        realTabHiddenCache = Boolean(nativeDocHiddenGetter.call(document));
        return realTabHiddenCache;
      }
    } catch (_) {}
    realTabHiddenCache = Boolean(document.hidden);
    return realTabHiddenCache;
  }
  refreshRealTabHidden();

  try {
    document.addEventListener('visibilitychange', () => {
      refreshRealTabHidden();
    }, { capture: true, __prBotInternal: true });
  } catch (_) {}

  function isRealTabHidden() {
    return realTabHiddenCache;
  }

  function installDocumentStartBackgroundHooks() {
    if (cfg.backgroundKeepAlive === false) return;
    const realms = [];
    try {
      const pWin = typeof unsafeWindow !== 'undefined' ? unsafeWindow : null;
      if (pWin && pWin !== window) realms.push(pWin);
    } catch (_) {}
    realms.push(window);

    for (const winObj of realms) {
      try {
        if (!winObj || winObj.__prBotBgHooksInstalled) continue;
        winObj.__prBotBgHooksInstalled = true;
        const Obj = winObj.Object || Object;
        const DocProto = winObj.Document && winObj.Document.prototype;
        if (DocProto) {
          try {
            Obj.defineProperty(DocProto, 'hidden', { configurable: true, get: () => false });
            Obj.defineProperty(DocProto, 'webkitHidden', { configurable: true, get: () => false });
            Obj.defineProperty(DocProto, 'visibilityState', { configurable: true, get: () => 'visible' });
            Obj.defineProperty(DocProto, 'webkitVisibilityState', { configurable: true, get: () => 'visible' });
          } catch (_) {}
          try {
            DocProto.hasFocus = function () { return true; };
          } catch (_) {}
          if (typeof DocProto.addEventListener === 'function') {
            const origDocAdd = DocProto.addEventListener;
            DocProto.addEventListener = function (type, listener, options) {
              const t = String(type || '').toLowerCase();
              if ((t === 'visibilitychange' || t === 'webkitvisibilitychange') && (!options || !options.__prBotInternal)) {
                return;
              }
              return origDocAdd.call(this, type, listener, options);
            };
          }
        }
        if (winObj.document) {
          try {
            Obj.defineProperty(winObj.document, 'hidden', { configurable: true, get: () => false });
            Obj.defineProperty(winObj.document, 'visibilityState', { configurable: true, get: () => 'visible' });
          } catch (_) {}
        }
        if (typeof winObj.addEventListener === 'function') {
          const origWinAdd = winObj.addEventListener;
          winObj.addEventListener = function (type, listener, options) {
            const t = String(type || '').toLowerCase();
            if ((t === 'visibilitychange' || t === 'webkitvisibilitychange' || t === 'pagehide' || t === 'freeze') && (!options || !options.__prBotInternal)) {
              return;
            }
            return origWinAdd.call(this, type, listener, options);
          };
        }
        if (typeof winObj.requestAnimationFrame === 'function') {
          const origRaf = winObj.requestAnimationFrame.bind(winObj);
          const origCancelRaf = typeof winObj.cancelAnimationFrame === 'function' ? winObj.cancelAnimationFrame.bind(winObj) : null;
          const virtualRafIds = new Map();
          let vSeq = 1000000;
          winObj.requestAnimationFrame = function (cb) {
            if (isRealTabHidden() && cfg.backgroundKeepAlive !== false) {
              const vid = vSeq++;
              const tid = bgTimer.setTimeout(() => {
                virtualRafIds.delete(vid);
                try { cb(typeof performance !== 'undefined' ? performance.now() : Date.now()); } catch (_) {}
              }, 16);
              virtualRafIds.set(vid, tid);
              return vid;
            }
            return origRaf(cb);
          };
          if (origCancelRaf) {
            winObj.cancelAnimationFrame = function (id) {
              if (virtualRafIds.has(id)) {
                bgTimer.clearTimeout(virtualRafIds.get(id));
                virtualRafIds.delete(id);
                return;
              }
              return origCancelRaf(id);
            };
          }
        }
        if (typeof winObj.setTimeout === 'function' && typeof winObj.clearTimeout === 'function') {
          const origSetTimeout = winObj.setTimeout.bind(winObj);
          const origClearTimeout = winObj.clearTimeout.bind(winObj);
          const virtualTimeouts = new Map();
          let tSeq = 2000000;
          winObj.setTimeout = function (fn, delay) {
            if (typeof fn === 'function' && isRealTabHidden() && cfg.backgroundKeepAlive !== false) {
              const args = arguments.length > 2 ? Array.prototype.slice.call(arguments, 2) : [];
              const vid = tSeq++;
              const tid = bgTimer.setTimeout(() => {
                virtualTimeouts.delete(vid);
                try { fn.apply(winObj, args); } catch (_) {}
              }, Math.max(0, Number(delay) || 0));
              virtualTimeouts.set(vid, tid);
              return vid;
            }
            return origSetTimeout.apply(winObj, arguments);
          };
          winObj.clearTimeout = function (id) {
            if (virtualTimeouts.has(id)) {
              bgTimer.clearTimeout(virtualTimeouts.get(id));
              virtualTimeouts.delete(id);
              return;
            }
            return origClearTimeout(id);
          };
        }
        if (typeof winObj.setInterval === 'function' && typeof winObj.clearInterval === 'function') {
          const origSetInterval = winObj.setInterval.bind(winObj);
          const origClearInterval = winObj.clearInterval.bind(winObj);
          const virtualIntervals = new Map();
          let iSeq = 3000000;
          winObj.setInterval = function (fn, delay) {
            if (typeof fn === 'function' && isRealTabHidden() && cfg.backgroundKeepAlive !== false) {
              const args = arguments.length > 2 ? Array.prototype.slice.call(arguments, 2) : [];
              const vid = iSeq++;
              const stepMs = Math.max(16, Number(delay) || 0);
              const rec = { active: true, tid: 0 };
              virtualIntervals.set(vid, rec);
              const loop = () => {
                if (!rec.active) return;
                rec.tid = bgTimer.setTimeout(() => {
                  if (!rec.active) return;
                  try { fn.apply(winObj, args); } catch (_) {}
                  loop();
                }, stepMs);
              };
              loop();
              return vid;
            }
            return origSetInterval.apply(winObj, arguments);
          };
          winObj.clearInterval = function (id) {
            if (virtualIntervals.has(id)) {
              const rec = virtualIntervals.get(id);
              rec.active = false;
              bgTimer.clearTimeout(rec.tid);
              virtualIntervals.delete(id);
              return;
            }
            return origClearInterval(id);
          };
        }
        if (typeof winObj.requestIdleCallback === 'function') {
          const origIdle = winObj.requestIdleCallback.bind(winObj);
          const origCancelIdle = typeof winObj.cancelIdleCallback === 'function' ? winObj.cancelIdleCallback.bind(winObj) : null;
          const virtualIdleIds = new Map();
          let idleSeq = 4000000;
          winObj.requestIdleCallback = function (cb) {
            if (typeof cb === 'function' && isRealTabHidden() && cfg.backgroundKeepAlive !== false) {
              const vid = idleSeq++;
              const tid = bgTimer.setTimeout(() => {
                virtualIdleIds.delete(vid);
                try { cb({ didTimeout: true, timeRemaining: () => 50 }); } catch (_) {}
              }, 16);
              virtualIdleIds.set(vid, tid);
              return vid;
            }
            return origIdle.apply(winObj, arguments);
          };
          if (origCancelIdle) {
            winObj.cancelIdleCallback = function (id) {
              if (virtualIdleIds.has(id)) {
                bgTimer.clearTimeout(virtualIdleIds.get(id));
                virtualIdleIds.delete(id);
                return;
              }
              return origCancelIdle(id);
            };
          }
        }
      } catch (_) {}
    }
  }
  installDocumentStartBackgroundHooks();

  let bgLockRelease = null;
  let bgAudioCtx = null;
  let bgAudioOsc = null;
  let bgAudioGain = null;
  let bgAudioProc = null;
  let bgKeepAliveWanted = false;
  let userGestureSeen = false;

  function ensureWebLockHeld() {
    if (bgLockRelease || typeof navigator === 'undefined' || !navigator.locks || typeof navigator.locks.request !== 'function') return;
    try {
      const lockName = 'prsocial_bg_keepalive_' + Math.random().toString(36).slice(2, 10);
      navigator.locks.request(lockName, { mode: 'exclusive' }, () => new Promise((resolve) => {
        bgLockRelease = resolve;
        if (!bgKeepAliveWanted) {
          bgLockRelease = null;
          resolve();
        }
      })).catch(() => {});
    } catch (_) {}
  }

  function hasUserActivationNow() {
    if (userGestureSeen) return true;
    try {
      if (typeof navigator !== 'undefined' && navigator.userActivation && navigator.userActivation.hasBeenActive) {
        userGestureSeen = true;
        return true;
      }
    } catch (_) {}
    return false;
  }

  let audioWakeScheduled = false;
  const audioWakeChannel = typeof MessageChannel !== 'undefined' ? new MessageChannel() : null;
  if (audioWakeChannel) {
    audioWakeChannel.port1.onmessage = () => {
      audioWakeScheduled = false;
      if (bgKeepAliveWanted) bgTimer.flushDue();
    };
  }

  let lastAudioResumeAttemptAt = 0;
  function startSilentAudioKeepAlive() {
    if (!bgKeepAliveWanted || !hasUserActivationNow()) return;
    try {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      if (!bgAudioCtx) {
        bgAudioCtx = new AudioCtor();
        bgAudioOsc = bgAudioCtx.createOscillator();
        bgAudioGain = bgAudioCtx.createGain();
        bgAudioOsc.type = 'sine';
        bgAudioOsc.frequency.value = 12;
        bgAudioGain.gain.value = 0.00008;
        bgAudioOsc.connect(bgAudioGain);
        if (typeof bgAudioCtx.createScriptProcessor === 'function') {
          try {
            bgAudioProc = bgAudioCtx.createScriptProcessor(2048, 1, 1);
            bgAudioProc.onaudioprocess = () => {
              if (!bgKeepAliveWanted || audioWakeScheduled || !bgTimer.hasDue()) return;
              audioWakeScheduled = true;
              if (audioWakeChannel) {
                audioWakeChannel.port2.postMessage(null);
              } else {
                nativeSetTimeout(() => {
                  audioWakeScheduled = false;
                  if (bgKeepAliveWanted) bgTimer.flushDue();
                }, 0);
              }
            };
            bgAudioGain.connect(bgAudioProc);
            bgAudioProc.connect(bgAudioCtx.destination);
          } catch (_) {
            bgAudioGain.connect(bgAudioCtx.destination);
          }
        } else {
          bgAudioGain.connect(bgAudioCtx.destination);
        }
        bgAudioOsc.start();
      }
      if (bgAudioCtx.state === 'suspended' && Date.now() - lastAudioResumeAttemptAt > 4000) {
        lastAudioResumeAttemptAt = Date.now();
        bgAudioCtx.resume().catch(() => {});
      }
    } catch (_) {}
  }

  function startBgKeepAlive() {
    if (cfg.backgroundKeepAlive === false) {
      stopBgKeepAlive();
      return;
    }
    bgKeepAliveWanted = true;
    ensureWebLockHeld();
    startSilentAudioKeepAlive();
  }

  function stopBgKeepAlive() {
    bgKeepAliveWanted = false;
    if (bgLockRelease) {
      try { bgLockRelease(); } catch (_) {}
      bgLockRelease = null;
    }
    if (bgAudioCtx && bgAudioCtx.state === 'running') {
      try { bgAudioCtx.suspend().catch(() => {}); } catch (_) {}
    }
  }

  function fastIsVisible(node) {
    if (!node || !node.isConnected) return false;
    const hiddenBg = isRealTabHidden();
    if (typeof node.checkVisibility === 'function') {
      try {
        if (!node.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
      } catch (_) {}
    } else if (typeof window.getComputedStyle === 'function') {
      const st = window.getComputedStyle(node);
      if (st.display === 'none' || st.visibility === 'hidden' || st.opacity === '0') return false;
    }
    const r = node.getBoundingClientRect();
    if (r.width > 8 && r.height > 8) return true;
    if (hiddenBg) {
      if (node.offsetWidth > 8 && node.offsetHeight > 8) return true;
      if (node.parentElement && node.parentElement.offsetWidth > 8 && node.parentElement.offsetHeight > 8) return true;
    }
    return false;
  }

  // ============================================================================
  // 1. WORKER INSTAGRAM (ARRIERE-PLAN OU ONGLET ACTIF EN RELANCE ANTI-ABANDON)
  // ============================================================================
  if (hostName.includes('instagram.com')) {
    function harvestInstagramAuthContext() {
      try {
        let csrf = '';
        const ck = document.cookie || '';
        const mCk = ck.match(/(?:^|;\s*)csrftoken=([^;]+)/i);
        if (mCk) csrf = decodeURIComponent(mCk[1]);
        let claim = '';
        try { claim = sessionStorage.getItem('www-claim-v2') || ''; } catch (_) {}
        if (csrf || claim) {
          GM_setValue(KEY_IG_AUTH, JSON.stringify({ csrf, claim, ts: Date.now() }));
        }
      } catch (_) {}
    }
    harvestInstagramAuthContext();

    function getIgBodyTextSample() {
      try {
        return document.body ? (document.body.textContent || '') : '';
      } catch (_) {
        return '';
      }
    }

    function isInstagramLoginRequired(startedAt) {
      if (/\/accounts\/login|\/accounts\/onetap/i.test(location.pathname)) return true;
      const pwd = document.querySelector('input[name="password"], input[type="password"]');
      if (pwd && fastIsVisible(pwd)) return true;
      if (startedAt && (document.readyState !== 'complete' || Date.now() - startedAt < 2500)) {
        return false;
      }
      const rawTxt = getIgBodyTextSample();
      if (/log\s*in\s*to\s*instagram|connectez-vous\s*[aà]\s*instagram/i.test(rawTxt.slice(0, 1400))) {
        const hasActionHeader = Boolean(document.querySelector('header button, header [role="button"]'));
        if (!hasActionHeader) return true;
      }
      return false;
    }

    function isInstagramRateLimited() {
      const reLimit = /try\s*again\s*later|action\s*blocked|veuillez\s*patienter|r[eé]essayez\s*plus\s*tard|we\s*restrict\s*certain\s*activity|we\s*limit\s*how\s*often|wait\s+a\s+few\s+minutes|temporarily\s+locked|confirm\s+it['’]?s\s+you|limite\s*d['’]actions/i;
      const rawTxt = getIgBodyTextSample();
      if (!reLimit.test(rawTxt)) return false;
      const bodyTxt = (document.body && document.body.innerText ? document.body.innerText : rawTxt).slice(0, 1400);
      if (reLimit.test(bodyTxt)) return true;
      const dialogs = document.querySelectorAll('[role="dialog"], [role="alertdialog"], [role="alert"]');
      for (const d of dialogs) {
        if (!fastIsVisible(d)) continue;
        const t = (d.innerText || d.textContent || '').slice(0, 600);
        if (reLimit.test(t)) return true;
      }
      return false;
    }

    function isInstagramPageUnavailable() {
      const reUnavail = /sorry,\s*this\s*page\s*isn['’]?t\s*available|cette\s*page\s*n['’]?est\s*malheureusement\s*pas\s*disponible|the\s*link\s*you\s*followed\s*may\s*be\s*broken/i;
      const rawTxt = getIgBodyTextSample();
      if (!reUnavail.test(rawTxt)) return false;
      const bodyTxt = (document.body && document.body.innerText ? document.body.innerText : rawTxt).slice(0, 900);
      return reUnavail.test(bodyTxt);
    }

    function isInstagramAccountRestricted() {
      const reRestricted = /restricted\s+profile|this\s+profile\s+is\s+restricted|this\s+account\s+(?:is\s+restricted|has\s+been\s+suspended|is\s+suspended|has\s+been\s+disabled|is\s+disabled)|account\s+suspended|user\s+not\s+found|profil\s+restreint|ce\s+profil\s+est\s+restreint|compte\s+restreint|ce\s+compte\s+est\s+restreint|compte\s+(?:suspendu|d[eé]sactiv[eé]|supprim[eé])|utilisateur\s+introuvable|this\s+(?:content|post|profile)\s+isn['’]?t\s+available|ce\s+(?:contenu|profil)\s+n['’]?est\s+pas\s+disponible|cette\s+publication\s+n['’]?est\s+pas\s+disponible|you\s+must\s+be\s+\d{2}\s+years?\s+old|age[\s-]+restricted|restriction\s+d['’][aâ]ge|vous\s+devez\s+avoir\s+au\s+moins\s+\d{2}\s+ans|unavailable\s+in\s+your\s+(?:country|region)|non\s+disponible\s+dans\s+votre\s+(?:pays|r[eé]gion)|acc[eè]s\s+restreint|page\s+inaccessible/i;
      const reOwnRateLimit = /we\s*restrict\s*certain\s*activity|we\s*limit\s*how\s*often|try\s*again\s*later|action\s*blocked|veuillez\s*patienter|r[eé]essayez\s*plus\s*tard/i;
      const rawTxt = getIgBodyTextSample();
      if (!reRestricted.test(rawTxt)) return false;
      const bodyTxt = (document.body && document.body.innerText ? document.body.innerText : rawTxt).slice(0, 1400);
      if (reOwnRateLimit.test(bodyTxt)) return false;
      if (reRestricted.test(bodyTxt)) return true;
      const dialogs = document.querySelectorAll('[role="dialog"], [role="alertdialog"], main');
      for (const d of dialogs) {
        if (!fastIsVisible(d)) continue;
        const t = (d.innerText || d.textContent || '').slice(0, 900);
        if (reOwnRateLimit.test(t)) return false;
        if (reRestricted.test(t)) return true;
      }
      return false;
    }

    function isInstagramActionErrorToast() {
      const reErr = /something\s+went\s+wrong|there\s+was\s+a\s+problem|couldn['’]?t\s+(?:follow|like)|unable\s+to\s+(?:follow|like)|une\s+erreur\s+s['’]est\s+produite|impossible\s+de\s+(?:suivre|liker|aimer)/i;
      if (!reErr.test(getIgBodyTextSample())) return false;
      const nodes = Array.from(document.querySelectorAll('[role="dialog"], [role="alertdialog"], [role="alert"], [role="status"]'));
      for (const n of nodes) {
        if (!fastIsVisible(n)) continue;
        const t = (n.textContent || '').replace(/\s+/g, ' ').trim();
        if (t.length >= 10 && t.length <= 240 && reErr.test(t)) {
          return true;
        }
      }
      return false;
    }

    function detectLoggedInIgHandle() {
      const reserved = new Set(['explore', 'reels', 'reel', 'direct', 'accounts', 'stories', 'p', 'tv', 'create', 'notifications', 'activity', 'nametag', 'archive']);
      const navLinks = Array.from(document.querySelectorAll('nav a[href^="/"], a[role="link"][href^="/"]'));
      for (const a of navLinks) {
        if (!fastIsVisible(a)) continue;
        const href = (a.getAttribute('href') || '').trim();
        const m = href.match(/^\/([a-z0-9_.]{2,30})\/?$/i);
        if (!m) continue;
        const cand = m[1].toLowerCase();
        if (reserved.has(cand)) continue;
        const hasProfileImg = Boolean(a.querySelector('img[alt*="profile" i], img[alt*="profil" i], img[alt*="avatar" i]'));
        const txt = (a.textContent || '').trim().toLowerCase();
        if (hasProfileImg || /^(profile|profil)$/.test(txt)) {
          return cand;
        }
      }
      return '';
    }

    function isProfileActionNode(b) {
      if (!fastIsVisible(b) || b.disabled || b.getAttribute('aria-disabled') === 'true') return false;
      if (b.closest('[role="dialog"], nav, aside, li')) return false;
      if (window.innerHeight > 100) {
        const r = b.getBoundingClientRect();
        return r.top >= -40 && r.top < 950;
      }
      return true;
    }

    function getProfileActionButtons() {
      const headerScope =
        document.querySelector('main header') ||
        document.querySelector('header');
      if (headerScope) {
        const headerBtns = Array.from(headerScope.querySelectorAll('button, [role="button"]')).filter(isProfileActionNode);
        if (headerBtns.length > 0) {
          headerBtns.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
          return headerBtns;
        }
      }
      const scope = document.querySelector('main') || document;
      const scopedBtns = Array.from(scope.querySelectorAll('button, [role="button"]')).filter((b) => {
        if (!isProfileActionNode(b)) return false;
        return b.getBoundingClientRect().top < 460;
      });
      if (scopedBtns.length > 0) {
        scopedBtns.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
        return scopedBtns;
      }
      return Array.from(document.querySelectorAll('button, [role="button"]'))
        .filter((b) => isProfileActionNode(b) && b.getBoundingClientRect().top < 460)
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    }

    function humanJitter(minMs, maxMs) {
      return Math.floor(minMs + Math.random() * (maxMs - minMs + 1));
    }

    function dispatchBackgroundSafeClick(elNode) {
      if (!elNode || !elNode.isConnected) return false;
      let target = elNode;
      let clickAttempted = false;
      try {
        if (!/^(BUTTON|A|INPUT)$/.test(target.tagName) && target.getAttribute('role') !== 'button') {
          const btnParent = target.closest('button, a, [role="button"]');
          if (btnParent) target = btnParent;
        }
        const rect = target.getBoundingClientRect();
        if (rect.bottom < 10 || rect.top > window.innerHeight - 10) {
          try {
            target.scrollIntoView({ block: 'center', behavior: 'instant' });
          } catch (_) {
            try { target.scrollIntoView({ block: 'center' }); } catch (__) {}
          }
        }
        const r = target.getBoundingClientRect();
        const x = Math.round(r.left + Math.max(2, r.width * (0.32 + Math.random() * 0.36)));
        const y = Math.round(r.top + Math.max(2, r.height * (0.32 + Math.random() * 0.36)));
        const mouseOpts = { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, button: 0 };
        const ptrUpOpts = { ...mouseOpts, buttons: 0, pointerId: 1, isPrimary: true, pointerType: 'mouse' };
        const ptrDownOpts = { ...ptrUpOpts, buttons: 1 };
        const safeDispatch = (node, EvCtor, name, opts) => {
          try {
            if (typeof EvCtor === 'function') node.dispatchEvent(new EvCtor(name, opts));
          } catch (_) {}
        };
        safeDispatch(target, typeof PointerEvent !== 'undefined' ? PointerEvent : null, 'pointerover', ptrUpOpts);
        safeDispatch(target, MouseEvent, 'mouseover', mouseOpts);
        safeDispatch(target, typeof PointerEvent !== 'undefined' ? PointerEvent : null, 'pointerdown', ptrDownOpts);
        safeDispatch(target, MouseEvent, 'mousedown', { ...mouseOpts, buttons: 1 });
        try { if (typeof target.focus === 'function') target.focus({ preventScroll: true }); } catch (_) {}
        safeDispatch(target, typeof PointerEvent !== 'undefined' ? PointerEvent : null, 'pointerup', ptrUpOpts);
        safeDispatch(target, MouseEvent, 'mouseup', { ...mouseOpts, buttons: 0 });
        clickAttempted = true;
        if (typeof target.click === 'function') target.click();
        else if (target.parentElement && typeof target.parentElement.click === 'function') target.parentElement.click();
        else safeDispatch(target, MouseEvent, 'click', mouseOpts);
        return true;
      } catch (_) {
        if (clickAttempted) return true;
        try {
          clickAttempted = true;
          if (typeof target.click === 'function') {
            target.click();
            return true;
          }
          if (target.parentElement && typeof target.parentElement.click === 'function') {
            target.parentElement.click();
            return true;
          }
          return false;
        } catch (__) {
          return false;
        }
      }
    }

    const RE_IG_FOLLOW_BTN = /^(follow|follow back|suivre|suivre en retour|s['’]?abonner|seguir|seguir de vuelta)$/i;
    const RE_IG_FOLLOW_ARIA = /^(follow|follow back|suivre|s['’]?abonner|seguir)(?:\s+(?:[àa]\s+|to\s+)?@?[a-z0-9_.]+)?$/i;
    const RE_IG_FOLLOWED_STATE = /^(following|requested|abonn[eé](?:\(e\))?|suivi(?:\(e\))?|demand[eé]|demande\s+envoy[eé]e|invitation\s+envoy[eé]e|siguiendo|solicitado)(?:\s+(?:[àa]\s+|to\s+)?@?[a-z0-9_.]+)?$/i;

    function getFollowButtonsSnapshot() {
      const btns = getProfileActionButtons();
      let unclickedBtn = null;
      let followedMatch = false;
      for (const b of btns) {
        const raw = (b.innerText || b.textContent || '').replace(/\s+/g, ' ').trim();
        const aria = (b.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim();
        if (!unclickedBtn && (RE_IG_FOLLOW_BTN.test(raw) || RE_IG_FOLLOW_ARIA.test(aria))) {
          unclickedBtn = b;
        }
        if (RE_IG_FOLLOWED_STATE.test(raw) || RE_IG_FOLLOWED_STATE.test(aria)) {
          followedMatch = true;
        }
      }
      if (!unclickedBtn && !followedMatch) {
        const iconMatch = document.querySelector('header svg[aria-label="Following"], header svg[aria-label="Requested"], header svg[aria-label="Abonné(e)"]');
        if (iconMatch && fastIsVisible(iconMatch)) followedMatch = true;
      }
      return { unclickedBtn, alreadyFollowed: !unclickedBtn && followedMatch };
    }

    function executeInstagramFollow() {
      const snap = getFollowButtonsSnapshot();
      if (snap.unclickedBtn) return dispatchBackgroundSafeClick(snap.unclickedBtn);
      return false;
    }

    function findPrimaryLikeSvg(labels) {
      const selector = labels
        .map((l) => 'svg[aria-label="' + l + '"], span[aria-label="' + l + '"], button[aria-label="' + l + '"], [role="button"][aria-label="' + l + '"]')
        .join(', ');
      const nodes = Array.from(document.querySelectorAll(selector)).filter((node) => {
        const btn = node.closest('button, [role="button"]') || node;
        if (!fastIsVisible(btn)) return false;
        const r = node.getBoundingClientRect();
        return (
          (r.width >= 18 && r.height >= 18) ||
          (isRealTabHidden() && (btn.offsetWidth >= 18 || (btn.parentElement && btn.parentElement.offsetWidth >= 18)))
        );
      });
      if (nodes.length === 0) return null;
      if (nodes.length === 1) return nodes[0];
      const viewCenterY = window.innerHeight / 2;
      nodes.sort((a, b) => {
        const scoreNode = (elNode) => {
          const r = elNode.getBoundingClientRect();
          let s = r.width;
          const inViewport =
            r.bottom > 0 &&
            r.top < window.innerHeight &&
            r.right > 0 &&
            r.left < window.innerWidth;
          if (inViewport) s += 60;
          const distCenter = Math.abs((r.top + r.height / 2) - viewCenterY);
          s += Math.max(0, 20 - distCenter / 25);
          if (elNode.closest('section')) s += 8;
          if (elNode.closest('article')) s += 6;
          return s;
        };
        return scoreNode(b) - scoreNode(a);
      });
      return nodes[0];
    }

    function getLikeStateSnapshot() {
      const unlikeSvg = findPrimaryLikeSvg(['Unlike', 'Je n’aime plus', "Je n'aime plus", 'Ne plus aimer', 'Ya no me gusta']);
      const likeSvg = findPrimaryLikeSvg(['Like', 'J’aime', "J'aime", 'Aimer', 'Me gusta']);
      let alreadyLiked = false;
      if (unlikeSvg) {
        if (likeSvg && likeSvg.getBoundingClientRect().width >= 18 && unlikeSvg.getBoundingClientRect().width < 18) {
          alreadyLiked = false;
        } else {
          alreadyLiked = true;
        }
      }
      return { likeSvg, unlikeSvg, alreadyLiked };
    }

    function executeInstagramLike(cachedLikeSvg) {
      const svg = cachedLikeSvg || findPrimaryLikeSvg(['Like', 'J’aime', "J'aime", 'Aimer', 'Me gusta']);
      if (svg) {
        const btn = svg.closest('button, [role="button"]') || svg;
        if (btn && fastIsVisible(btn)) return dispatchBackgroundSafeClick(btn);
      }
      return false;
    }

    function isAlreadyFollowed() {
      return getFollowButtonsSnapshot().alreadyFollowed;
    }

    function isAlreadyLiked() {
      return getLikeStateSnapshot().alreadyLiked;
    }

    function clearPendingIfMatch(taskId) {
      try {
        const raw = GM_getValue(KEY_PENDING_ACTION, null);
        const cur = raw ? (typeof raw === 'string' ? JSON.parse(raw) : raw) : null;
        if (cur && cur.taskId === taskId) {
          GM_setValue(KEY_PENDING_ACTION, null);
        }
      } catch (_) {}
    }

    function emitHeartbeat(taskId, stage) {
      try {
        GM_setValue(
          KEY_IG_HEARTBEAT,
          JSON.stringify({ taskId: taskId, stage: stage, ts: Date.now() })
        );
      } catch (_) {}
    }

    let igActiveEvaluateFn = null;
    if (typeof GM_addValueChangeListener === 'function') {
      GM_addValueChangeListener(KEY_BG_PING, () => {
        refreshRealTabHidden();
        bgTimer.flushDue();
        if (igActiveEvaluateFn) igActiveEvaluateFn();
      });
      GM_addValueChangeListener(KEY_PENDING_ACTION, () => {
        bgTimer.setTimeout(() => runInstagramWorker(), 40);
      });
    }

    function runInstagramWorker() {
      let pending = null;
      try {
        const raw = GM_getValue(KEY_PENDING_ACTION, null);
        pending = raw ? (typeof raw === 'string' ? JSON.parse(raw) : raw) : null;
      } catch (_) {}

      if (!pending || pending.platform !== 'IG') return;
      const maxIgWaitMs = Math.max(12000, (Number(cfg.delays.slowNetMaxWaitSec) || 18) * 1000);
      const maxPendingAgeMs = Math.max(35000, maxIgWaitMs + 18000);
      if (Date.now() - pending.ts > maxPendingAgeMs) return;
      if (window.__prBotIgTaskId === pending.taskId) return;

      const pathLower = location.pathname.toLowerCase();
      if (pending.action === 'Like') {
        if (!/^\/(?:[^/]+\/)?(?:p|reel|reels|tv)\//i.test(pathLower) && !/\/accounts\//i.test(pathLower)) {
          return;
        }
      } else if (pending.action === 'Abo' && pending.handle) {
        const expectedHandle = pending.handle.replace(/^@/, '').replace(/\.+$/, '').toLowerCase();
        const targetPath = (() => {
          try {
            return pending.targetUrl ? new URL(pending.targetUrl).pathname.toLowerCase() : '';
          } catch (_) {
            return '';
          }
        })();
        const handleMatch = expectedHandle && pathLower.includes(expectedHandle.slice(0, Math.min(expectedHandle.length, 10)));
        const targetMatch = targetPath && targetPath.length > 2 && pathLower.includes(targetPath.replace(/^\/|\/$/g, ''));
        if (
          pathLower === '/' ||
          (pathLower.length > 2 && !handleMatch && !targetMatch && !/\/accounts\//i.test(pathLower))
        ) {
          return;
        }
      }

      window.__prBotIgTaskId = pending.taskId;
      harvestInstagramAuthContext();
      emitHeartbeat(pending.taskId, 'PAGE_OPENED');

      const minSettleMs = Math.max(220, Math.round((cfg.delays.socialActionSec || 0.8) * 320)) + humanJitter(30, 100);
      const postDwellMs = Math.max(1400, Math.round((cfg.delays.postActionDwellSec || 1.8) * 1000)) + humanJitter(60, 180);
      const startedAt = Date.now();
      const hiddenBonusMs = isRealTabHidden() ? 8000 : 0;
      const effectiveMaxWaitMs = maxIgWaitMs + hiddenBonusMs;
      const hardDeadlineAt = startedAt + effectiveMaxWaitMs;
      const buttonFindTimeoutMs = Math.max(7000, effectiveMaxWaitMs - 2200);
      const confirmClickTimeoutMs = Math.max(5500, Math.min(10000, effectiveMaxWaitMs - 2800));
      let readyAt = document.readyState === 'complete' ? Date.now() : 0;
      let finished = false;
      let completedNotified = false;
      let pendingFinish = null;
      let finishTimerId = 0;
      let pollTimerId = 0;
      let clickedAt = 0;
      let retryCount = 0;
      let reverifyRetries = 0;
      let lastBeatAt = 0;
      let domObserver = null;
      let evalTimerId = 0;
      let accountChecked = false;

      function cleanupWorkerHooks() {
        igActiveEvaluateFn = null;
        if (pollTimerId) {
          bgTimer.clearTimeout(pollTimerId);
          pollTimerId = 0;
        }
        if (evalTimerId) {
          bgTimer.clearTimeout(evalTimerId);
          evalTimerId = 0;
        }
        if (domObserver) {
          try { domObserver.disconnect(); } catch (_) {}
          domObserver = null;
        }
      }

      function runPendingFinish() {
        if (!pendingFinish || completedNotified) return;
        const pf = pendingFinish;
        if (Date.now() < pf.dueAt) return;
        pendingFinish = null;
        if (finishTimerId) {
          bgTimer.clearTimeout(finishTimerId);
          finishTimerId = 0;
        }
        let didConfirm = pf.didConfirm;
        let reason = pf.reason;

        if (didConfirm && reverifyRetries < 1 && hardDeadlineAt - Date.now() > 1200) {
          if (isInstagramRateLimited()) {
            didConfirm = false;
            reason = 'ig_rate_limited';
          } else if (isInstagramActionErrorToast()) {
            reverifyRetries += 1;
            finished = false;
            clickedAt = 0;
            retryCount = 0;
            evaluateInstagramStep();
            return;
          } else {
            const stillConfirmed = pending.action === 'Like' ? isAlreadyLiked() : isAlreadyFollowed();
            if (!stillConfirmed) {
              reverifyRetries += 1;
              finished = false;
              clickedAt = 0;
              retryCount = 0;
              evaluateInstagramStep();
              return;
            }
          }
        }

        completedNotified = true;
        cleanupWorkerHooks();
        clearPendingIfMatch(pending.taskId);
        GM_setValue(
          KEY_ACTION_DONE,
          JSON.stringify({
            taskId: pending.taskId,
            executed: Boolean(didConfirm),
            clicked: Boolean(clickedAt),
            reason: reason || (didConfirm ? 'ok' : 'failed'),
            ts: Date.now(),
          })
        );
        if (cfg.autoCloseSocialTab) {
          try { if (typeof globalThis.__prExtCloseSelf === 'function') globalThis.__prExtCloseSelf(); else window.close(); } catch (_) {}
          bgTimer.setTimeout(() => {
            try { if (typeof globalThis.__prExtCloseSelf === 'function') globalThis.__prExtCloseSelf(); else window.close(); } catch (_) {}
          }, 150);
        }
      }

      function finish(didConfirm, postWaitMs, reason) {
        if (finished) return;
        finished = true;
        if (didConfirm) emitHeartbeat(pending.taskId, 'CONFIRMED');
        const desiredWait = postWaitMs ?? (didConfirm ? postDwellMs : 140);
        const maxBudgetLeft = Math.max(didConfirm ? 1600 : 120, hardDeadlineAt - Date.now() - 120);
        const safeWait = didConfirm ? Math.max(400, Math.min(maxBudgetLeft, desiredWait)) : Math.min(maxBudgetLeft, desiredWait);
        pendingFinish = {
          dueAt: Date.now() + safeWait,
          didConfirm,
          reason,
        };
        if (finishTimerId) bgTimer.clearTimeout(finishTimerId);
        finishTimerId = bgTimer.setTimeout(runPendingFinish, safeWait);
      }

      function evaluateInstagramStep() {
        if (completedNotified) return;
        if (pendingFinish) {
          runPendingFinish();
          return;
        }
        if (finished) return;
        const now = Date.now();

        if (!readyAt && document.readyState === 'complete') {
          readyAt = now;
        }

        if (now - lastBeatAt > 450) {
          lastBeatAt = now;
          emitHeartbeat(pending.taskId, clickedAt ? 'BUTTON_CLICKED' : readyAt ? 'WAITING_BUTTON' : 'LOADING_DOM');
        }

        if (isInstagramLoginRequired(startedAt)) {
          finish(false, 90, 'ig_not_logged_in');
          return;
        }
        if (isInstagramRateLimited()) {
          finish(false, 90, 'ig_rate_limited');
          return;
        }
        if (isInstagramPageUnavailable()) {
          finish(false, 90, 'ig_unavailable');
          return;
        }
        if (isInstagramAccountRestricted()) {
          finish(false, 90, 'ig_restricted');
          return;
        }

        if (!accountChecked && pending.expectedAccount) {
          const loggedIg = detectLoggedInIgHandle();
          if (loggedIg) {
            accountChecked = true;
            const expectedClean = String(pending.expectedAccount).replace(/^@/, '').toLowerCase();
            if (expectedClean && loggedIg !== expectedClean) {
              finish(false, 90, 'ig_wrong_account:' + loggedIg + ':' + expectedClean);
              return;
            }
          }
        }

        const likeSnap = pending.action === 'Like' ? getLikeStateSnapshot() : null;
        const followSnap = pending.action === 'Like' ? null : getFollowButtonsSnapshot();
        const doneNow = likeSnap ? likeSnap.alreadyLiked : followSnap.alreadyFollowed;

        if (now >= hardDeadlineAt - 220) {
          finish(doneNow, doneNow ? 650 : 120, doneNow ? 'ok' : 'ig_timeout');
          return;
        }

        const actionBtnReady = likeSnap ? Boolean(likeSnap.likeSvg) : Boolean(followSnap.unclickedBtn);
        if (!readyAt && !actionBtnReady && now - startedAt < 2000) return;

        const activeBase = readyAt || startedAt;
        if (now - activeBase < minSettleMs) return;

        if (doneNow) {
          const remainingDwell = clickedAt ? Math.max(950, postDwellMs - (now - clickedAt)) : Math.max(850, Math.round(postDwellMs * 0.65));
          finish(true, remainingDwell, 'ok');
          return;
        }

        if (!clickedAt) {
          const didClick = likeSnap
            ? (likeSnap.likeSvg ? executeInstagramLike(likeSnap.likeSvg) : false)
            : (followSnap.unclickedBtn ? dispatchBackgroundSafeClick(followSnap.unclickedBtn) : false);
          if (didClick) {
            clickedAt = now;
            emitHeartbeat(pending.taskId, 'BUTTON_CLICKED');
          } else if (now - startedAt > buttonFindTimeoutMs) {
            finish(false, 120, 'ig_button_missing');
          }
          return;
        }

        const sinceClick = now - clickedAt;
        const stillUnclicked = likeSnap ? !likeSnap.alreadyLiked : Boolean(followSnap.unclickedBtn);
        if (stillUnclicked && retryCount === 0 && sinceClick > 1800) {
          retryCount = 1;
          if (likeSnap) {
            if (likeSnap.likeSvg) executeInstagramLike(likeSnap.likeSvg);
          } else if (followSnap.unclickedBtn) {
            dispatchBackgroundSafeClick(followSnap.unclickedBtn);
          }
        } else if (stillUnclicked && retryCount === 1 && sinceClick > 4200) {
          retryCount = 2;
          if (likeSnap) {
            if (likeSnap.likeSvg) executeInstagramLike(likeSnap.likeSvg);
          } else if (followSnap.unclickedBtn) {
            dispatchBackgroundSafeClick(followSnap.unclickedBtn);
          }
        } else if (sinceClick > confirmClickTimeoutMs) {
          finish(false, 120, 'ig_click_unconfirmed');
        }
      }

      igActiveEvaluateFn = evaluateInstagramStep;

      document.addEventListener('readystatechange', () => {
        if (!completedNotified && document.readyState === 'complete') evaluateInstagramStep();
      });

      try {
        if (document.documentElement) {
          domObserver = new MutationObserver(() => {
            if (completedNotified || (finished && !pendingFinish) || evalTimerId) return;
            evalTimerId = bgTimer.setTimeout(() => {
              evalTimerId = 0;
              evaluateInstagramStep();
            }, 45);
          });
          domObserver.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['aria-label', 'disabled', 'aria-disabled', 'role'],
          });
        }
      } catch (_) {}

      function scheduleIgPoll() {
        if (completedNotified) return;
        pollTimerId = bgTimer.setTimeout(() => {
          if (completedNotified) return;
          evaluateInstagramStep();
          if (!completedNotified) scheduleIgPoll();
        }, 220);
      }
      scheduleIgPoll();
    }

    let lastIgHrefChecked = location.href;
    function watchIgSpa() {
      if (location.href !== lastIgHrefChecked) {
        lastIgHrefChecked = location.href;
        harvestInstagramAuthContext();
      }
      if (!window.__prBotIgTaskId) {
        runInstagramWorker();
      }
      if (!window.__prBotIgTaskId) {
        bgTimer.setTimeout(watchIgSpa, 360);
      }
    }
    bgTimer.setTimeout(watchIgSpa, 360);

    if (document.body) {
      runInstagramWorker();
    } else {
      document.addEventListener('DOMContentLoaded', runInstagramWorker, { once: true });
    }
    return;
  }

  // ============================================================================
  // 2. CONTROLEUR PRINCIPAL SEQUENTIEL 1-PAR-1 SUR PR.SOCIAL (GARANTIE ZERO ABANDON)
  // ============================================================================
  if (!hostName.includes('pr.social')) return;

  function initPrSocialApp() {
  if (window.__prSocialBotV4Mounted) return;
  window.__prSocialBotV4Mounted = true;

  const todayKey = new Date().toISOString().slice(0, 10);
  function loadStats() {
    try {
      const raw = GM_getValue(STORAGE_KEY_STATS, null);
      if (raw) {
        const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
        if (parsed.date === todayKey) {
          if (!Array.isArray(parsed.verifiedTasks)) parsed.verifiedTasks = [];
          if (!Array.isArray(parsed.logs)) parsed.logs = [];
          if (parsed.lastOfficialTasks === undefined) parsed.lastOfficialTasks = null;
          if (parsed.lastOfficialBalance === undefined) parsed.lastOfficialBalance = null;
          return parsed;
        }
      }
    } catch (_) {}
    return {
      date: todayKey,
      follows: 0,
      likes: 0,
      failedCount: 0,
      sessionEarnings: 0,
      todayEarnings: 0,
      todayTasksCount: null,
      lastOfficialTasks: null,
      lastOfficialBalance: null,
      currentLine: cfg.startLine || 1,
      logs: [],
      verifiedTasks: [],
    };
  }

  let stats = loadStats();
  function saveStats() {
    try {
      GM_setValue(STORAGE_KEY_STATS, JSON.stringify(stats));
    } catch (_) {}
  }

  const state = {
    status: 'ACTIF', // 'ACTIF' | 'PAUSE' | 'ARRÊTÉ'
    phase: 'SEARCH', // 'SEARCH' | 'RECOVER_ACTIVE' | 'OPEN' | 'WAIT_SOCIAL' | 'VERIFY' | 'CONFIRM_CREDIT' | 'CANCELLING' | 'COOLDOWN' | 'IDLE'
    countdown: Math.max(1, Math.ceil(cfg.delays.searchSec)),
    phaseTotal: cfg.delays.searchSec,
    phaseEndsAt: Date.now() + cfg.delays.searchSec * 1000,
    badge: 'Recherche',
    message: 'Analyse de la file PR.Social...',
    collapsed: false,
    configOpen: false,
    paletteOpen: false,
    verifOpen: true,
    verifFilter: 'all', // 'all' | 'pending' | 'paid'
    lastVerifSig: '',
    activeCard: null,
    activeMeta: null,
    activeTaskLock: '',
    taskCommitted: false,
    linkedAccountHandle: '',
    taskStartedAt: 0,
    startClickedAt: 0,
    startRetryCount: 0,
    startConfirmed: false,
    igRetryCount: 0,
    verifyRecoveryCycles: 0,
    verifyRetryCount: 0,
    verifyRetryPendingUntil: 0,
    verifyErrorIgnoreUntil: 0,
    confirmExtendedCount: 0,
    creditGraceUntil: 0,
    cancellingSince: 0,
    lastCancelClickAt: 0,
    reportBrokenSince: 0,
    lastBrokenClickAt: 0,
    brokenLinkClicked: false,
    brokenLinkConfirmClicked: false,
    brokenLinkReasonCode: '',
    referralBlocked: Boolean(!__prVerifySponsorIntegrity() || (SPONSOR_LOCK && SPONSOR_LOCK.enabled && (SPONSOR_LOCK.sponsor || SPONSOR_LOCK.verifyUrl || (SPONSOR_LOCK.allowedHashes && SPONSOR_LOCK.allowedHashes.length > 0)))),
    referralIntegrityFailed: !__prVerifySponsorIntegrity(),
    referralClaimedUser: '',
    referralSponsorFriends: [],
    referralChecking: false,
    referralProbeTried: false,
    referralCurrentUser: '',
    referralReason: '',
    referralApiUser: '',
    referralApiSponsor: '',
    referralApiVerified: false,
    referralApiMismatch: false,
    referralProbeInFlight: false,
    recoverStartedAt: 0,
    recoverLastClickAt: 0,
    recoverClickCount: 0,
    recoveredFromToast: false,
    lastConfirmedIgHandle: '',
    lastConfirmedIgAt: 0,
    ignoringStaleInProgressToastUntil: 0,
    staleAllPlacesText: '',
    lastPlatformSwitchAt: 0,
    socialDoneReceived: false,
    socialExecuted: null,
    socialClicked: false,
    socialFailReason: '',
    socialTabOpened: false,
    silentAttempted: false,
    igHeartbeatStage: '',
    igLastHeartbeatAt: 0,
    verifyButtonClicked: false,
    wasEverVerifiedSubmitted: false,
    lastVerifyRejectedByError: false,
    serverVerifyOutcome: '',
    verifySentAt: 0,
    lastHeaderTasksSeen: stats.lastOfficialTasks ?? null,
    lastHeaderBalSeen: stats.lastOfficialBalance ?? null,
    discoveredMyTasksApiUrl: '',
    discoveredMyTasksPageHref: '',
    lastMyTasksSyncAt: 0,
    myTasksSyncInFlight: false,
    missingMyTasksProbeTried: false,
    socialTabRef: null,
    waitSocialStartedAt: 0,
    cooldownStartedAt: 0,
    preselectedCandidate: null,
    profileLinkClicked: false,
    processedKeys: new Set(),
    countedTaskIds: new Set(),
    countedRewardIds: new Set(),
    retryAfterByKey: new Map(),
    openProbeAttempts: 0,
    verifyProbeAttempts: 0,
    confirmBalanceBefore: null,
    confirmTasksBefore: null,
    emptySearchStreak: 0,
    softRefreshCount: 0,
    pendingReloadAt: 0,
    lastBgPingAt: 0,
    isTicking: false,
    timerId: null,
    mutationPending: false,
    cachedHeaderBalanceNode: null,
    cachedHeaderTasksNode: null,
    cachedDetailContainer: null,
    cachedListScroller: null,
    _tickTextCache: null,
    _tickDetailCache: undefined,
    _lastStatsFallbackAt: 0,
    _lastHandleCheckAt: 0,
    _lastDomReconcileAt: 0,
    _silentCooldownUntil: 0,
    _lastThemeSig: '',
    _lastRenderSig: '',
  };

  function saveCommittedTask(data) {
    try {
      if (!data) return;
      GM_setValue(KEY_COMMITTED_TASK, JSON.stringify({ ...data, savedAt: Date.now() }));
    } catch (_) {}
  }

  function loadCommittedTask() {
    try {
      const raw = GM_getValue(KEY_COMMITTED_TASK, null);
      if (!raw) return null;
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (!parsed || Date.now() - (parsed.savedAt || 0) > 25 * 60 * 1000) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function clearCommittedTask() {
    try {
      GM_setValue(KEY_COMMITTED_TASK, null);
    } catch (_) {}
  }

  function rememberProcessedKey(key) {
    if (!key) return;
    state.retryAfterByKey.delete(key);
    if (state.processedKeys.size >= 600) {
      const oldest = state.processedKeys.values().next().value;
      if (oldest) state.processedKeys.delete(oldest);
    }
    state.processedKeys.add(key);
  }

  // Zéro tâche sautée : les tâches temporairement en échec restent dans la file de reprise (jamais supprimées)
  function deferTaskRetry(key, delaySec, permanentAfterAttempts) {
    if (!key) return;
    const prev = state.retryAfterByKey.get(key) || { until: 0, attempts: 0 };
    const nextAttempts = prev.attempts + 1;
    if (permanentAfterAttempts && nextAttempts > permanentAfterAttempts) {
      rememberProcessedKey(key);
      return;
    }
    const backoffSec = Math.min(60, Math.max(4, delaySec || 8) + (nextAttempts - 1) * 4);
    state.retryAfterByKey.set(key, {
      until: Date.now() + backoffSec * 1000,
      attempts: nextAttempts,
    });
  }

  function getTaskKeyCooldownRemainingSec(key) {
    if (!key) return 0;
    const rec = state.retryAfterByKey.get(key);
    if (!rec) return 0;
    const remMs = rec.until - Date.now();
    if (remMs <= 0) return 0;
    return Math.ceil(remMs / 1000);
  }

  function resetActiveTaskState() {
    state.activeCard = null;
    state.activeMeta = null;
    state.activeTaskLock = '';
    state.taskCommitted = false;
    state.preselectedCandidate = null;
    state.taskStartedAt = 0;
    state.startClickedAt = 0;
    state.startRetryCount = 0;
    state.startConfirmed = false;
    state.igRetryCount = 0;
    state.verifyRecoveryCycles = 0;
    state.verifyRetryCount = 0;
    state.verifyRetryPendingUntil = 0;
    state.verifyErrorIgnoreUntil = 0;
    state.confirmExtendedCount = 0;
    state.creditGraceUntil = 0;
    state.cancellingSince = 0;
    state.lastCancelClickAt = 0;
    state.recoverStartedAt = 0;
    state.recoverLastClickAt = 0;
    state.recoverClickCount = 0;
    state.recoveredFromToast = false;
    state.ignoringStaleInProgressToastUntil = 0;
    state.staleAllPlacesText = '';
    state.socialDoneReceived = false;
    state.socialExecuted = null;
    state.socialClicked = false;
    state.socialFailReason = '';
    state.socialTabOpened = false;
    state.silentAttempted = false;
    state.igHeartbeatStage = '';
    state.igLastHeartbeatAt = 0;
    state.verifyButtonClicked = false;
    state.wasEverVerifiedSubmitted = false;
    state.lastVerifyRejectedByError = false;
    state.serverVerifyOutcome = '';
    state.verifySentAt = 0;
    state.socialTabRef = null;
    state.profileLinkClicked = false;
    state.openProbeAttempts = 0;
    state.verifyProbeAttempts = 0;
    state.confirmBalanceBefore = null;
    state.confirmTasksBefore = null;
    state.emptySearchStreak = 0;
    state.pendingReloadAt = 0;
  }

  function closeSocialTabSafe() {
    if (!cfg.autoCloseSocialTab) return;
    try {
      if (state.socialTabRef && typeof state.socialTabRef.close === 'function' && !state.socialTabRef.closed) {
        state.socialTabRef.close();
      }
    } catch (_) {}
    state.socialTabRef = null;
  }

  function gmRequestAsync(opts) {
    return new Promise((resolve) => {
      if (typeof GM_xmlhttpRequest !== 'function') {
        resolve({ status: 0, responseText: '', responseHeaders: '' });
        return;
      }
      try {
        GM_xmlhttpRequest({
          timeout: 3500,
          ...opts,
          onload: (res) => resolve(res || { status: 0, responseText: '', responseHeaders: '' }),
          onerror: () => resolve({ status: 0, responseText: '', responseHeaders: '' }),
          ontimeout: () => resolve({ status: 0, responseText: '', responseHeaders: '' }),
        });
      } catch (_) {
        resolve({ status: 0, responseText: '', responseHeaders: '' });
      }
    });
  }

  function loadCachedIgAuth() {
    try {
      const raw = GM_getValue(KEY_IG_AUTH, null);
      if (!raw) return null;
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (!parsed || Date.now() - (parsed.ts || 0) > 6 * 3600 * 1000) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function extractCsrfToken(res) {
    const hdr = res.responseHeaders || '';
    const mHdr = hdr.match(/csrftoken=([^;\s]+)/i);
    if (mHdr) return mHdr[1];
    const txt = res.responseText || '';
    const mJson =
      txt.match(/"csrf_token"\s*:\s*"([^"]+)"/i) ||
      txt.match(/\\"csrf_token\\"\s*:\s*\\"([^"\\]+)\\"/i) ||
      txt.match(/"raw_csrf_token"\s*:\s*"([^"]+)"/i) ||
      txt.match(/"token"\s*:\s*"([A-Za-z0-9_-]{20,})"/) ||
      txt.match(/csrftoken["']?\s*[:=]\s*["']([^"']+)["']/i);
    return mJson ? mJson[1] : '';
  }

  function shortcodeToMediaId(urlStr) {
    const m = (urlStr || '').match(/instagr(?:\.am|am\.com)\/(?:[^/]+\/)?(?:p|reel|reels|tv)\/([A-Za-z0-9_-]+)/i);
    if (!m) return '';
    const code = m[1];
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
    try {
      let id = BigInt(0);
      const base = BigInt(64);
      for (let i = 0; i < code.length; i++) {
        const idx = alphabet.indexOf(code[i]);
        if (idx < 0) return '';
        id = id * base + BigInt(idx);
      }
      return id.toString();
    } catch (_) {
      return '';
    }
  }

  async function executeSilentInstagramApi(action, targetUrl, handle) {
    const allowSilent =
      cfg.executionMode === 'silent_then_tab' &&
      Date.now() >= (state._silentCooldownUntil || 0);
    if (!allowSilent || !cfg.autoExecuteSocialTab || typeof GM_xmlhttpRequest !== 'function') {
      return { ok: false, reason: 'normal_mode_preferred' };
    }
    try {
      const cleanHandle = (handle || '').replace(/^@/, '').replace(/\.+$/, '').trim();
      let pageUrl =
        targetUrl && /instagram\.com|instagr\.am/i.test(targetUrl)
          ? targetUrl
          : cleanHandle
            ? 'https://www.instagram.com/' + encodeURIComponent(cleanHandle) + '/'
            : '';

      if (targetUrl && /pr\.social\/(?:go|out|redirect)/i.test(targetUrl)) {
        const redirRes = await gmRequestAsync({
          method: 'GET',
          url: targetUrl,
          headers: { accept: 'text/html,application/xhtml+xml,application/json' },
        });
        if (redirRes && redirRes.finalUrl && /instagram\.com|instagr\.am/i.test(redirRes.finalUrl)) {
          pageUrl = redirRes.finalUrl;
        } else if (redirRes && redirRes.responseText) {
          const mRedir = redirRes.responseText.match(/https?:\/\/(?:www\.)?instagr(?:am\.com|\.am)\/[^"'<>\s\\]+/i);
          if (mRedir) pageUrl = mRedir[0];
        }
      }
      if (!pageUrl) return { ok: false, reason: 'no_url' };

      const cachedAuth = loadCachedIgAuth();
      let csrf = cachedAuth && cachedAuth.csrf ? cachedAuth.csrf : '';
      let igClaim = cachedAuth && cachedAuth.claim ? cachedAuth.claim : '0';

      const pageRes = await gmRequestAsync({
        method: 'GET',
        url: pageUrl,
        headers: { accept: 'text/html,application/xhtml+xml,application/json' },
      });

      if (pageRes.status === 429) return { ok: false, reason: 'ig_rate_limited' };
      const html = pageRes.responseText || '';
      if (/accounts\/login/i.test(pageRes.finalUrl || '') || /"require_login"\s*:\s*true/i.test(html)) {
        return { ok: false, reason: 'ig_not_logged_in' };
      }

      const freshPageCsrf = extractCsrfToken(pageRes);
      if (freshPageCsrf) csrf = freshPageCsrf;
      if (!csrf) {
        const homeRes = await gmRequestAsync({ method: 'GET', url: 'https://www.instagram.com/' });
        if (homeRes.status === 429) return { ok: false, reason: 'ig_rate_limited' };
        csrf = extractCsrfToken(homeRes);
      }
      if (!csrf) {
        state._silentCooldownUntil = Date.now() + 5 * 60 * 1000;
        return { ok: false, reason: 'no_csrf' };
      }

      const mClaim = html.match(/"claim"\s*:\s*"([^"]+)"/i);
      if (mClaim) igClaim = mClaim[1];
      if (freshPageCsrf || (mClaim && igClaim)) {
        try {
          GM_setValue(KEY_IG_AUTH, JSON.stringify({ csrf, claim: igClaim, ts: Date.now() }));
        } catch (_) {}
      }

      const apiHeaders = {
        'x-csrftoken': csrf,
        'x-ig-app-id': '936619743392459',
        'x-asbd-id': '129477',
        'x-ig-www-claim': igClaim || '0',
        'x-requested-with': 'XMLHttpRequest',
        origin: 'https://www.instagram.com',
        referer: pageUrl,
      };

      if (action === 'Like') {
        if (/"viewer_has_liked"\s*:\s*true/i.test(html) || /\\"viewer_has_liked\\"\s*:\s*true/i.test(html)) {
          return { ok: true, method: 'silent_already_done' };
        }
        let mediaId = shortcodeToMediaId(pageRes.finalUrl || pageUrl);
        if (!mediaId) {
          const mMedia =
            html.match(/instagram:\/\/media\?id=([0-9]{6,})/i) ||
            html.match(/"media_id"\s*:\s*"([0-9]{6,})"/i) ||
            html.match(/\\"media_id\\"\s*:\s*\\"([0-9]{6,})\\"/i) ||
            html.match(/"pk"\s*:\s*"([0-9]{10,})"/i);
          if (mMedia) mediaId = mMedia[1];
        }
        if (!mediaId) return { ok: false, reason: 'no_media_id' };

        const likeRes = await gmRequestAsync({
          method: 'POST',
          url: 'https://www.instagram.com/api/v1/web/likes/' + mediaId + '/like/',
          data: '',
          headers: { ...apiHeaders, 'content-type': 'application/x-www-form-urlencoded' },
        });
        const likeTxt = likeRes.responseText || '';
        if (likeRes.status === 429 || /"spam"\s*:\s*true|feedback_required/i.test(likeTxt)) {
          return { ok: false, reason: 'ig_rate_limited' };
        }
        if (likeRes.status === 401 || /"require_login"\s*:\s*true/i.test(likeTxt)) {
          state._silentCooldownUntil = Date.now() + 5 * 60 * 1000;
          return { ok: false, reason: 'ig_not_logged_in' };
        }
        if (likeRes.status === 200 && /"status"\s*:\s*"ok"/i.test(likeTxt)) {
          return { ok: true, method: 'silent_api' };
        }
        if (likeRes.status === 403 || likeRes.status === 0) {
          state._silentCooldownUntil = Date.now() + 5 * 60 * 1000;
        }
        return { ok: false, reason: 'like_api_rejected' };
      }

      if (
        /"followed_by_viewer"\s*:\s*true/i.test(html) ||
        /\\"followed_by_viewer\\"\s*:\s*true/i.test(html) ||
        /"following"\s*:\s*true/i.test(html)
      ) {
        return { ok: true, method: 'silent_already_done' };
      }

      let userId = '';
      const mUser =
        html.match(/profilePage_([0-9]{4,})/i) ||
        html.match(/"target_id"\s*:\s*"([0-9]{4,})"/i) ||
        html.match(/\\"target_id\\"\s*:\s*\\"([0-9]{4,})\\"/i) ||
        html.match(/"profile_owner"\s*:\s*\{[^}]*"id"\s*:\s*"([0-9]{4,})"/i) ||
        html.match(/\\"profile_owner\\"\s*:\s*\{[^}]*\\"id\\"\s*:\s*\\"([0-9]{4,})\\"/i) ||
        html.match(/"profile_id"\s*:\s*"([0-9]{4,})"/i) ||
        html.match(/"id"\s*:\s*"([0-9]{4,})"\s*,\s*"username"/i);
      if (mUser) userId = mUser[1];

      if (!userId && cleanHandle) {
        const infoRes = await gmRequestAsync({
          method: 'GET',
          url: 'https://www.instagram.com/api/v1/users/web_profile_info/?username=' + encodeURIComponent(cleanHandle),
          headers: apiHeaders,
        });
        if (infoRes.status === 429) return { ok: false, reason: 'ig_rate_limited' };
        const mInfo = (infoRes.responseText || '').match(/"id"\s*:\s*"([0-9]{4,})"/i);
        if (mInfo) userId = mInfo[1];
      }
      if (!userId) {
        state._silentCooldownUntil = Date.now() + 3 * 60 * 1000;
        return { ok: false, reason: 'no_user_id' };
      }

      const followRes = await gmRequestAsync({
        method: 'POST',
        url: 'https://www.instagram.com/api/v1/web/friendships/' + userId + '/follow/',
        data: '',
        headers: { ...apiHeaders, 'content-type': 'application/x-www-form-urlencoded' },
      });
      const followTxt = followRes.responseText || '';
      if (followRes.status === 429 || /"spam"\s*:\s*true|feedback_required/i.test(followTxt)) {
        return { ok: false, reason: 'ig_rate_limited' };
      }
      if (followRes.status === 401 || /"require_login"\s*:\s*true/i.test(followTxt)) {
        state._silentCooldownUntil = Date.now() + 5 * 60 * 1000;
        return { ok: false, reason: 'ig_not_logged_in' };
      }
      if (
        followRes.status === 200 &&
        (/"status"\s*:\s*"ok"/i.test(followTxt) || /"following"\s*:\s*true/i.test(followTxt))
      ) {
        return { ok: true, method: 'silent_api' };
      }
      if (followRes.status === 403 || followRes.status === 0) {
        state._silentCooldownUntil = Date.now() + 5 * 60 * 1000;
      }
      return { ok: false, reason: 'follow_api_rejected' };
    } catch (_) {
      return { ok: false, reason: 'silent_error' };
    }
  }

  function openInstagramUrlInTab(url, forceActiveTab) {
    if (!url || state.socialTabOpened) return state.socialTabRef;
    state.socialTabOpened = true;
    const activeTab = cfg.executionMode === 'popup_normal' || (Boolean(forceActiveTab) && (cfg.backgroundKeepAlive === false || state.igRetryCount >= 2));
    try {
      if (typeof GM_openInTab === 'function') {
        const ref = GM_openInTab(url, { active: activeTab, insert: true, setParent: true });
        state.socialTabRef = ref || null;
        bgTimer.setTimeout(() => { try { GM_setValue(KEY_BG_PING, Date.now()); } catch (_) {} }, 220);
        bgTimer.setTimeout(() => { try { GM_setValue(KEY_BG_PING, Date.now()); } catch (_) {} }, 600);
        bgTimer.setTimeout(() => { try { GM_setValue(KEY_BG_PING, Date.now()); } catch (_) {} }, 1200);
        return ref;
      }
    } catch (_) {}
    try {
      const winRef = window.open(url, '_blank');
      if (winRef && !activeTab && typeof window.focus === 'function') {
        try { winRef.blur(); window.focus(); } catch (_) {}
      }
      state.socialTabRef = winRef || null;
      return winRef;
    } catch (_) {}
    return null;
  }

  function handleFatalIgReason(reason) {
    if (!cfg.autoPauseOnIgError) return false;
    // IMPORTANT : On met en pause SANS annuler la tâche engagée, pour ne jamais abandonner une tâche démarrée
    if (reason && reason.startsWith('ig_wrong_account:')) {
      const parts = reason.split(':');
      const logged = parts[1] || '?';
      const expected = parts[2] || '?';
      closeSocialTabSafe();
      state.status = 'PAUSE';
      state.phase = 'WAIT_SOCIAL';
      state.badge = 'Mauvais compte IG';
      state.message = 'Compte IG @' + logged + ' ≠ @' + expected + ' — basculez puis Reprendre';
      render();
      return true;
    }
    if (reason === 'ig_not_logged_in' || reason === 'ig_rate_limited') {
      closeSocialTabSafe();
      state.status = 'PAUSE';
      state.phase = 'WAIT_SOCIAL';
      state.badge = reason === 'ig_not_logged_in' ? 'IG déconnecté' : 'Limite IG';
      state.message =
        reason === 'ig_not_logged_in'
          ? 'Session IG requise — connectez-vous puis Reprendre (tâche conservée)'
          : 'Limitation IG détectée — pause sûre (tâche conservée)';
      render();
      return true;
    }
    return false;
  }

  function triggerInstagramExecution(url, forceActiveTab) {
    if (!url || state.silentAttempted) return;
    state.silentAttempted = true;
    if (state.activeMeta) state.activeMeta.lastTargetUrl = url;
    const taskSnapshotId = state.activeMeta ? state.activeMeta.taskId : '';
    const actionSnapshot = state.activeMeta ? state.activeMeta.action : 'Abo';
    const handleSnapshot = state.activeMeta ? state.activeMeta.handle : '';
    const expectedAcc = (state.linkedAccountHandle || detectLinkedAccountHandle() || '').toLowerCase();

    if (cfg.autoExecuteSocialTab) {
      GM_setValue(
        KEY_PENDING_ACTION,
        JSON.stringify({
          taskId: taskSnapshotId,
          platform: 'IG',
          action: actionSnapshot,
          handle: handleSnapshot,
          expectedAccount: expectedAcc,
          targetUrl: url,
          ts: Date.now(),
        })
      );
    }

    const canSilentBg =
      cfg.executionMode === 'silent_then_tab' &&
      Date.now() >= (state._silentCooldownUntil || 0);

    if (!forceActiveTab && canSilentBg) {
      state.badge = 'IG arrière-plan';
      state.message = 'Exécution arrière-plan ' + actionSnapshot + ' IG...';
      render();
      executeSilentInstagramApi(actionSnapshot, url, handleSnapshot).then((res) => {
        if (!state.activeMeta || state.activeMeta.taskId !== taskSnapshotId || state.status !== 'ACTIF') return;
        if (res && res.ok) {
          state.socialDoneReceived = true;
          state.socialExecuted = true;
          state.socialClicked = true;
          state.socialFailReason = '';
          state.message = actionSnapshot + ' IG confirmé en arrière-plan';
          if (state.phase === 'WAIT_SOCIAL') {
            const dwellMs = Math.max(700, Math.round((Number(cfg.delays.postActionDwellSec) || 1.8) * 600)) + humanRand(60, 180);
            state.phaseEndsAt = Math.min(state.phaseEndsAt, Date.now() + dwellMs);
            scheduleTick(dwellMs + 25);
          }
          render();
        } else {
          // Ne jamais mettre en pause sur un échec API silencieuse cross-origin :
          // toujours ouvrir le vrai onglet Instagram en arrière-plan pour utiliser la session réelle.
          if (res && (res.reason === 'ig_not_logged_in' || res.reason === 'ig_rate_limited')) {
            state._silentCooldownUntil = Date.now() + 5 * 60 * 1000;
          }
          if (state.phase === 'WAIT_SOCIAL') {
            const hiddenBonusSec = isRealTabHidden() ? 6 : 0;
            const fullWaitMs = (Math.max(14, Number(cfg.delays.slowNetMaxWaitSec) || 18) + hiddenBonusSec) * 1000 + 2500;
            state.waitSocialStartedAt = Date.now();
            state.phaseEndsAt = Date.now() + fullWaitMs;
          }
          state.badge = 'IG onglet fond';
          state.message = 'Relais onglet IG arrière-plan (' + actionSnapshot + ')...';
          openInstagramUrlInTab(url, forceActiveTab);
          render();
        }
      });
      return;
    }

    state.badge = forceActiveTab ? 'IG actif' : 'IG fond';
    state.message = (forceActiveTab ? 'Relance IG au premier plan (' : 'Ouverture IG en arrière-plan (') + actionSnapshot + ')...';
    openInstagramUrlInTab(url, forceActiveTab);
    render();
  }

  const SOCIAL_URL_RE = /(?:instagram\.com|instagr\.am|pr\.social\/(?:go|out|redirect))/i;

  function createBlankPopupProxy() {
    let proxyHref = '';
    const locObj = {
      replace: function (u) {
        proxyHref = String(u || '');
        if (SOCIAL_URL_RE.test(proxyHref)) {
          triggerInstagramExecution(proxyHref, state.igRetryCount >= 1);
        }
      },
      assign: function (u) {
        this.replace(u);
      },
    };
    try {
      Object.defineProperty(locObj, 'href', {
        get: function () { return proxyHref; },
        set: function (u) { locObj.replace(u); },
      });
    } catch (_) {}
    const proxy = {
      closed: false,
      focus: function () {},
      blur: function () {},
      close: function () { closeSocialTabSafe(); },
    };
    try {
      Object.defineProperty(proxy, 'location', {
        get: function () { return locObj; },
        set: function (u) { locObj.replace(u); },
      });
    } catch (_) {}
    return proxy;
  }

  try {
    const pageWin = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    const nativeOpen = pageWin.open;
    pageWin.open = function (url) {
      const urlStr = url ? String(url) : '';
      if (state.status === 'ACTIF' && (state.phase === 'OPEN' || state.phase === 'WAIT_SOCIAL')) {
        if (SOCIAL_URL_RE.test(urlStr)) {
          triggerInstagramExecution(urlStr, state.igRetryCount >= 1);
          return createBlankPopupProxy();
        }
        if ((!urlStr || urlStr === 'about:blank') && cfg.executionMode !== 'popup_normal' && state.igRetryCount < 1) {
          return createBlankPopupProxy();
        }
      }
      const res = nativeOpen ? nativeOpen.apply(this, arguments) : null;
      if (!res && state.status === 'ACTIF' && urlStr && /^https?:/i.test(urlStr)) {
        triggerInstagramExecution(urlStr, state.igRetryCount >= 1);
        return createBlankPopupProxy();
      }
      return res;
    };

    if (typeof HTMLAnchorElement !== 'undefined' && HTMLAnchorElement.prototype && !HTMLAnchorElement.prototype.__prBotClickHooked) {
      HTMLAnchorElement.prototype.__prBotClickHooked = true;
      const nativeAnchorClick = HTMLAnchorElement.prototype.click;
      HTMLAnchorElement.prototype.click = function () {
        const href = this.href || this.getAttribute('href') || '';
        if (
          state.status === 'ACTIF' &&
          cfg.executionMode !== 'popup_normal' &&
          (state.phase === 'OPEN' || state.phase === 'WAIT_SOCIAL') &&
          SOCIAL_URL_RE.test(href) &&
          !this.closest('#prsocial-bot-v4-host')
        ) {
          triggerInstagramExecution(href, state.igRetryCount >= 1);
          try {
            this.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, composed: true }));
          } catch (_) {}
          return;
        }
        return nativeAnchorClick.apply(this, arguments);
      };
    }

    document.addEventListener(
      'click',
      (ev) => {
        if (state.status !== 'ACTIF' || cfg.executionMode === 'popup_normal') return;
        if (state.phase !== 'OPEN' && state.phase !== 'WAIT_SOCIAL') return;
        const a = ev.target && typeof ev.target.closest === 'function' ? ev.target.closest('a[href]') : null;
        if (!a || a.closest('#prsocial-bot-v4-host')) return;
        const href = a.href || a.getAttribute('href') || '';
        if (SOCIAL_URL_RE.test(href)) {
          ev.preventDefault();
          triggerInstagramExecution(href, state.igRetryCount >= 1);
        }
      },
      true
    );
  } catch (_) {}

  function setPhaseCountdown(seconds) {
    const raw = Math.max(0.2, Number(seconds) || 0.5);
    state.countdown = Math.max(1, Math.ceil(raw));
    state.phaseTotal = raw;
    state.phaseEndsAt = Date.now() + raw * 1000;
    return state.countdown;
  }

  if (typeof GM_addValueChangeListener === 'function') {
    GM_addValueChangeListener(KEY_IG_HEARTBEAT, (_name, _oldVal, newVal) => {
      try {
        const hb = typeof newVal === 'string' ? JSON.parse(newVal) : newVal;
        if (hb && state.activeMeta && hb.taskId === state.activeMeta.taskId) {
          state.igHeartbeatStage = hb.stage || '';
          state.igLastHeartbeatAt = Date.now();
          if (state.phase === 'WAIT_SOCIAL' && !state.socialDoneReceived) {
            const hiddenBonusMs = isRealTabHidden() ? 8000 : 0;
            const hardCap = state.waitSocialStartedAt + Math.max(12, Number(cfg.delays.slowNetMaxWaitSec) || 18) * 1000 + 3000 + hiddenBonusMs;
            const extended = Math.min(hardCap, Date.now() + 8500);
            if (extended > state.phaseEndsAt) {
              state.phaseEndsAt = extended;
            }
          }
        }
      } catch (_) {}
    });

    GM_addValueChangeListener(KEY_ACTION_DONE, (_name, _oldVal, newVal) => {
      try {
        const data = typeof newVal === 'string' ? JSON.parse(newVal) : newVal;
        if (data && state.activeMeta && data.taskId === state.activeMeta.taskId) {
          state.socialDoneReceived = true;
          state.socialExecuted = Boolean(data.executed);
          state.socialClicked = Boolean(data.clicked);
          state.socialFailReason = data.reason || '';
          bgTimer.setTimeout(() => closeSocialTabSafe(), 260);
          if (state.socialFailReason && handleFatalIgReason(state.socialFailReason)) {
            return;
          }
          if (state.phase === 'WAIT_SOCIAL') {
            state.phaseEndsAt = Math.min(state.phaseEndsAt, Date.now() + 120);
            if (state.status === 'ACTIF') scheduleTick(130);
          }
        }
      } catch (_) {}
    });
  }

  // --- Utilitaires Couleur & Contraste Automatique pour le Tableau de Bord ---
  function normalizeHex(hex, fallback) {
    if (typeof hex !== 'string') return fallback;
    const m = hex.trim().match(/^#?([0-9a-f]{6})$/i);
    return m ? '#' + m[1].toLowerCase() : fallback;
  }

  function hexToRgb(hex) {
    const clean = normalizeHex(hex, '#ffffff').slice(1);
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }

  function mixHex(hexA, hexB, weightB) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const w = Math.max(0, Math.min(1, weightB));
    const toHex = (n) => Math.round(n).toString(16).padStart(2, '0');
    return (
      '#' +
      toHex(a.r * (1 - w) + b.r * w) +
      toHex(a.g * (1 - w) + b.g * w) +
      toHex(a.b * (1 - w) + b.b * w)
    );
  }

  function getLuminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }

  function computeHudPalette() {
    let bg = normalizeHex(cfg.hudBgColor, '');
    if (cfg.hudTheme !== 'custom') {
      const preset = BG_PRESETS.find((p) => p.id === cfg.hudTheme);
      if (preset) bg = preset.bg;
    }
    if (!bg) bg = cfg.hudTheme === 'slate' ? '#0f172a' : '#ffffff';

    const accent = normalizeHex(cfg.hudAccentColor, '#059669');
    const isDark = getLuminance(bg) < 0.46;
    const isDarkAccent = getLuminance(accent) < 0.55;
    const accRgb = hexToRgb(accent);

    return {
      isDark,
      bg,
      surface: isDark ? mixHex(bg, '#ffffff', 0.06) : mixHex(bg, '#0f172a', 0.03),
      surfaceHover: isDark ? mixHex(bg, '#ffffff', 0.11) : mixHex(bg, '#0f172a', 0.06),
      border: isDark ? mixHex(bg, '#ffffff', 0.14) : mixHex(bg, '#0f172a', 0.11),
      text: isDark ? '#f8fafc' : '#0f172a',
      muted: isDark ? '#94a3b8' : '#64748b',
      subtext: isDark ? '#cbd5e1' : '#334155',
      inputBg: isDark ? mixHex(bg, '#000000', 0.28) : '#ffffff',
      accent,
      accentFg: isDarkAccent ? '#ffffff' : '#0f172a',
      accentSoft: 'rgba(' + accRgb.r + ',' + accRgb.g + ',' + accRgb.b + ',' + (isDark ? '0.2' : '0.11') + ')',
      accentBorder: 'rgba(' + accRgb.r + ',' + accRgb.g + ',' + accRgb.b + ',' + (isDark ? '0.45' : '0.32') + ')',
    };
  }

  // --- Conteneur Shadow DOM isolé avec recadrage strict dans le viewport ---
  const host = document.createElement('div');
  host.id = 'prsocial-bot-v4-host';
  const savedPos = (() => {
    try {
      const p = GM_getValue(STORAGE_KEY_POS, null);
      return p ? (typeof p === 'string' ? JSON.parse(p) : p) : null;
    } catch (_) {
      return null;
    }
  })();

  function clampHostPosition(posObj) {
    const w = Math.min(404, Math.max(250, window.innerWidth - 24));
    const top = Math.max(12, Math.min(window.innerHeight - 90, posObj && posObj.top != null ? Number(posObj.top) : 76));
    if (posObj && posObj.left != null) {
      const left = Math.max(12, Math.min(window.innerWidth - w - 12, Number(posObj.left)));
      host.style.left = left + 'px';
      host.style.right = 'auto';
    } else {
      const right = Math.max(12, Math.min(window.innerWidth - w - 12, posObj && posObj.right != null ? Number(posObj.right) : 16));
      host.style.right = right + 'px';
      host.style.left = 'auto';
    }
    host.style.top = top + 'px';
  }

  Object.assign(host.style, {
    position: 'fixed',
    zIndex: '2147483647',
    fontFamily: "'Plus Jakarta Sans', 'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  });
  clampHostPosition(savedPos);

  window.addEventListener('resize', () => {
    const r = host.getBoundingClientRect();
    clampHostPosition({ left: r.left, top: r.top });
  });

  if (document.body) {
    document.body.appendChild(host);
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      if (document.body && !host.isConnected) document.body.appendChild(host);
    }, { once: true });
  }
  const shadow = host.attachShadow({ mode: 'open' });

  shadow.innerHTML = `
    <style>
      * { box-sizing: border-box; user-select: none; }
      .hud {
        --hud-bg: #ffffff;
        --hud-surface: #f8fafc;
        --hud-surface-hover: #f1f5f9;
        --hud-border: #e2e8f0;
        --hud-text: #0f172a;
        --hud-subtext: #334155;
        --hud-muted: #64748b;
        --hud-input-bg: #ffffff;
        --hud-accent: #059669;
        --hud-accent-fg: #ffffff;
        --hud-accent-soft: rgba(5, 150, 105, 0.11);
        --hud-accent-border: rgba(5, 150, 105, 0.32);

        width: min(402px, calc(100vw - 24px));
        background: var(--hud-bg);
        border: 1px solid var(--hud-border);
        border-radius: 14px;
        padding: 12px 13px;
        box-shadow: 0 12px 32px rgba(15, 23, 42, 0.16), 0 2px 6px rgba(15, 23, 42, 0.06);
        color: var(--hud-text);
        font-size: 12px;
        transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
      }
      .hud.collapsed { width: 262px; padding: 10px 12px; }
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        cursor: move;
        margin-bottom: 10px;
      }
      .hud.collapsed .header { margin-bottom: 0; }
      .brand-row {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      .brand-dot {
        width: 8px;
        height: 8px;
        border-radius: 999px;
        background: var(--hud-accent);
        flex-shrink: 0;
      }
      .brand-dot.pause { background: #f59e0b; }
      .brand-dot.stopped { background: var(--hud-muted); }
      .title {
        color: var(--hud-text);
        font-weight: 700;
        font-size: 13px;
        letter-spacing: -0.01em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .status-text {
        font-size: 11px;
        font-weight: 600;
        color: var(--hud-accent);
        white-space: nowrap;
      }
      .status-text.pause { color: #d97706; }
      .status-text.stopped { color: var(--hud-muted); }
      .head-actions {
        display: flex;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
      }
      .icon-btn {
        width: 24px;
        height: 24px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 7px;
        border: 1px solid var(--hud-border);
        background: var(--hud-surface);
        color: var(--hud-subtext);
        cursor: pointer;
        padding: 0;
        transition: background-color 0.15s ease;
      }
      .icon-btn:hover { background: var(--hud-surface-hover); color: var(--hud-text); }
      .icon-btn.active {
        background: var(--hud-accent-soft);
        border-color: var(--hud-accent-border);
        color: var(--hud-accent);
      }
      .metrics-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
        margin-bottom: 9px;
        font-variant-numeric: tabular-nums;
      }
      .stat-cell {
        background: var(--hud-surface);
        border: 1px solid var(--hud-border);
        border-radius: 8px;
        padding: 6px 8px;
        transition: background-color 0.25s ease, border-color 0.25s ease;
      }
      .stat-cell.flash {
        background: var(--hud-accent-soft);
        border-color: var(--hud-accent-border);
      }
      .stat-label {
        font-size: 10px;
        font-weight: 500;
        color: var(--hud-muted);
        line-height: 1.2;
      }
      .stat-val {
        margin-top: 2px;
        font-size: 13px;
        font-weight: 700;
        color: var(--hud-text);
        line-height: 1.2;
      }
      .stat-val.accent { color: var(--hud-accent); }
      .pipeline-bar {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 4px;
        margin-bottom: 8px;
      }
      .pipe-step {
        height: 4px;
        border-radius: 999px;
        background: var(--hud-border);
        transition: background-color 0.2s ease;
      }
      .pipe-step.done { background: var(--hud-accent); }
      .pipe-step.active { background: var(--hud-text); }
      .status-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        background: var(--hud-surface);
        border: 1px solid var(--hud-border);
        border-radius: 8px;
        padding: 7px 9px;
        margin-bottom: 9px;
        font-variant-numeric: tabular-nums;
      }
      .log-msg {
        font-size: 11.5px;
        color: var(--hud-subtext);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        min-width: 0;
        flex: 1;
      }
      .step-tag {
        font-size: 10.5px;
        font-weight: 600;
        color: var(--hud-subtext);
        background: var(--hud-input-bg);
        border: 1px solid var(--hud-border);
        padding: 2px 7px;
        border-radius: 6px;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .actions {
        display: grid;
        grid-template-columns: 34px 34px 34px 1fr 1fr;
        gap: 6px;
      }
      .btn {
        height: 31px;
        border-radius: 8px;
        font-weight: 600;
        font-size: 11.5px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        border: 1px solid transparent;
        white-space: nowrap;
        transition: background-color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
      }
      .btn-util {
        background: var(--hud-surface);
        border-color: var(--hud-border);
        color: var(--hud-subtext);
      }
      .btn-util:hover { background: var(--hud-surface-hover); color: var(--hud-text); }
      .btn-util.active {
        background: var(--hud-accent-soft);
        border-color: var(--hud-accent-border);
        color: var(--hud-accent);
      }
      .btn-primary {
        background: var(--hud-accent);
        color: var(--hud-accent-fg);
      }
      .btn-primary:hover { opacity: 0.92; }
      .btn-danger {
        background: rgba(225, 29, 72, 0.12);
        border-color: rgba(225, 29, 72, 0.3);
        color: #e11d48;
      }
      .hud[data-dark="true"] .btn-danger {
        background: rgba(225, 29, 72, 0.22);
        border-color: rgba(244, 63, 94, 0.45);
        color: #fda4af;
      }
      .btn-danger:hover { opacity: 0.9; }
      .btn-secondary {
        background: var(--hud-surface);
        border-color: var(--hud-border);
        color: var(--hud-text);
      }
      .btn-secondary:hover { background: var(--hud-surface-hover); }

      .palette-panel {
        margin-top: 9px;
        padding: 9px;
        border-radius: 10px;
        background: var(--hud-surface);
        border: 1px solid var(--hud-border);
        display: none;
        flex-direction: column;
        gap: 8px;
        font-size: 11px;
      }
      .palette-panel.open { display: flex; }
      .palette-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-weight: 600;
        color: var(--hud-subtext);
      }
      .swatch-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
      }
      .swatch {
        width: 22px;
        height: 22px;
        border-radius: 6px;
        border: 1.5px solid var(--hud-border);
        cursor: pointer;
        padding: 0;
        transition: transform 0.12s ease;
      }
      .swatch:hover { transform: scale(1.08); }
      .swatch.selected {
        outline: 2px solid var(--hud-accent);
        outline-offset: 1px;
      }
      .color-picker-wrap {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 10.5px;
        color: var(--hud-muted);
      }
      .color-picker-wrap input[type="color"] {
        width: 24px;
        height: 22px;
        padding: 0;
        border: 1px solid var(--hud-border);
        border-radius: 5px;
        background: transparent;
        cursor: pointer;
      }

      .cfg-panel {
        margin-top: 10px;
        padding-top: 10px;
        border-top: 1px solid var(--hud-border);
        display: none;
        flex-direction: column;
        gap: 7px;
        font-size: 11px;
      }
      .cfg-panel.open { display: flex; }
      .cfg-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }
      .cfg-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        background: var(--hud-surface);
        border: 1px solid var(--hud-border);
        padding: 5px 8px;
        border-radius: 7px;
        color: var(--hud-subtext);
      }
      .cfg-item input[type="number"],
      .cfg-item select {
        width: 74px;
        background: var(--hud-input-bg);
        border: 1px solid var(--hud-border);
        color: var(--hud-text);
        border-radius: 5px;
        padding: 2px 5px;
        font-size: 11px;
      }
      .cfg-btn {
        height: 30px;
        border-radius: 7px;
        font-weight: 600;
        font-size: 11.5px;
        cursor: pointer;
        border: 1px solid var(--hud-border);
        background: var(--hud-surface);
        color: var(--hud-text);
      }
      .cfg-btn.save {
        background: var(--hud-accent);
        border-color: var(--hud-accent);
        color: var(--hud-accent-fg);
      }
      .verif-box {
        margin-top: 10px;
        border-top: 1px solid var(--hud-border);
        padding-top: 8px;
      }
      .verif-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        font-size: 11px;
        font-weight: 600;
        color: var(--hud-subtext);
        cursor: pointer;
        margin-bottom: 6px;
      }
      .verif-summary {
        font-size: 10.5px;
        font-weight: 500;
        color: var(--hud-muted);
        font-variant-numeric: tabular-nums;
      }
      .verif-right-head {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      .verif-sync-btn {
        width: 20px;
        height: 20px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        border: 1px solid var(--hud-border);
        background: var(--hud-surface);
        color: var(--hud-subtext);
        cursor: pointer;
        padding: 0;
        transition: background-color 0.15s ease, color 0.15s ease;
      }
      .verif-sync-btn:hover { background: var(--hud-surface-hover); color: var(--hud-accent); }
      .verif-sync-btn.spinning svg { animation: prSpin 0.8s linear infinite; }
      @keyframes prSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      .verif-tabs {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 4px;
        margin-bottom: 6px;
        padding: 2px;
        border-radius: 7px;
        background: var(--hud-surface);
        border: 1px solid var(--hud-border);
      }
      .verif-tab {
        border: none;
        background: transparent;
        color: var(--hud-muted);
        font-size: 10.5px;
        font-weight: 600;
        padding: 3px 6px;
        border-radius: 5px;
        cursor: pointer;
      }
      .verif-tab.active {
        background: var(--hud-bg);
        color: var(--hud-text);
        box-shadow: 0 1px 2px rgba(0,0,0,0.06);
      }
      .verif-list {
        max-height: 158px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 5px;
        padding-right: 2px;
      }
      .verif-empty {
        font-size: 11px;
        color: var(--hud-muted);
        text-align: center;
        padding: 9px 6px;
        background: var(--hud-surface);
        border: 1px dashed var(--hud-border);
        border-radius: 8px;
      }
      .verif-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        background: var(--hud-surface);
        border: 1px solid var(--hud-border);
        border-radius: 8px;
        padding: 5px 8px;
        font-size: 11px;
        font-variant-numeric: tabular-nums;
      }
      .verif-left {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
        flex: 1;
      }
      .verif-act-abo { color: var(--hud-accent); font-weight: 700; flex-shrink: 0; }
      .verif-act-like { color: #db2777; font-weight: 700; flex-shrink: 0; }
      .hud[data-dark="true"] .verif-act-like { color: #f472b6; }
      .verif-handle {
        color: var(--hud-text);
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .verif-right {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      .verif-reward { color: var(--hud-subtext); font-weight: 600; }
      .verif-state {
        font-size: 10.5px;
        font-weight: 700;
        white-space: nowrap;
      }
      .verif-state.sent { color: #d97706; }
      .verif-state.review { color: #2563eb; }
      .verif-state.ok { color: #059669; }
      .verif-state.ko { color: #e11d48; }
      .hud[data-dark="true"] .verif-state.sent { color: #fbbf24; }
      .hud[data-dark="true"] .verif-state.review { color: #60a5fa; }
      .hud[data-dark="true"] .verif-state.ok { color: #34d399; }
      .hud[data-dark="true"] .verif-state.ko { color: #fda4af; }
      .referral-lock {
        padding: 14px;
        background: var(--hud-surface);
        border: 1px solid var(--hud-border);
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .referral-lock-title {
        font-size: 13px;
        font-weight: 700;
        color: #e11d48;
      }
      .hud[data-dark="true"] .referral-lock-title { color: #fda4af; }
      .referral-lock-desc {
        font-size: 11.5px;
        line-height: 1.45;
        color: var(--hud-subtext);
      }
      .referral-lock-meta {
        font-size: 11px;
        color: var(--hud-muted);
        background: var(--hud-input-bg);
        border: 1px solid var(--hud-border);
        border-radius: 7px;
        padding: 6px 8px;
      }
      .referral-lock-actions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .referral-lock-link {
        flex: 1;
        min-width: 120px;
        text-align: center;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 8px 10px;
        border-radius: 8px;
        font-size: 11.5px;
        font-weight: 700;
        background: var(--hud-accent);
        color: var(--hud-accent-fg);
      }
      .referral-lock-field {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .referral-lock-label {
        font-size: 10.5px;
        font-weight: 700;
        color: var(--hud-subtext);
      }
      .referral-lock-input {
        width: 100%;
        box-sizing: border-box;
        padding: 7px 9px;
        border-radius: 8px;
        border: 1px solid var(--hud-border);
        background: var(--hud-bg);
        color: var(--hud-text);
        font-size: 12px;
        outline: none;
      }
      .referral-lock-input:focus {
        border-color: var(--hud-accent);
      }
      .referral-lock-retry {
        flex: 1;
        min-width: 100px;
        padding: 8px 10px;
        border-radius: 8px;
        font-size: 11.5px;
        font-weight: 700;
        border: 1px solid var(--hud-accent);
        background: var(--hud-accent);
        color: var(--hud-accent-fg);
        cursor: pointer;
      }
      .hidden { display: none !important; }
    </style>

    <div class="hud" id="hud" data-dark="false">
      <div class="header" id="dragHandle">
        <div class="brand-row">
          <span class="brand-dot" id="brandDot"></span>
          <span class="title" id="hudTitle"></span>
          <span class="status-text" id="statusPill">Actif</span>
        </div>
        <div class="head-actions">
          <button class="icon-btn" id="collapseBtn" title="Réduire / Agrandir">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14"/></svg>
          </button>
        </div>
      </div>

      <div class="referral-lock hidden" id="referralLock">
        <div class="referral-lock-title" id="referralLockTitle">Accès réservé aux filleuls</div>
        <div class="referral-lock-desc" id="referralLockDesc">
          Entrez votre nom de profil PR.Social pour vérifier votre inscription sous le lien du parrain.
        </div>
        <div class="referral-lock-field" id="referralInputWrap">
          <label class="referral-lock-label" for="referralUserInput">Votre nom de profil PR.Social</label>
          <input class="referral-lock-input" id="referralUserInput" type="text" autocomplete="off" placeholder="Ex. randi5" />
        </div>
        <div class="referral-lock-meta" id="referralLockMeta">Vérification du parrain en cours...</div>
        <div class="referral-lock-actions">
          <button class="referral-lock-retry" id="referralRetryBtn" type="button">Vérifier mon compte</button>
          <a class="referral-lock-link hidden" id="referralLockLink" target="_blank" rel="noopener noreferrer">Passer par le parrain</a>
        </div>
      </div>

      <div id="hudBody">
        <div class="metrics-grid">
          <div class="stat-cell" id="mFollows">
            <div class="stat-label">Follows</div>
            <div class="stat-val" id="cntFollows">0</div>
          </div>
          <div class="stat-cell" id="mLikes">
            <div class="stat-label">Likes</div>
            <div class="stat-val" id="cntLikes">0</div>
          </div>
          <div class="stat-cell">
            <div class="stat-label">Session</div>
            <div class="stat-val accent" id="valSession">$0.000</div>
          </div>
          <div class="stat-cell">
            <div class="stat-label">Aujourd'hui</div>
            <div class="stat-val" id="valToday">$0.00</div>
          </div>
        </div>

        <div class="pipeline-bar" id="pipelineBar">
          <div class="pipe-step" id="pipe1" title="1. Tri PR.Social"></div>
          <div class="pipe-step" id="pipe2" title="2. Ouverture tâche"></div>
          <div class="pipe-step" id="pipe3" title="3. Exécution IG"></div>
          <div class="pipe-step" id="pipe4" title="4. Envoi vérification"></div>
          <div class="pipe-step" id="pipe5" title="5. Confirmée / Payée"></div>
        </div>

        <div class="status-row">
          <div class="log-msg" id="logBox">Analyse de la file PR.Social...</div>
          <span class="step-tag" id="stepBadge">Recherche</span>
        </div>

        <div class="actions">
          <button class="btn btn-util" id="exportBtn" title="Exporter les logs CSV">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          </button>
          <button class="btn btn-util" id="paletteBtn" title="Couleur du tableau de bord">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>
          </button>
          <button class="btn btn-util" id="configBtn" title="Réglages rapides">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
          </button>
          <button class="btn btn-danger" id="stopBtn">Arrêter</button>
          <button class="btn btn-secondary" id="pauseBtn">Pause</button>
        </div>

        <div class="palette-panel" id="palettePanel">
          <div class="palette-title">
            <span>Fond du tableau de bord</span>
            <label class="color-picker-wrap">
              <span>Libre</span>
              <input type="color" id="fCustomBg" />
            </label>
          </div>
          <div class="swatch-row" id="bgSwatchRow"></div>
          <div class="palette-title">
            <span>Couleur d'accent</span>
            <label class="color-picker-wrap">
              <span>Libre</span>
              <input type="color" id="fCustomAccent" />
            </label>
          </div>
          <div class="swatch-row" id="accentSwatchRow"></div>
        </div>

        <div class="verif-box">
          <div class="verif-header" id="verifToggle">
            <span>Tâches envoyées (<span id="verifCount">0</span>)</span>
            <div class="verif-right-head">
              <span class="verif-summary" id="verifSummary">0 En vérif · 0 Payée</span>
              <button class="verif-sync-btn" id="syncPrBtn" type="button" title="Synchroniser avec Mes tâches PR.Social">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>
              </button>
              <span id="verifArrow">▾</span>
            </div>
          </div>
          <div id="verifBody">
            <div class="verif-tabs">
              <button class="verif-tab active" data-filter="all" id="tabAll">Toutes</button>
              <button class="verif-tab" data-filter="pending" id="tabPending">En vérif</button>
              <button class="verif-tab" data-filter="paid" id="tabPaid">Payées</button>
            </div>
            <div class="verif-list" id="verifList"></div>
          </div>
        </div>

        <div class="cfg-panel" id="cfgPanel">
          <div class="cfg-grid">
            <label class="cfg-item"><span>IG Follow</span><input type="checkbox" id="fIgFollow" /></label>
            <label class="cfg-item"><span>IG Like</span><input type="checkbox" id="fIgLike" /></label>
            <label class="cfg-item">
              <span>Mode social</span>
              <select id="fExecMode">
                <option value="background_tab">Arrière-plan</option>
                <option value="popup_normal">Pop-up actif</option>
                <option value="silent_then_tab">API (IG)</option>
              </select>
            </label>
            <label class="cfg-item"><span>Zéro abandon</span><input type="checkbox" id="fStrictNoDrop" /></label>
            <label class="cfg-item"><span>Attente IG max (s)</span><input type="number" id="dSlowNet" min="12" max="90" step="1" /></label>
            <label class="cfg-item"><span>Pause post-clic (s)</span><input type="number" id="dDwell" min="0.8" max="6" step="0.1" /></label>
            <label class="cfg-item"><span>Pause PR 5s (s)</span><input type="number" id="dCooldown" min="5" max="30" step="0.5" /></label>
            <label class="cfg-item"><span>Places min.</span><input type="number" id="fMinPlaces" min="1" max="500" /></label>
            <label class="cfg-item"><span>Auto-pause IG</span><input type="checkbox" id="fAutoPauseIg" /></label>
            <label class="cfg-item"><span>Arrière-plan / Réduit</span><input type="checkbox" id="fBgKeepAlive" /></label>
            <label class="cfg-item"><span>Actu. file vide</span><input type="checkbox" id="fAutoRefresh" /></label>
            <label class="cfg-item"><span>Délai actu. (s)</span><input type="number" id="dEmptyRefresh" min="4" max="120" step="1" /></label>
          </div>
          <button class="cfg-btn" id="pickTargetBtn">Cibler une ligne tâche sur la page</button>
          <button class="cfg-btn hidden" id="copyFriendsBtn">Copier liste filleuls (Vos amis)</button>
          <button class="cfg-btn" id="resetStatsBtn">Réinitialiser les compteurs</button>
          <button class="cfg-btn save" id="saveCfgBtn">Enregistrer et appliquer</button>
        </div>
      </div>
    </div>
  `;

  const el = {
    hud: shadow.getElementById('hud'),
    hudTitle: shadow.getElementById('hudTitle'),
    brandDot: shadow.getElementById('brandDot'),
    hudBody: shadow.getElementById('hudBody'),
    referralLock: shadow.getElementById('referralLock'),
    referralLockTitle: shadow.getElementById('referralLockTitle'),
    referralLockDesc: shadow.getElementById('referralLockDesc'),
    referralInputWrap: shadow.getElementById('referralInputWrap'),
    referralUserInput: shadow.getElementById('referralUserInput'),
    referralLockMeta: shadow.getElementById('referralLockMeta'),
    referralLockLink: shadow.getElementById('referralLockLink'),
    referralRetryBtn: shadow.getElementById('referralRetryBtn'),
    copyFriendsBtn: shadow.getElementById('copyFriendsBtn'),
    dragHandle: shadow.getElementById('dragHandle'),
    statusPill: shadow.getElementById('statusPill'),
    collapseBtn: shadow.getElementById('collapseBtn'),
    mFollows: shadow.getElementById('mFollows'),
    mLikes: shadow.getElementById('mLikes'),
    cntFollows: shadow.getElementById('cntFollows'),
    cntLikes: shadow.getElementById('cntLikes'),
    valSession: shadow.getElementById('valSession'),
    valToday: shadow.getElementById('valToday'),
    pipe1: shadow.getElementById('pipe1'),
    pipe2: shadow.getElementById('pipe2'),
    pipe3: shadow.getElementById('pipe3'),
    pipe4: shadow.getElementById('pipe4'),
    pipe5: shadow.getElementById('pipe5'),
    stepBadge: shadow.getElementById('stepBadge'),
    logBox: shadow.getElementById('logBox'),
    exportBtn: shadow.getElementById('exportBtn'),
    paletteBtn: shadow.getElementById('paletteBtn'),
    configBtn: shadow.getElementById('configBtn'),
    stopBtn: shadow.getElementById('stopBtn'),
    pauseBtn: shadow.getElementById('pauseBtn'),
    palettePanel: shadow.getElementById('palettePanel'),
    bgSwatchRow: shadow.getElementById('bgSwatchRow'),
    accentSwatchRow: shadow.getElementById('accentSwatchRow'),
    fCustomBg: shadow.getElementById('fCustomBg'),
    fCustomAccent: shadow.getElementById('fCustomAccent'),
    verifToggle: shadow.getElementById('verifToggle'),
    verifCount: shadow.getElementById('verifCount'),
    verifSummary: shadow.getElementById('verifSummary'),
    syncPrBtn: shadow.getElementById('syncPrBtn'),
    verifArrow: shadow.getElementById('verifArrow'),
    verifBody: shadow.getElementById('verifBody'),
    verifList: shadow.getElementById('verifList'),
    tabAll: shadow.getElementById('tabAll'),
    tabPending: shadow.getElementById('tabPending'),
    tabPaid: shadow.getElementById('tabPaid'),
    cfgPanel: shadow.getElementById('cfgPanel'),
    fIgFollow: shadow.getElementById('fIgFollow'),
    fIgLike: shadow.getElementById('fIgLike'),
    fExecMode: shadow.getElementById('fExecMode'),
    fStrictNoDrop: shadow.getElementById('fStrictNoDrop'),
    dSlowNet: shadow.getElementById('dSlowNet'),
    dDwell: shadow.getElementById('dDwell'),
    dCooldown: shadow.getElementById('dCooldown'),
    fMinPlaces: shadow.getElementById('fMinPlaces'),
    fAutoPauseIg: shadow.getElementById('fAutoPauseIg'),
    fBgKeepAlive: shadow.getElementById('fBgKeepAlive'),
    fAutoRefresh: shadow.getElementById('fAutoRefresh'),
    dEmptyRefresh: shadow.getElementById('dEmptyRefresh'),
    pickTargetBtn: shadow.getElementById('pickTargetBtn'),
    resetStatsBtn: shadow.getElementById('resetStatsBtn'),
    saveCfgBtn: shadow.getElementById('saveCfgBtn'),
  };

  function applyHudThemeColors() {
    const pal = computeHudPalette();
    const themeSig = (cfg.hudTheme || '') + '|' + pal.bg + '|' + pal.accent;
    if (themeSig === state._lastThemeSig) return;
    state._lastThemeSig = themeSig;

    el.hud.setAttribute('data-dark', pal.isDark ? 'true' : 'false');
    el.hud.style.setProperty('--hud-bg', pal.bg);
    el.hud.style.setProperty('--hud-surface', pal.surface);
    el.hud.style.setProperty('--hud-surface-hover', pal.surfaceHover);
    el.hud.style.setProperty('--hud-border', pal.border);
    el.hud.style.setProperty('--hud-text', pal.text);
    el.hud.style.setProperty('--hud-subtext', pal.subtext);
    el.hud.style.setProperty('--hud-muted', pal.muted);
    el.hud.style.setProperty('--hud-input-bg', pal.inputBg);
    el.hud.style.setProperty('--hud-accent', pal.accent);
    el.hud.style.setProperty('--hud-accent-fg', pal.accentFg);
    el.hud.style.setProperty('--hud-accent-soft', pal.accentSoft);
    el.hud.style.setProperty('--hud-accent-border', pal.accentBorder);

    el.fCustomBg.value = pal.bg;
    el.fCustomAccent.value = pal.accent;

    Array.from(el.bgSwatchRow.children).forEach((btn) => {
      const bHex = (btn.getAttribute('data-bg') || '').toLowerCase();
      btn.classList.toggle('selected', bHex === pal.bg.toLowerCase());
    });
    Array.from(el.accentSwatchRow.children).forEach((btn) => {
      const aHex = (btn.getAttribute('data-accent') || '').toLowerCase();
      btn.classList.toggle('selected', aHex === pal.accent.toLowerCase());
    });
  }

  function initPaletteSwatches() {
    el.bgSwatchRow.textContent = '';
    for (const p of BG_PRESETS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch';
      b.title = p.name;
      b.style.backgroundColor = p.bg;
      b.setAttribute('data-bg', p.bg);
      b.addEventListener('click', () => {
        cfg.hudTheme = p.id;
        cfg.hudBgColor = p.bg;
        GM_setValue(STORAGE_KEY_CFG, JSON.stringify(cfg));
        applyHudThemeColors();
      });
      el.bgSwatchRow.appendChild(b);
    }

    el.accentSwatchRow.textContent = '';
    for (const p of ACCENT_PRESETS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch';
      b.title = p.name;
      b.style.backgroundColor = p.hex;
      b.setAttribute('data-accent', p.hex);
      b.addEventListener('click', () => {
        cfg.hudAccentColor = p.hex;
        GM_setValue(STORAGE_KEY_CFG, JSON.stringify(cfg));
        applyHudThemeColors();
      });
      el.accentSwatchRow.appendChild(b);
    }

    el.fCustomBg.addEventListener('input', (ev) => {
      cfg.hudTheme = 'custom';
      cfg.hudBgColor = ev.target.value;
      GM_setValue(STORAGE_KEY_CFG, JSON.stringify(cfg));
      applyHudThemeColors();
    });

    el.fCustomAccent.addEventListener('input', (ev) => {
      cfg.hudAccentColor = ev.target.value;
      GM_setValue(STORAGE_KEY_CFG, JSON.stringify(cfg));
      applyHudThemeColors();
    });
  }

  initPaletteSwatches();
  applyHudThemeColors();

  let lastFlashFollows = stats.follows || 0;
  let lastFlashLikes = stats.likes || 0;

  function isPaidStatus(st) {
    return st === 'payée' || st === 'validée';
  }

  function renderVerifiedList() {
    const list = Array.isArray(stats.verifiedTasks) ? stats.verifiedTasks : [];
    const paidCount = list.filter((v) => isPaidStatus(v.status)).length;
    const pendingCount = list.filter((v) => v.status === 'envoyée' || v.status === 'review').length;

    el.verifCount.textContent = String(list.length);
    el.verifSummary.textContent = pendingCount + ' En vérif · ' + paidCount + ' Payée';
    el.verifArrow.textContent = state.verifOpen ? '▾' : '▸';
    el.verifBody.classList.toggle('hidden', !state.verifOpen);
    if (!state.verifOpen) return;

    el.tabAll.classList.toggle('active', state.verifFilter === 'all');
    el.tabPending.classList.toggle('active', state.verifFilter === 'pending');
    el.tabPaid.classList.toggle('active', state.verifFilter === 'paid');

    const filtered = list.filter((item) => {
      if (state.verifFilter === 'paid') return isPaidStatus(item.status);
      if (state.verifFilter === 'pending') return item.status === 'envoyée' || item.status === 'review';
      return true;
    });

    const sig = state.verifFilter + '::' + filtered.map((v) => v.id + ':' + v.status).join('|');
    if (sig === state.lastVerifSig && el.verifList.childElementCount > 0) return;
    state.lastVerifSig = sig;

    el.verifList.textContent = '';
    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'verif-empty';
      empty.textContent = list.length === 0 ? 'Aucune tâche envoyée en vérification' : 'Aucune tâche dans ce filtre';
      el.verifList.appendChild(empty);
      return;
    }

    for (const item of filtered) {
      const row = document.createElement('div');
      row.className = 'verif-item';

      const left = document.createElement('div');
      left.className = 'verif-left';

      const act = document.createElement('span');
      act.className = item.action === 'Like' ? 'verif-act-like' : 'verif-act-abo';
      act.textContent = item.action === 'Like' ? 'Like' : 'Follow';

      const handleSpan = document.createElement('span');
      handleSpan.className = 'verif-handle';
      handleSpan.textContent = item.handle || ('Ligne ' + item.line);

      left.appendChild(act);
      left.appendChild(handleSpan);

      const right = document.createElement('div');
      right.className = 'verif-right';

      const rew = document.createElement('span');
      rew.className = 'verif-reward';
      const paid = isPaidStatus(item.status);
      rew.textContent = (paid ? '+$' : '$') + Number(item.reward || 0).toFixed(4);

      const pill = document.createElement('span');
      pill.className =
        'verif-state ' +
        (paid ? 'ok' : item.status === 'review' ? 'sent' : item.status === 'envoyée' ? 'sent' : 'ko');
      pill.textContent = paid
        ? '✓ Payée'
        : item.status === 'envoyée' || item.status === 'review'
          ? 'En vérification'
          : 'Rejetée';

      right.appendChild(rew);
      right.appendChild(pill);

      row.appendChild(left);
      row.appendChild(right);
      el.verifList.appendChild(row);
    }
  }

  function flashMetric(node) {
    if (!node || !node.classList) return;
    node.classList.add('flash');
    bgTimer.setTimeout(() => {
      try { node.classList.remove('flash'); } catch (_) {}
    }, 650);
  }

  function updatePipelineBar() {
    const stepMap = {
      SEARCH: 1,
      REFRESH_WAIT: 1,
      RECOVER_ACTIVE: 2,
      OPEN: 2,
      WAIT_SOCIAL: 3,
      VERIFY: 4,
      CONFIRM_CREDIT: 5,
      COOLDOWN: 5,
      IDLE: 0,
    };
    const cur = state.status === 'ARRÊTÉ' ? 0 : (stepMap[state.phase] || 0);
    const pipes = [el.pipe1, el.pipe2, el.pipe3, el.pipe4, el.pipe5];
    pipes.forEach((p, idx) => {
      const stepNum = idx + 1;
      p.className = 'pipe-step' + (stepNum < cur ? ' done' : stepNum === cur ? ' active' : '');
    });
  }

  function render() {
    applyHudThemeColors();

    const verifLen = Array.isArray(stats.verifiedTasks) ? stats.verifiedTasks.length : 0;
    const renderSig = [
      cfg.botTitle,
      stats.follows,
      stats.likes,
      stats.sessionEarnings.toFixed(4),
      stats.todayEarnings.toFixed(2),
      state.badge,
      state.message,
      state.status,
      state.phase,
      state.paletteOpen ? 1 : 0,
      state.configOpen ? 1 : 0,
      state.collapsed ? 1 : 0,
      state.verifOpen ? 1 : 0,
      state.verifFilter,
      verifLen,
    ].join('|');

    if (renderSig === state._lastRenderSig && state.lastVerifSig) return;
    state._lastRenderSig = renderSig;

    el.hudTitle.textContent = cfg.botTitle;
    el.cntFollows.textContent = String(stats.follows);
    el.cntLikes.textContent = String(stats.likes);
    el.valSession.textContent = '+$' + stats.sessionEarnings.toFixed(4);
    el.valToday.textContent = '$' + stats.todayEarnings.toFixed(2);
    el.stepBadge.textContent = state.badge;
    el.logBox.textContent = state.message;

    if (stats.follows > lastFlashFollows) flashMetric(el.mFollows);
    lastFlashFollows = stats.follows;
    if (stats.likes > lastFlashLikes) flashMetric(el.mLikes);
    lastFlashLikes = stats.likes;

    updatePipelineBar();

    const modeCls = state.status === 'PAUSE' ? 'pause' : state.status === 'ARRÊTÉ' ? 'stopped' : '';
    el.brandDot.className = 'brand-dot ' + modeCls;
    el.statusPill.textContent = state.status === 'ACTIF' ? 'Actif' : state.status === 'PAUSE' ? 'En pause' : 'Arrêté';
    el.statusPill.className = 'status-text ' + modeCls;

    el.pauseBtn.textContent = state.status === 'PAUSE' ? 'Reprendre' : 'Pause';
    if (state.status === 'ARRÊTÉ') {
      el.stopBtn.textContent = 'Démarrer';
      el.stopBtn.className = 'btn btn-primary';
    } else {
      el.stopBtn.textContent = 'Arrêter';
      el.stopBtn.className = 'btn btn-danger';
    }

    el.paletteBtn.classList.toggle('active', state.paletteOpen);
    el.configBtn.classList.toggle('active', state.configOpen);
    el.hud.classList.toggle('collapsed', state.collapsed);
    const showLock = Boolean(state.referralBlocked && !state.collapsed);
    if (el.referralLock) {
      el.referralLock.classList.toggle('hidden', !showLock);
      if (showLock) {
        const sponsorLabel = SPONSOR_LOCK.sponsor ? '@' + SPONSOR_LOCK.sponsor : 'parrain autorisé';
        if (el.referralLockTitle) {
          el.referralLockTitle.textContent = state.referralIntegrityFailed
            ? 'Extension modifiée (intégrité invalide)'
            : 'Accès réservé aux filleuls';
        }
        if (el.referralLockDesc) {
          el.referralLockDesc.textContent = state.referralIntegrityFailed
            ? 'Les fichiers protégés ont été altérés. Téléchargez la version officielle fournie par ' + sponsorLabel + '.'
            : 'Entrez votre nom de profil PR.Social pour vérifier votre présence sur « Vos amis » de ' + sponsorLabel + '.';
        }
        if (el.referralInputWrap) {
          el.referralInputWrap.classList.toggle('hidden', Boolean(state.referralIntegrityFailed));
        }
        if (el.referralUserInput && !el.referralUserInput.value && (state.referralClaimedUser || state.referralCurrentUser)) {
          el.referralUserInput.value = state.referralClaimedUser || state.referralCurrentUser;
        }
        if (el.referralLockMeta) {
          const uLabel = state.referralClaimedUser || state.referralCurrentUser;
          const displayUser = uLabel ? '@' + uLabel : 'compte non saisi';
          el.referralLockMeta.textContent = state.referralIntegrityFailed
            ? 'Vérification cryptographique SHA-256 échouée.'
            : state.referralChecking
              ? 'Vérification du profil (' + displayUser + ')...'
              : (state.referralReason || 'Saisissez votre nom de profil PR.Social puis cliquez Vérifier mon compte.');
        }
        if (el.referralLockLink) {
          if (SPONSOR_LOCK.referralUrl && /^https?:\/\//i.test(SPONSOR_LOCK.referralUrl)) {
            el.referralLockLink.href = SPONSOR_LOCK.referralUrl;
            el.referralLockLink.classList.remove('hidden');
          } else {
            el.referralLockLink.classList.add('hidden');
          }
        }
      }
    }
    if (el.copyFriendsBtn) {
      const hasFriends = Array.isArray(state.referralSponsorFriends) && state.referralSponsorFriends.length > 0;
      const isSponsorHere = !SPONSOR_LOCK.sponsor || !state.referralCurrentUser || state.referralCurrentUser === SPONSOR_LOCK.sponsor;
      el.copyFriendsBtn.classList.toggle('hidden', !(hasFriends && isSponsorHere));
      if (hasFriends) {
        el.copyFriendsBtn.textContent = 'Copier liste filleuls (' + state.referralSponsorFriends.length + ' actifs)';
      }
    }
    el.hudBody.classList.toggle('hidden', state.collapsed || showLock);
    renderVerifiedList();
    try {
      const native = globalThis.PRSocialAndroid;
      if (native && typeof native.updateNotification === 'function') {
        native.updateNotification(
          String(state.status || 'ARRÊTÉ'),
          String(state.badge || ''),
          String(state.message || ''),
          Number(stats.follows || 0),
          Number(stats.likes || 0),
          Number(stats.sessionEarnings || 0),
          Number(stats.todayEarnings || 0)
        );
      }
    } catch (_) {}
  }

  // --- Drag & Drop du HUD ---
  let dragging = false;
  let offsetX = 0;
  let offsetY = 0;
  el.dragHandle.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    dragging = true;
    const rect = host.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    el.dragHandle.setPointerCapture(e.pointerId);
  });
  el.dragHandle.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const w = Math.max(240, host.offsetWidth || 402);
    const left = Math.max(12, Math.min(window.innerWidth - w - 12, e.clientX - offsetX));
    const top = Math.max(12, Math.min(window.innerHeight - 64, e.clientY - offsetY));
    host.style.left = left + 'px';
    host.style.right = 'auto';
    host.style.top = top + 'px';
  });
  el.dragHandle.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    const rect = host.getBoundingClientRect();
    GM_setValue(STORAGE_KEY_POS, JSON.stringify({ left: Math.round(rect.left), top: Math.round(rect.top) }));
  });

  // --- Contrôles interactifs ---
  el.collapseBtn.addEventListener('click', () => {
    state.collapsed = !state.collapsed;
    render();
  });

  el.paletteBtn.addEventListener('click', () => {
    state.paletteOpen = !state.paletteOpen;
    if (state.paletteOpen && state.configOpen) {
      state.configOpen = false;
      el.cfgPanel.classList.remove('open');
    }
    el.palettePanel.classList.toggle('open', state.paletteOpen);
    render();
  });

  [el.tabAll, el.tabPending, el.tabPaid].forEach((tab) => {
    tab.addEventListener('click', () => {
      state.verifFilter = tab.getAttribute('data-filter') || 'all';
      state.lastVerifSig = '';
      renderVerifiedList();
    });
  });

  el.pauseBtn.addEventListener('click', () => {
    userGestureSeen = true;
    if (state.referralBlocked) return;
    if (state.status === 'ARRÊTÉ') return;
    state.status = state.status === 'ACTIF' ? 'PAUSE' : 'ACTIF';
    if (state.status === 'PAUSE') {
      stopBgKeepAlive();
      state.emptySearchStreak = 0;
      state.pendingReloadAt = 0;
      if (state.phase === 'REFRESH_WAIT') state.phase = 'SEARCH';
      state.message = state.taskCommitted
        ? 'En pause — tâche conservée, cliquez Reprendre pour vérifier'
        : 'En pause — cliquez sur Reprendre';
    } else {
      startBgKeepAlive();
      const blockingBanner = detectActivePrSocialTask();
      if (hasAnotherTaskInProgressToast() || blockingBanner) {
        enterRecoverActivePhase(blockingBanner, readOfficialTodayStats());
      } else if (state.taskCommitted && state.activeMeta) {
        if (findVerifyButtonState().button) {
          state.phase = 'VERIFY';
          state.verifyProbeAttempts = 0;
        } else if (state.phase === 'WAIT_SOCIAL') {
          state.socialDoneReceived = false;
          state.socialExecuted = null;
          state.socialTabOpened = false;
          state.silentAttempted = false;
          state.waitSocialStartedAt = Date.now();
          setPhaseCountdown(Math.max(12, Number(cfg.delays.slowNetMaxWaitSec) || 18) + 2.5);
        }
      } else {
        setPhaseCountdown(Math.max(0.4, state.countdown));
      }
      scheduleTick(40);
    }
    render();
  });

  el.stopBtn.addEventListener('click', () => {
    userGestureSeen = true;
    if (state.referralBlocked) {
      evaluateReferralGate(true);
      return;
    }
    if (state.status === 'ARRÊTÉ') {
      state.status = 'ACTIF';
      startBgKeepAlive();
      state.softRefreshCount = 0;
      state.emptySearchStreak = 0;
      state.pendingReloadAt = 0;
      const activeBanner = detectActivePrSocialTask();
      if (activeBanner || hasAnotherTaskInProgressToast()) {
        enterRecoverActivePhase(activeBanner, readOfficialTodayStats(), 'Tâche oubliée détectée — reprise automatique...');
      } else {
        state.phase = 'SEARCH';
        const s = setPhaseCountdown(applyJitter(cfg.delays.searchSec));
        state.badge = 'Tri ' + s + 's';
        state.message = 'Recherche prochaine tâche IG...';
      }
      scheduleTick(40);
    } else {
      stopBgKeepAlive();
      closeSocialTabSafe();
      resetActiveTaskState();
      state.status = 'ARRÊTÉ';
      state.phase = 'IDLE';
      state.badge = 'Arrêté';
      state.message = 'Cycle arrêté manuellement';
    }
    render();
  });

  el.configBtn.addEventListener('click', () => {
    state.configOpen = !state.configOpen;
    if (state.configOpen && state.paletteOpen) {
      state.paletteOpen = false;
      el.palettePanel.classList.remove('open');
    }
    el.cfgPanel.classList.toggle('open', state.configOpen);
    el.fIgFollow.checked = cfg.filters.igFollow;
    el.fIgLike.checked = cfg.filters.igLike;
    el.fExecMode.value = cfg.executionMode || 'background_tab';
    el.fStrictNoDrop.checked = cfg.strictNoDrop !== false;
    el.dSlowNet.value = String(cfg.delays.slowNetMaxWaitSec || 18);
    el.dDwell.value = String(cfg.delays.postActionDwellSec || 1.8);
    el.dCooldown.value = String(Math.max(5.0, Number(cfg.delays.interTaskCooldownSec) || 5.0));
    el.fMinPlaces.value = String(cfg.minPlacesLeft || 1);
    el.fAutoPauseIg.checked = cfg.autoPauseOnIgError !== false;
    el.fBgKeepAlive.checked = cfg.backgroundKeepAlive !== false;
    el.fAutoRefresh.checked = cfg.autoRefreshOnEmpty !== false;
    el.dEmptyRefresh.value = String(Math.max(4, Number(cfg.delays.emptyRefreshSec) || 8));
    render();
  });

  el.saveCfgBtn.addEventListener('click', () => {
    cfg.filters.igFollow = el.fIgFollow.checked;
    cfg.filters.igLike = el.fIgLike.checked;
    cfg.executionMode = el.fExecMode.value || 'background_tab';
    cfg.strictNoDrop = el.fStrictNoDrop.checked;
    cfg.delays.slowNetMaxWaitSec = Math.max(12, Number(el.dSlowNet.value) || 18);
    cfg.delays.postActionDwellSec = Math.max(0.8, Number(el.dDwell.value) || 1.8);
    cfg.delays.interTaskCooldownSec = Math.max(5.0, Number(el.dCooldown.value) || 5.0);
    cfg.minPlacesLeft = Math.max(1, Number(el.fMinPlaces.value) || 1);
    cfg.autoPauseOnIgError = el.fAutoPauseIg.checked;
    cfg.backgroundKeepAlive = el.fBgKeepAlive.checked;
    cfg.autoRefreshOnEmpty = el.fAutoRefresh.checked;
    cfg.delays.emptyRefreshSec = Math.max(4, Number(el.dEmptyRefresh.value) || 8);
    cfg.cfgVersion = '5.2';
    GM_setValue(STORAGE_KEY_CFG, JSON.stringify(cfg));
    if (state.status === 'ACTIF' && cfg.backgroundKeepAlive !== false) {
      startBgKeepAlive();
    } else {
      stopBgKeepAlive();
    }
    state.configOpen = false;
    el.cfgPanel.classList.remove('open');
    state.message = 'Paramètres enregistrés';
    render();
  });

  el.syncPrBtn.addEventListener('click', (ev) => {
    ev.stopPropagation();
    state.message = 'Synchronisation avec Mes tâches PR.Social...';
    render();
    syncWithMyTasksPage(true, true);
  });

  el.verifToggle.addEventListener('click', (ev) => {
    if (ev.target && ev.target.closest && ev.target.closest('#syncPrBtn')) return;
    state.verifOpen = !state.verifOpen;
    render();
  });

  el.resetStatsBtn.addEventListener('click', () => {
    stats.follows = 0;
    stats.likes = 0;
    stats.failedCount = 0;
    stats.sessionEarnings = 0;
    stats.logs = [];
    stats.verifiedTasks = [];
    state.lastVerifSig = '';
    state.processedKeys.clear();
    state.countedTaskIds.clear();
    state.countedRewardIds.clear();
    state.retryAfterByKey.clear();
    saveStats();
    state.configOpen = false;
    el.cfgPanel.classList.remove('open');
    state.message = 'Compteurs remis à zéro';
    render();
  });

  function buildSelectorForElement(node) {
    if (!node || node === document.body) return '';
    if (node.dataset && node.dataset.taskId) return '[data-task-id]';
    const classes = Array.from(node.classList || []).filter(
      (c) => c && !c.includes(':') && !c.includes('[') && !c.includes('/') && c.length < 32
    );
    if (classes.length > 0) {
      return node.tagName.toLowerCase() + '.' + classes.slice(0, 2).join('.');
    }
    return node.tagName.toLowerCase();
  }

  el.pickTargetBtn.addEventListener('click', () => {
    state.configOpen = false;
    el.cfgPanel.classList.remove('open');
    state.message = 'Cliquez sur une ligne de tâche sur la page...';
    state.badge = 'Ciblage';
    render();

    let lastHovered = null;
    const onMove = (ev) => {
      const target = ev.target;
      if (!target || target === host || host.contains(target)) return;
      if (lastHovered && lastHovered !== target) {
        lastHovered.style.outline = '';
      }
      lastHovered = target;
      target.style.outline = '2px solid ' + (cfg.hudAccentColor || '#059669');
    };

    const onClick = (ev) => {
      const target = ev.target;
      if (!target || target === host || host.contains(target)) return;
      ev.preventDefault();
      ev.stopPropagation();
      if (lastHovered) lastHovered.style.outline = '';
      document.removeEventListener('mousemove', onMove, true);
      document.removeEventListener('click', onClick, true);

      const cardNode = climbToTaskCard(target) || target;
      const cardRect = cardNode.getBoundingClientRect();
      const cardTxt = (cardNode.innerText || '').trim();
      const sel = buildSelectorForElement(cardNode);
      if (sel && /\$[0-9]/.test(cardTxt) && cardRect.height >= 30 && cardRect.height <= 240) {
        cfg.selectors.taskCard = sel;
        if (target.tagName === 'BUTTON' || target.closest('button')) {
          const btn = target.tagName === 'BUTTON' ? target : target.closest('button');
          const btnSel = buildSelectorForElement(btn);
          if (btnSel) cfg.selectors.startButton = btnSel;
        }
        GM_setValue(STORAGE_KEY_CFG, JSON.stringify(cfg));
        state.message = 'Cible enregistrée : ' + sel;
        setPhaseCountdown(0.5);
      } else {
        state.message = 'Ligne non valide (aucun $ détecté) — réessayez';
      }
      render();
    };

    document.addEventListener('mousemove', onMove, true);
    document.addEventListener('click', onClick, true);
  });

  el.exportBtn.addEventListener('click', () => {
    const header = 'Date,Plateforme,Action,Handle,Ligne,Recompense_USD,Statut\n';
    const rows = (stats.logs || [])
      .map((l) => [l.timestamp, l.platform, l.action, l.handle || '', l.line, Number(l.reward || 0).toFixed(4), l.status].join(','))
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pr-social-bot-' + todayKey + '.csv';
    a.click();
    URL.revokeObjectURL(url);
  });

  // --- Utilitaires DOM précis sur pr.social/tasks ---
  function applyJitter(baseSec) {
    const ratio = (cfg.delays.jitterPercent || 0) / 100;
    const factor = 1 + (Math.random() * 2 - 1) * ratio;
    return Math.max(0.2, Math.round(baseSec * factor * 100) / 100);
  }

  function isVisible(elNode) {
    return fastIsVisible(elNode);
  }

  function invalidateFastTextCache() {
    state._tickTextCache = null;
    state._tickDetailCache = undefined;
  }

  function getFastBodyText() {
    if (typeof state._tickTextCache === 'string') return state._tickTextCache;
    try {
      const root = document.querySelector('main') || document.body;
      const bodyTxt = document.body ? (document.body.textContent || '') : '';
      state._tickTextCache = bodyTxt || (root ? (root.textContent || '') : '');
      return state._tickTextCache;
    } catch (_) {
      return '';
    }
  }

  function bodyTextMatches(re) {
    try {
      const txt = getFastBodyText();
      return txt ? re.test(txt) : false;
    } catch (_) {
      return true;
    }
  }

  function isStickyBottomActionEl(elNode) {
    if (!elNode || !elNode.isConnected) return false;
    try {
      const r = elNode.getBoundingClientRect();
      if (r.height > 160 || r.height < 20) return false;
      let cur = elNode;
      for (let d = 0; d < 5 && cur && cur !== document.body; d++) {
        const st = typeof window.getComputedStyle === 'function' ? window.getComputedStyle(cur) : null;
        if (st && (st.position === 'fixed' || st.position === 'sticky')) {
          const cr = cur.getBoundingClientRect();
          if (cr.height <= 190 && cr.bottom >= window.innerHeight - 240) return true;
        }
        cur = cur.parentElement;
      }
    } catch (_) {}
    return false;
  }

  function findDetailContainer() {
    if (state._tickDetailCache !== undefined) {
      if (!state._tickDetailCache || state._tickDetailCache.isConnected) {
        return state._tickDetailCache;
      }
    }

    const modals = Array.from(document.querySelectorAll('[role="dialog"], [aria-modal="true"]')).filter((n) => {
      if (n.closest('#prsocial-bot-v4-host')) return false;
      const tc = (n.textContent || '').trim();
      if (tc.length < 20 || tc.length > 2200) return false;
      if (!isVisible(n)) return false;
      const r = n.getBoundingClientRect();
      if (r.width < 220 || r.height < 180) return false;
      if (/comment\s+fonctionne\s+cette\s+page|how\s+this\s+page\s+works/i.test(tc) && !/(?:places\s*left|places\s*restantes|open\s+the|ouvrez|v[eé]rifier|confirmer|verify|annuler|cancel)/i.test(tc)) {
        return false;
      }
      return /(?:reward|r[eé]compense|places\s*left|places\s*restantes|open\s+the|ouvrez|verify|confirmer|v[eé]rifier|cancel|annuler|instagram\.com|abonnement|j['’]aime)/i.test(tc);
    });
    if (modals.length > 0) {
      modals.sort((a, b) => a.getBoundingClientRect().width * a.getBoundingClientRect().height - b.getBoundingClientRect().width * b.getBoundingClientRect().height);
      const modalChosen = modals[0];
      state.cachedDetailContainer = modalChosen;
      state._tickDetailCache = modalChosen;
      return modalChosen;
    }

    const reDetailStepOrAction = /(?:ouvrez|open\s+the|confirmez|confirm\s+your|v[eé]rifier|verify|commencer|start|le\s+lien\s+appara[iî]t|link\s+opens|copiez\s+le|copy\s+the|aucune\s+capture|no\s+screenshot|annuler|cancel)/i;
    const isTaskListWrapper = (txt) => {
      if (/(?:c['’]est\s+tout\s+pour\s+l['’]instant|that\s+is\s+all\s+for\s+now)/i.test(txt)) return true;
      if ((txt.match(/places?\s*:/gi) || []).length >= 2) return true;
      if ((txt.match(/(?:abonnement|j['’]aime|commentaire)\s+sur\s+instagram|(?:follow|like|comment)\s+on\s+instagram/gi) || []).length >= 2) return true;
      if (/spotify/i.test(txt) && /telegram/i.test(txt) && /youtube/i.test(txt)) return true;
      return false;
    };

    const maxDetailWidth = Math.max(920, (window.innerWidth || 1280) + 40);
    if (state.cachedDetailContainer && state.cachedDetailContainer.isConnected && isVisible(state.cachedDetailContainer)) {
      const r = state.cachedDetailContainer.getBoundingClientRect();
      const ct = (state.cachedDetailContainer.textContent || '').trim();
      const hasCachedRewardAndStep = /(?:reward|r[eé]compense)/i.test(ct) && reDetailStepOrAction.test(ct);
      const hasCachedActive =
        /(?:open\s+the|ouvrez|verify|confirmer|v[eé]rifier|cancel|annuler)/i.test(ct) &&
        (/(?:account|compte|places|@|instagram)/i.test(ct) || Boolean(state.cachedDetailContainer.querySelector('a[href*="instagram.com"]')));
      if (r.width >= 220 && r.width <= maxDetailWidth && r.height >= 120 && !isTaskListWrapper(ct) && (hasCachedRewardAndStep || hasCachedActive)) {
        state._tickDetailCache = state.cachedDetailContainer;
        return state.cachedDetailContainer;
      }
    }

    const filterDetailCandidates = (rootEl, requireStepOrAction) =>
      Array.from(rootEl.querySelectorAll('aside, section, article, div')).filter((n) => {
        if (n.closest('#prsocial-bot-v4-host')) return false;
        const t = (n.textContent || '').trim();
        if (t.length < 18 || t.length > 2000) return false;
        if (isTaskListWrapper(t)) return false;
        const hasReward = /(?:reward|r[eé]compense)/i.test(t);
        const hasPlacesLabel = /(?:places\s*left|places\s*restantes)/i.test(t);
        // Prefer a full detail card with a step or CTA so we never lock onto the inner stats sub-grid
        // ("RÉCOMPENSE | COMPTE | PLACES RESTANTES") when the full card (Photo 3) exists!
        const hasStepOrAction = reDetailStepOrAction.test(t);
        const hasActiveControls =
          /(?:open\s+the|ouvrez|verify|confirmer|v[eé]rifier|cancel|annuler)/i.test(t) &&
          (/(?:account|compte|places|@|instagram)/i.test(t) || Boolean(n.querySelector('a[href*="instagram.com"]')));
        const qualifies = requireStepOrAction
          ? ((hasReward && hasStepOrAction) || hasActiveControls)
          : (hasReward && hasPlacesLabel);
        if (!qualifies) return false;
        const moneyMatches = t.match(/\$[0-9]+\.[0-9]+/g) || [];
        if (moneyMatches.length > (hasReward && hasPlacesLabel ? 4 : 2)) return false;
        if (!isVisible(n)) return false;
        const r = n.getBoundingClientRect();
        if (r.width < 220 || r.width > maxDetailWidth || r.height < (requireStepOrAction ? 120 : 60)) return false;
        return true;
      });

    const primaryScope = document.querySelector('main') || document;
    let candidates = filterDetailCandidates(primaryScope, true);
    if (candidates.length === 0 && primaryScope !== document) {
      candidates = filterDetailCandidates(document.body || document, true);
    }
    if (candidates.length === 0) {
      // Fallback for stale/clipped stacked panels where the CTA is in a sticky bottom bar outside the card
      candidates = filterDetailCandidates(primaryScope, false);
      if (candidates.length === 0 && primaryScope !== document) {
        candidates = filterDetailCandidates(document.body || document, false);
      }
    }
    if (candidates.length === 0) {
      state._tickDetailCache = null;
      return null;
    }
    // Prefer the tightest (smallest area) matching detail card
    candidates.sort((a, b) => a.getBoundingClientRect().width * a.getBoundingClientRect().height - b.getBoundingClientRect().width * b.getBoundingClientRect().height);
    const chosen = candidates[0];
    state.cachedDetailContainer = chosen;
    state._tickDetailCache = chosen;
    return chosen;
  }

  function isInDetailZone(elNode) {
    if (!elNode || !elNode.isConnected) return false;
    if (isStickyBottomActionEl(elNode)) return true;
    const detailBox = findDetailContainer();
    if (detailBox) {
      return detailBox.contains(elNode);
    }
    if (elNode.closest('[role="dialog"], [aria-modal="true"]')) return true;
    if (window.innerWidth < 900) return true;
    const r = elNode.getBoundingClientRect();
    return r.left >= window.innerWidth * 0.40 || r.width >= window.innerWidth * 0.55;
  }

  function climbToTaskCard(startNode) {
    let cur = startNode;
    let best = null;
    for (let depth = 0; depth < 6 && cur && cur !== document.body; depth++) {
      const txt = (cur.textContent || '').trim();
      if (txt.length > 440) break;
      const rect = cur.getBoundingClientRect();
      if (rect.height > 260) break;
      if (/follow|subscrib|abon|suivre|like|j['’]aime/i.test(txt) && /\$[0-9]+\.[0-9]+/.test(txt)) {
        best = cur;
        if (rect.height >= 40) break;
      }
      cur = cur.parentElement;
    }
    return best;
  }

  function detectLinkedAccountHandle() {
    if (state.linkedAccountHandle) return state.linkedAccountHandle;
    const now = Date.now();
    if (now - (state._lastHandleCheckAt || 0) < 1200) return '';
    state._lastHandleCheckAt = now;
    if (!bodyTextMatches(/@[a-z0-9_.]{2,}/i)) return '';
    const nodes = document.querySelectorAll('div, p, span, dt, dd, label, th, td, small, strong, b');
    for (const node of nodes) {
      if (node.closest('#prsocial-bot-v4-host')) continue;
      const tc = (node.textContent || '').replace(/\s+/g, ' ').trim();
      if (tc.length < 4 || tc.length >= 76) continue;
      if (!isVisible(node)) continue;
      const m1 = tc.match(/(?:tasks?|t[aâ]ches?)\s*[·•]\s*@([a-z0-9_.]{2,})/i);
      if (m1) return m1[1].replace(/\.+$/, '').toLowerCase();
      const m2 = tc.match(/^(?:account|compte)\s*:?\s+@([a-z0-9_.]{2,})$/i);
      if (m2) return m2[1].replace(/\.+$/, '').toLowerCase();
      if (/^(?:account|compte)\s*:?$/i.test(tc) && node.nextElementSibling) {
        const nextTxt = (node.nextElementSibling.textContent || '').replace(/\s+/g, ' ').trim();
        const m3 = nextTxt.match(/^@([a-z0-9_.]{2,})$/i);
        if (m3) return m3[1].replace(/\.+$/, '').toLowerCase();
      }
    }
    return '';
  }

  function parseStatsFromNodeText(txt) {
    let balance = null;
    let tasks = null;
    const mBal = txt.match(/(?:today|aujourd['’]?hui)\s*\$([0-9]+(?:\.[0-9]+)?)/i);
    if (mBal) balance = parseFloat(mBal[1]);
    const mTasks = txt.match(/([0-9][0-9,\s]*)\s*(?:tasks?|t[aâ]ches?)/i);
    if (mTasks && /today|aujourd['’]?hui|\$[0-9]/i.test(txt)) {
      const parsedT = parseInt(mTasks[1].replace(/[,\s]/g, ''), 10);
      if (!Number.isNaN(parsedT)) tasks = parsedT;
    }
    return { balance, tasks };
  }

  function readOfficialTodayStats() {
    let balance = null;
    let tasks = null;

    if (state.cachedHeaderBalanceNode && state.cachedHeaderBalanceNode.isConnected) {
      const p = parseStatsFromNodeText((state.cachedHeaderBalanceNode.textContent || '').replace(/\s+/g, ' ').trim());
      if (p.balance !== null) balance = p.balance;
      if (p.tasks !== null) tasks = p.tasks;
      if (balance !== null && tasks !== null) return { balance, tasks };
    }

    try {
      const customEl = document.querySelector(cfg.selectors.balanceText);
      if (customEl) {
        const m = (customEl.textContent || '').match(/\$([0-9]+(?:\.[0-9]+)?)/);
        if (m) balance = parseFloat(m[1]);
      }
    } catch (_) {}

    const now = Date.now();
    if (now - (state._lastStatsFallbackAt || 0) < 600 && (balance !== null || state.lastHeaderBalSeen !== null)) {
      return {
        balance: balance !== null ? balance : state.lastHeaderBalSeen,
        tasks: tasks !== null ? tasks : state.lastHeaderTasksSeen,
      };
    }
    state._lastStatsFallbackAt = now;

    const headerScope = document.querySelector('header, nav, [role="banner"]');
    const primaryPool = headerScope
      ? headerScope.querySelectorAll('a, button, div, span')
      : document.querySelectorAll('header *, nav *, a, button, div, span');

    const scanStatsPool = (pool) => {
      for (const node of pool) {
        if (node.closest('#prsocial-bot-v4-host')) continue;
        const txt = (node.textContent || '').replace(/\s+/g, ' ').trim();
        if (txt.length < 6 || txt.length > 90 || !txt.includes('$')) continue;
        if (!isVisible(node)) continue;
        const r = node.getBoundingClientRect();
        const docTop = r.top + window.scrollY;
        if (r.height > 90 || !((r.top >= -20 && r.top <= 175) || (docTop >= 0 && docTop <= 230))) continue;
        const p = parseStatsFromNodeText(txt);
        if (p.balance !== null && p.tasks !== null) {
          state.cachedHeaderBalanceNode = node;
          return p;
        }
        if (p.balance !== null && balance === null) balance = p.balance;
        if (p.tasks !== null && tasks === null) tasks = p.tasks;
      }
      return null;
    };

    const hit = scanStatsPool(primaryPool);
    if (hit) return hit;

    if ((balance === null || tasks === null) && headerScope) {
      const wideHit = scanStatsPool(document.querySelectorAll('a, button, div, span'));
      if (wideHit) return wideHit;
    }

    return { balance, tasks };
  }

  function detectTaskMeta(cardEl, index, cachedIgListActive) {
    const rawText = cardEl.textContent || cardEl.innerText || '';
    const text = rawText.toLowerCase();
    const cleanText = text.replace(/@[a-z0-9_.]+/gi, ' ');

    const isDoneOrLocked =
      cardEl.disabled ||
      cardEl.getAttribute('aria-disabled') === 'true' ||
      /\b(completed|done|skipped|pending|expired|termin[eé]e?|ignor[eé]e?|en\s+attente)\b/i.test(cleanText);

    const isUnsupported =
      isDoneOrLocked ||
      /\bcomments?\b|commentaire|commenter|\breply\b|r[eé]pondre|screenshot|capture|\breview\b|\bavis\b|story|\bvisit\b|visites?\s+de\s+sites?|t[aâ]ches?\s+premium|premium\s+tasks?|tag\s*friends|\bsave\b|bookmark|enregistrer|\bshare\b|partager|\bdm\b|message/i.test(
        cleanText
      );

    let attrCue = '';
    const needAttrCue = !cleanText.includes('instagram');
    if (needAttrCue) {
      // Inspect only semantic attributes (NOT raw innerHTML/CSS class names like Tailwind max-w-full / max-h-*)
      const parts = [];
      const selfAttrs = ['alt', 'aria-label', 'title', 'data-platform', 'data-network'];
      for (const a of selfAttrs) {
        const v = cardEl.getAttribute && cardEl.getAttribute(a);
        if (v) parts.push(v);
      }
      const media = cardEl.querySelectorAll ? cardEl.querySelectorAll('img[alt], [aria-label], [title], [data-platform], [data-network], a[href], img[src]') : [];
      for (const elNode of media) {
        const alt = elNode.getAttribute('alt') || '';
        const aria = elNode.getAttribute('aria-label') || '';
        const ttl = elNode.getAttribute('title') || '';
        const dp = elNode.getAttribute('data-platform') || elNode.getAttribute('data-network') || '';
        const src = elNode.getAttribute('src') || elNode.getAttribute('href') || '';
        if (alt) parts.push(alt);
        if (aria) parts.push(aria);
        if (ttl) parts.push(ttl);
        if (dp) parts.push(dp);
        if (src) parts.push(src);
      }
      attrCue = parts.join(' ').toLowerCase();
    }

    const networkHaystack = attrCue ? cleanText + ' ' + attrCue : cleanText;
    const isOtherNetwork =
      /\b(github|dzen|linkedin|snapchat|youtube|telegram|threads|soundcloud|rutube|twitch|kick|discord|reddit|pinterest|spotify|surfing|surf|facebook|twitter|tiktok|x\.com)\b|\bvk\.(?:com|ru)\b|\bvkontakte\b/i.test(
        networkHaystack
      );

    const hasInstagramCue =
      cleanText.includes('instagram') ||
      (attrCue && attrCue.includes('instagram')) ||
      (typeof cachedIgListActive === 'boolean' ? cachedIgListActive : isInstagramListActive());

    const isInsta =
      !isOtherNetwork &&
      hasInstagramCue &&
      /instagram|\bfollow\b|\blike\b|abon|suivre|j['’]aime/i.test(networkHaystack);

    const isLike = /\blike\b|j['’]aime|coeur/i.test(cleanText);
    const isFollow = /follow|subscrib|abon|suivre/i.test(cleanText);
    const platform = isInsta ? 'IG' : 'OTHER';
    const action =
      isUnsupported || platform === 'OTHER'
        ? 'Unsupported'
        : isLike
          ? 'Like'
          : isFollow
            ? 'Abo'
            : 'Unsupported';

    let reward = 0.002;
    try {
      const rewardNode = cardEl.querySelector(cfg.selectors.rewardText);
      const rewardMatch = (rewardNode ? rewardNode.textContent : text).match(/\$([0-9]+\.[0-9]+)/);
      if (rewardMatch) reward = parseFloat(rewardMatch[1]);
    } catch (_) {}

    let placesLeft = null;
    const placesMatch =
      text.match(/places?\s*:\s*([0-9][0-9,\s]*)/i) ||
      text.match(/([0-9][0-9,\s]*)\s*(?:left|restantes?|places?\s*left)/i);
    if (placesMatch) {
      const parsedPlaces = parseInt(placesMatch[1].replace(/[,\s]/g, ''), 10);
      if (!Number.isNaN(parsedPlaces)) placesLeft = parsedPlaces;
    }

    const handleMatch = rawText.match(/@[a-z0-9_.]{2,}/i);
    const rawHandle = handleMatch ? handleMatch[0].slice(1).replace(/\.+$/, '') : '';
    const linked = state.linkedAccountHandle || '';
    const handle = linked && rawHandle.toLowerCase() === linked ? '' : rawHandle;
    const handleKey =
      action +
      ':' +
      (handle
        ? '@' + handle.toLowerCase() + ':' + reward.toFixed(4)
        : reward.toFixed(4) + ':' + text.slice(0, 32));
    const taskId = (handle ? '@' + handle : 'line-' + index) + '-' + Date.now();
    return { taskId, handle, handleKey, platform, action, reward, placesLeft, line: stats.currentLine + index };
  }

  function isTaskAllowed(meta) {
    if (meta.action === 'Unsupported') return false;
    const minPlaces = Math.max(1, Number(cfg.minPlacesLeft) || 1);
    if (meta.placesLeft !== null && meta.placesLeft < minPlaces) return false;
    if (meta.platform === 'IG') {
      if (meta.action === 'Abo') return cfg.filters.igFollow !== false;
      if (meta.action === 'Like') return cfg.filters.igLike !== false;
      return false;
    }
    return false;
  }

  function readDetailPanelSnapshot() {
    const scope = findDetailContainer() || document.querySelector('main') || document;
    const nodes = Array.from(scope.querySelectorAll('h1, h2, h3, h4, h5, strong, b, div, p, span')).filter(
      (n) => !n.closest('#prsocial-bot-v4-host') && isVisible(n) && isInDetailZone(n)
    );
    let placesLeft = null;
    let detectedHandle = '';
    let detectedAction = null;
    let detectedReward = null;
    let isManualOrComment = false;
    const linked = state.linkedAccountHandle || detectLinkedAccountHandle();
    if (linked) state.linkedAccountHandle = linked;

    const maxSnapshotWidth = Math.max(920, (window.innerWidth || 1280) + 40);
    for (const node of nodes) {
      const rect = node.getBoundingClientRect();
      if (rect.width > maxSnapshotWidth || rect.height > 280) continue;
      const t = (node.innerText || node.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length < 2 || t.length > 240) continue;

      if (
        /copy\s+the\s+comment|paste\s+the\s+comment|add\s+a\s+screenshot|custom\s+comment|comment(?:aire)?\s+(?:on|sur)\s+instagram|^(?:commentaire|comment|laisser\s+un\s+commentaire|[eé]crire\s+un\s+commentaire)\b|copier\s+le\s+commentaire|ajouter\s+une\s+capture/i.test(
          t
        )
      ) {
        isManualOrComment = true;
      }

      if (placesLeft === null && t.length < 64) {
        const mPl = t.match(/(?:places\s*left|places\s*restantes)\s*:?\s*([0-9][0-9,\s]*)/i);
        if (mPl) {
          const val = parseInt(mPl[1].replace(/[,\s]/g, ''), 10);
          if (!Number.isNaN(val)) placesLeft = val;
        }
      }

      if (detectedReward === null && t.length < 48 && !/aujourd['’]?hui|today|premium|jusqu['’][aà]|up\s+to/i.test(t)) {
        const mRew = t.match(/\$([0-9]+\.[0-9]+)/);
        if (mRew) {
          const rVal = parseFloat(mRew[1]);
          if (!Number.isNaN(rVal) && rVal > 0 && rVal < 10) detectedReward = rVal;
        }
      }

      if (!detectedHandle && !/^(?:account|compte)\b/i.test(t)) {
        // Never mistake the user's own linked account inside the stacked "COMPTE / @drkid0" cell (even nested!) for the target handle!
        let isOwnAccountCell = false;
        let curCell = node;
        for (let depth = 0; depth < 3 && curCell && curCell !== scope; depth++) {
          const prevTxt = curCell.previousElementSibling ? (curCell.previousElementSibling.textContent || '').replace(/\s+/g, ' ').trim() : '';
          if (/^(?:account|compte)\s*:?$/i.test(prevTxt)) {
            isOwnAccountCell = true;
            break;
          }
          const parEl = curCell.parentElement;
          if (!parEl || parEl === scope) break;
          const parTxt = (parEl.textContent || '').replace(/\s+/g, ' ').trim();
          if (parTxt.length >= 64) break;
          if (/^(?:account|compte)\b/i.test(parTxt)) {
            isOwnAccountCell = true;
            break;
          }
          curCell = parEl;
        }
        const matches = t.match(/@([a-z0-9_.]{2,})/gi) || [];
        for (const mRaw of matches) {
          const cand = mRaw.slice(1).replace(/\.+$/, '').toLowerCase();
          if (isOwnAccountCell) {
            if (cand && !state.linkedAccountHandle) state.linkedAccountHandle = cand;
            continue;
          }
          if (cand && (!linked || cand !== linked) && (!state.linkedAccountHandle || cand !== state.linkedAccountHandle)) {
            detectedHandle = cand;
            break;
          }
        }
      }

      if (!detectedAction && t.length < 110) {
        const clean = t.toLowerCase().replace(/@[a-z0-9_.]+/gi, ' ');
        if (/\b(like\s+on\s+instagram|like\s+the\s+post|like\s+this|j['’]aime\s+(?:sur\s+instagram|la\s+publication)|aimer\s+(?:ce\s+post|la\s+publication)|confirm\s+your\s+like)\b/i.test(clean)) {
          detectedAction = 'Like';
        } else if (/\b(abonnement\s+sur\s+instagram|follow\s+on\s+instagram|follow\s+the\s+account|follow\s+it|follow\s+@|suivre\s+le\s+compte|ouvrez\s+le\s+profil\s+et\s+suivez|confirm\s+your\s+follow|s['’]abonner)\b/i.test(clean)) {
          detectedAction = 'Abo';
        }
      }
    }

    return { placesLeft, detectedHandle, detectedAction, detectedReward, isManualOrComment };
  }

  function isBtnEnabled(b) {
    if (!b) return false;
    if (b.disabled || b.hasAttribute('disabled') || b.getAttribute('aria-disabled') === 'true' || b.getAttribute('data-disabled') === 'true') return false;
    if (b.classList && b.classList.contains('disabled')) return false;
    const st = window.getComputedStyle(b);
    if (st.pointerEvents === 'none' || st.cursor === 'not-allowed') return false;
    const txt = (b.innerText || b.textContent || '').replace(/\s+/g, ' ').trim();
    if (/^(?:wait|patientez|cooldown|checking|v[eé]rification)\b.*[0-9]+\s*s|(?:start\s+in|disponible\s+dans)\s*[0-9]+\s*s|\b[0-9]+\s*s$/i.test(txt)) return false;
    return true;
  }

  function getPrSocialCooldownRemainingSec() {
    if (!bodyTextMatches(/wait|cooldown|before\s+(?:starting|next)|patientez|trop\s+vite|too\s+fast|start\s+in/i)) {
      return 0;
    }
    const nodes = Array.from(document.querySelectorAll('[role="status"], [role="alert"], button, div, p, span')).filter(
      (n) => !n.closest('#prsocial-bot-v4-host') && isVisible(n)
    );
    for (const node of nodes) {
      const t = (node.innerText || node.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length < 4 || t.length > 160) continue;
      const mWait = t.match(/(?:wait|please\s+wait|cooldown|before\s+(?:starting|next)|patientez|trop\s+vite|too\s+fast|start\s+in)[^0-9]{0,24}([0-9]{1,2})\s*(?:s|sec|seconds?|secondes?)?/i);
      if (mWait) {
        const sec = mWait[1] ? parseInt(mWait[1], 10) : 5;
        return Math.max(2, Math.min(20, sec + 0.6));
      }
    }
    return 0;
  }

  function hasUnstartedHint() {
    const scope = findDetailContainer() || document.querySelector('main') || document;
    const nodes = Array.from(scope.querySelectorAll('div, p, span')).filter(
      (n) => !n.closest('#prsocial-bot-v4-host') && isVisible(n) && isInDetailZone(n)
    );
    for (const node of nodes) {
      const t = (node.innerText || node.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length >= 10 && t.length <= 160) {
        if (/the\s+link\s+opens\s+after\s+you\s+start|le\s+lien\s+appara[iî]t\s+une\s+fois\s+la\s+t[aâ]che\s+commenc[eé]e|une\s+fois\s+la\s+t[aâ]che\s+commenc[eé]e|s['’]?ouvre\s+apr[eè]s\s+avoir\s+commenc[eé]/i.test(t)) {
          return true;
        }
      }
    }
    return false;
  }

  function findInProgressBanner() {
    if (!bodyTextMatches(/continue|continuer|reprendre|resume|t[aâ]che\s+en\s+cours|task\s+in\s+progress|commenc[eé]e?|started|il\s+y\s+a/i)) {
      return null;
    }
    const linked = (state.linkedAccountHandle || '').toLowerCase();
    const reContinueLabel = /^(?:continue|continuer|reprendre|resume)(?:\s*[›→>»]|\s*\.{3})?$/i;
    const reBannerMeta = /(?:t[aâ]che\s+en\s+cours|task\s+in\s+progress|commenc[eé]e?|il\s+y\s+a|started|in\s+progress|en\s+cours|abonnement|follow|like|j['’]aime|@[a-z0-9_.]+)/i;
    const reStrongBannerText = /(?:t[aâ]che\s+en\s+cours|task\s+in\s+progress|(?:commenc[eé]e?|started|en\s+cours|in\s+progress)\s*(?:il\s+y\s+a\s+[0-9]+\s*(?:min|sec|s|m|h|heure|heures)|just\s+now|[0-9]+\s*(?:min|sec|s|m|h|hr|hour)\s+ago|an?\s+(?:min|hour)\s+ago|[àa]\s+l['’]instant))/i;

    const extractBannerMeta = (txt) => {
      const matches = txt.match(/@([a-z0-9_.]{2,})/gi) || [];
      let bannerHandle = '';
      for (const mRaw of matches) {
        const cand = mRaw.slice(1).replace(/\.+$/, '').toLowerCase();
        if (cand && (!linked || cand !== linked)) {
          bannerHandle = cand;
          break;
        }
      }
      const bannerAction = /\blike\b|j['’]aime/i.test(txt) ? 'Like' : 'Abo';
      return { bannerHandle, bannerAction };
    };

    const resolveClickableContinue = (node) => {
      if (!node || !node.isConnected || node.closest('#prsocial-bot-v4-host')) return null;
      const interactive = node.closest('button, a, [role="button"], [tabindex]:not([tabindex="-1"]), [class*="cursor-pointer"]');
      const target = interactive && !interactive.closest('#prsocial-bot-v4-host') ? interactive : node;
      if (!isVisible(target) || !isBtnEnabled(target)) return null;
      return target;
    };

    const cleanLabel = (node) => {
      const txt = (node.textContent || '')
        .replace(/[\u200B-\u200D\uFEFF]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      const aria = (node.getAttribute('aria-label') || node.getAttribute('title') || '')
        .replace(/\s+/g, ' ')
        .trim();
      return { txt, aria };
    };

    const seenTargets = new Set();
    const candidates = [];
    const scanContinuePool = (selector) => {
      const rawNodes = document.querySelectorAll(selector);
      for (const node of rawNodes) {
        if (node.closest('#prsocial-bot-v4-host')) continue;
        const { txt, aria } = cleanLabel(node);
        if ((txt.length === 0 || txt.length > 26 || !reContinueLabel.test(txt)) && (!aria || !reContinueLabel.test(aria))) {
          continue;
        }
        if (!isVisible(node)) continue;
        const target = resolveClickableContinue(node);
        if (!target || seenTargets.has(target)) continue;
        seenTargets.add(target);

        const tr = target.getBoundingClientRect();
        let matchedBanner = null;
        let cur = target.parentElement;
        for (let d = 0; d < 7 && cur && cur !== document.body; d++) {
          const bTxt = (cur.textContent || '').replace(/\s+/g, ' ').trim();
          if (bTxt.length >= 8 && bTxt.length <= 380 && reBannerMeta.test(bTxt)) {
            const rect = cur.getBoundingClientRect();
            if (rect.width >= 180 && rect.height <= 200) {
              matchedBanner = { rect, txt: bTxt, strong: reStrongBannerText.test(bTxt) };
              if (matchedBanner.strong) break;
            }
          }
          cur = cur.parentElement;
        }

        if (!matchedBanner) {
          const pRect = target.parentElement ? target.parentElement.getBoundingClientRect() : tr;
          if (tr.top < -60 || tr.top > 360 || pRect.width < 220) continue;
        }

        let score = 0;
        if (matchedBanner) score += matchedBanner.strong ? 20 : 10;
        if (tr.top >= -40 && tr.top <= 420) score += 6;
        if (target.tagName === 'BUTTON' || target.getAttribute('role') === 'button') score += 4;
        candidates.push({
          score,
          target,
          bannerText: matchedBanner ? matchedBanner.txt : 'Continuer',
        });
      }
    };

    if (bodyTextMatches(/continue|continuer|reprendre|resume/i)) {
      scanContinuePool('button, a, [role="button"], [tabindex]:not([tabindex="-1"]), [class*="cursor-pointer"]');
      if (candidates.length === 0) {
        scanContinuePool('span, div');
      }
    }

    if (candidates.length > 0) {
      candidates.sort((a, b) => b.score - a.score);
      const best = candidates[0];
      const meta = extractBannerMeta(best.bannerText);
      return {
        handle: meta.bannerHandle,
        action: meta.bannerAction,
        continueButton: best.target,
        bannerText: best.bannerText,
      };
    }

    if (!bodyTextMatches(reStrongBannerText)) return null;

    const topBars = Array.from(document.querySelectorAll('div, section, header, aside')).filter((n) => {
      if (n.closest('#prsocial-bot-v4-host')) return false;
      const tc = (n.textContent || '').replace(/\s+/g, ' ').trim();
      if (tc.length < 12 || tc.length > 340 || !reStrongBannerText.test(tc)) return false;
      if (!isVisible(n)) return false;
      const r = n.getBoundingClientRect();
      const docTop = r.top + window.scrollY;
      return ((r.top >= -120 && r.top <= 480) || docTop <= 600) && r.width >= 220 && r.height >= 26 && r.height <= 180;
    });
    topBars.sort((a, b) => a.getBoundingClientRect().width * a.getBoundingClientRect().height - b.getBoundingClientRect().width * b.getBoundingClientRect().height);

    for (const bar of topBars) {
      const txt = (bar.innerText || bar.textContent || '').replace(/\s+/g, ' ').trim();
      if (txt.length >= 12 && txt.length <= 340 && reStrongBannerText.test(txt)) {
        const scopes = [bar, bar.parentElement].filter(Boolean);
        let fallbackBtn = null;
        for (const sc of scopes) {
          const innerEls = Array.from(sc.querySelectorAll('button, a, [role="button"], [tabindex]:not([tabindex="-1"]), [class*="cursor-pointer"], span, div'));
          for (const elNode of innerEls) {
            const { txt: lTxt, aria: lAria } = cleanLabel(elNode);
            if ((lTxt && lTxt.length <= 28 && reContinueLabel.test(lTxt)) || (lAria && reContinueLabel.test(lAria))) {
              const resolved = resolveClickableContinue(elNode);
              if (resolved) {
                fallbackBtn = resolved;
                break;
              }
            }
          }
          if (fallbackBtn) break;
          const anyActionBtn = Array.from(sc.querySelectorAll('button, [role="button"], a')).find((b) => {
            if (!isVisible(b) || !isBtnEnabled(b) || b.closest('#prsocial-bot-v4-host')) return false;
            const bt = (b.textContent || '').replace(/\s+/g, ' ').trim();
            return bt.length > 0 && bt.length <= 28 && !/annuler|cancel|fermer|close|live|comment\s+fonctionne/i.test(bt);
          });
          if (anyActionBtn) {
            fallbackBtn = anyActionBtn;
            break;
          }
        }
        const meta = extractBannerMeta(txt);
        return {
          handle: meta.bannerHandle,
          action: meta.bannerAction,
          continueButton: fallbackBtn,
          bannerText: txt,
        };
      }
    }
    return null;
  }

  function hasAnotherTaskInProgressToast() {
    if (!bodyTextMatches(/another\s+task\s+in\s+progress|or\s+cancel\s+it|autre\s+t[aâ]che\s+en\s+cours|terminez\s+la\s+t[aâ]che|annulez-la/i)) {
      return false;
    }
    const nodes = document.querySelectorAll('[role="status"], [role="alert"], div, p, span');
    for (const node of nodes) {
      if (node.closest('#prsocial-bot-v4-host')) continue;
      const t = (node.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length < 12 || t.length > 280) continue;
      if (
        /you\s+have\s+another\s+task\s+in\s+progress|finish\s+[“"'\w\s]+\s+or\s+cancel\s+it|then\s+you\s+can\s+start\s+this\s+one|vous\s+avez\s+une\s+autre\s+t[aâ]che\s+en\s+cours|terminez\s+la\s+t[aâ]che|vous\s+pourrez\s+ensuite\s+commencer\s+celle-ci/i.test(
          t
        ) &&
        isVisible(node)
      ) {
        return true;
      }
    }
    return false;
  }

  function isBrokenIgReason(reason) {
    return reason === 'ig_unavailable' || reason === 'ig_restricted';
  }

  function findBrokenLinkButton() {
    const btns = Array.from(document.querySelectorAll('button, a[role="button"], [role="button"], a[href]')).filter((b) => {
      if (!isVisible(b) || !isBtnEnabled(b) || b.closest('#prsocial-bot-v4-host')) return false;
      const t = (b.innerText || b.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length === 0 || t.length > 72) return false;
      if (/comment\s+fonctionne|how\s+this\s+page\s+works|annuler|cancel|fermer|close/i.test(t)) return false;
      return /(?:le\s+)?lien\s+(?:ne\s+fonctionne\s+pas|cass[eé]|invalide|mort|bris[eé])|ne\s+fonctionne\s+pas|link\s+(?:doesn['’]?t|does\s+not)\s+work|broken\s+link|link\s+is\s+broken|dead\s+link|invalid\s+link|report\s+(?:broken\s+)?link|signaler\s+(?:un\s+lien|le\s+lien|un\s+probl[eè]me)/i.test(t);
    });
    const inDetail = btns.filter(isInDetailZone);
    return inDetail[0] || btns[0] || null;
  }

  function findBrokenLinkConfirmButton() {
    const scopes = Array.from(document.querySelectorAll('[role="dialog"], [role="alertdialog"], [aria-modal="true"], .modal')).filter(
      (s) => isVisible(s) && !s.closest('#prsocial-bot-v4-host')
    );
    for (const scope of scopes) {
      // Sélectionner une option de motif "lien cassé / ne fonctionne pas / restreint" si présente
      const options = Array.from(scope.querySelectorAll('input[type="radio"], label, [role="radio"]'));
      for (const opt of options) {
        const labelTxt = (opt.textContent || '').replace(/\s+/g, ' ').trim();
        if (/lien|link|broken|cass[eé]|fonctionne|restreint|restricted|unavailable|indisponible/i.test(labelTxt)) {
          if (opt.tagName === 'INPUT' && !opt.checked) {
            try { opt.click(); } catch (_) {}
          } else if (opt.tagName !== 'INPUT') {
            humanClick(opt);
          }
          break;
        }
      }
      const confirmBtns = Array.from(scope.querySelectorAll('button, [role="button"]')).filter((b) => {
        if (!isVisible(b) || !isBtnEnabled(b) || b.closest('#prsocial-bot-v4-host')) return false;
        const t = (b.innerText || b.textContent || '').replace(/\s+/g, ' ').trim();
        if (t.length === 0 || t.length > 48) return false;
        if (/annuler|cancel|fermer|close|retour|back/i.test(t)) return false;
        return /^(confirmer|confirm|envoyer|submit|signaler|report|oui|yes|ok|valider|continuer|send)$/i.test(t);
      });
      if (confirmBtns.length > 0) return confirmBtns[0];
    }
    return null;
  }

  function findCancelTaskButton() {
    const btns = Array.from(document.querySelectorAll('button, a[role="button"], [role="button"]')).filter((b) => {
      if (!isVisible(b) || !isBtnEnabled(b) || b.closest('#prsocial-bot-v4-host')) return false;
      const t = (b.innerText || b.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length === 0 || t.length > 48) return false;
      if (/cancel\s+edit|close|fermer/i.test(t)) return false;
      return /^(cancel|cancel\s+task|annuler|annuler\s+la\s+t[aâ]che|abandonner)$/i.test(t);
    });
    const inDetail = btns.filter(isInDetailZone);
    return inDetail[0] || btns[0] || null;
  }

  function detectActivePrSocialTask() {
    const banner = findInProgressBanner();
    if (banner) return banner;
    const cancelBtn = findCancelTaskButton();
    if (cancelBtn) {
      const detail = readDetailPanelSnapshot();
      return {
        handle: detail.detectedHandle || '',
        action: detail.detectedAction || 'Abo',
        continueButton: null,
        cancelButton: cancelBtn,
        bannerText: 'Active task (Cancel visible)',
      };
    }
    return null;
  }

  function isCurrentTaskInProgressOnPrSocial() {
    const active = detectActivePrSocialTask();
    if (active) return true;
    const verifyInfo = findVerifyButtonState();
    if (verifyInfo.pendingDisabled) return true;
    return false;
  }

  function parseRewardFromText(txt) {
    if (!txt) return null;
    const m = String(txt).match(/\$([0-9]+\.[0-9]+)/);
    if (!m) return null;
    const val = parseFloat(m[1]);
    return !Number.isNaN(val) && val > 0 && val < 20 ? val : null;
  }

  function rewardsMatch(a, b) {
    if (a === null || a === undefined || b === null || b === undefined) return true;
    const na = Number(a);
    const nb = Number(b);
    if (!Number.isFinite(na) || !Number.isFinite(nb) || na <= 0 || nb <= 0) return true;
    return Math.abs(na - nb) <= 0.00015;
  }

  function findStartButtonState() {
    try {
      const bySel = document.querySelector(cfg.selectors.startButton);
      if (bySel && isVisible(bySel) && !bySel.closest('#prsocial-bot-v4-host')) {
        return isBtnEnabled(bySel)
          ? { button: bySel, pendingCooldown: false, buttonReward: parseRewardFromText(bySel.innerText || bySel.textContent || '') }
          : { button: null, pendingCooldown: true, buttonReward: null };
      }
    } catch (_) {}
    let btns = Array.from(document.querySelectorAll('button, a[role="button"], [role="button"]')).filter((b) => {
      if (!isVisible(b) || b.closest('#prsocial-bot-v4-host')) return false;
      const t = (b.innerText || b.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length === 0 || t.length >= 72) return false;
      if (/places?\s*:/i.test(t)) return false;
      return /^(start|commencer|d[eé]marrer|ouvrir|open\s+task|wait\s*[0-9]+\s*s)\b/i.test(t);
    });
    if (btns.length === 0) {
      // Fallback if "Commencer · $0.0019" is rendered as a clickable <div>/<a> without role="button"
      // Use textContent FIRST to avoid layout thrashing (innerText) on large task lists!
      const reStartFallback = /^(start|commencer|d[eé]marrer)\b/i;
      btns = Array.from(document.querySelectorAll('a, div')).filter((b) => {
        if (b.children && b.children.length > 3) return false;
        const raw = (b.textContent || '').replace(/\s+/g, ' ').trim();
        if (raw.length === 0 || raw.length >= 48 || /places?\s*:/i.test(raw)) return false;
        if (!reStartFallback.test(raw)) return false;
        if (b.closest('#prsocial-bot-v4-host') || !isVisible(b)) return false;
        const st = typeof window.getComputedStyle === 'function' ? window.getComputedStyle(b) : null;
        return Boolean(isStickyBottomActionEl(b) || (st && st.cursor === 'pointer'));
      });
    }
    const detailBtns = btns.filter(isInDetailZone);
    const pool = detailBtns.length > 0 ? detailBtns : btns;
    const expectedRew = state.activeMeta && state.activeMeta.reward > 0 ? state.activeMeta.reward : null;
    const enabledList = pool.filter(isBtnEnabled);
    if (enabledList.length > 0) {
      const scoreStartBtn = (b) => {
        const bt = (b.innerText || b.textContent || '').replace(/\s+/g, ' ').trim();
        const br = parseRewardFromText(bt);
        let s = 0;
        if (/^(?:start|commencer|d[eé]marrer)\b/i.test(bt)) s += 20;
        if (expectedRew !== null && br !== null && rewardsMatch(br, expectedRew)) s += 40;
        if (isStickyBottomActionEl(b)) s += 6;
        if (b.tagName === 'BUTTON') s += 4;
        return s;
      };
      enabledList.sort((a, b) => scoreStartBtn(b) - scoreStartBtn(a));
      const picked = enabledList[0];
      return {
        button: picked,
        pendingCooldown: false,
        buttonReward: parseRewardFromText(picked.innerText || picked.textContent || ''),
      };
    }
    if (pool.length > 0) return { button: null, pendingCooldown: true, buttonReward: null };
    return { button: null, pendingCooldown: false, buttonReward: null };
  }

  function findStartButton() {
    return findStartButtonState().button;
  }

  function findVerifyButtonState() {
    try {
      const bySel = document.querySelector(cfg.selectors.verifyButton);
      if (bySel && isVisible(bySel) && !bySel.closest('#prsocial-bot-v4-host')) {
        return isBtnEnabled(bySel)
          ? { button: bySel, pendingDisabled: false }
          : { button: null, pendingDisabled: true };
      }
    } catch (_) {}

    const ignoreStaleToast = Date.now() <= state.ignoringStaleInProgressToastUntil || state.phase === 'RECOVER_ACTIVE' || state.phase === 'VERIFY' || Boolean(findCancelTaskButton());
    const unstartedWait = (hasUnstartedHint() || (!ignoreStaleToast && hasAnotherTaskInProgressToast())) && !findInProgressBanner();
    const btns = Array.from(document.querySelectorAll('button, a[role="button"], [role="button"]')).filter((b) => {
      if (!isVisible(b) || b.closest('#prsocial-bot-v4-host')) return false;
      const t = (b.innerText || b.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length === 0 || t.length > 160) return false;
      if (/^(start|commencer|d[eé]marrer|skip|ignorer|pause|stop|continue|continuer|reprendre|cancel|annuler)/i.test(t)) return false;
      return /^(check|verify|confirm|v[eé]rifier|confirmer|valider|i\s*followed|i\s*liked|j['’]ai\s*suivi|j['’]ai\s*aim[eé]|c['’]?est\s*fait|done|termin[eé]r?)\b/i.test(
        t
      );
    });

    if (unstartedWait) return { button: null, pendingDisabled: false };
    const detailBtns = btns.filter(isInDetailZone);
    const pool = detailBtns.length > 0 ? detailBtns : btns;
    const scoreBtn = (b) => {
      const t = (b.innerText || b.textContent || '').replace(/\s+/g, ' ').trim();
      let score = 0;
      if (b.tagName === 'BUTTON') score += 3;
      if (!/no\s+screenshot|by\s+ourselves|aucune\s+capture/i.test(t)) score += 5;
      if (/^(check|verify|verify\s+task|confirm|confirm\s+(?:follow|like)|i\s*followed|i\s*liked|v[eé]rifier|confirmer|valider|terminer)$/i.test(t)) score += 6;
      return score;
    };
    pool.sort((a, b) => scoreBtn(b) - scoreBtn(a));
    const enabled = pool.find(isBtnEnabled);
    if (enabled) return { button: enabled, pendingDisabled: false };
    if (pool.length > 0) return { button: null, pendingDisabled: true };
    return { button: null, pendingDisabled: false };
  }

  function findRevealedProfileLink() {
    const ignoreStaleToast = Date.now() <= state.ignoringStaleInProgressToastUntil || state.phase === 'RECOVER_ACTIVE' || state.phase === 'VERIFY';
    if ((hasUnstartedHint() || (!ignoreStaleToast && hasAnotherTaskInProgressToast())) && !findCancelTaskButton()) {
      return null;
    }
    const scope = findDetailContainer() || document;
    const candidates = Array.from(
      scope.querySelectorAll('a[href*="instagram.com"], a[href*="instagr.am"], a[href*="/go/"], a[href*="/out/"], a[href*="/redirect"], a[target="_blank"], button, [role="button"], [class*="cursor-pointer"]')
    ).filter((elNode) => {
      if (!isVisible(elNode) || elNode.closest('#prsocial-bot-v4-host') || !isInDetailZone(elNode)) return false;
      const href = elNode.href || elNode.getAttribute('href') || '';
      const t = (elNode.innerText || elNode.textContent || '').replace(/\s+/g, ' ').trim();
      if (/link\s+opens\s+after\s+you\s+start|after\s+you\s+start|le\s+lien\s+appara[iî]t|une\s+fois\s+la\s+t[aâ]che\s+commenc[eé]e|apr[eè]s\s+avoir\s+commenc[eé]/i.test(t)) return false;
      if (/^(start|commencer|d[eé]marrer|check|verify|confirm|v[eé]rifier|confirmer|valider|skip|ignorer|continue|continuer|reprendre|cancel|annuler)\b/i.test(t)) return false;
      if (/^(?:abonnement|j['’]aime|follow|like)\s+(?:sur|on)\s+instagram|^(?:compte|account)\b/i.test(t)) return false;
      if (/instagram\.com|instagr\.am|\/(?:go|out|redirect)\//i.test(href)) return true;
      if (elNode.tagName === 'A' && elNode.getAttribute('target') === '_blank' && /^https?:/i.test(href) && !/pr\.social\/(?:tasks|login|settings)/i.test(href)) {
        return true;
      }
      if (!isBtnEnabled(elNode)) return false;
      return t.length > 0 && t.length < 140 && /(open\s+the\s+profile|open\s+the\s+post|open\s+post|open\s+link|open\s+instagram|ouvrez\s+le\s+profil|ouvrez\s+la\s+publication|ouvrir\s+le\s+profil|ouvrir\s+la\s+publication|voir\s+la\s+publication|ouvrir|profil|profile|publication|reel|lien|link|instagram|@[a-z0-9_.]+)/i.test(t);
    });
    const scoreLink = (elNode) => {
      const href = elNode.href || elNode.getAttribute('href') || '';
      let s = 0;
      if (elNode.tagName === 'A') s += 10;
      if (/instagram\.com|instagr\.am/i.test(href)) s += 20;
      else if (/\/(?:go|out|redirect)\//i.test(href)) s += 12;
      if (elNode.tagName === 'BUTTON') s += 5;
      return s;
    };
    candidates.sort((a, b) => scoreLink(b) - scoreLink(a));
    return candidates[0] || null;
  }

  function getAllPlacesToastSignature() {
    if (!bodyTextMatches(/all\s+places\s+are\s+taken|last\s+place|places\s+sont\s+prises|plus\s+aucune\s+place|aucune\s+place\s+restante/i)) {
      return '';
    }
    const nodes = document.querySelectorAll('[role="status"], [role="alert"], div, p, span');
    for (const node of nodes) {
      if (node.closest('#prsocial-bot-v4-host')) continue;
      const t = (node.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length > 0 && t.length < 180) {
        if (/all\s+places\s+are\s+taken|someone\s+took\s+the\s+last\s+place|toutes\s+les\s+places\s+sont\s+prises|plus\s+aucune\s+place|aucune\s+place\s+restante/i.test(t) && isVisible(node)) {
          return t;
        }
      }
    }
    return '';
  }

  function isFreshAllPlacesTaken() {
    const sig = getAllPlacesToastSignature();
    if (!sig) {
      state.staleAllPlacesText = '';
      return false;
    }
    if (state.staleAllPlacesText && sig === state.staleAllPlacesText && Date.now() - state.taskStartedAt < 4500) {
      return false;
    }
    return true;
  }

  function isPrSocialVerifySuccess() {
    if (!bodyTextMatches(/task\s+(?:verified|completed|confirmed)|reward\s+(?:credited|added)|successfully\s+(?:verified|completed)|credited|you\s+earned|cr[eé]dit[eé]e|v[eé]rification\s+r[eé]ussie|v[eé]rifi[eé]e|\bpaid\b|pay[eé]e?/i)) {
      return false;
    }
    const nodes = document.querySelectorAll('[role="status"], [role="alert"], div, p, span');
    for (const node of nodes) {
      if (node.closest('#prsocial-bot-v4-host')) continue;
      const t = (node.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length >= 6 && t.length <= 160) {
        if (/task\s+(?:verified|completed|confirmed)|reward\s+(?:credited|added)|successfully\s+(?:verified|completed)|credited\s+\$|you\s+earned\s+\$|t[aâ]che\s+(?:v[eé]rifi[eé]e|valid[eé]e|termin[eé]e|confirm[eé]e|pay[eé]e)|r[eé]compense\s+cr[eé]dit[eé]e|v[eé]rification\s+r[eé]ussie/i.test(t) && isVisible(node)) {
          return true;
        }
      }
    }
    return false;
  }

  function isPrSocialVerifyReview() {
    if (!bodyTextMatches(/review|submitted|pending|examen|revue|soumise|v[eé]rification|attente/i)) {
      return false;
    }
    const nodes = document.querySelectorAll('[role="status"], [role="alert"], div, p, span');
    for (const node of nodes) {
      if (node.closest('#prsocial-bot-v4-host')) continue;
      const t = (node.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length >= 6 && t.length <= 180) {
        if (
          (/(?:sent|submitted|queued|placed|moved)\s+(?:for|to|in|under)\s+(?:review|verification)|\b(?:on|under|in|pending)\s+review\b|task\s+submitted|we\s+will\s+(?:review|check)|(?:envoy[eé]e?|mise?)\s+(?:en|pour)\s+(?:revue|examen|v[eé]rification)|v[eé]rification\s+en\s+cours|en\s+attente\s+de\s+v[eé]rification|en\s+cours\s+d['’]examen|t[aâ]che\s+(?:soumise|en\s+v[eé]rification)/i.test(t) ||
          (isInDetailZone(node) && /^(?:en\s+v[eé]rification|on\s+review)$/i.test(t))) && isVisible(node)
        ) {
          return true;
        }
      }
    }
    return false;
  }

  function isPrSocialVerifyError() {
    if (!bodyTextMatches(/not\s+found|not\s+(?:subscribed|following|verified|completed)|didn['’]t\s+(?:follow|like)|could\s+not\s+verify|unable\s+to\s+verify|try\s+again|introuvable|vous\s+n['’]avez\s+pas|task\s+failed|verification\s+failed|[eé]chec/i)) {
      return false;
    }
    const nodes = document.querySelectorAll('[role="status"], [role="alert"], div, p, span');
    for (const node of nodes) {
      if (node.closest('#prsocial-bot-v4-host')) continue;
      const t = (node.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length >= 6 && t.length <= 160) {
        if (/follow\s+not\s+found|like\s+not\s+found|not\s+(?:subscribed|following|verified|completed)|didn['’]t\s+(?:follow|like)|could\s+not\s+verify|unable\s+to\s+verify|abonnement\s+introuvable|j['’]aime\s+introuvable|vous\s+n['’]avez\s+pas|task\s+failed|verification\s+failed|[eé]chec\s+de\s+v[eé]rification/i.test(t) && isVisible(node)) {
          return true;
        }
      }
    }
    return false;
  }

  function recordVerificationSent(metaSnapshot, initialStatus, isCounted, isRewardCounted) {
    if (!metaSnapshot) return;
    if (!Array.isArray(stats.verifiedTasks)) stats.verifiedTasks = [];
    const existing = stats.verifiedTasks.find((v) => v.id === metaSnapshot.taskId);
    if (existing) {
      if (!isPaidStatus(existing.status) || isPaidStatus(initialStatus)) {
        existing.status = initialStatus;
      }
      if (isPaidStatus(initialStatus) && !existing.paidAt) existing.paidAt = new Date().toISOString();
      if (isCounted) existing.counted = true;
      if (isRewardCounted) existing.rewardCounted = true;
    } else {
      stats.verifiedTasks.unshift({
        id: metaSnapshot.taskId,
        timestamp: new Date().toISOString(),
        paidAt: isPaidStatus(initialStatus) ? new Date().toISOString() : null,
        action: metaSnapshot.action,
        handle: metaSnapshot.handle ? '@' + metaSnapshot.handle : '',
        line: metaSnapshot.line,
        reward: metaSnapshot.reward,
        status: initialStatus,
        counted: Boolean(isCounted),
        rewardCounted: Boolean(isRewardCounted),
      });
      if (stats.verifiedTasks.length > 300) stats.verifiedTasks.length = 300;
    }
    saveStats();
  }

  function countTaskOnDashboard(metaSnapshot, countReward, customRewardAmount) {
    if (!metaSnapshot) return;
    const taskId = metaSnapshot.taskId;
    const verifiedItem = Array.isArray(stats.verifiedTasks)
      ? stats.verifiedTasks.find((v) => v.id === taskId)
      : null;

    const alreadyCounted =
      (taskId && state.countedTaskIds.has(taskId)) ||
      Boolean(verifiedItem && verifiedItem.counted);

    if (!alreadyCounted) {
      if (metaSnapshot.action === 'Like') stats.likes += 1;
      else stats.follows += 1;
      if (taskId) {
        if (state.countedTaskIds.size >= 600) {
          const oldest = state.countedTaskIds.values().next().value;
          if (oldest) state.countedTaskIds.delete(oldest);
        }
        state.countedTaskIds.add(taskId);
      }
      if (verifiedItem) verifiedItem.counted = true;
    }

    if (countReward) {
      const rewardVal = Math.max(
        0,
        Number(customRewardAmount != null ? customRewardAmount : metaSnapshot.reward) || 0
      );
      const alreadyRewarded =
        (taskId && state.countedRewardIds.has(taskId)) ||
        Boolean(verifiedItem && verifiedItem.rewardCounted);

      if (!alreadyRewarded) {
        stats.sessionEarnings += rewardVal;
        metaSnapshot._countedReward = rewardVal;
        if (taskId) {
          if (state.countedRewardIds.size >= 600) {
            const oldest = state.countedRewardIds.values().next().value;
            if (oldest) state.countedRewardIds.delete(oldest);
          }
          state.countedRewardIds.add(taskId);
        }
        if (verifiedItem) verifiedItem.rewardCounted = true;
      } else if (customRewardAmount != null) {
        const prevReward = Number(metaSnapshot._countedReward != null ? metaSnapshot._countedReward : metaSnapshot.reward) || 0;
        if (rewardVal > prevReward) {
          stats.sessionEarnings += rewardVal - prevReward;
          metaSnapshot._countedReward = rewardVal;
        }
      }
    }

    saveStats();
  }

  function skipUnavailableTask(reasonText, quickSec, permanent, deferSec) {
    closeSocialTabSafe();
    if (permanent) {
      if (state.activeCard && state.activeMeta) state.activeCard.dataset.prBotProcessedKey = state.activeMeta.handleKey;
      if (state.activeMeta && state.activeMeta.handleKey) rememberProcessedKey(state.activeMeta.handleKey);
    } else if (state.activeMeta && state.activeMeta.handleKey) {
      deferTaskRetry(state.activeMeta.handleKey, deferSec ?? 7, null);
    }
    resetActiveTaskState();
    state.phase = 'COOLDOWN';
    state.cooldownStartedAt = Date.now();
    const s = setPhaseCountdown(quickSec ?? 0.55);
    state.badge = 'Suivante ' + s + 's';
    state.message = reasonText || 'Tâche reportée — passage à la suivante';
  }

  function finalizeConfirmedTask(outcomeOrCredited, balanceBefore, balanceAfter) {
    closeSocialTabSafe();
    const cardSnapshot = state.activeCard;
    const metaSnapshot = state.activeMeta;
    let outcome = outcomeOrCredited === true ? 'credited' : outcomeOrCredited === 'review' ? 'review' : 'rejected';

    // Protection absolue : une tâche déjà envoyée en vérification (sans erreur serveur explicite) reste En vérification !
    const existingEntry =
      metaSnapshot && Array.isArray(stats.verifiedTasks)
        ? stats.verifiedTasks.find((v) => v.id === metaSnapshot.taskId)
        : null;
    if (
      outcome === 'rejected' &&
      (state.wasEverVerifiedSubmitted || state.verifyButtonClicked) &&
      !state.lastVerifyRejectedByError &&
      state.serverVerifyOutcome !== 'error'
    ) {
      outcome = 'review';
    }

    if (metaSnapshot) {
      if (outcome === 'credited' || outcome === 'review') {
        clearCommittedTask();
        if (cardSnapshot) cardSnapshot.dataset.prBotProcessedKey = metaSnapshot.handleKey;
        if (metaSnapshot.action === 'Like') {
          if (metaSnapshot.handleKey) deferTaskRetry(metaSnapshot.handleKey, 12, null);
        } else if (metaSnapshot.handleKey) {
          rememberProcessedKey(metaSnapshot.handleKey);
        }

        const headerDelta =
          outcome === 'credited' && balanceBefore !== null && balanceAfter !== null && balanceAfter > balanceBefore
            ? balanceAfter - balanceBefore
            : null;
        const realDelta =
          headerDelta !== null && Math.abs(headerDelta - metaSnapshot.reward) <= 0.0015
            ? headerDelta
            : metaSnapshot.reward;

        countTaskOnDashboard(metaSnapshot, true, realDelta);
        stats.currentLine = metaSnapshot.line + 1;
        const uiStatus = outcome === 'credited' ? 'payée' : 'review';
        const logStatus = outcome === 'credited' ? 'payée' : 'en_verification';
        stats.logs.unshift({
          taskId: metaSnapshot.taskId,
          timestamp: new Date().toISOString(),
          platform: metaSnapshot.platform || 'IG',
          action: metaSnapshot.action,
          handle: metaSnapshot.handle ? '@' + metaSnapshot.handle : '',
          line: metaSnapshot.line,
          reward: realDelta,
          status: logStatus,
        });
        recordVerificationSent(metaSnapshot, uiStatus, true, true);
        state.message =
          outcome === 'credited'
            ? 'Payée (+$' + realDelta.toFixed(4) + ') — pause avant suivante'
            : 'En vérification (+$' + realDelta.toFixed(4) + ') — suivi Mes tâches actif';
        if (outcome === 'review') {
          bgTimer.setTimeout(() => syncWithMyTasksPage(true), 1200);
        }
      } else {
        const isBroken = outcome === 'broken_link' || isBrokenIgReason(state.socialFailReason);
        if (isBroken) {
          clearCommittedTask();
          if (cardSnapshot) cardSnapshot.dataset.prBotProcessedKey = metaSnapshot.handleKey;
          if (metaSnapshot.handleKey) rememberProcessedKey(metaSnapshot.handleKey);
        } else {
          if (!isCurrentTaskInProgressOnPrSocial()) clearCommittedTask();
          if (metaSnapshot.handleKey) deferTaskRetry(metaSnapshot.handleKey, 18, null);
        }

        if (existingEntry) {
          if (existingEntry.status === 'payée' || existingEntry.status === 'review') {
            // Ne jamais rétrograder une tâche acceptée / payée
          } else if (isBroken || state.serverVerifyOutcome === 'error' || state.lastVerifyRejectedByError) {
            // Si annulée avant soumission acceptée, retirer le brouillon et décompter proprement
            if (existingEntry.counted && existingEntry.sessionTracked !== false) {
              if (metaSnapshot.action === 'Like' && stats.likes > 0) stats.likes -= 1;
              else if (metaSnapshot.action !== 'Like' && stats.follows > 0) stats.follows -= 1;
            }
            if (existingEntry.rewardCounted) {
              stats.sessionEarnings = Math.max(0, stats.sessionEarnings - Number(metaSnapshot.reward || 0));
            }
            stats.verifiedTasks = stats.verifiedTasks.filter((v) => v.id !== metaSnapshot.taskId);
            state.countedTaskIds.delete(metaSnapshot.taskId);
            state.countedRewardIds.delete(metaSnapshot.taskId);
          } else {
            recordVerificationSent(metaSnapshot, 'review', true, true);
          }
        }
        stats.failedCount = (stats.failedCount || 0) + 1;
        stats.currentLine = Math.max(stats.currentLine || 1, metaSnapshot.line + 1);
        const failReason = state.brokenLinkReasonCode || state.socialFailReason;
        stats.logs.unshift({
          taskId: metaSnapshot.taskId,
          timestamp: new Date().toISOString(),
          platform: metaSnapshot.platform || 'IG',
          action: metaSnapshot.action,
          handle: metaSnapshot.handle ? '@' + metaSnapshot.handle : '',
          line: metaSnapshot.line,
          reward: 0,
          status: isBroken ? 'lien_ne_fonctionne_pas' : (failReason || 'annulée_avant_vérif'),
        });
        state.brokenLinkReasonCode = '';
        state.message =
          failReason === 'ig_not_logged_in'
            ? 'Connectez-vous à Instagram dans ce navigateur'
            : failReason === 'ig_restricted'
              ? 'Compte IG restreint — passé en « lien ne fonctionne pas »'
              : isBroken
                ? 'Page IG indisponible — passé en « lien ne fonctionne pas »'
                : 'Places épuisées / reportée — reprise prévue';
      }
      if (stats.logs.length > 500) stats.logs.length = 500;
      saveStats();
    }

    resetActiveTaskState();
    state.phase = 'COOLDOWN';
    state.cooldownStartedAt = Date.now();
    const baseCooldown = Math.max(5.0, Number(cfg.delays.interTaskCooldownSec) || 5.0);
    const cooldownSec = Math.max(5.0, baseCooldown);
    const s = setPhaseCountdown(cooldownSec);
    state.badge = 'Pause PR ' + s + 's';
    if (outcome === 'credited') {
      state.message = '✓ Payée — pause PR.Social (' + s + 's, pré-ciblage à 3s)...';
    }
  }

  function findInstagramPlatformButton() {
    const maxPlatWidth = Math.max(920, (window.innerWidth || 1280) + 40);
    const btns = Array.from(document.querySelectorAll('button, a, [role="button"], div, li')).filter((n) => {
      if (n.closest('#prsocial-bot-v4-host') || !isVisible(n)) return false;
      const r = n.getBoundingClientRect();
      if (r.height < 28 || r.height > 96 || r.width < 110 || r.width > maxPlatWidth) return false;
      const t = (n.innerText || n.textContent || '').replace(/\s+/g, ' ').trim();
      if (!/^instagram\b/i.test(t) || t.length > 64) return false;
      if (/\$|t[aâ]ches?\s*[·•]\s*@|tasks?\s*[·•]\s*@|abonnement|j['’]aime|commentaire/i.test(t)) return false;
      const numMatch = t.match(/([0-9]+)(?:\s*t[aâ]ches?|\s*tasks?)?\s*$/i);
      if (!numMatch || parseInt(numMatch[1], 10) <= 0) return false;
      const hasLock = Boolean(n.querySelector('svg[data-icon*="lock"], [class*="lock"]'));
      if (hasLock) return false;
      return true;
    });
    const leaf = btns.filter((elNode) => !btns.some((other) => other !== elNode && elNode.contains(other)));
    return leaf[0] || null;
  }

  function hasNoTasksMessageOnPage() {
    const reEmpty = /that\s+is\s+all\s+for\s+now|c['’]est\s+tout\s+pour\s+l['’]instant|new\s+tasks\s+appear\s+through\s+the\s+day|de\s+nouvelles\s+t[aâ]ches\s+apparaissent|no\s+tasks?\s+available|no\s+tasks?\s+right\s+now|aucune\s+t[aâ]che\s+disponible/i;
    if (!bodyTextMatches(reEmpty)) return false;
    const scope = document.querySelector('main') || document;
    const nodes = scope.querySelectorAll('p, div, span');
    for (const n of nodes) {
      if (n.closest('#prsocial-bot-v4-host')) continue;
      const t = (n.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length < 12 || t.length > 180 || !reEmpty.test(t)) continue;
      if (!isVisible(n) || isInDetailZone(n)) continue;
      const r = n.getBoundingClientRect();
      if (r.height >= 14 && r.height <= 120 && r.width >= 120) return true;
    }
    return false;
  }

  function isInstagramListActive() {
    if (!bodyTextMatches(/(?:[0-9]+\s+(?:tasks?|t[aâ]ches?)\s*[·•]\s*@|instagram\s+[0-9]+\s+(?:tasks?|t[aâ]ches?))/i)) {
      return false;
    }
    const scope = document.querySelector('main') || document.querySelector('section') || document;
    const nodes = scope.querySelectorAll('div, span, h1, h2');
    for (const n of nodes) {
      if (n.closest('#prsocial-bot-v4-host')) continue;
      const t = (n.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length < 6 || t.length > 90) continue;
      if (!/^[0-9]+\s+(?:tasks?|t[aâ]ches?)\s*[·•]\s*@[a-z0-9_.]+/i.test(t) && !/^instagram\s+[0-9]+\s+(?:tasks?|t[aâ]ches?)/i.test(t)) continue;
      if (!isVisible(n) || isInDetailZone(n)) continue;
      const r = n.getBoundingClientRect();
      if (r.height <= 90) return true;
    }
    return false;
  }

  function findNextTask() {
    let skippedLowPlaces = 0;
    let waitingRetryCount = 0;
    let soonestRetrySec = 0;
    let igCount = 0;
    const minPlaces = Math.max(1, Number(cfg.minPlacesLeft) || 1);
    const detailBox = findDetailContainer();
    let igListActiveCache = null;
    const getIgListActive = () => {
      if (igListActiveCache === null) igListActiveCache = isInstagramListActive();
      return igListActiveCache;
    };

    let customCards = [];
    try {
      customCards = Array.from(document.querySelectorAll(cfg.selectors.taskCard)).filter(
        (c) => !c.closest('#prsocial-bot-v4-host') && (!detailBox || !detailBox.contains(c)) && isVisible(c)
      );
    } catch (_) {}

    const eligibleCustom = [];
    for (let i = 0; i < customCards.length; i++) {
      const card = customCards[i];
      const meta = detectTaskMeta(card, i, getIgListActive());
      if (meta.platform === 'IG') igCount += 1;
      if (state.processedKeys.has(meta.handleKey)) {
        card.dataset.prBotProcessedKey = meta.handleKey;
        continue;
      }
      if (card.dataset.prBotProcessedKey) {
        delete card.dataset.prBotProcessedKey;
      }
      const cooldownRem = getTaskKeyCooldownRemainingSec(meta.handleKey);
      if (cooldownRem > 0) {
        waitingRetryCount += 1;
        soonestRetrySec = soonestRetrySec ? Math.min(soonestRetrySec, cooldownRem) : cooldownRem;
        continue;
      }
      if (meta.platform === 'IG' && meta.action !== 'Unsupported' && meta.placesLeft !== null && meta.placesLeft < minPlaces) {
        skippedLowPlaces += 1;
        continue;
      }
      if (isTaskAllowed(meta)) {
        eligibleCustom.push({ card, meta, domIndex: i });
      }
    }

    if (eligibleCustom.length > 0) {
      eligibleCustom.sort((a, b) => (b.meta.reward - a.meta.reward) || (a.domIndex - b.domIndex));
      const best = eligibleCustom[0];
      return {
        card: best.card,
        meta: best.meta,
        seen: customCards.length,
        igCount,
        skippedLowPlaces,
        waitingRetryCount,
        soonestRetrySec,
      };
    }

    const listScope = document.querySelector('main') || document.body || document;
    const candidatePool = listScope.querySelectorAll('button, [role="button"], li, a, article, div');
    const rows = [];
    const reMoney = /\$[0-9]+\.[0-9]+/;
    const reActionOrHandle = /(follow|like|abon|suivre|j['’]aime|@[a-z0-9_.]{2,})/i;
    const reSkipLabel = /^(start|commencer|d[eé]marrer|check|verify|confirm|v[eé]rifier|confirmer|annuler|cancel|continue|continuer|t[aâ]ches?\s+premium|premium\s+tasks?|surf\s+visites)\b/i;
    const maxRowWidth = Math.max(1250, (window.innerWidth || 1280) + 40);

    for (const elNode of candidatePool) {
      if (elNode.closest('#prsocial-bot-v4-host')) continue;
      if (detailBox && detailBox.contains(elNode)) continue;
      if (elNode.closest('header, nav')) continue;
      if (isStickyBottomActionEl(elNode)) continue;
      const txt = (elNode.textContent || '').replace(/\s+/g, ' ').trim();
      if (txt.length < 8 || txt.length > 340) continue;
      if (!reMoney.test(txt) || !reActionOrHandle.test(txt)) continue;
      // Never mistake sticky/inline CTA buttons ("Commencer · $0.0057"), detail-card steps, or Premium/Surf rows for tasks
      if (reSkipLabel.test(txt)) continue;
      if (/r[eé]compense|places\s*restantes|places\s*left|le\s+lien\s+appara[iî]t|link\s+opens\s+after|aucune\s+capture|no\s+screenshot/i.test(txt)) continue;
      if (elNode.tagName === 'BUTTON' && /^\s*(?:start|commencer|d[eé]marrer|v[eé]rifier|verify)/i.test(txt)) continue;
      if (!isVisible(elNode)) continue;
      const rect = elNode.getBoundingClientRect();
      if (rect.height < 32 || rect.height > 205 || rect.width < 145 || rect.width > maxRowWidth) continue;
      if (rect.top + window.scrollY < 76 && rect.width > 520) continue;
      rows.push(elNode);
    }

    const leafRows = rows.filter((elNode) => !rows.some((other) => other !== elNode && elNode.contains(other)));
    const eligibleLeaf = [];
    const igActiveForLeaf = leafRows.length > 0 ? getIgListActive() : false;

    for (let i = 0; i < leafRows.length; i++) {
      const card = leafRows[i];
      const meta = detectTaskMeta(card, i, igActiveForLeaf);
      if (meta.platform === 'IG') igCount += 1;
      if (state.processedKeys.has(meta.handleKey)) {
        card.dataset.prBotProcessedKey = meta.handleKey;
        continue;
      }
      if (card.dataset.prBotProcessedKey) {
        delete card.dataset.prBotProcessedKey;
      }
      const cooldownRem = getTaskKeyCooldownRemainingSec(meta.handleKey);
      if (cooldownRem > 0) {
        waitingRetryCount += 1;
        soonestRetrySec = soonestRetrySec ? Math.min(soonestRetrySec, cooldownRem) : cooldownRem;
        continue;
      }
      if (meta.platform === 'IG' && meta.action !== 'Unsupported' && meta.placesLeft !== null && meta.placesLeft < minPlaces) {
        skippedLowPlaces += 1;
        continue;
      }
      if (isTaskAllowed(meta)) {
        eligibleLeaf.push({ card, meta, domIndex: i });
      }
    }

    if (eligibleLeaf.length > 0) {
      eligibleLeaf.sort((a, b) => (b.meta.reward - a.meta.reward) || (a.domIndex - b.domIndex));
      const best = eligibleLeaf[0];
      return {
        card: best.card,
        meta: best.meta,
        seen: leafRows.length,
        igCount,
        skippedLowPlaces,
        waitingRetryCount,
        soonestRetrySec,
      };
    }

    return { card: null, meta: null, seen: leafRows.length, igCount, skippedLowPlaces, waitingRetryCount, soonestRetrySec };
  }

  function humanRand(minMs, maxMs) {
    return Math.floor(minMs + Math.random() * (maxMs - minMs + 1));
  }

  function clickTaskRowAlternate(cardEl) {
    if (!cardEl || !cardEl.isConnected) return false;
    try {
      // Try inner title/handle node first (helps custom React listeners attached to row cards)
      const inner = cardEl.querySelector('h1, h2, h3, h4, strong, b, p, span, div');
      if (inner && inner !== cardEl && isVisible(inner)) {
        const ir = inner.getBoundingClientRect();
        if (ir.width >= 20 && ir.height >= 12) {
          return humanClick(inner);
        }
      }
    } catch (_) {}
    return humanClick(cardEl);
  }

  function isSameSelectionGuardValid(detail, startInfo) {
    if (!state.activeMeta) return true;
    const expectedRew = state.activeMeta.reward > 0 ? state.activeMeta.reward : null;
    if (expectedRew !== null && startInfo && startInfo.buttonReward !== null && !rewardsMatch(startInfo.buttonReward, expectedRew)) {
      return false;
    }
    if (expectedRew !== null && detail && detail.detectedReward !== null && !rewardsMatch(detail.detectedReward, expectedRew)) {
      return false;
    }
    if (detail && detail.isManualOrComment) return false;
    const targetH = state.activeMeta.handle ? state.activeMeta.handle.toLowerCase() : '';
    if (targetH && detail && detail.detectedHandle && detail.detectedHandle !== targetH) return false;
    return true;
  }

  function humanClick(elNode) {
    if (!elNode || !elNode.isConnected) return false;
    invalidateFastTextCache();
    let target = elNode;
    let clickAttempted = false;
    try {
      if (!/^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(target.tagName) && target.getAttribute('role') !== 'button') {
        const clickableAncestor = target.closest('button, a, [role="button"], [tabindex]:not([tabindex="-1"]), [class*="cursor-pointer"]');
        if (clickableAncestor && !clickableAncestor.closest('#prsocial-bot-v4-host')) {
          const ct = (clickableAncestor.textContent || '');
          const moneyCnt = (ct.match(/\$[0-9]+\.[0-9]+/g) || []).length;
          if (moneyCnt <= 1) target = clickableAncestor;
        } else {
          // Also check computed cursor: pointer up to 4 levels for CSS-module/inline-styled React rows
          let cur = target;
          for (let d = 0; d < 4 && cur && cur !== document.body; d++) {
            const st = typeof window.getComputedStyle === 'function' ? window.getComputedStyle(cur) : null;
            if (st && st.cursor === 'pointer' && !cur.closest('#prsocial-bot-v4-host')) {
              const moneyCnt = ((cur.textContent || '').match(/\$[0-9]+\.[0-9]+/g) || []).length;
              if (moneyCnt <= 1) target = cur;
              break;
            }
            cur = cur.parentElement;
          }
        }
      }
      const rect = target.getBoundingClientRect();
      if (
        !isStickyBottomActionEl(target) &&
        (rect.bottom < 10 ||
          rect.top > window.innerHeight - 10 ||
          rect.right < 10 ||
          rect.left > window.innerWidth - 10)
      ) {
        try {
          target.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
        } catch (_) {
          try {
            target.scrollIntoView({ block: 'center' });
          } catch (__) {}
        }
      }
      const r = target.getBoundingClientRect();
      const x = Math.round(r.left + Math.max(2, r.width * (0.32 + Math.random() * 0.36)));
      const y = Math.round(r.top + Math.max(2, r.height * (0.32 + Math.random() * 0.36)));
      const mouseOpts = { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, button: 0 };
      const ptrUpOpts = { ...mouseOpts, buttons: 0, pointerId: 1, isPrimary: true, pointerType: 'mouse' };
      const ptrDownOpts = { ...ptrUpOpts, buttons: 1 };
      const safeDispatch = (node, EvCtor, name, opts) => {
        try {
          if (typeof EvCtor === 'function') node.dispatchEvent(new EvCtor(name, opts));
        } catch (_) {}
      };
      safeDispatch(target, typeof PointerEvent !== 'undefined' ? PointerEvent : null, 'pointerover', ptrUpOpts);
      safeDispatch(target, MouseEvent, 'mouseover', mouseOpts);
      safeDispatch(target, typeof PointerEvent !== 'undefined' ? PointerEvent : null, 'pointerdown', ptrDownOpts);
      safeDispatch(target, MouseEvent, 'mousedown', { ...mouseOpts, buttons: 1 });
      try {
        if (typeof target.focus === 'function') target.focus({ preventScroll: true });
      } catch (_) {}
      safeDispatch(target, typeof PointerEvent !== 'undefined' ? PointerEvent : null, 'pointerup', ptrUpOpts);
      safeDispatch(target, MouseEvent, 'mouseup', { ...mouseOpts, buttons: 0 });
      clickAttempted = true;
      if (typeof target.click === 'function') {
        target.click();
      } else {
        safeDispatch(target, MouseEvent, 'click', mouseOpts);
      }
      return true;
    } catch (_) {
      if (clickAttempted) return true;
      try {
        clickAttempted = true;
        if (typeof target.click === 'function') {
          target.click();
          return true;
        }
        target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, composed: true }));
        return true;
      } catch (__) {
        return false;
      }
    }
  }

  function scrollTaskListSmart() {
    try {
      const detailBox = findDetailContainer();
      let scroller = state.cachedListScroller && state.cachedListScroller.isConnected ? state.cachedListScroller : null;
      if (!scroller) {
        const candidates = Array.from(document.querySelectorAll('main, section, div')).filter((elNode) => {
          if (elNode.closest('#prsocial-bot-v4-host') || !isVisible(elNode)) return false;
          if (detailBox && (detailBox === elNode || detailBox.contains(elNode))) return false;
          const r = elNode.getBoundingClientRect();
          if (window.innerWidth >= 900 && r.left >= window.innerWidth * 0.65) return false;
          return r.width >= 180 && r.height >= 200 && elNode.scrollHeight > elNode.clientHeight + 40 && /follow|like|instagram|\$[0-9]/i.test(elNode.innerText || '');
        });
        candidates.sort((a, b) => (b.scrollHeight - b.clientHeight) - (a.scrollHeight - a.clientHeight));
        scroller = candidates[0] || document.scrollingElement || document.documentElement;
        if (candidates[0]) state.cachedListScroller = candidates[0];
      }
      if (!scroller) return;
      const scrollBehavior = isRealTabHidden() ? 'auto' : 'smooth';
      const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 25;
      if (atBottom) {
        scroller.scrollTo({ top: 0, behavior: scrollBehavior });
      } else {
        scroller.scrollBy({ top: humanRand(220, 340), behavior: scrollBehavior });
      }
    } catch (_) {}
  }

  function isTasksRoute() {
    return /\/tasks/i.test(location.pathname);
  }

  function scheduleTick(delayMs) {
    if (state.timerId) {
      bgTimer.clearTimeout(state.timerId);
      state.timerId = null;
    }
    state.timerId = bgTimer.setTimeout(tick, Math.max(25, delayMs));
  }

  // ============================================================================
  // SYNCHRONISATION BIDIRECTIONNELLE AVEC PR.SOCIAL ("Mes tâches" + API + Header)
  // ============================================================================
  function classifyPlatformTaskStatus(txt) {
    if (!txt) return '';
    const lower = String(txt).toLowerCase();
    if (/\b(on\s+review|under\s+review|in\s+review|pending|verifying|submitted|waiting)\b|en\s+v[eé]rification|v[eé]rification\s+en\s+cours|en\s+cours\s+d['’]examen|en\s+attente/i.test(lower)) {
      return 'review';
    }
    if (!/unpaid|non\s*pay[eé]|not\s*paid/i.test(lower) && /✓\s*pay|\b(paid|approved|credited|accepted)\b|\bpay[eé]e?\b|cr[eé]dit[eé]e?/i.test(lower)) {
      return 'payée';
    }
    if (/\b(rejected|declined|failed|cancelled|canceled|refunded)\b|rejet[eé]e?|refus[eé]e?|annul[eé]e?|non\s+cr[eé]dit[eé]e?/i.test(lower)) {
      return 'rejetée';
    }
    return '';
  }

  function isRecentTaskTimeText(txt) {
    if (!txt) return false;
    const t = String(txt).toLowerCase();
    if (/just\s+now|[àa]\s+l['’]instant|\b(?:sec|secs|s|min|mins|minute|minutes)\b/i.test(t)) return true;
    const mH = t.match(/(?:il\s+y\s+a\s+|)\b([0-9]{1,2})\s*(?:h|hr|hrs|heure|heures|hour|hours)\b/i);
    if (mH && parseInt(mH[1], 10) <= 18) return true;
    if (/today|aujourd['’]?hui/i.test(t)) return true;
    return false;
  }

  function promotePendingTasksToPaid(countNeeded, matchedHandle) {
    if (!Array.isArray(stats.verifiedTasks) || stats.verifiedTasks.length === 0) return false;
    let changed = false;

    if (matchedHandle) {
      const clean = '@' + matchedHandle.replace(/^@/, '').toLowerCase();
      const target = stats.verifiedTasks.find(
        (v) =>
          (v.status === 'envoyée' || v.status === 'review' || v.status === 'non_créditée') &&
          v.handle &&
          v.handle.toLowerCase() === clean
      );
      if (target) {
        target.status = 'payée';
        target.paidAt = target.paidAt || new Date().toISOString();
        const rewardVal = Number(target.reward || 0);
        if (!target.counted && target.sessionTracked !== false) {
          if (target.action === 'Like') stats.likes += 1;
          else stats.follows += 1;
          target.counted = true;
        }
        if (!target.rewardCounted && target.sessionTracked !== false) {
          stats.sessionEarnings += rewardVal;
          target.rewardCounted = true;
        }
        const matchingLog = (stats.logs || []).find((l) => l.taskId && l.taskId === target.id);
        if (matchingLog) matchingLog.status = 'payée';
        changed = true;
      }
    }

    if (countNeeded > 0) {
      const pendingItems = stats.verifiedTasks
        .filter((v) => v.status === 'envoyée' || v.status === 'review')
        .reverse();
      let promoted = 0;
      for (const item of pendingItems) {
        if (promoted >= countNeeded) break;
        item.status = 'payée';
        item.paidAt = item.paidAt || new Date().toISOString();
        const rewardVal = Number(item.reward || 0);
        if (!item.counted && item.sessionTracked !== false) {
          if (item.action === 'Like') stats.likes += 1;
          else stats.follows += 1;
          item.counted = true;
        }
        if (!item.rewardCounted && item.sessionTracked !== false) {
          stats.sessionEarnings += rewardVal;
          item.rewardCounted = true;
        }
        const matchingLog = (stats.logs || []).find((l) => l.taskId && l.taskId === item.id);
        if (matchingLog) matchingLog.status = 'payée';
        promoted += 1;
        changed = true;
      }
    }

    if (changed) saveStats();
    return changed;
  }

  function applyPlatformTaskSync(entries, options) {
    if (!Array.isArray(entries) || entries.length === 0) return false;
    if (!Array.isArray(stats.verifiedTasks)) stats.verifiedTasks = [];
    const linked = (state.linkedAccountHandle || '').toLowerCase();
    const allowImport = Boolean(options && options.allowImport);
    let changed = false;

    for (const entry of entries) {
      if (!entry || !entry.handle || !entry.status) continue;
      const cleanHandle = entry.handle.replace(/^@/, '').replace(/\.+$/, '').toLowerCase();
      if (!cleanHandle || (linked && cleanHandle === linked)) continue;
      const formattedHandle = '@' + cleanHandle;
      const normStatus = entry.status === 'payée' ? 'payée' : entry.status === 'rejetée' ? 'non_créditée' : 'review';

      const matches = stats.verifiedTasks.filter(
        (v) => v.handle && v.handle.toLowerCase() === formattedHandle
      );

      if (matches.length > 0) {
        const entryAct = entry.action || '';
        const target =
          matches.find((v) => (!entryAct || v.action === entryAct) && (v.status === 'envoyée' || v.status === 'review' || v.status === 'non_créditée')) ||
          matches.find((v) => v.status === 'envoyée' || v.status === 'review' || v.status === 'non_créditée') ||
          matches[0];
        if (normStatus === 'payée' && !isPaidStatus(target.status)) {
          target.status = 'payée';
          target.paidAt = target.paidAt || new Date().toISOString();
          if (entry.reward && entry.reward > 0) target.reward = entry.reward;
          if (!target.counted && target.sessionTracked !== false) {
            if (target.action === 'Like') stats.likes += 1;
            else stats.follows += 1;
            target.counted = true;
          }
          if (!target.rewardCounted && target.sessionTracked !== false) {
            stats.sessionEarnings += Number(target.reward || 0);
            target.rewardCounted = true;
          }
          const matchingLog = (stats.logs || []).find((l) => l.taskId && l.taskId === target.id);
          if (matchingLog) matchingLog.status = 'payée';
          changed = true;
        } else if (normStatus === 'review' && (target.status === 'non_créditée' || target.status === 'envoyée')) {
          target.status = 'review';
          if (entry.reward && entry.reward > 0) target.reward = entry.reward;
          changed = true;
        } else if (normStatus === 'non_créditée' && target.status !== 'payée' && target.status !== 'non_créditée') {
          target.status = 'non_créditée';
          changed = true;
        }
      } else if (allowImport && (normStatus === 'review' || entry.isRecentToday)) {
        stats.verifiedTasks.push({
          id: 'sync-' + formattedHandle + '-' + (stats.verifiedTasks.length + 1),
          timestamp: new Date().toISOString(),
          paidAt: normStatus === 'payée' ? new Date().toISOString() : null,
          action: entry.action || 'Abo',
          handle: formattedHandle,
          line: stats.currentLine || 1,
          reward: Number(entry.reward) || 0.002,
          status: normStatus,
          counted: true,
          rewardCounted: true,
          sessionTracked: false,
        });
        if (stats.verifiedTasks.length > 300) stats.verifiedTasks.length = 300;
        changed = true;
      }
    }

    if (changed) {
      state.lastVerifSig = '';
      saveStats();
    }
    return changed;
  }

  function extractTaskEntriesFromRoot(rootEl, skipHost) {
    if (!rootEl) return [];
    const linked = (state.linkedAccountHandle || '').toLowerCase();
    const rawNodes = rootEl.querySelectorAll('[role="status"], [role="alert"], li, tr, article, div');
    const candidates = [];
    for (const n of rawNodes) {
      if (skipHost && n.closest && n.closest('#prsocial-bot-v4-host')) continue;
      const tc = (n.textContent || '').replace(/\s+/g, ' ').trim();
      if (tc.length < 10 || tc.length > 260) continue;
      if (!tc.includes('@') || !/@[a-z0-9_.]{2,}/i.test(tc)) continue;
      if (!classifyPlatformTaskStatus(tc)) continue;
      if (skipHost && typeof n.getBoundingClientRect === 'function') {
        const r = n.getBoundingClientRect();
        if (r.height > 185) continue;
      }
      candidates.push(n);
    }

    const leafRows = candidates.filter(
      (n) => !candidates.some((other) => other !== n && n.contains(other))
    );

    const results = [];
    const seen = new Set();
    for (const node of leafRows) {
      const t = (node.innerText || node.textContent || '').replace(/\s+/g, ' ').trim();
      const status = classifyPlatformTaskStatus(t);
      if (!status) continue;
      const handleMatches = t.match(/@([a-z0-9_.]{2,})/gi) || [];
      let handle = '';
      for (const mRaw of handleMatches) {
        const cand = mRaw.slice(1).replace(/\.+$/, '').toLowerCase();
        if (cand && (!linked || cand !== linked)) {
          handle = cand;
          break;
        }
      }
      if (!handle) continue;
      const action = /\blike\b|j['’]aime/i.test(t.replace(/@[a-z0-9_.]+/gi, ' ')) ? 'Like' : 'Abo';
      const rowKey = action + ':' + handle;
      if (seen.has(rowKey)) continue;
      seen.add(rowKey);
      const rewMatch = t.match(/\+?\$([0-9]+\.[0-9]+)/);
      const reward = rewMatch ? parseFloat(rewMatch[1]) : 0.002;
      results.push({
        handle,
        action,
        reward,
        status,
        isRecentToday: isRecentTaskTimeText(t),
      });
    }
    return results;
  }

  function extractTaskEntriesFromTextAndScripts(rawHtml) {
    const results = [];
    const seen = new Set();
    const linked = (state.linkedAccountHandle || '').toLowerCase();
    try {
      const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
      const domEntries = extractTaskEntriesFromRoot(doc.body || doc, false);
      for (const item of domEntries) {
        const rowKey = (item.action || 'Abo') + ':' + item.handle;
        if (!seen.has(rowKey)) {
          seen.add(rowKey);
          results.push(item);
        }
      }
    } catch (_) {}

    const unescaped = rawHtml
      .replace(/\\"/g, '"')
      .replace(/\\n/g, ' ')
      .replace(/\\u0040/gi, '@');

    const objRe = /@[a-z0-9_.]{2,}/gi;
    let m;
    while ((m = objRe.exec(unescaped)) !== null) {
      const cand = m[0].slice(1).replace(/\.+$/, '').toLowerCase();
      if (!cand || (linked && cand === linked)) continue;
      const slice = unescaped.slice(Math.max(0, m.index - 140), Math.min(unescaped.length, m.index + 240));
      const status = classifyPlatformTaskStatus(slice);
      if (!status) continue;
      const rewMatch = slice.match(/\$?([0-9]+\.[0-9]{2,5})/);
      const reward = rewMatch ? parseFloat(rewMatch[1]) : 0.002;
      const action = /\blike\b|j['’]aime/i.test(slice) ? 'Like' : 'Abo';
      const rowKey = action + ':' + cand;
      if (seen.has(rowKey)) continue;
      seen.add(rowKey);
      results.push({
        handle: cand,
        action,
        reward: reward > 0 && reward < 5 ? reward : 0.002,
        status,
        isRecentToday: isRecentTaskTimeText(slice),
      });
      if (results.length >= 40) break;
    }
    return results;
  }

  function normalizePrUser(raw) {
    if (!raw) return '';
    const cleaned = String(raw).trim().replace(/^@+/, '').toLowerCase();
    if (!/^[a-z0-9_.-]{2,40}$/.test(cleaned)) return '';
    return cleaned;
  }

  function detectPrSocialCurrentUser() {
    if (state.referralApiUser) return state.referralApiUser;
    const ignored = new Set([
      'francais', 'français', 'english', 'espanol', 'español', 'portefeuille', 'wallet',
      'parrainage', 'referrals', 'referral', 'profil', 'profile', 'securite', 'sécurité',
      'taches', 'tâches', 'tasks', 'compte', 'account', 'deconnexion', 'déconnexion',
      'logout', 'live', 'instagram', 'spotify', 'telegram', 'threads', 'twitch', 'youtube',
      'surf', 'premium', 'travailleur', 'worker', 'accueil', 'home',
    ]);
    const isGoodCandidate = (s) => {
      const n = normalizePrUser(s);
      if (!n || ignored.has(n)) return '';
      if (/^\d+$/.test(n)) return '';
      return n;
    };
    try {
      const scopes = Array.from(document.querySelectorAll('aside, nav, [role="navigation"]')).filter(
        (n) => !n.closest('#prsocial-bot-v4-host')
      );
      for (const scope of scopes) {
        const txt = (scope.innerText || scope.textContent || '');
        if (/de\s+confiance|trusted|verifi[eé]/i.test(txt)) {
          const lines = txt.split(/\n+/).map((l) => l.trim()).filter(Boolean);
          for (let i = 0; i < lines.length; i++) {
            if (/de\s+confiance|trusted/i.test(lines[i]) && i > 0) {
              const cand = isGoodCandidate(lines[i - 1]);
              if (cand) return cand;
            }
          }
          const leaves = Array.from(scope.querySelectorAll('strong, b, span, div, p')).filter((n) => n.children.length === 0);
          for (let i = 0; i < leaves.length; i++) {
            const lt = (leaves[i].textContent || '').trim();
            if (/de\s+confiance|trusted/i.test(lt) && i > 0) {
              const cand = isGoodCandidate((leaves[i - 1].textContent || '').trim());
              if (cand) return cand;
            }
          }
        }
        const nodes = Array.from(scope.querySelectorAll('a[href*="/profile"], a[href*="/user"], [data-username], strong, b, span, div'));
        for (const elNode of nodes) {
          if (elNode.children.length > 0) continue;
          const attrU = elNode.getAttribute && elNode.getAttribute('data-username');
          if (attrU) {
            const c = isGoodCandidate(attrU);
            if (c) return c;
          }
          const t = (elNode.textContent || '').trim();
          if (t.startsWith('@')) {
            const c = isGoodCandidate(t);
            if (c && c !== (state.linkedAccountHandle || '').toLowerCase()) return c;
          }
        }
      }
      // Repli : zone bas-gauche de la barre latérale PR.Social (ex. "drthe" / "✓ De confiance")
      const bottomLeaves = Array.from(document.querySelectorAll('div, span, p, strong, b')).filter((n) => {
        if (n.children.length > 0 || n.closest('#prsocial-bot-v4-host')) return false;
        const r = n.getBoundingClientRect ? n.getBoundingClientRect() : null;
        if (!r || r.width === 0 || r.height === 0) return false;
        return r.left < 280 && r.top > Math.max(0, (window.innerHeight || 720) - 220);
      });
      for (const n of bottomLeaves) {
        const t = (n.textContent || '').trim();
        if (/^[a-z0-9_.-]{2,32}$/i.test(t) && !/confiance|trusted/i.test(t)) {
          const parentTxt = (n.parentElement && (n.parentElement.innerText || n.parentElement.textContent)) || '';
          if (/de\s+confiance|trusted/i.test(parentTxt)) {
            const c = isGoodCandidate(t);
            if (c) return c;
          }
        }
      }
    } catch (_) {}
    return '';
  }

  function loadReferralCache() {
    try {
      const raw = GM_getValue(KEY_REFERRAL_VERIFIED, null);
      if (!raw) return null;
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (!parsed || !parsed.sponsor || !parsed.verifiedAt) return null;
      if (Date.now() - parsed.verifiedAt > 12 * 60 * 60 * 1000) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function saveReferralCache(user, sponsor) {
    try {
      GM_setValue(KEY_REFERRAL_VERIFIED, JSON.stringify({
        user: normalizePrUser(user),
        sponsor: normalizePrUser(sponsor),
        verifiedAt: Date.now(),
      }));
    } catch (_) {}
  }

  function extractUserOrSponsorFromText(txt) {
    if (!txt) return { sponsorMatch: '', anyReferrer: '' };
    const flat = String(txt).replace(/\s+/g, ' ');
    const re = /(?:parrain[eé]?\s+par|votre\s+parrain|referred\s+by|invited\s+by|your\s+sponsor|\bsponsor\b)\s*[:\-]?\s*@?([a-z0-9_.-]{2,40})/ig;
    let m;
    while ((m = re.exec(flat)) !== null) {
      const cand = normalizePrUser(m[1]);
      if (cand && cand !== 'pr.social') {
        if (SPONSOR_LOCK.sponsor && cand === SPONSOR_LOCK.sponsor) {
          return { sponsorMatch: cand, anyReferrer: cand };
        }
        return { sponsorMatch: '', anyReferrer: cand };
      }
    }
    return { sponsorMatch: '', anyReferrer: '' };
  }

  function inspectPayloadForSponsor(payload, reqUrl) {
    if (!SPONSOR_LOCK || !SPONSOR_LOCK.enabled) return false;
    if (!payload || typeof payload !== 'object') return false;
    const urlStr = String(reqUrl || '').toLowerCase();
    let foundSponsor = '';
    let foundUser = '';
    let foundOtherReferrer = '';

    const extractNameFromVal = (val) => {
      if (!val) return '';
      if (typeof val === 'string') return normalizePrUser(val);
      if (typeof val === 'object') {
        return normalizePrUser(val.username || val.handle || val.login || val.name || val.slug || val.code || '');
      }
      return '';
    };

    const sponsorKeys = new Set([
      'referrer', 'referred_by', 'referredby', 'sponsor', 'sponsor_username',
      'sponsorusername', 'inviter', 'invited_by', 'invitedby', 'parrain', 'upline', 'parent_username',
    ]);
    const userContainerKeys = new Set(['me', 'user', 'currentuser', 'current_user', 'profile', 'account', 'data']);

    const visit = (node, depth, isUserCtx) => {
      if (!node || typeof node !== 'object' || depth > 4) return;
      if (Array.isArray(node)) {
        for (const item of node.slice(0, 20)) visit(item, depth + 1, isUserCtx);
        return;
      }
      for (const k of Object.keys(node)) {
        const kl = k.toLowerCase();
        const v = node[k];
        if (sponsorKeys.has(kl)) {
          const cand = extractNameFromVal(v);
          if (cand) {
            if (SPONSOR_LOCK.sponsor && cand === SPONSOR_LOCK.sponsor) foundSponsor = cand;
            else foundOtherReferrer = cand;
          }
        }
        if ((isUserCtx || /\/(?:me|profile|user|account|auth)/i.test(urlStr)) && !foundUser && (kl === 'username' || kl === 'handle' || kl === 'login')) {
          const u = normalizePrUser(v);
          if (u) foundUser = u;
        }
        if (v && typeof v === 'object' && (userContainerKeys.has(kl) || sponsorKeys.has(kl) || kl === 'referral')) {
          visit(v, depth + 1, isUserCtx || userContainerKeys.has(kl));
        }
      }
    };
    visit(payload, 0, /\/(?:me|profile|user|account|auth)/i.test(urlStr));

    if (foundUser) {
      state.referralApiUser = foundUser;
      state.referralCurrentUser = foundUser;
    }
    if (foundSponsor) {
      state.referralApiSponsor = foundSponsor;
      state.referralApiVerified = true;
      state.referralApiMismatch = false;
      saveReferralCache(foundUser || state.referralCurrentUser || '', foundSponsor);
      if (state.referralBlocked) {
        unlockFromReferralGate('Parrainage confirmé (@' + foundSponsor + ')');
      }
      return true;
    }
    if (foundOtherReferrer && !foundSponsor) {
      state.referralApiMismatch = true;
    }
    if (foundUser && state.referralBlocked) {
      evaluateReferralGate(false);
    }
    return false;
  }

  function isUserInHashedWhitelist(username) {
    const clean = normalizePrUser(username);
    if (!clean) return false;
    const hashes = SPONSOR_LOCK && Array.isArray(SPONSOR_LOCK.allowedHashes) ? SPONSOR_LOCK.allowedHashes : [];
    if (hashes.length > 0) {
      const digest = __prHashRefUser(SPONSOR_LOCK.sponsor || '', clean);
      if (hashes.includes(digest)) return true;
    }
    if (SPONSOR_LOCK && Array.isArray(SPONSOR_LOCK.allowedUsers) && SPONSOR_LOCK.allowedUsers.includes(clean)) {
      return true;
    }
    return false;
  }

  function extractPrSocialFriendsFromDom(rootNode) {
    const root = rootNode || document;
    const found = new Set();
    const skipWords = new Set([
      'tous', 'actifs', 'actif', 'active', 'inactif', 'inactive', 'vos', 'amis', 'friends',
      'your', 'parrainage', 'referrals', 'taches', 'tâches', 'inscription', 'inscrit',
      'francais', 'français', 'english', 'de', 'confiance', 'trusted', 'compte', 'portefeuille',
      'profil', 'securite', 'sécurité', 'live', 'instagram', 'surf', 'premium', 'tasks',
      'jan', 'janv', 'feb', 'fev', 'fév', 'mar', 'mars', 'apr', 'avr', 'may', 'mai',
      'jun', 'juin', 'jul', 'juil', 'aug', 'aout', 'août', 'sep', 'sept', 'oct', 'nov', 'dec', 'déc',
    ]);
    const cleanCand = (raw) => {
      const s = String(raw || '').trim();
      if (!s || s.length < 2 || s.length > 36) return '';
      if (/^\+?\$|\d[,.]\d{2}|t[aâ]ches|inscription|actif|confiance|rapporte|rapport[eé]|inscrit/i.test(s)) return '';
      if (/^\d+$/.test(s)) return '';
      const norm = normalizePrUser(s);
      if (!norm || skipWords.has(norm)) return '';
      if (SPONSOR_LOCK && SPONSOR_LOCK.sponsor && norm === SPONSOR_LOCK.sponsor) return '';
      return norm;
    };
    try {
      const containers = Array.from(root.querySelectorAll('section, article, main, div')).filter((elNode) => {
        if (elNode.closest && elNode.closest('#prsocial-bot-v4-host')) return false;
        const t = (elNode.textContent || '');
        if (t.length < 20 || t.length > 18000) return false;
        return /vos\s+amis|your\s+friends/i.test(t) && /inscription\s*:|t[aâ]ches|qui\s+s['’]est\s+inscrit/i.test(t);
      });
      // Préférer la carte la plus précise contenant "Vos amis"
      containers.sort((a, b) => (a.textContent || '').length - (b.textContent || '').length);
      const card = containers[0];
      if (!card) return [];

      // Stratégie 1 : chaque bloc/ligne contenant "inscription :" ou "tâches" + un pseudo juste avant
      const leaves = Array.from(card.querySelectorAll('div, span, p, strong, b, a')).filter((n) => n.children.length === 0);
      for (let i = 0; i < leaves.length; i++) {
        const txt = (leaves[i].textContent || '').trim();
        if (/\bt[aâ]ches\b|inscription\s*:/i.test(txt) && i > 0) {
          // Remonter jusqu'au premier texte valide qui représente le nom du filleul
          for (let j = i - 1; j >= Math.max(0, i - 3); j--) {
            const c = cleanCand(leaves[j].textContent);
            if (c) {
              found.add(c);
              break;
            }
          }
        }
      }

      // Stratégie 2 : fallback sur texte multilignes de la carte
      if (found.size === 0) {
        const lines = (card.innerText || card.textContent || '').split(/\n+/).map((l) => l.trim()).filter(Boolean);
        for (let i = 0; i < lines.length; i++) {
          if (/\bt[aâ]ches\b|inscription\s*:/i.test(lines[i]) && i > 0) {
            const c = cleanCand(lines[i - 1]);
            if (c) found.add(c);
          }
        }
      }
    } catch (_) {}
    return Array.from(found);
  }

  function syncLocalSponsorFriends() {
    const friends = extractPrSocialFriendsFromDom(document);
    if (friends.length > 0) {
      state.referralSponsorFriends = friends;
      try {
        GM_setValue(KEY_SPONSOR_FRIENDS, JSON.stringify({
          sponsor: SPONSOR_LOCK.sponsor || detectPrSocialCurrentUser() || '',
          friends,
          updatedAt: Date.now(),
        }));
      } catch (_) {}
      render();
    }
    return friends;
  }

  function fetchRemoteTextCrossOrigin(url) {
    return new Promise((resolve) => {
      try {
        if (typeof GM_xmlhttpRequest === 'function') {
          GM_xmlhttpRequest({
            method: 'GET',
            url,
            timeout: 8000,
            onload: (res) => {
              if (res && res.status >= 200 && res.status < 300) resolve(String(res.responseText || ''));
              else resolve(null);
            },
            onerror: () => resolve(null),
            ontimeout: () => resolve(null),
          });
          return;
        }
      } catch (_) {}
      try {
        fetch(url).then((r) => (r && r.ok ? r.text() : null)).then(resolve).catch(() => resolve(null));
      } catch (_) {
        resolve(null);
      }
    });
  }

  function checkUserInRemotePayload(rawText, username) {
    if (!rawText) return { reachable: false, matched: false };
    const cleanU = normalizePrUser(username);
    const digest = __prHashRefUser(SPONSOR_LOCK.sponsor || '', cleanU);
    const trimmed = rawText.trim();
    if (!trimmed) return { reachable: true, matched: false };
    try {
      if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          const list = parsed.map((x) => String(typeof x === 'object' && x ? (x.username || x.handle || x.name || '') : x).trim().replace(/^@+/, '').toLowerCase());
          return { reachable: true, matched: list.includes(cleanU) || list.includes(digest) };
        }
        const names = []
          .concat(Array.isArray(parsed.friends) ? parsed.friends : [])
          .concat(Array.isArray(parsed.referrals) ? parsed.referrals : [])
          .concat(Array.isArray(parsed.allowedUsers) ? parsed.allowedUsers : [])
          .concat(Array.isArray(parsed.users) ? parsed.users : [])
          .map((x) => String(typeof x === 'object' && x ? (x.username || x.handle || x.name || '') : x).trim().replace(/^@+/, '').toLowerCase());
        const hashes = Array.isArray(parsed.allowedHashes) ? parsed.allowedHashes.map((x) => String(x).toLowerCase()) : [];
        if (parsed.active === true || parsed.authorized === true) return { reachable: true, matched: true };
        if (parsed.authorized === false) return { reachable: true, matched: false };
        return { reachable: true, matched: names.includes(cleanU) || hashes.includes(digest) };
      }
    } catch (_) {}
    const tokens = trimmed.split(/[\s,;]+/).map((t) => t.trim().replace(/^@+/, '').toLowerCase()).filter(Boolean);
    return { reachable: true, matched: tokens.includes(cleanU) || tokens.includes(digest) };
  }

  function unlockFromReferralGate(reasonMsg) {
    if (state.referralIntegrityFailed) return;
    const wasBlocked = state.referralBlocked;
    state.referralBlocked = false;
    state.referralChecking = false;
    state.referralReason = reasonMsg || '';
    if (wasBlocked) {
      state.status = 'ACTIF';
      state.phase = 'SEARCH';
      const s = setPhaseCountdown(applyJitter(cfg.delays.searchSec));
      state.badge = 'Tri ' + s + 's';
      state.message = reasonMsg || 'Accès validé — recherche de tâches IG...';
      startBgKeepAlive();
      scheduleTick(120);
    }
    render();
  }

  async function runReferralVerificationProbe(forceFresh, explicitInputUser) {
    if (state.referralIntegrityFailed) {
      state.referralBlocked = true;
      state.status = 'ARRÊTÉ';
      state.phase = 'IDLE';
      state.badge = 'Altéré';
      render();
      return false;
    }
    if (!SPONSOR_LOCK || !SPONSOR_LOCK.enabled) return false;
    const isExplicit = explicitInputUser !== undefined && String(explicitInputUser || '').trim() !== '';
    if (state.referralProbeInFlight && !isExplicit && !forceFresh) return false;
    const myProbeSeq = (state.referralProbeSeq || 0) + 1;
    state.referralProbeSeq = myProbeSeq;
    state.referralProbeInFlight = true;
    state.referralProbeTried = true;
    state.referralChecking = true;
    render();
    try {
      const detectedUser = detectPrSocialCurrentUser();
      if (detectedUser) state.referralCurrentUser = detectedUser;

      const typedRaw = explicitInputUser !== undefined
        ? explicitInputUser
        : (el.referralUserInput ? el.referralUserInput.value : state.referralClaimedUser);
      const claimedUser = normalizePrUser(typedRaw);
      if (claimedUser) {
        state.referralClaimedUser = claimedUser;
        try { GM_setValue(KEY_REFERRAL_CLAIMED_USER, claimedUser); } catch (_) {}
      }

      // Anti-usurpation : si un compte PR.Social connecté est visible, il doit correspondre au pseudo saisi !
      if (claimedUser && detectedUser && claimedUser !== detectedUser) {
        state.referralBlocked = true;
        state.referralChecking = false;
        state.status = 'ARRÊTÉ';
        state.phase = 'IDLE';
        state.badge = 'Refusé';
        state.referralReason =
          'Le pseudo saisi (@' + claimedUser + ') ne correspond pas au compte PR.Social connecté (@' + detectedUser + ').';
        stopBgKeepAlive();
        render();
        return false;
      }

      const candidateUser = claimedUser || detectedUser;

      // 0. Compte parrain lui-même
      if (candidateUser && SPONSOR_LOCK.sponsor && candidateUser === SPONSOR_LOCK.sponsor) {
        syncLocalSponsorFriends();
        unlockFromReferralGate('Compte parrain reconnu (@' + candidateUser + ')');
        return true;
      }

      // 1. Inspecter d'abord le DOM courant (tableau "Vos amis" ou texte "parrainé par @...")
      const localFriends = syncLocalSponsorFriends();
      if (candidateUser && localFriends.includes(candidateUser)) {
        saveReferralCache(candidateUser, SPONSOR_LOCK.sponsor);
        unlockFromReferralGate('Filleul visible sur « Vos amis » (@' + candidateUser + ')');
        return true;
      }
      const domCheck = extractUserOrSponsorFromText(getFastBodyText());
      if (domCheck.sponsorMatch) {
        state.referralApiSponsor = domCheck.sponsorMatch;
        state.referralApiVerified = true;
        saveReferralCache(candidateUser || detectedUser, domCheck.sponsorMatch);
        unlockFromReferralGate('Parrainage confirmé (@' + domCheck.sponsorMatch + ')');
        return true;
      }

      // 2. Vérification en ligne via l'URL live "Vos amis" (si configurée par le parrain)
      if (candidateUser && SPONSOR_LOCK.verifyUrl && /^https?:\/\//i.test(SPONSOR_LOCK.verifyUrl)) {
        const sep = SPONSOR_LOCK.verifyUrl.includes('?') ? '&' : '?';
        const liveUrl = SPONSOR_LOCK.verifyUrl + sep + 'username=' + encodeURIComponent(candidateUser) + '&sponsor=' + encodeURIComponent(SPONSOR_LOCK.sponsor || '');
        const rawRemote = await fetchRemoteTextCrossOrigin(liveUrl);
        if (myProbeSeq !== state.referralProbeSeq) return false;
        const check = checkUserInRemotePayload(rawRemote, candidateUser);
        if (check.reachable) {
          if (check.matched) {
            saveReferralCache(candidateUser, SPONSOR_LOCK.sponsor);
            unlockFromReferralGate('Filleul confirmé en direct (@' + candidateUser + ')');
            return true;
          }
          // Si le serveur distant a répondu et que le profil n'est PAS dedans -> bloquer immédiatement (révocation)
          state.referralBlocked = true;
          state.referralChecking = false;
          state.status = 'ARRÊTÉ';
          state.phase = 'IDLE';
          state.badge = 'Refusé';
          state.referralReason =
            '@' + candidateUser + ' est absent de la liste « Vos amis » de @' + (SPONSOR_LOCK.sponsor || 'parrain') + '.';
          stopBgKeepAlive();
          render();
          return false;
        }
      }

      // 3. Vérifier la liste protégée (hashes SHA-256 salés) — exige que le filleul soit listé (et non usurpé)
      if (candidateUser && isUserInHashedWhitelist(candidateUser)) {
        saveReferralCache(candidateUser, SPONSOR_LOCK.sponsor);
        unlockFromReferralGate('Filleul vérifié (@' + candidateUser + ')');
        return true;
      }

      // 4. Sonder les endpoints PR.Social avec les cookies de session
      const endpoints = [
        '/api/me', '/api/profile', '/api/user', '/api/referrals',
        '/referrals', '/parrainage', '/profile', '/settings',
      ];
      for (const ep of endpoints) {
        try {
          const res = await fetch(ep, { credentials: 'include' });
          if (myProbeSeq !== state.referralProbeSeq) return false;
          if (!res || !res.ok) continue;
          const ct = (res.headers && typeof res.headers.get === 'function' ? res.headers.get('content-type') || '' : '').toLowerCase();
          const body = await res.text();
          if (!body || body.length > 250000) continue;
          const trimmed = body.trim();
          if (ct.includes('application/json') || trimmed.startsWith('{') || trimmed.startsWith('[')) {
            const parsed = JSON.parse(trimmed);
            if (inspectPayloadForSponsor(parsed, ep)) return true;
          } else {
            const txtCheck = extractUserOrSponsorFromText(body);
            if (txtCheck.sponsorMatch) {
              state.referralApiSponsor = txtCheck.sponsorMatch;
              state.referralApiVerified = true;
              saveReferralCache(candidateUser || detectPrSocialCurrentUser(), txtCheck.sponsorMatch);
              unlockFromReferralGate('Parrainage confirmé (@' + txtCheck.sponsorMatch + ')');
              return true;
            }
          }
        } catch (_) {}
      }

      // Re-vérifier après lecture API du pseudo courant (parrain ou liste hashée)
      const uAfter = detectPrSocialCurrentUser();
      if (uAfter) state.referralCurrentUser = uAfter;
      if (claimedUser && uAfter && claimedUser !== uAfter) {
        state.referralReason =
          'Le pseudo saisi (@' + claimedUser + ') ne correspond pas au compte PR.Social connecté (@' + uAfter + ').';
      } else {
        const finalU = claimedUser || uAfter;
        if (finalU && SPONSOR_LOCK.sponsor && finalU === SPONSOR_LOCK.sponsor) {
          unlockFromReferralGate('Compte parrain reconnu (@' + finalU + ')');
          return true;
        }
        if (finalU && isUserInHashedWhitelist(finalU)) {
          saveReferralCache(finalU, SPONSOR_LOCK.sponsor);
          unlockFromReferralGate('Filleul vérifié (@' + finalU + ')');
          return true;
        }
        const sponsorLbl = SPONSOR_LOCK.sponsor ? '@' + SPONSOR_LOCK.sponsor : 'parrain autorisé';
        if (state.referralApiMismatch) {
          state.referralReason = 'Ce compte est rattaché à un autre parrain que ' + sponsorLbl + '.';
        } else if (!finalU) {
          state.referralReason = 'Entrez votre nom de profil PR.Social puis cliquez Vérifier mon compte.';
        } else {
          state.referralReason =
            '@' + finalU + ' introuvable sur « Vos amis » de ' + sponsorLbl + '. Inscrivez-vous avec son lien puis réessayez.';
        }
      }

      state.referralBlocked = true;
      state.referralChecking = false;
      state.status = 'ARRÊTÉ';
      state.phase = 'IDLE';
      state.badge = 'Verrouillé';
      state.message = 'Accès réservé aux filleuls de ' + (SPONSOR_LOCK.sponsor ? '@' + SPONSOR_LOCK.sponsor : 'parrain');
      stopBgKeepAlive();
      render();
      return false;
    } finally {
      if (myProbeSeq === state.referralProbeSeq) {
        state.referralProbeInFlight = false;
        state.referralChecking = false;
        if (forceFresh) render();
      }
    }
  }

  function evaluateReferralGate(forceFresh, explicitInputUser) {
    if (!__prVerifySponsorIntegrity()) {
      state.referralIntegrityFailed = true;
      state.referralBlocked = true;
      state.referralChecking = false;
      state.status = 'ARRÊTÉ';
      state.phase = 'IDLE';
      state.badge = 'Altéré';
      state.referralReason = 'Intégrité altérée — téléchargez la version officielle du parrain.';
      stopBgKeepAlive();
      render();
      return false;
    }
    if (!SPONSOR_LOCK || !SPONSOR_LOCK.enabled) {
      state.referralBlocked = false;
      return true;
    }
    const hasRules =
      Boolean(SPONSOR_LOCK.sponsor) ||
      Boolean(SPONSOR_LOCK.verifyUrl) ||
      (Array.isArray(SPONSOR_LOCK.allowedHashes) && SPONSOR_LOCK.allowedHashes.length > 0) ||
      (Array.isArray(SPONSOR_LOCK.allowedUsers) && SPONSOR_LOCK.allowedUsers.length > 0);
    if (!hasRules) {
      state.referralBlocked = false;
      return true;
    }

    if (!state.referralClaimedUser) {
      try {
        const savedClaim = GM_getValue(KEY_REFERRAL_CLAIMED_USER, '');
        if (savedClaim) state.referralClaimedUser = normalizePrUser(savedClaim);
      } catch (_) {}
    }

    const user = detectPrSocialCurrentUser();
    if (user) state.referralCurrentUser = user;

    const claimed = explicitInputUser !== undefined ? normalizePrUser(explicitInputUser) : state.referralClaimedUser;
    if (claimed) state.referralClaimedUser = claimed;

    // Anti-usurpation immédiate
    if (claimed && user && claimed !== user) {
      state.referralBlocked = true;
      state.referralChecking = false;
      state.status = 'ARRÊTÉ';
      state.phase = 'IDLE';
      state.badge = 'Refusé';
      state.referralReason =
        'Le pseudo saisi (@' + claimed + ') ne correspond pas au compte PR.Social connecté (@' + user + ').';
      stopBgKeepAlive();
      render();
      return false;
    }

    const effectiveUser = claimed || user;

    if (effectiveUser && SPONSOR_LOCK.sponsor && effectiveUser === SPONSOR_LOCK.sponsor) {
      syncLocalSponsorFriends();
      unlockFromReferralGate('Compte parrain (@' + effectiveUser + ')');
      return true;
    }

    // Si une URL live est configurée, on vérifie toujours en direct lors d'un forceFresh
    const hasLiveUrl = Boolean(SPONSOR_LOCK.verifyUrl && /^https?:\/\//i.test(SPONSOR_LOCK.verifyUrl));
    if (!forceFresh && effectiveUser && isUserInHashedWhitelist(effectiveUser) && !hasLiveUrl) {
      unlockFromReferralGate('Filleul vérifié (@' + effectiveUser + ')');
      return true;
    }
    if (state.referralApiVerified && state.referralApiSponsor === SPONSOR_LOCK.sponsor && (!effectiveUser || !state.referralApiUser || state.referralApiUser === effectiveUser)) {
      unlockFromReferralGate('Parrainage vérifié (@' + SPONSOR_LOCK.sponsor + ')');
      return true;
    }
    if (!forceFresh && effectiveUser) {
      const cached = loadReferralCache();
      if (cached && cached.sponsor === SPONSOR_LOCK.sponsor && cached.user === effectiveUser) {
        unlockFromReferralGate('Parrainage vérifié (@' + SPONSOR_LOCK.sponsor + ')');
        return true;
      }
    }

    state.referralBlocked = true;
    state.status = 'ARRÊTÉ';
    state.phase = 'IDLE';
    state.badge = 'Verrouillé';
    stopBgKeepAlive();
    if (forceFresh || !state.referralProbeTried) {
      runReferralVerificationProbe(forceFresh, explicitInputUser);
    }
    render();
    return false;
  }

  function ingestPrSocialJsonPayload(payload, reqUrl) {
    if (!payload || typeof payload !== 'object') return false;
    inspectPayloadForSponsor(payload, reqUrl);
    const urlStr = String(reqUrl || '').toLowerCase();
    const linked = (state.linkedAccountHandle || '').toLowerCase();

    if (/verify|check|complete|confirm|submit/i.test(urlStr)) {
      const flat = JSON.stringify(payload).toLowerCase();
      if (/not_found|abonnement\s+introuvable|failed|not_following|not_liked/i.test(flat) && !/"ok"\s*:\s*true|"success"\s*:\s*true/i.test(flat)) {
        state.serverVerifyOutcome = 'error';
      } else if (/on_review|under_review|in_review|pending_review|waiting_review|verification/i.test(flat)) {
        state.serverVerifyOutcome = 'review';
        if (state.activeMeta) recordVerificationSent(state.activeMeta, 'review', true, true);
      } else if (/"(?:paid|credited|approved|completed)"\s*:\s*true|"status"\s*:\s*"(?:paid|approved|credited)"/i.test(flat)) {
        state.serverVerifyOutcome = 'paid';
      }
    }

    const extracted = [];
    const seen = new Set();
    const visit = (node, depth) => {
      if (!node || typeof node !== 'object' || depth > 5) return;
      if (Array.isArray(node)) {
        for (const el of node.slice(0, 60)) visit(el, depth + 1);
        return;
      }
      const rawStatus = node.status || node.state || node.verification_status || node.review_status || node.payout_status || '';
      const rawTarget =
        node.target_username ||
        node.targetHandle ||
        node.username ||
        node.handle ||
        node.target ||
        node.account ||
        node.url ||
        (node.task && (node.task.target_username || node.task.username || node.task.handle || node.task.target || node.task.url)) ||
        '';
      let cleanHandle = '';
      const mUrl = String(rawTarget).match(/instagram\.com\/([a-z0-9_.]{2,})/i);
      if (mUrl && !/^(p|reel|reels|tv|stories|explore)$/i.test(mUrl[1])) {
        cleanHandle = mUrl[1].toLowerCase();
      } else {
        const mAt = String(rawTarget).match(/@?([a-z0-9_.]{2,})/);
        if (mAt && !/^https?$/i.test(mAt[1])) cleanHandle = mAt[1].toLowerCase();
      }
      if (cleanHandle && (!linked || cleanHandle !== linked) && rawStatus) {
        const mapped = classifyPlatformTaskStatus(String(rawStatus));
        const rawAct = String(node.action || node.type || node.task_type || (node.task && node.task.type) || '');
        const actLabel = /like/i.test(rawAct) ? 'Like' : 'Abo';
        const rowKey = actLabel + ':' + cleanHandle;
        if (mapped && !seen.has(rowKey)) {
          seen.add(rowKey);
          const rew = Number(node.reward || node.amount || node.price || (node.task && node.task.reward) || 0.002);
          const created = String(node.created_at || node.createdAt || node.updated_at || node.time || '');
          extracted.push({
            handle: cleanHandle,
            action: actLabel,
            reward: rew > 0 && rew < 5 ? rew : 0.002,
            status: mapped,
            isRecentToday: !created || isRecentTaskTimeText(created) || created.slice(0, 10) === todayKey,
          });
        }
      }
      for (const k of Object.keys(node)) {
        if (k === 'task' || k === 'tasks' || k === 'items' || k === 'data' || k === 'rows' || k === 'results' || k === 'submissions' || k === 'history') {
          visit(node[k], depth + 1);
        }
      }
    };
    visit(payload, 0);

    if (extracted.length > 0) {
      if (/my[-_]?tasks|history|submissions|worker.*tasks|completed|user[-_]?tasks/i.test(urlStr)) {
        state.discoveredMyTasksApiUrl = reqUrl;
      }
      const changed = applyPlatformTaskSync(extracted, { allowImport: true });
      if (changed) render();
      return true;
    }
    return false;
  }

  function findMyTasksHref() {
    if (state.discoveredMyTasksPageHref) return state.discoveredMyTasksPageHref;
    const links = Array.from(document.querySelectorAll('a[href]')).filter((a) => !a.closest('#prsocial-bot-v4-host'));
    for (const a of links) {
      const href = a.getAttribute('href') || '';
      const txt = (a.innerText || a.textContent || '').replace(/\s+/g, ' ').trim();
      if (/^(mes\s+t[aâ]ches|my\s+tasks|task\s+history|historique)$/i.test(txt)) {
        state.discoveredMyTasksPageHref = href;
        return href;
      }
      if (/\/(?:my-?tasks|tasks\/my|tasks\/history|worker\/tasks|submissions)\b/i.test(href)) {
        state.discoveredMyTasksPageHref = href;
        return href;
      }
    }
    return '';
  }

  async function syncWithMyTasksPage(forceNow, userInitiated) {
    if (state.myTasksSyncInFlight) return false;
    const nowMs = Date.now();
    const minInterval = forceNow ? 2200 : 10000;
    if (nowMs - state.lastMyTasksSyncAt < minInterval) return false;

    const apiUrl = state.discoveredMyTasksApiUrl;
    let pageUrl = findMyTasksHref();
    if (!apiUrl && !pageUrl && !state.missingMyTasksProbeTried) {
      state.missingMyTasksProbeTried = true;
      pageUrl = '/my-tasks';
    }
    if (!apiUrl && !pageUrl) return false;

    state.myTasksSyncInFlight = true;
    state.lastMyTasksSyncAt = nowMs;
    if (el.syncPrBtn) el.syncPrBtn.classList.add('spinning');
    try {
      let updated = false;
      if (apiUrl) {
        const res = await fetch(apiUrl, { credentials: 'include' });
        if (res.ok) {
          const text = await res.text();
          if (text && (text.trim().startsWith('{') || text.trim().startsWith('['))) {
            const parsed = JSON.parse(text);
            updated = ingestPrSocialJsonPayload(parsed, apiUrl) || updated;
          }
        } else if (res.status === 404) {
          state.discoveredMyTasksApiUrl = '';
        }
      }

      if (!updated && pageUrl) {
        const res = await fetch(pageUrl, { credentials: 'include' });
        if (res.ok) {
          const ct = (res.headers && typeof res.headers.get === 'function' ? res.headers.get('content-type') || '' : '').toLowerCase();
          const body = await res.text();
          if (ct.includes('application/json') || body.trim().startsWith('{') || body.trim().startsWith('[')) {
            const parsed = JSON.parse(body);
            updated = ingestPrSocialJsonPayload(parsed, pageUrl) || updated;
          } else if (body && body.length > 80) {
            const entries = extractTaskEntriesFromTextAndScripts(body);
            if (entries.length > 0) {
              updated = applyPlatformTaskSync(entries, { allowImport: true }) || updated;
            }
          }
        } else if (res.status === 404 && pageUrl === '/my-tasks') {
          state.discoveredMyTasksPageHref = '';
        }
      }

      if (updated || userInitiated) {
        if (userInitiated && !updated) {
          state.message = 'Tableau de bord synchronisé avec PR.Social';
        } else if (updated) {
          state.message = 'Statuts PR.Social mis à jour (Mes tâches)';
        }
        render();
      }
      return updated;
    } catch (_) {
      return false;
    } finally {
      state.myTasksSyncInFlight = false;
      if (el.syncPrBtn) el.syncPrBtn.classList.remove('spinning');
    }
  }

  globalThis.__prExtIngestNetPayload = function (reqUrl, txt) {
    try {
      if (!txt || txt.length > 250000) return;
      const trimmed = txt.trim();
      if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
        try { ingestPrSocialJsonPayload(JSON.parse(trimmed), reqUrl); } catch (_) {}
      } else if (/@[a-z0-9_.]{2,}/i.test(trimmed)) {
        const entries = extractTaskEntriesFromTextAndScripts(trimmed);
        if (entries.length > 0) applyPlatformTaskSync(entries, { allowImport: true });
      }
    } catch (_) {}
  };

  globalThis.__prAndroidCommand = function (cmd, patchJson) {
    try {
      if (cmd === 'toggleStart' && el.stopBtn) el.stopBtn.click();
      else if (cmd === 'togglePause' && el.pauseBtn) el.pauseBtn.click();
      else if (cmd === 'sync') syncWithMyTasksPage(true, true);
      else if (cmd === 'updateConfig' && patchJson) {
        const patch = JSON.parse(patchJson);
        Object.assign(cfg, patch);
        GM_setValue(STORAGE_KEY_CFG, JSON.stringify(cfg));
        state._lastRenderSig = '';
        render();
      }
    } catch (_) {}
  };

    // Intercepteur réseau passif sur pr.social pour lire les réponses verify / Mes tâches sans ralentir le site
  try {
    const pageWin = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    if (typeof pageWin.fetch === 'function' && !pageWin.__prSocialFetchHooked) {
      pageWin.__prSocialFetchHooked = true;
      const origFetch = pageWin.fetch;
      pageWin.fetch = function () {
        const reqArg = arguments[0];
        const reqUrl = typeof reqArg === 'string' ? reqArg : (reqArg && reqArg.url) || '';
        const p = origFetch.apply(this, arguments);
        try {
          if (
            reqUrl &&
            !/\.(?:png|jpe?g|webp|svg|woff2?|css|js|ico)(?:\?|$)/i.test(reqUrl) &&
            (/task|verify|check|complete|confirm|submit|history|worker|earned|submission|status|referral|parrain|sponsor|invited|profile|account|settings|\bme\b|auth/i.test(reqUrl) || reqUrl.includes('/api/'))
          ) {
            p.then((res) => {
              try {
                if (!res || !res.ok || typeof res.clone !== 'function') return;
                const ct = (res.headers && res.headers.get('content-type')) || '';
                if (!ct || /json|text\/plain|x-component/i.test(ct)) {
                  res.clone().text().then((txt) => {
                    if (!txt || txt.length > 250000) return;
                    const trimmed = txt.trim();
                    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
                      try { ingestPrSocialJsonPayload(JSON.parse(trimmed), reqUrl); } catch (_) {}
                    } else if (/@[a-z0-9_.]{2,}/i.test(trimmed)) {
                      const entries = extractTaskEntriesFromTextAndScripts(trimmed);
                      if (entries.length > 0) applyPlatformTaskSync(entries, { allowImport: true });
                    }
                  }).catch(() => {});
                }
              } catch (_) {}
            }).catch(() => {});
          }
        } catch (_) {}
        return p;
      };
    }

    if (typeof pageWin.XMLHttpRequest !== 'undefined' && !pageWin.XMLHttpRequest.prototype.__prSocialXhrHooked) {
      pageWin.XMLHttpRequest.prototype.__prSocialXhrHooked = true;
      const origOpen = pageWin.XMLHttpRequest.prototype.open;
      const origSend = pageWin.XMLHttpRequest.prototype.send;
      pageWin.XMLHttpRequest.prototype.open = function (_method, url) {
        this.__prUrl = url ? String(url) : '';
        return origOpen.apply(this, arguments);
      };
      pageWin.XMLHttpRequest.prototype.send = function () {
        const xhr = this;
        const urlStr = xhr.__prUrl || '';
        if (urlStr && /task|verify|check|complete|confirm|submit|history|worker|earned|submission|status|referral|parrain|sponsor|invited|profile|account|settings|\bme\b|auth|\/api\//i.test(urlStr)) {
          xhr.addEventListener('load', () => {
            try {
              const txt = xhr.responseText || '';
              if (!txt || txt.length > 250000) return;
              const trimmed = txt.trim();
              if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
                ingestPrSocialJsonPayload(JSON.parse(trimmed), urlStr);
              }
            } catch (_) {}
          });
        }
        return origSend.apply(this, arguments);
      };
    }
  } catch (_) {}

  function reconcilePlatformPaymentsFromDom(forceNow) {
    const isMyTasksPage = /my-?tasks|mes|history|historique/i.test(location.pathname);
    const now = Date.now();
    if (!forceNow && !isMyTasksPage && now - (state._lastDomReconcileAt || 0) < 3000) {
      return;
    }
    state._lastDomReconcileAt = now;
    const rawTxt = getFastBodyText().replace(/les\s+mieux\s+pay[eé]e?s|highest\s+paid|most\s+paid/gi, '');
    if (!rawTxt || !/on\s+review|en\s+v[eé]rification|\bpaid\b|✓\s*pay|pay[eé]e?|approved|credited|accepted|cr[eé]dit[eé]e?/i.test(rawTxt)) {
      return;
    }
    if (!/@[a-z0-9_.]{2,}/i.test(rawTxt)) return;
    const scope = isMyTasksPage ? (document.querySelector('main') || document) : document;
    const entries = extractTaskEntriesFromRoot(scope, true);
    if (entries.length > 0) {
      applyPlatformTaskSync(entries, { allowImport: isMyTasksPage });
    }
  }

  function reconcilePlatformPayments(officialHead) {
    // Ne pas consommer l'incrément si CONFIRM_CREDIT gère l'enregistrement de la tâche active
    const skipHeaderPromotion = state.phase === 'CONFIRM_CREDIT';
    let headerAdvanced = false;

    if (!skipHeaderPromotion) {
      const prevTasks = state.lastHeaderTasksSeen ?? stats.lastOfficialTasks;
      const prevBal = state.lastHeaderBalSeen ?? stats.lastOfficialBalance;

      if (officialHead.tasks !== null && prevTasks !== null && officialHead.tasks > prevTasks) {
        const deltaTasks = officialHead.tasks - prevTasks;
        promotePendingTasksToPaid(deltaTasks, null);
        headerAdvanced = true;
      } else if (
        officialHead.balance !== null &&
        prevBal !== null &&
        officialHead.balance - prevBal >= 0.0008 &&
        (officialHead.tasks === null || officialHead.tasks === prevTasks)
      ) {
        const deltaBal = officialHead.balance - prevBal;
        const estTasks = Math.max(1, Math.round(deltaBal / 0.002));
        promotePendingTasksToPaid(estTasks, null);
        headerAdvanced = true;
      }

      if (officialHead.tasks !== null) {
        state.lastHeaderTasksSeen = officialHead.tasks;
        stats.lastOfficialTasks = officialHead.tasks;
      }
      if (officialHead.balance !== null) {
        state.lastHeaderBalSeen = officialHead.balance;
        stats.lastOfficialBalance = officialHead.balance;
      }
    }

    reconcilePlatformPaymentsFromDom();

    const hasPending = Array.isArray(stats.verifiedTasks) && stats.verifiedTasks.some((v) => v.status === 'envoyée' || v.status === 'review');
    if (headerAdvanced) {
      syncWithMyTasksPage(true);
    } else if (hasPending && Date.now() - state.lastMyTasksSyncAt >= 10000) {
      syncWithMyTasksPage(false);
    } else if (!hasPending && Date.now() - state.lastMyTasksSyncAt >= 28000) {
      syncWithMyTasksPage(false);
    }
  }

  function beginReportBrokenLinkTask(reasonText) {
    closeSocialTabSafe();
    state.phase = 'REPORT_BROKEN_LINK';
    state.reportBrokenSince = Date.now();
    state.lastBrokenClickAt = 0;
    state.brokenLinkClicked = false;
    state.brokenLinkConfirmClicked = false;
    state.brokenLinkReasonCode = state.socialFailReason || 'ig_restricted';
    state.badge = state.brokenLinkReasonCode === 'ig_restricted' ? 'IG restreint' : 'Lien HS';
    state.message = reasonText || 'Compte IG restreint — signalement « lien ne fonctionne pas »...';
    const brokenBtn = findBrokenLinkButton();
    if (brokenBtn) {
      state.brokenLinkClicked = true;
      state.lastBrokenClickAt = Date.now();
      humanClick(brokenBtn);
      const confirmBtn = findBrokenLinkConfirmButton();
      if (confirmBtn) {
        state.brokenLinkConfirmClicked = true;
        humanClick(confirmBtn);
      }
    } else {
      const banner = findInProgressBanner();
      if (banner && banner.continueButton) {
        state.lastBrokenClickAt = Date.now();
        humanClick(banner.continueButton);
      }
    }
  }

  function beginCancelPrSocialTask(reasonText) {
    closeSocialTabSafe();
    state.phase = 'CANCELLING';
    state.cancellingSince = Date.now();
    state.lastCancelClickAt = 0;
    state.badge = 'Annulation';
    state.message = reasonText || 'Clôture tâche PR.Social...';
    const banner = findInProgressBanner();
    const cancelBtn = findCancelTaskButton();
    if (cancelBtn) {
      state.lastCancelClickAt = Date.now();
      humanClick(cancelBtn);
    } else if (banner && banner.continueButton) {
      humanClick(banner.continueButton);
    }
  }

  function pauseCommittedTask(badgeText, msgText, resumePhase) {
    closeSocialTabSafe();
    state.status = 'PAUSE';
    if (resumePhase) state.phase = resumePhase;
    state.badge = badgeText || 'Action requise';
    state.message = msgText || 'Tâche conservée — vérifiez puis cliquez Reprendre';
    render();
  }

  function enterRecoverActivePhase(banner, officialHead, reasonMsg) {
    closeSocialTabSafe();
    const saved = loadCommittedTask();
    const bannerHandle = banner && banner.handle ? banner.handle.toLowerCase() : '';
    const fallbackHandle = bannerHandle || (saved && saved.handle ? String(saved.handle).toLowerCase() : '');
    const sameMeta =
      state.activeMeta &&
      fallbackHandle &&
      state.activeMeta.handle &&
      state.activeMeta.handle.toLowerCase() === fallbackHandle;

    if (!sameMeta) {
      const existingTaskId =
        (saved && (!fallbackHandle || saved.handle === fallbackHandle) && saved.taskId) ||
        (fallbackHandle ? '@' + fallbackHandle : 'resumed') + '-' + Date.now();
      state.activeCard = null;
      state.activeMeta = {
        taskId: existingTaskId,
        handle: fallbackHandle,
        handleKey: ((banner && banner.action) || (saved && saved.action) || 'Abo') + ':' + (fallbackHandle ? '@' + fallbackHandle : 'resumed'),
        platform: 'IG',
        action: (banner && banner.action) || (saved && saved.action) || 'Abo',
        reward: (saved && saved.reward) || 0.002,
        placesLeft: null,
        line: stats.currentLine || 1,
      };
      state.activeTaskLock = existingTaskId;
      state.taskStartedAt = Date.now();
      state.confirmBalanceBefore = officialHead ? officialHead.balance : null;
      state.confirmTasksBefore = officialHead ? officialHead.tasks : null;
    }

    state.taskCommitted = true;
    state.startClickedAt = state.startClickedAt || Date.now();
    state.startConfirmed = true;
    state.igRetryCount = 1;
    state.confirmExtendedCount = 0;
    state.creditGraceUntil = 0;
    state.emptySearchStreak = 0;
    state.pendingReloadAt = 0;
    state.preselectedCandidate = null;
    state.recoverStartedAt = Date.now();
    state.recoverLastClickAt = 0;
    state.recoverClickCount = 0;
    state.recoveredFromToast = Boolean(hasAnotherTaskInProgressToast());
    state.ignoringStaleInProgressToastUntil = Date.now() + 6000;
    state.phase = 'RECOVER_ACTIVE';

    if (banner && banner.continueButton) {
      state.recoverLastClickAt = Date.now();
      state.recoverClickCount = 1;
      humanClick(banner.continueButton);
    } else if (window.scrollY > 40) {
      try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (_) {}
    }

    state.badge = 'Récupération';
    state.message = reasonMsg || 'Tâche oubliée détectée — ouverture via Continuer...';
  }

  function adoptInProgressBannerTask(banner, officialHead) {
    enterRecoverActivePhase(banner, officialHead);
  }

  // --- Boucle principale strictement séquentielle (1 tâche à la fois, zéro saut / zéro abandon) ---
  function tick() {
    if (state.isTicking) return;
    state.isTicking = true;
    invalidateFastTextCache();
    refreshRealTabHidden();

    let nextInterval = 240;
    try {
      if (
        state.referralIntegrityFailed ||
        !__prVerifySponsorIntegrity() ||
        (SPONSOR_LOCK && SPONSOR_LOCK.enabled && state.referralBlocked)
      ) {
        if (!__prVerifySponsorIntegrity()) {
          state.referralIntegrityFailed = true;
          state.referralBlocked = true;
          state.status = 'ARRÊTÉ';
          state.phase = 'IDLE';
          state.badge = 'Altéré';
          state.referralReason = 'Intégrité altérée — téléchargez la version officielle du parrain.';
        }
        stopBgKeepAlive();
        render();
        nextInterval = 900;
        return;
      }

      if (!state.linkedAccountHandle) {
        state.linkedAccountHandle = detectLinkedAccountHandle();
      }

      const officialHead = readOfficialTodayStats();
      if (officialHead.balance !== null) {
        stats.todayEarnings = officialHead.balance;
      }
      if (officialHead.tasks !== null) {
        stats.todayTasksCount = officialHead.tasks;
      }
      reconcilePlatformPayments(officialHead);

      if (state.status !== 'ACTIF') {
        stopBgKeepAlive();
        render();
        nextInterval = 600;
        return;
      }
      startBgKeepAlive();

      if (!isTasksRoute()) {
        state.badge = 'En attente';
        state.message = 'Ouvrez pr.social/tasks pour démarrer';
        render();
        nextInterval = 700;
        return;
      }

      if (stats.follows + stats.likes >= cfg.maxDailyTasks) {
        state.status = 'PAUSE';
        state.badge = 'Limite';
        state.message = 'Objectif quotidien atteint (' + cfg.maxDailyTasks + ' tâches)';
        render();
        nextInterval = 800;
        return;
      }

      if (state.phase === 'RECOVER_ACTIVE') {
        const tasksUp =
          state.confirmTasksBefore !== null &&
          officialHead.tasks !== null &&
          officialHead.tasks > state.confirmTasksBefore;
        const balanceUp =
          state.confirmBalanceBefore !== null &&
          officialHead.balance !== null &&
          officialHead.balance > state.confirmBalanceBefore;
        if (tasksUp || balanceUp) {
          finalizeConfirmedTask(true, state.confirmBalanceBefore, officialHead.balance);
          render();
          nextInterval = 200;
          return;
        }

        const nowMs = Date.now();
        const banner = findInProgressBanner();
        const toastBlocking = hasAnotherTaskInProgressToast();
        const unstarted = hasUnstartedHint();
        const startBtnPresent = Boolean(findStartButton());
        const verifyInfo = findVerifyButtonState();
        const verifyBtn = verifyInfo.button;
        const revealedLink = findRevealedProfileLink();
        const cancelBtn = findCancelTaskButton();
        const hasActiveTaskControls = Boolean(verifyBtn || verifyInfo.pendingDisabled || revealedLink || cancelBtn);

        const panelLoadedActive =
          !unstarted &&
          !startBtnPresent &&
          hasActiveTaskControls;

        if (!panelLoadedActive) {
          if (
            !banner &&
            !toastBlocking &&
            !hasActiveTaskControls &&
            nowMs - Math.max(state.recoverStartedAt, state.recoverLastClickAt) > 3200
          ) {
            clearCommittedTask();
            resetActiveTaskState();
            state.phase = 'SEARCH';
            setPhaseCountdown(0.4);
            state.badge = 'Reprise OK';
            state.message = 'Aucune tâche bloquée restante — suite de la file...';
            render();
            nextInterval = 200;
            return;
          }

          if (!banner || !banner.continueButton) {
            if (window.scrollY > 40) {
              try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (_) {}
            }
            const mainScroller = document.querySelector('main');
            if (mainScroller && mainScroller.scrollTop > 40) {
              try { mainScroller.scrollTop = 0; } catch (_) {}
            }
          }

          const freshBanner = findInProgressBanner();
          if (freshBanner && freshBanner.continueButton && nowMs - state.recoverLastClickAt > 900) {
            state.recoverLastClickAt = nowMs;
            state.recoverClickCount += 1;
            humanClick(freshBanner.continueButton);
            state.badge = 'Récup ' + state.recoverClickCount;
            state.message = 'Tâche en cours détectée — clic sur Continuer (' + state.recoverClickCount + ')...';
            render();
            nextInterval = 260;
            return;
          }

          if (nowMs - state.recoverStartedAt > 12000) {
            const lastReload = Number(GM_getValue(STORAGE_KEY_LAST_RELOAD, 0)) || 0;
            if (nowMs - lastReload > 16000) {
              GM_setValue(STORAGE_KEY_LAST_RELOAD, nowMs);
              saveStats();
              state.badge = 'Rechargement';
              state.message = 'Actualisation pour débloquer la bannière Continuer...';
              render();
              location.reload();
              nextInterval = 1500;
              return;
            }
            pauseCommittedTask(
              'Continuer requis',
              'Cliquez sur Continuer en haut puis sur Reprendre pour finaliser la tâche',
              'RECOVER_ACTIVE'
            );
            return;
          }

          state.badge = 'Récupération';
          state.message = toastBlocking
            ? 'Obstacle détecté — ouverture de la tâche oubliée...'
            : 'Chargement du panneau de la tâche en cours...';
          render();
          nextInterval = 240;
          return;
        }

        // Le panneau de la tâche oubliée est maintenant ouvert à droite !
        const detail = readDetailPanelSnapshot();
        const saved = loadCommittedTask();
        const activeBanner = findInProgressBanner();
        const effectiveHandle =
          detail.detectedHandle ||
          (activeBanner && activeBanner.handle) ||
          (state.activeMeta && state.activeMeta.handle) ||
          (saved && saved.handle) ||
          '';
        const effectiveAction =
          detail.detectedAction ||
          (activeBanner && activeBanner.action) ||
          (state.activeMeta && state.activeMeta.action) ||
          (saved && saved.action) ||
          'Abo';
        const effectiveReward =
          detail.detectedReward ||
          (saved && saved.reward) ||
          (state.activeMeta && state.activeMeta.reward) ||
          0.002;

        if (!state.activeMeta) {
          const tid = (effectiveHandle ? '@' + effectiveHandle : 'recovered') + '-' + Date.now();
          state.activeMeta = {
            taskId: tid,
            handle: effectiveHandle,
            handleKey: effectiveAction + ':' + (effectiveHandle ? '@' + effectiveHandle : 'recovered'),
            platform: 'IG',
            action: effectiveAction,
            reward: effectiveReward,
            placesLeft: detail.placesLeft,
            line: stats.currentLine || 1,
          };
          state.activeTaskLock = tid;
        } else {
          if (effectiveHandle) state.activeMeta.handle = effectiveHandle;
          state.activeMeta.action = effectiveAction;
          state.activeMeta.reward = effectiveReward;
          state.activeMeta.handleKey = effectiveAction + ':' + (effectiveHandle ? '@' + effectiveHandle : 'recovered');
        }

        saveCommittedTask({
          taskId: state.activeMeta.taskId,
          handle: effectiveHandle,
          action: effectiveAction,
          reward: effectiveReward,
          igConfirmedAt: saved && saved.handle === effectiveHandle ? saved.igConfirmedAt || 0 : 0,
        });

        const recentlyConfirmedIg =
          (effectiveHandle &&
            state.lastConfirmedIgHandle === effectiveHandle &&
            nowMs - state.lastConfirmedIgAt < 150000) ||
          Boolean(
            saved &&
              (!effectiveHandle || saved.handle === effectiveHandle) &&
              saved.igConfirmedAt &&
              nowMs - saved.igConfirmedAt < 180000
          );

        if (recentlyConfirmedIg) {
          state.socialDoneReceived = true;
          state.socialExecuted = true;
          state.phase = 'VERIFY';
          state.verifyProbeAttempts = 0;
          setPhaseCountdown(0.5);
          state.badge = 'Vérif récup';
          state.message = 'Tâche @' + (effectiveHandle || 'IG') + ' récupérée — envoi en vérification...';
        } else {
          GM_setValue(KEY_ACTION_DONE, null);
          GM_setValue(KEY_IG_HEARTBEAT, null);
          state.socialDoneReceived = false;
          state.socialExecuted = null;
          state.socialClicked = false;
          state.socialFailReason = '';
          state.socialTabOpened = false;
          state.silentAttempted = false;
          state.profileLinkClicked = false;
          state.igLastHeartbeatAt = 0;
          state.igRetryCount = cfg.backgroundKeepAlive === false ? 1 : 0;
          state.socialTabRef = null;
          state.waitSocialStartedAt = Date.now();
          state.phase = 'WAIT_SOCIAL';
          const initialWaitSec = Math.max(14, Number(cfg.delays.slowNetMaxWaitSec) || 18) + 3;
          setPhaseCountdown(initialWaitSec);
          state.badge = 'Récup IG';
          state.message = 'Tâche oubliée @' + (effectiveHandle || 'IG') + ' récupérée — exécution IG...';
        }
        render();
        nextInterval = 180;
        return;
      }

      if (state.phase === 'REPORT_BROKEN_LINK') {
        const banner = detectActivePrSocialTask();
        const cancelBtn = findCancelTaskButton();
        const brokenBtn = findBrokenLinkButton();
        const confirmBtn = findBrokenLinkConfirmButton();
        const elapsed = Date.now() - state.reportBrokenSince;

        if (state.brokenLinkClicked && confirmBtn && !state.brokenLinkConfirmClicked) {
          state.brokenLinkConfirmClicked = true;
          state.lastBrokenClickAt = Date.now();
          humanClick(confirmBtn);
          render();
          nextInterval = 260;
          return;
        }

        if (state.brokenLinkClicked && !banner && !cancelBtn && !brokenBtn && !confirmBtn && elapsed > 600) {
          finalizeConfirmedTask('broken_link', state.confirmBalanceBefore, officialHead.balance);
          render();
          nextInterval = 220;
          return;
        }

        if (elapsed > 7000) {
          if (!state.brokenLinkClicked && (banner || cancelBtn)) {
            beginCancelPrSocialTask('Lien IG restreint — clôture sur PR.Social...');
          } else {
            finalizeConfirmedTask('broken_link', state.confirmBalanceBefore, officialHead.balance);
          }
          render();
          nextInterval = 220;
          return;
        }

        if (!state.brokenLinkClicked && brokenBtn) {
          state.brokenLinkClicked = true;
          state.lastBrokenClickAt = Date.now();
          humanClick(brokenBtn);
          const nextConfirm = findBrokenLinkConfirmButton();
          if (nextConfirm) {
            state.brokenLinkConfirmClicked = true;
            humanClick(nextConfirm);
          }
        } else if (!state.brokenLinkClicked && banner && banner.continueButton && Date.now() - state.lastBrokenClickAt > 1200) {
          state.lastBrokenClickAt = Date.now();
          humanClick(banner.continueButton);
        } else if (state.brokenLinkClicked && confirmBtn && Date.now() - state.lastBrokenClickAt > 1200) {
          state.brokenLinkConfirmClicked = true;
          state.lastBrokenClickAt = Date.now();
          humanClick(confirmBtn);
        }
        render();
        nextInterval = 240;
        return;
      }

      if (state.phase === 'CANCELLING') {
        const banner = detectActivePrSocialTask();
        const cancelBtn = findCancelTaskButton();
        const stillSameBanner =
          banner && (!state.activeMeta || !state.activeMeta.handle || !banner.handle || banner.handle === state.activeMeta.handle.toLowerCase());

        if ((!stillSameBanner && !cancelBtn) || Date.now() - state.cancellingSince > 6500) {
          finalizeConfirmedTask(false, state.confirmBalanceBefore, officialHead.balance);
          render();
          nextInterval = 240;
          return;
        }

        if (cancelBtn && Date.now() - state.lastCancelClickAt > 1300) {
          state.lastCancelClickAt = Date.now();
          humanClick(cancelBtn);
        } else if (banner && banner.continueButton && Date.now() - state.lastCancelClickAt > 1300) {
          state.lastCancelClickAt = Date.now();
          humanClick(banner.continueButton);
        }
        render();
        nextInterval = 250;
        return;
      }

      if (state.phase === 'REFRESH_WAIT') {
        const activeBanner = detectActivePrSocialTask();
        if (activeBanner || hasAnotherTaskInProgressToast()) {
          state.pendingReloadAt = 0;
          state.emptySearchStreak = 0;
          enterRecoverActivePhase(activeBanner, officialHead);
          render();
          nextInterval = 220;
          return;
        }
        const quickFound = findNextTask();
        if (quickFound && quickFound.card) {
          state.pendingReloadAt = 0;
          state.emptySearchStreak = 0;
          state.phase = 'SEARCH';
          state.phaseEndsAt = Date.now();
          render();
          nextInterval = 60;
          return;
        }
        const remMs = state.pendingReloadAt - Date.now();
        if (remMs <= 0) {
          GM_setValue(STORAGE_KEY_LAST_RELOAD, Date.now());
          saveStats();
          if (hasUserActivationNow() && state.softRefreshCount < 4) {
            state.softRefreshCount += 1;
            state.pendingReloadAt = 0;
            state.emptySearchStreak = 0;
            const igBtn = findInstagramPlatformButton();
            const tasksLink = document.querySelector('a[href="/tasks"], a[href*="/tasks"]');
            if (igBtn) {
              humanClick(igBtn);
            } else if (tasksLink && !tasksLink.closest('#prsocial-bot-v4-host')) {
              humanClick(tasksLink);
            }
            syncWithMyTasksPage(false);
            state.phase = 'SEARCH';
            setPhaseCountdown(1.4);
            state.badge = 'Actualis. ' + state.softRefreshCount + '/4';
            state.message = 'Rafraîchissement doux de la file IG...';
            render();
            nextInterval = 320;
            return;
          }
          state.softRefreshCount = 0;
          location.reload();
          nextInterval = 1500;
          return;
        }
        const remS = Math.max(1, Math.ceil(remMs / 1000));
        state.countdown = remS;
        state.badge = 'Actualisation ' + remS + 's';
        state.message = 'Plus de tâche dispo — actualisation dans ' + remS + 's...';
        render();
        nextInterval = 250;
        return;
      }

      if ((state.phase === 'OPEN' || state.phase === 'WAIT_SOCIAL') && isFreshAllPlacesTaken()) {
        if (isCurrentTaskInProgressOnPrSocial()) {
          beginCancelPrSocialTask('Places épuisées sur PR.Social — clôture...');
        } else {
          skipUnavailableTask('Places épuisées — tâche ignorée', 0.45);
        }
        render();
        nextInterval = 200;
        return;
      }

      if (state.phase === 'CONFIRM_CREDIT') {
        const balanceAfter = officialHead.balance;
        const tasksAfter = officialHead.tasks;
        if (balanceAfter !== null) stats.todayEarnings = balanceAfter;

        const tasksUp =
          state.confirmTasksBefore !== null &&
          tasksAfter !== null &&
          tasksAfter > state.confirmTasksBefore;
        const balanceUp =
          state.confirmBalanceBefore !== null &&
          balanceAfter !== null &&
          balanceAfter > state.confirmBalanceBefore;
        const verifySuccessText = isPrSocialVerifySuccess();

        if (tasksUp || balanceUp || verifySuccessText || state.serverVerifyOutcome === 'paid') {
          const extraTasks =
            tasksUp && state.confirmTasksBefore !== null && tasksAfter !== null
              ? Math.max(0, tasksAfter - state.confirmTasksBefore - 1)
              : 0;
          state.lastConfirmedIgHandle = '';
          finalizeConfirmedTask(true, state.confirmBalanceBefore, balanceAfter);
          if (extraTasks > 0) {
            promotePendingTasksToPaid(extraTasks, null);
            syncWithMyTasksPage(true);
          }
          if (tasksAfter !== null) {
            state.lastHeaderTasksSeen = tasksAfter;
            stats.lastOfficialTasks = tasksAfter;
          }
          if (balanceAfter !== null) {
            state.lastHeaderBalSeen = balanceAfter;
            stats.lastOfficialBalance = balanceAfter;
          }
          render();
          nextInterval = 200;
          return;
        }

        const nowMs = Date.now();
        if (state.verifyRetryPendingUntil > 0) {
          if (nowMs >= state.verifyRetryPendingUntil) {
            state.verifyRetryPendingUntil = 0;
            const verifyRetryBtn = findVerifyButtonState().button;
            if (verifyRetryBtn) {
              state.verifyErrorIgnoreUntil = nowMs + 3500;
              state.verifySentAt = nowMs;
              state.lastVerifyRejectedByError = false;
              state.serverVerifyOutcome = '';
              state.verifyButtonClicked = true;
              state.wasEverVerifiedSubmitted = true;
              humanClick(verifyRetryBtn);
              if (state.activeMeta) recordVerificationSent(state.activeMeta, 'envoyée', true, true);
              state.phaseEndsAt = Math.max(state.phaseEndsAt, nowMs + 12000);
              state.badge = 'Vérif relancée';
              state.message = 'Nouvelle vérification envoyée à PR.Social...';
              render();
              nextInterval = 220;
              return;
            }
          } else {
            state.badge = 'Attente IG';
            state.message = 'Propagation IG en cours avant nouvelle vérif...';
            render();
            nextInterval = 200;
            return;
          }
        }

        if (isFreshAllPlacesTaken()) {
          if (state.wasEverVerifiedSubmitted && !state.lastVerifyRejectedByError && !isCurrentTaskInProgressOnPrSocial()) {
            finalizeConfirmedTask('review', state.confirmBalanceBefore, balanceAfter);
          } else if (isCurrentTaskInProgressOnPrSocial()) {
            beginCancelPrSocialTask('Places épuisées — clôture sur PR.Social...');
          } else {
            finalizeConfirmedTask(false, state.confirmBalanceBefore, balanceAfter);
          }
          render();
          nextInterval = 200;
          return;
        }

        // GARANTIE ZERO ABANDON : Si PR.Social refuse la vérification ("not found"), on NE LACHE PAS la tâche !
        // On relance Instagram puis on renvoie la vérification !
        if (nowMs >= state.verifyErrorIgnoreUntil && (isPrSocialVerifyError() || state.serverVerifyOutcome === 'error')) {
          state.lastVerifyRejectedByError = true;
          if (state.verifyRetryCount < 1 && findVerifyButtonState().button) {
            state.verifyRetryCount += 1;
            state.verifyRetryPendingUntil = nowMs + 1500;
            state.badge = 'Nouvelle vérif';
            state.message = 'Propagation IG — nouvel essai vérif dans 1.5s...';
            render();
            nextInterval = 220;
            return;
          }

          if (cfg.strictNoDrop !== false && state.verifyRecoveryCycles < 3 && state.activeMeta) {
            state.verifyRecoveryCycles += 1;
            state.verifyRetryCount = 0;
            state.verifyButtonClicked = false;
            state.serverVerifyOutcome = '';
            state.socialDoneReceived = false;
            state.socialExecuted = null;
            state.socialTabOpened = false;
            state.silentAttempted = false;
            state.profileLinkClicked = false;
            state.igLastHeartbeatAt = 0;
            state.igRetryCount = 1; // Force onglet actif au premier plan pour garantir le clic
            state.waitSocialStartedAt = nowMs;
            GM_setValue(KEY_ACTION_DONE, null);
            GM_setValue(KEY_IG_HEARTBEAT, null);
            state.phase = 'WAIT_SOCIAL';
            setPhaseCountdown(Math.max(12, Number(cfg.delays.slowNetMaxWaitSec) || 18) + 3);
            state.badge = 'Récup ' + state.verifyRecoveryCycles + '/3';
            state.message = 'Vérif refusée — relance IG obligatoire (' + state.verifyRecoveryCycles + '/3)...';

            const targetUrl =
              state.activeMeta.lastTargetUrl ||
              (state.activeMeta.action === 'Abo' && state.activeMeta.handle
                ? 'https://www.instagram.com/' + state.activeMeta.handle + '/'
                : '');
            const revealed = findRevealedProfileLink();
            if (revealed) {
              const rHref = revealed.href || revealed.getAttribute('href') || '';
              if (rHref && /^https?:/i.test(rHref)) {
                triggerInstagramExecution(rHref, true);
              } else {
                humanClick(revealed);
              }
            } else if (targetUrl) {
              triggerInstagramExecution(targetUrl, true);
            }
            render();
            nextInterval = 220;
            return;
          }

          if (cfg.strictNoDrop !== false) {
            pauseCommittedTask(
              'Vérif requise',
              'Vérif refusée pour @' + (state.activeMeta ? state.activeMeta.handle : '?') + ' — complétez sur IG puis Reprendre',
              'VERIFY'
            );
            return;
          }

          if (isCurrentTaskInProgressOnPrSocial()) {
            beginCancelPrSocialTask('Validation refusée — clôture sur PR.Social...');
          } else {
            finalizeConfirmedTask(false, state.confirmBalanceBefore, balanceAfter);
          }
          render();
          nextInterval = 200;
          return;
        }

        const verifyElapsedMs = nowMs - (state.verifySentAt || state.taskStartedAt || nowMs);
        const reviewNoticeText = isPrSocialVerifyReview() || state.serverVerifyOutcome === 'review';
        const stillInProgressNow = isCurrentTaskInProgressOnPrSocial();
        const cleanSubmittedToReview =
          (state.verifyButtonClicked || state.wasEverVerifiedSubmitted) &&
          !state.lastVerifyRejectedByError &&
          verifyElapsedMs >= 3200 &&
          nowMs >= state.verifyErrorIgnoreUntil &&
          !stillInProgressNow &&
          !findVerifyButtonState().button;

        if (reviewNoticeText || cleanSubmittedToReview) {
          if (verifyElapsedMs < 2000) {
            state.badge = 'En vérif';
            state.message = 'Confirmation PR.Social en cours...';
            render();
            nextInterval = 220;
            return;
          }
          state.lastConfirmedIgHandle = '';
          finalizeConfirmedTask('review', state.confirmBalanceBefore, balanceAfter);
          render();
          nextInterval = 200;
          return;
        }

        if (nowMs >= state.phaseEndsAt) {
          if (stillInProgressNow) {
            if (state.confirmExtendedCount < 2) {
              const verifyAgain = findVerifyButtonState();
              if (verifyAgain.button) {
                state.verifyErrorIgnoreUntil = nowMs + 3500;
                state.verifySentAt = nowMs;
                state.lastVerifyRejectedByError = false;
                state.verifyButtonClicked = true;
                state.wasEverVerifiedSubmitted = true;
                humanClick(verifyAgain.button);
              }
              state.confirmExtendedCount += 1;
              state.phaseEndsAt = nowMs + 8000;
              state.badge = 'Attente ' + state.confirmExtendedCount + '/2';
              state.message = 'Tâche toujours ouverte — nouvelle confirmation PR.Social...';
              render();
              nextInterval = 250;
              return;
            }

            if (cfg.strictNoDrop !== false) {
              pauseCommittedTask(
                'Tâche verrouillée',
                'Tâche toujours en cours — vérifiez manuellement puis cliquez Reprendre',
                'VERIFY'
              );
              return;
            }

            beginCancelPrSocialTask('Délai dépassé — clôture...');
            render();
            nextInterval = 250;
            return;
          }

          if (!state.creditGraceUntil) {
            state.creditGraceUntil = nowMs + 1200;
            state.badge = 'Vérif finale';
            state.message = 'Synchronisation compteur Today PR.Social...';
            render();
            nextInterval = 220;
            return;
          }

          if (nowMs >= state.creditGraceUntil) {
            finalizeConfirmedTask(
              state.verifyButtonClicked || state.wasEverVerifiedSubmitted ? 'review' : false,
              state.confirmBalanceBefore,
              balanceAfter
            );
            render();
            nextInterval = 200;
            return;
          }
          render();
          nextInterval = 220;
          return;
        }

        state.countdown = Math.max(1, Math.ceil((state.phaseEndsAt - nowMs) / 1000));
        state.badge = 'Vérif ' + state.countdown + 's';
        state.message = 'Envoi en vérification PR.Social (' + state.countdown + 's)...';
        render();
        nextInterval = 220;
        return;
      }

      if (state.phase === 'WAIT_SOCIAL') {
        if (Date.now() > state.ignoringStaleInProgressToastUntil && hasAnotherTaskInProgressToast()) {
          const activeBanner = detectActivePrSocialTask();
          enterRecoverActivePhase(activeBanner, officialHead);
          render();
          nextInterval = 220;
          return;
        }

        const tasksUp =
          state.confirmTasksBefore !== null &&
          officialHead.tasks !== null &&
          officialHead.tasks > state.confirmTasksBefore;
        const balanceUp =
          state.confirmBalanceBefore !== null &&
          officialHead.balance !== null &&
          officialHead.balance > state.confirmBalanceBefore;
        if (tasksUp || balanceUp) {
          finalizeConfirmedTask(true, state.confirmBalanceBefore, officialHead.balance);
          render();
          nextInterval = 200;
          return;
        }

        const waitElapsedMs = Date.now() - state.waitSocialStartedAt;
        if (!state.socialDoneReceived && Date.now() - (state.lastBgPingAt || 0) >= 240) {
          state.lastBgPingAt = Date.now();
          try { GM_setValue(KEY_BG_PING, state.lastBgPingAt); } catch (_) {}
        }
        if (
          state.startConfirmed &&
          !state.socialDoneReceived &&
          !state.silentAttempted &&
          !state.socialTabOpened &&
          !state.profileLinkClicked &&
          !state.igLastHeartbeatAt &&
          waitElapsedMs > 180
        ) {
          const revealed = findRevealedProfileLink();
          const forceActive = state.igRetryCount >= 1;
          if (revealed) {
            state.profileLinkClicked = true;
            const resolvedHref = revealed.href || revealed.getAttribute('href') || '';
            if (
              revealed.tagName === 'A' &&
              resolvedHref &&
              /^https?:/i.test(resolvedHref) &&
              !/pr\.social\/(?:tasks|login|settings)/i.test(resolvedHref)
            ) {
              revealed.addEventListener('click', (ev) => ev.preventDefault(), { once: true });
              humanClick(revealed);
              triggerInstagramExecution(resolvedHref, forceActive);
            } else {
              humanClick(revealed);
            }
          } else if (
            waitElapsedMs > 2000 &&
            state.activeMeta &&
            state.activeMeta.action === 'Abo' &&
            state.activeMeta.handle &&
            !findStartButton() &&
            !hasUnstartedHint() &&
            !hasAnotherTaskInProgressToast()
          ) {
            triggerInstagramExecution('https://www.instagram.com/' + state.activeMeta.handle + '/', forceActive);
          }
        }

        if (
          waitElapsedMs > 2000 &&
          !state.socialDoneReceived &&
          !state.silentAttempted &&
          !state.socialTabOpened &&
          !state.igLastHeartbeatAt &&
          findStartButton() &&
          !detectActivePrSocialTask()
        ) {
          state.startConfirmed = false;
          state.startClickedAt = 0;
          state.taskCommitted = false;
          state.phase = 'OPEN';
          setPhaseCountdown(0.25);
          state.badge = 'Relance Start';
          state.message = 'Start non pris en compte — nouvelle tentative...';
          render();
          nextInterval = 180;
          return;
        }

        if (
          !state.socialDoneReceived &&
          state.socialTabOpened &&
          state.socialTabRef &&
          state.socialTabRef.closed &&
          waitElapsedMs > 2500
        ) {
          state.phaseEndsAt = Math.min(state.phaseEndsAt, Date.now() + 900);
        }
      }

      const remainingMs = state.phaseEndsAt - Date.now();
      if (remainingMs > 0) {
        state.countdown = Math.max(1, Math.ceil(remainingMs / 1000));
        if (state.phase === 'COOLDOWN') {
          const elapsedPauseMs = state.cooldownStartedAt > 0 ? Date.now() - state.cooldownStartedAt : 0;
          if (state.phaseTotal >= 4 && elapsedPauseMs >= 3000) {
            const earlyBanner = detectActivePrSocialTask();
            if (earlyBanner) {
              adoptInProgressBannerTask(earlyBanner, officialHead);
              render();
              nextInterval = 200;
              return;
            }
            if (!hasAnotherTaskInProgressToast()) {
              if (
                !state.preselectedCandidate ||
                !state.preselectedCandidate.card ||
                !state.preselectedCandidate.card.isConnected
              ) {
                const preFound = findNextTask();
                if (preFound && preFound.card) {
                  state.preselectedCandidate = {
                    card: preFound.card,
                    meta: preFound.meta,
                    preclicked: true,
                  };
                  humanClick(preFound.card);
                }
              }
              if (state.preselectedCandidate && state.preselectedCandidate.meta) {
                state.badge = 'Pré-ciblage ' + state.countdown + 's';
                state.message =
                  'Pré-ciblée ($' +
                  state.preselectedCandidate.meta.reward.toFixed(4) +
                  ') — saisie à 5s (' +
                  state.countdown +
                  's)...';
              } else {
                state.badge = 'Pré-scan ' + state.countdown + 's';
                state.message = 'Pause 5s : recherche tâche mieux payée (' + state.countdown + 's)...';
              }
            } else {
              state.badge = 'Pause ' + state.countdown + 's';
            }
          } else {
            state.badge = 'Pause ' + state.countdown + 's';
          }
        } else if (state.phase === 'SEARCH') {
          state.badge = 'Tri ' + state.countdown + 's';
          if (!state.message || state.message.startsWith('Recherche')) {
            state.message = 'Recherche prochaine tâche dans ' + state.countdown + 's';
          }
        } else if (state.phase === 'OPEN' && state.activeMeta) {
          state.badge = 'Ouverture';
          state.message = state.startClickedAt
            ? 'Confirmation démarrage @' + (state.activeMeta.handle || '...') + '...'
            : 'Sélection ' + state.activeMeta.action + ' IG (@' + (state.activeMeta.handle || '...') + ')';
        } else if (state.phase === 'WAIT_SOCIAL' && state.activeMeta) {
          const elapsedS = Math.max(1, Math.floor((Date.now() - state.waitSocialStartedAt) / 1000));
          state.badge = 'IG ' + elapsedS + 's';
          if (state.igHeartbeatStage === 'BUTTON_CLICKED') {
            state.message = state.activeMeta.action + ' cliqué sur IG — confirmation...';
          } else if (state.igHeartbeatStage === 'WAITING_BUTTON' || state.igHeartbeatStage === 'LOADING_DOM' || state.igHeartbeatStage === 'PAGE_OPENED') {
            state.message = 'IG ouvert — attente chargement (' + elapsedS + 's)...';
          } else {
            state.message = 'Ouverture IG (' + elapsedS + 's)...';
          }
        } else if (state.phase === 'VERIFY' && state.activeMeta) {
          state.badge = 'Vérif';
          state.message = 'Envoi en vérification ' + state.activeMeta.action + ' sur PR.Social...';
        }
        render();
        nextInterval = Math.min(200, Math.max(45, remainingMs));
        return;
      }

      if (state.phase === 'COOLDOWN') {
        const activeBanner = detectActivePrSocialTask();
        if (activeBanner || hasAnotherTaskInProgressToast()) {
          enterRecoverActivePhase(activeBanner, officialHead);
        } else if (
          state.preselectedCandidate &&
          state.preselectedCandidate.card &&
          state.preselectedCandidate.card.isConnected &&
          !state.processedKeys.has(state.preselectedCandidate.meta.handleKey) &&
          getTaskKeyCooldownRemainingSec(state.preselectedCandidate.meta.handleKey) <= 0
        ) {
          const pre = state.preselectedCandidate;
          resetActiveTaskState();
          state.taskStartedAt = Date.now();
          state.staleAllPlacesText = getAllPlacesToastSignature();
          state.activeCard = pre.card;
          state.activeMeta = pre.meta;
          state.activeTaskLock = pre.meta.taskId;
          state.confirmBalanceBefore = officialHead.balance;
          state.confirmTasksBefore = officialHead.tasks;
          state.phase = 'OPEN';
          state.phaseEndsAt = Date.now();
          state.countdown = 1;
          state.badge = 'Saisie 5s';
          state.message = 'Saisie immédiate ($' + pre.meta.reward.toFixed(4) + ') — lancement Start...';
          nextInterval = 40;
        } else {
          state.preselectedCandidate = null;
          state.phase = 'SEARCH';
          state.phaseEndsAt = Date.now();
          state.badge = 'Tri immédiat';
          state.message = 'Recherche immédiate tâche mieux payée...';
          nextInterval = 40;
        }
      } else if (state.phase === 'SEARCH') {
        const activeBanner = detectActivePrSocialTask();
        if (activeBanner || hasAnotherTaskInProgressToast()) {
          enterRecoverActivePhase(activeBanner, officialHead);
          render();
          nextInterval = 220;
          return;
        }

        const found = findNextTask();
        if (!found || !found.card) {
          const seenCount = found ? found.seen : 0;
          const igSeenCount = found ? (found.igCount || 0) : 0;
          const skippedLow = found ? found.skippedLowPlaces : 0;
          const waitingRetry = found ? found.waitingRetryCount : 0;
          const retrySec = found ? found.soonestRetrySec : 0;

          if ((seenCount === 0 || (igSeenCount === 0 && !isInstagramListActive())) && Date.now() - state.lastPlatformSwitchAt > 3500) {
            const igBtn = findInstagramPlatformButton();
            if (igBtn) {
              state.lastPlatformSwitchAt = Date.now();
              state.emptySearchStreak = 0;
              humanClick(igBtn);
              setPhaseCountdown(1.1);
              state.badge = 'Onglet IG';
              state.message = 'Ouverture automatique de la file Instagram...';
              render();
              nextInterval = 260;
              return;
            }
          }

          if (waitingRetry > 0) {
            state.emptySearchStreak = 0;
          } else {
            scrollTaskListSmart();
            if (cfg.autoRefreshOnEmpty !== false) {
              state.emptySearchStreak += 1;
              const emptyNotice = hasNoTasksMessageOnPage();
              if (
                ((emptyNotice && state.emptySearchStreak >= 2) || state.emptySearchStreak >= 10) &&
                !detectActivePrSocialTask() &&
                !hasAnotherTaskInProgressToast()
              ) {
                const lastReload = Number(GM_getValue(STORAGE_KEY_LAST_RELOAD, 0)) || 0;
                const minWaitMs = Math.max(6, Number(cfg.delays.emptyRefreshSec) || 8) * 1000;
                const sinceReload = Date.now() - lastReload;
                if (sinceReload >= minWaitMs) {
                  state.phase = 'REFRESH_WAIT';
                  state.pendingReloadAt = Date.now() + 2500;
                  setPhaseCountdown(2.5);
                  state.badge = 'Actualisation 3s';
                  state.message = 'Plus de tâche dispo — actualisation dans 3s...';
                  render();
                  nextInterval = 250;
                  return;
                }
                const remReloadSec = Math.max(1, Math.ceil((minWaitMs - sinceReload) / 1000));
                setPhaseCountdown(Math.min(1.0, remReloadSec));
                state.badge = 'File vide ' + remReloadSec + 's';
                state.message = 'Plus de tâche dispo — actualisation dans ' + remReloadSec + 's...';
                render();
                nextInterval = 260;
                return;
              }
            }
          }

          const s = setPhaseCountdown(applyJitter(cfg.delays.searchSec));
          state.badge = waitingRetry > 0 ? 'Reprise ' + retrySec + 's' : 'Tri ' + s + 's';
          const minPlaces = Math.max(1, Number(cfg.minPlacesLeft) || 1);
          state.message =
            waitingRetry > 0
              ? waitingRetry + ' tâche(s) en attente de reprise (' + retrySec + 's)...'
              : skippedLow > 0
                ? skippedLow + ' tâches évitées (<' + minPlaces + ' places) — scan...'
                : seenCount > 0
                  ? seenCount + ' lignes analysées, recherche Follow/Like...'
                  : 'Aucune tâche dispo — analyse de la file...';
          render();
          nextInterval = 240;
          return;
        }

        resetActiveTaskState();
        state.softRefreshCount = 0;
        state.taskStartedAt = Date.now();
        state.staleAllPlacesText = getAllPlacesToastSignature();
        humanClick(found.card);
        state.activeCard = found.card;
        state.activeMeta = found.meta;
        state.activeTaskLock = found.meta.taskId;
        state.confirmBalanceBefore = officialHead.balance;
        state.confirmTasksBefore = officialHead.tasks;
        state.phase = 'OPEN';
        setPhaseCountdown(applyJitter(cfg.delays.openSec));
        state.badge = 'Ouverture';
        state.message = 'Sélection ' + found.meta.action + ' IG (' + (found.meta.placesLeft ?? '?') + ' pl.)';
      } else if (state.phase === 'OPEN') {
        if (hasAnotherTaskInProgressToast()) {
          const activeBanner = detectActivePrSocialTask();
          enterRecoverActivePhase(activeBanner, officialHead);
          render();
          return;
        }

        if (state.startClickedAt > 0) {
          const b = detectActivePrSocialTask();
          const targetH = state.activeMeta && state.activeMeta.handle ? state.activeMeta.handle.toLowerCase() : '';
          if (b && targetH && b.handle && b.handle !== targetH) {
            enterRecoverActivePhase(b, officialHead);
            render();
            return;
          }

          const bannerAck = Boolean(b && (!targetH || !b.handle || b.handle === targetH));
          const linkAck = Boolean(findRevealedProfileLink());
          const interceptedAck = Boolean(state.silentAttempted || state.socialTabOpened);
          const verifyReadyAck = Boolean(findVerifyButtonState().button);
          const cancelAck = Boolean(findCancelTaskButton());
          const uiAck = !findStartButton() && !hasUnstartedHint() && Date.now() - state.startClickedAt > 650;

          if (bannerAck || linkAck || interceptedAck || verifyReadyAck || cancelAck || uiAck) {
            state.taskCommitted = true;
            state.startConfirmed = true;
            if (state.activeMeta) {
              saveCommittedTask({
                taskId: state.activeMeta.taskId,
                handle: state.activeMeta.handle || '',
                action: state.activeMeta.action || 'Abo',
                reward: state.activeMeta.reward || 0.002,
                igConfirmedAt: 0,
              });
            }
            const initialWaitSec = Math.max(12, Number(cfg.delays.slowNetMaxWaitSec) || 18) + (isRealTabHidden() ? 8.5 : 2.5);
            setPhaseCountdown(initialWaitSec);
            state.phase = 'WAIT_SOCIAL';
            state.badge = 'IG arrière-plan';
            state.message = 'Ouverture IG en arrière-plan...';
            render();
            return;
          }

          const elapsedStartMs = Date.now() - state.startClickedAt;
          if (elapsedStartMs < 5800) {
            const retryStartInfo = findStartButtonState();
            const retryDetail = readDetailPanelSnapshot();
            if (
              retryStartInfo.button &&
              state.startRetryCount < 1 &&
              elapsedStartMs >= 2600 &&
              isSameSelectionGuardValid(retryDetail, retryStartInfo)
            ) {
              state.startRetryCount += 1;
              state.startClickedAt = Date.now();
              humanClick(retryStartInfo.button);
              setPhaseCountdown(0.3);
              state.badge = 'Relance Start';
              state.message = 'Nouvelle tentative Start PR.Social...';
              render();
              return;
            }
            setPhaseCountdown(0.24);
            render();
            nextInterval = 220;
            return;
          }

          const lateBanner = detectActivePrSocialTask();
          if (lateBanner || hasAnotherTaskInProgressToast()) {
            enterRecoverActivePhase(lateBanner, officialHead);
            render();
            return;
          }

          skipUnavailableTask('Démarrage non confirmé — reprise dans 4s', 0.45, false, 4);
          render();
          return;
        }

        const existingBanner = detectActivePrSocialTask();
        if (existingBanner) {
          enterRecoverActivePhase(existingBanner, officialHead);
          render();
          return;
        }

        if (isFreshAllPlacesTaken()) {
          skipUnavailableTask('Places épuisées — reportée 45s', 0.45, false, 45);
          render();
          return;
        }

        const detail = readDetailPanelSnapshot();
        if (detail.isManualOrComment) {
          const targetH = state.activeMeta && state.activeMeta.handle ? state.activeMeta.handle.toLowerCase() : '';
          const confirmedSameTask = Boolean(targetH && detail.detectedHandle && detail.detectedHandle === targetH);
          // Avoid falsely blacklisting a valid Follow/Like row while a previously opened "Commentaire" panel is still selected
          if (!confirmedSameTask && state.openProbeAttempts < 6) {
            state.openProbeAttempts += 1;
            if (state.openProbeAttempts === 1 || state.openProbeAttempts === 4) {
              if (state.activeCard && state.activeCard.isConnected) {
                if (state.openProbeAttempts === 4) clickTaskRowAlternate(state.activeCard);
                else humanClick(state.activeCard);
              }
            }
            setPhaseCountdown(0.26);
            state.badge = 'Sélection';
            state.message = 'Bascule hors Commentaire vers @' + (state.activeMeta.handle || '...') + '...';
            render();
            nextInterval = 240;
            return;
          }
          skipUnavailableTask('Commentaire ou capture évité', 0.45, confirmedSameTask, confirmedSameTask ? 0 : 8);
          render();
          return;
        }

        if (
          state.activeMeta &&
          state.activeMeta.handle &&
          detail.detectedHandle &&
          detail.detectedHandle !== state.activeMeta.handle.toLowerCase()
        ) {
          state.openProbeAttempts += 1;
          if ((state.openProbeAttempts === 2 || state.openProbeAttempts === 4) && state.activeCard && state.activeCard.isConnected) {
            if (state.openProbeAttempts === 4) clickTaskRowAlternate(state.activeCard);
            else humanClick(state.activeCard);
          }
          if (state.openProbeAttempts <= 6) {
            setPhaseCountdown(0.24);
            state.badge = 'Sélection';
            state.message = 'Synchronisation panneau @' + state.activeMeta.handle + '...';
            render();
            nextInterval = 220;
            return;
          }
          skipUnavailableTask('Panneau désynchronisé — reprise dans 5s', 0.5, false, 5);
          render();
          return;
        }

        if (state.activeMeta && detail.detectedAction && detail.detectedAction !== state.activeMeta.action) {
          state.activeMeta.action = detail.detectedAction;
          if (!isTaskAllowed(state.activeMeta)) {
            skipUnavailableTask('Type filtré (' + detail.detectedAction + ') — ignorée', 0.45, true);
            render();
            return;
          }
        }

        const minPlaces = Math.max(1, Number(cfg.minPlacesLeft) || 1);
        if (detail.placesLeft !== null && detail.placesLeft < minPlaces) {
          skipUnavailableTask('Évitée (' + detail.placesLeft + ' pl. < ' + minPlaces + ')', 0.45, false, 45);
          render();
          return;
        }

        const startInfo = findStartButtonState();
        const startBtn = startInfo.button;
        if (!startBtn) {
          const siteCooldownSec = getPrSocialCooldownRemainingSec();
          if (siteCooldownSec > 0 || startInfo.pendingCooldown) {
            state.openProbeAttempts += 1;
            if (state.openProbeAttempts <= 34) {
              const waitChunk = siteCooldownSec > 0 ? Math.min(1.0, siteCooldownSec) : 0.28;
              setPhaseCountdown(waitChunk);
              state.badge = 'Pause PR';
              state.message = 'Attente délai PR.Social 5s avant Start...';
              render();
              nextInterval = 260;
              return;
            }
          }
          state.openProbeAttempts += 1;
          if (state.openProbeAttempts <= 12) {
            setPhaseCountdown(0.25);
            render();
            nextInterval = 240;
            return;
          }
          skipUnavailableTask('Bouton Start différé — reprise dans 6s', 0.5, false, 6);
          render();
          return;
        }

        // Critical guard: never click "Commencer · $0.0057" when active task is e.g. "$0.0019"!
        if (!isSameSelectionGuardValid(detail, startInfo)) {
          state.openProbeAttempts += 1;
          if (state.openProbeAttempts <= 6) {
            if ((state.openProbeAttempts === 1 || state.openProbeAttempts === 3 || state.openProbeAttempts === 5) && state.activeCard && state.activeCard.isConnected) {
              if (state.openProbeAttempts >= 3) clickTaskRowAlternate(state.activeCard);
              else humanClick(state.activeCard);
            }
            setPhaseCountdown(0.28);
            state.badge = 'Sélection';
            state.message =
              'Attente sélection @' +
              (state.activeMeta.handle || '...') +
              ' ($' +
              (state.activeMeta.reward || 0).toFixed(4) +
              ')...';
            render();
            nextInterval = 240;
            return;
          }
          skipUnavailableTask('Bouton Commencer d’une autre tâche détecté — nouvelle sélection', 0.45, false, 5);
          render();
          return;
        }

        GM_setValue(KEY_ACTION_DONE, null);
        GM_setValue(KEY_IG_HEARTBEAT, null);
        if (cfg.autoExecuteSocialTab) {
          GM_setValue(
            KEY_PENDING_ACTION,
            JSON.stringify({
              taskId: state.activeMeta.taskId,
              platform: 'IG',
              action: state.activeMeta.action,
              handle: state.activeMeta.handle,
              expectedAccount: (state.linkedAccountHandle || detectLinkedAccountHandle() || '').toLowerCase(),
              ts: Date.now(),
            })
          );
        }

        state.confirmBalanceBefore = officialHead.balance;
        state.confirmTasksBefore = officialHead.tasks;
        state.waitSocialStartedAt = Date.now();
        state.startClickedAt = Date.now();
        state.startConfirmed = false;
        state.taskCommitted = true;
        saveCommittedTask({
          taskId: state.activeMeta.taskId,
          handle: state.activeMeta.handle || '',
          action: state.activeMeta.action || 'Abo',
          reward: state.activeMeta.reward || 0.002,
          igConfirmedAt: 0,
        });
        state.socialTabOpened = false;
        state.silentAttempted = false;
        state.socialTabRef = null;
        humanClick(startBtn);

        setPhaseCountdown(0.22);
        state.badge = 'Démarrage';
        state.message = 'Confirmation Start PR.Social...';
      } else if (state.phase === 'WAIT_SOCIAL') {
        if (!state.socialDoneReceived || state.socialExecuted === false) {
          if (
            state.socialFailReason &&
            handleFatalIgReason(state.socialFailReason)
          ) {
            return;
          }

          const maxIgRetries = cfg.strictNoDrop !== false ? 2 : 1;
          const canRetryIg =
            !isBrokenIgReason(state.socialFailReason) &&
            state.igRetryCount < maxIgRetries &&
            state.activeMeta;

          if (canRetryIg) {
            closeSocialTabSafe();
            state.igRetryCount += 1;
            state.socialDoneReceived = false;
            state.socialExecuted = null;
            state.socialClicked = false;
            state.socialFailReason = '';
            state.socialTabOpened = false;
            state.silentAttempted = false;
            state.profileLinkClicked = false;
            state.igLastHeartbeatAt = 0;
            state.igHeartbeatStage = '';
            state.waitSocialStartedAt = Date.now();
            GM_setValue(KEY_ACTION_DONE, null);
            GM_setValue(KEY_IG_HEARTBEAT, null);
            if (cfg.autoExecuteSocialTab) {
              GM_setValue(
                KEY_PENDING_ACTION,
                JSON.stringify({
                  taskId: state.activeMeta.taskId,
                  platform: 'IG',
                  action: state.activeMeta.action,
                  handle: state.activeMeta.handle,
                  expectedAccount: (state.linkedAccountHandle || detectLinkedAccountHandle() || '').toLowerCase(),
                  ts: Date.now(),
                })
              );
            }
            const retryWait = Math.max(12, Number(cfg.delays.slowNetMaxWaitSec) || 18) + (isRealTabHidden() ? 8 : 3);
            setPhaseCountdown(retryWait);
            state.badge = 'Relance ' + state.igRetryCount + '/' + maxIgRetries;
            state.message = 'Relance IG au premier plan (' + state.igRetryCount + '/' + maxIgRetries + ')...';

            const targetUrl =
              state.activeMeta.lastTargetUrl ||
              (state.activeMeta.action === 'Abo' && state.activeMeta.handle
                ? 'https://www.instagram.com/' + state.activeMeta.handle + '/'
                : '');
            const revealed = findRevealedProfileLink();
            if (revealed) {
              const rHref = revealed.href || revealed.getAttribute('href') || '';
              if (rHref && /^https?:/i.test(rHref)) {
                triggerInstagramExecution(rHref, true);
              } else {
                humanClick(revealed);
              }
            } else if (targetUrl) {
              triggerInstagramExecution(targetUrl, true);
            }
            render();
            return;
          }

          if (!state.socialDoneReceived) {
            state.socialFailReason = 'ig_timeout';
          }

          // Compte IG restreint ou lien cassé : signaler « Lien ne fonctionne pas » sur PR.Social et passer à la suivante
          if (isBrokenIgReason(state.socialFailReason)) {
            const labelReason = state.socialFailReason === 'ig_restricted'
              ? 'Compte IG restreint (@' + (state.activeMeta ? state.activeMeta.handle : '?') + ') — signalement « lien ne fonctionne pas »...'
              : 'Page IG indisponible (@' + (state.activeMeta ? state.activeMeta.handle : '?') + ') — signalement « lien ne fonctionne pas »...';
            if (findBrokenLinkButton() || isCurrentTaskInProgressOnPrSocial()) {
              beginReportBrokenLinkTask(labelReason);
            } else {
              finalizeConfirmedTask('broken_link', state.confirmBalanceBefore, officialHead.balance);
            }
            render();
            return;
          }

          // GARANTIE ZERO ABANDON : Ne jamais annuler une tâche engagée sur PR.Social !
          if (cfg.strictNoDrop !== false && state.taskCommitted) {
            state.phase = 'VERIFY';
            state.verifyProbeAttempts = 0;
            setPhaseCountdown(0.6);
            state.badge = 'Vérif forcée';
            state.message = 'Zéro abandon : tentative envoi en vérification sur PR.Social...';
            render();
            return;
          }

          if (isCurrentTaskInProgressOnPrSocial()) {
            beginCancelPrSocialTask('Action IG échouée — clôture sur PR.Social...');
          } else {
            finalizeConfirmedTask(false, state.confirmBalanceBefore, officialHead.balance);
          }
          render();
          return;
        }

        if (state.activeMeta && state.activeMeta.handle) {
          state.lastConfirmedIgHandle = state.activeMeta.handle.toLowerCase();
          state.lastConfirmedIgAt = Date.now();
        }
        if (state.activeMeta) {
          saveCommittedTask({
            taskId: state.activeMeta.taskId,
            handle: state.activeMeta.handle || '',
            action: state.activeMeta.action || 'Abo',
            reward: state.activeMeta.reward || 0.002,
            igConfirmedAt: Date.now(),
          });
        }
        state.phase = 'VERIFY';
        state.verifyProbeAttempts = 0;
        setPhaseCountdown(applyJitter(Math.max(0.8, Number(cfg.delays.verifySec) || 1.0)));
        state.badge = 'Vérif';
        state.message = 'Action IG confirmée — envoi en vérification PR.Social...';
      } else if (state.phase === 'VERIFY') {
        if (Date.now() > state.ignoringStaleInProgressToastUntil && hasAnotherTaskInProgressToast()) {
          const activeBanner = detectActivePrSocialTask();
          enterRecoverActivePhase(activeBanner, officialHead);
          render();
          return;
        }

        if (isFreshAllPlacesTaken()) {
          if (isCurrentTaskInProgressOnPrSocial()) {
            beginCancelPrSocialTask('Places épuisées — clôture sur PR.Social...');
          } else {
            skipUnavailableTask('Places épuisées — reportée 45s', 0.45, false, 45);
          }
          render();
          return;
        }

        const tasksUp =
          state.confirmTasksBefore !== null &&
          officialHead.tasks !== null &&
          officialHead.tasks > state.confirmTasksBefore;
        const balanceUp =
          state.confirmBalanceBefore !== null &&
          officialHead.balance !== null &&
          officialHead.balance > state.confirmBalanceBefore;

        if (tasksUp || balanceUp) {
          state.lastConfirmedIgHandle = '';
          finalizeConfirmedTask(true, state.confirmBalanceBefore, officialHead.balance);
          render();
          return;
        }

        const verifyInfo = findVerifyButtonState();
        if (verifyInfo.button) {
          state.verifyButtonClicked = true;
          state.wasEverVerifiedSubmitted = true;
          state.lastVerifyRejectedByError = false;
          state.serverVerifyOutcome = '';
          state.verifySentAt = Date.now();
          state.confirmExtendedCount = 0;
          state.creditGraceUntil = 0;
          humanClick(verifyInfo.button);
          countTaskOnDashboard(state.activeMeta, true);
          recordVerificationSent(state.activeMeta, 'envoyée', true, true);
          state.phase = 'CONFIRM_CREDIT';
          const confirmWait = Math.max(16, Number(cfg.delays.confirmMaxWaitSec) || 18);
          setPhaseCountdown(confirmWait);
          state.badge = 'Vérif ' + Math.ceil(confirmWait) + 's';
          state.message = 'En vérification (+$' + Number(state.activeMeta.reward || 0).toFixed(4) + ') — attente réponse...';
        } else {
          state.verifyProbeAttempts += 1;
          if (state.verifyProbeAttempts === 8) {
            const b = findInProgressBanner();
            if (b && b.continueButton) humanClick(b.continueButton);
            else if (state.activeCard && state.activeCard.isConnected) humanClick(state.activeCard);
          }
          const maxProbes = verifyInfo.pendingDisabled ? 120 : 56;
          if (state.verifyProbeAttempts <= maxProbes) {
            setPhaseCountdown(0.25);
            state.badge = 'Vérif';
            state.message = verifyInfo.pendingDisabled
              ? 'Compte à rebours PR.Social avant vérification...'
              : 'Attente bouton Confirm/Verify...';
          } else if (cfg.strictNoDrop !== false && isCurrentTaskInProgressOnPrSocial()) {
            pauseCommittedTask(
              'Vérif manuelle',
              'Bouton Verify introuvable — ouvrez la tâche puis cliquez Reprendre',
              'VERIFY'
            );
            return;
          } else if (isCurrentTaskInProgressOnPrSocial()) {
            beginCancelPrSocialTask('Bouton Confirm bloqué — clôture sur PR.Social...');
          } else {
            finalizeConfirmedTask(
              state.wasEverVerifiedSubmitted || state.verifyButtonClicked ? 'review' : false,
              state.confirmBalanceBefore,
              officialHead.balance
            );
          }
        }
      }

      render();
    } catch (err) {
      try { console.warn('[PR.Social Assistant] tick error:', err); } catch (_) {}
      nextInterval = 400;
    } finally {
      state.isTicking = false;
      scheduleTick(nextInterval);
    }
  }

  function attachDomWatcher() {
    try {
      const mainRoot = document.querySelector('main') || document.body;
      if (mainRoot) {
        const domWatcher = new MutationObserver(() => {
          if (state.status !== 'ACTIF' || state.mutationPending) return;
          if (
            state.phase === 'RECOVER_ACTIVE' ||
            state.phase === 'OPEN' ||
            state.phase === 'VERIFY' ||
            state.phase === 'CONFIRM_CREDIT' ||
            state.phase === 'REPORT_BROKEN_LINK' ||
            state.phase === 'CANCELLING'
          ) {
            state.mutationPending = true;
            bgTimer.setTimeout(() => {
              state.mutationPending = false;
              if (state.status === 'ACTIF' && !state.isTicking) scheduleTick(30);
            }, 80);
          }
        });
        domWatcher.observe(mainRoot, { childList: true, subtree: true });
      }
    } catch (_) {}
  }
  if (document.body) {
    attachDomWatcher();
  } else {
    document.addEventListener('DOMContentLoaded', attachDomWatcher, { once: true });
  }

  const unlockBgOnUserGesture = () => {
    userGestureSeen = true;
    if (bgAudioCtx && bgAudioCtx.state === 'running') return;
    if (state.status === 'ACTIF' && cfg.backgroundKeepAlive !== false) {
      startBgKeepAlive();
    }
  };
  document.addEventListener('pointerdown', unlockBgOnUserGesture, { passive: true, capture: true });
  document.addEventListener('mousedown', unlockBgOnUserGesture, { passive: true, capture: true });
  document.addEventListener('click', unlockBgOnUserGesture, { passive: true, capture: true });
  document.addEventListener('keydown', unlockBgOnUserGesture, { passive: true, capture: true });
  if (host) {
    host.addEventListener('pointerdown', unlockBgOnUserGesture, { passive: true, capture: true });
  }

  if (el.referralRetryBtn) {
    el.referralRetryBtn.addEventListener('click', () => {
      const typed = el.referralUserInput ? el.referralUserInput.value : '';
      evaluateReferralGate(true, typed);
    });
  }
  if (el.referralUserInput) {
    el.referralUserInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        evaluateReferralGate(true, el.referralUserInput.value);
      }
    });
  }
  if (el.copyFriendsBtn) {
    el.copyFriendsBtn.addEventListener('click', () => {
      const list = syncLocalSponsorFriends();
      const txt = list.join('\n');
      if (txt && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(() => {});
      }
      state.message = list.length + ' filleul(s) copiés depuis « Vos amis »';
      render();
    });
  }

  render();
  syncLocalSponsorFriends();
  if (state.referralIntegrityFailed) {
    evaluateReferralGate(true);
  } else if (SPONSOR_LOCK && SPONSOR_LOCK.enabled) {
    evaluateReferralGate(true);
    bgTimer.setTimeout(() => {
      syncLocalSponsorFriends();
      if (state.referralBlocked && !state.referralCurrentUser) {
        const hydratedUser = detectPrSocialCurrentUser();
        evaluateReferralGate(Boolean(hydratedUser));
      }
    }, 450);
  }
  bgTimer.setTimeout(() => {
    syncLocalSponsorFriends();
    if (SPONSOR_LOCK && SPONSOR_LOCK.enabled && state.referralBlocked) {
      evaluateReferralGate(false);
      return;
    }
    reconcilePlatformPaymentsFromDom(true);
    syncWithMyTasksPage(false);
  }, 1500);
  document.addEventListener('visibilitychange', () => {
    refreshRealTabHidden();
    bgTimer.flushDue();
    if (state.status === 'ACTIF' && !state.referralBlocked) {
      if (cfg.backgroundKeepAlive !== false) startBgKeepAlive();
      scheduleTick(isRealTabHidden() ? 50 : 30);
    }
  }, { __prBotInternal: true });
  if (state.status === 'ACTIF' && !state.referralBlocked && cfg.backgroundKeepAlive !== false) {
    startBgKeepAlive();
  }
  if (!state.referralBlocked) {
    scheduleTick(140);
  }
  }

  if (document.body) {
    initPrSocialApp();
  } else {
    document.addEventListener('DOMContentLoaded', initPrSocialApp, { once: true });
  }
})();

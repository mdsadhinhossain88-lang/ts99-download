/* TS99 data layer (classic script, sets window.TS99).
 * Virtual coins only. Same API for local mode (localStorage) and Firebase mode (Auth + Firestore).
 *
 * Notes for callers:
 * - Every call returns a Promise. watch/onChange calls also return an unsubscribe function:
 *   `const off = TS99.user.watch(cb); off();` and `const off = await TS99.user.watch(cb)` both work.
 * - user.watch / user.takeGrants belong to the signed-in user and are cancelled on logout.
 *   Call them after auth.onChange reports a user.
 * - A new user doc has state:null and balance:startCoins. Always trust doc.balance.
 * - takeGrants is live and keeps one subscriber. When cb runs, the coins are ALREADY added to the
 *   stored doc.balance / doc.state.balance; add each amount once to the running app state and save.
 *   Call it only after the app has adopted the cloud state.
 * - publicId ("TS" + 6 digits) comes from the account's uid, so nobody can choose one. It is on the
 *   user.watch doc and the admin docs; auth users carry it too, '' until it is known on this device.
 * - "deposit" means coins the admin adds by hand with kind "deposit". No money is involved anywhere.
 * - Never render name/email/note/banReason with innerHTML; use textContent.
 */
(function () {
  'use strict';

  var CFG = window.TS99_CONFIG || { firebase: null };
  var FB = CFG.firebase || null;
  var PREFIX = CFG.prefix || 'ts99_db_';           // tests override this
  var SDK_BASE = CFG.sdkBase || 'https://www.gstatic.com/firebasejs/10.12.2/';
  // Reserved name (RFC 2606): nobody can own it, so nobody can receive the admin's reset e-mail.
  var ADMIN_DOMAIN = '@ts99.invalid';
  // The SDK runs only when its bytes are the ones we tested (subresource integrity).
  var SDK_HASH = CFG.sdkBase ? {} : {
    app: 'sha384-AQ3POAMqIhwS81FrUH95ekxqBZHeP5tG2JfEL3+7GuTtfRLWnrRh32UxwzM+//A9',
    auth: 'sha384-TnlRYaR4JYz/lpaGuaiU61PjNberSA4vjLjtF+oRC/IkohkJqnWxw5EmDSOt1vA1',
    firestore: 'sha384-qn4Jh88HhJA8dplNQyGjOh9OGI4izVhrfj/qIFgaKcdgOE06pXqIKGlsCILZcLAC'
  };
  var MAX_BALANCE = 1e10;                          // same cap as firestore.rules
  var MAX_GRANT = 1e9;
  var MAX_STATE = 60000;                           // same cap as firestore.rules; characters of state JSON
  var MAX_GAME_HTML = 900000;                      // Firestore document limit is 1 MiB

  var MAX_BANNER = 600000, MAX_BANNERS = 12;       // characters of data URL; pictures at once
  var MAX_FILE = 4 * 1024 * 1024;                  // bytes of a replacement game
  var PART = 300000;                               // characters per part: at most 900 KB as UTF-8

  var DEFAULT_CONFIG = {
    disabledGames: [], featuredGames: [], announcement: null, maintenance: false,
    maintenanceText: '', minVersion: '', startCoins: 50000, customGames: [],
    rewards: { welcome: 10, depositPct: 100, fridayPct: 100 }, rtp: {}, downloadUrl: 'https://mdsadhinhossain88-lang.github.io/ts99-download/',
    referral: { enabled: true, reward: 5000, minRounds: 10, minHours: 0, auto: true, fraud: true, limit: 50, linkBase: '' },
    vip: { enabled: true, price: 50, days: 30, bkash: '', nagad: '', rocket: '' }, labels: {}
  };
  // Old referral code, made from the uid. New codes are the publicId; old ones keep working.
  function refCode(uid) { return 'TS' + String(uid).slice(0, 8).toUpperCase(); }
  function cleanCode(c) { c = String(c || '').trim().toUpperCase(); return /^TS[A-Z0-9]{3,10}$/.test(c) ? c : ''; }
  function isPublicId(c) { return /^TS[0-9]{6}$/.test(c); }
  function deviceId() {
    var id = localStorage.getItem('ts99_did');
    if (!/^[0-9a-f]{16}$/.test(id || '')) { id = randomHex(8); localStorage.setItem('ts99_did', id); }
    return id;
  }
  function cleanReferral(r) {
    r = r || {};
    var d = DEFAULT_CONFIG.referral;
    function int(k, max) {
      var n = Number(r[k] === undefined ? d[k] : r[k]);
      if (!Number.isInteger(n) || n < 0 || n > max) throw err('bad-input', 'referral ' + k + ' must be 0..' + max);
      return n;
    }
    var base = str(r.linkBase, 200).trim();
    if (base && !/^https:\/\/[^\s?#]+$/.test(base)) throw err('bad-input', 'link must start with https://');
    return { enabled: r.enabled !== false, reward: int('reward', 10000000), minRounds: int('minRounds', 100000),
      minHours: int('minHours', 8760), auto: r.auto !== false, fraud: r.fraud !== false, limit: int('limit', 100000), linkBase: base };
  }
  function cleanRewards(r) {
    r = r || {};
    var d = DEFAULT_CONFIG.rewards;
    function int(k, max) {
      var n = Number(r[k] === undefined ? d[k] : r[k]);
      if (!Number.isInteger(n) || n < 0 || n > max) throw err('bad-input', 'rewards ' + k + ' must be 0..' + max);
      return n;
    }
    return { welcome: int('welcome', 1000000), depositPct: int('depositPct', 500), fridayPct: int('fridayPct', 500) };
  }
  function cleanRtp(v) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) throw err('bad-input', 'rtp must be a map of game id to percent');
    var out = {}, ids = Object.keys(v);
    if (ids.length > 500) throw err('bad-input', 'too many games');
    ids.forEach(function (id) {
      if (v[id] === null || v[id] === undefined || v[id] === '') return;      // back to the game's default
      var n = Number(v[id]);
      if (!isFinite(n) || n < 10 || n > 100) throw err('bad-input', 'percent must be 10..100');
      out[gameKey(id)] = n;
    });
    return out;
  }
  // VIP subscription: looks only, never coins or better chances.
  var VIP_METHODS = ['bkash', 'nagad', 'rocket'];
  function cleanVip(v) {
    v = v || {};
    var price = Number(v.price), days = Number(v.days), out = { enabled: v.enabled !== false };
    if (!Number.isInteger(price) || price < 1 || price > 100000) throw err('bad-input', 'price must be 1..100000');
    if (!Number.isInteger(days) || days < 1 || days > 366) throw err('bad-input', 'days must be 1..366');
    out.price = price; out.days = days;
    VIP_METHODS.forEach(function (m) {
      var n = String(v[m] || '').replace(/[\s-]/g, '');
      if (n && !/^01[0-9]{9,10}$/.test(n)) throw err('bad-input', 'number must look like 01XXXXXXXXX');
      out[m] = n;
    });
    return out;
  }
  function cleanVipRequest(r) {
    r = r || {};
    var method = String(r.method || ''), sender = String(r.sender || '').replace(/[\s-]/g, '');
    var trx = String(r.trx || '').trim().toUpperCase(), amount = Number(r.amount);
    if (!Number.isInteger(amount) || amount < 10 || amount > 100000) throw err('bad-input', 'amount must be 10..100000');
    if (VIP_METHODS.indexOf(method) < 0) throw err('bad-input', 'method');
    if (!/^01[0-9]{9,10}$/.test(sender)) throw err('bad-input', 'sender');
    if (!/^[A-Z0-9]{8,20}$/.test(trx)) throw err('bad-input', 'trx');
    return { method: method, sender: sender, trx: trx, price: amount };
  }
  // Button names the admin replaced: { shown text: new text }.
  function cleanLabels(map) {
    var out = {};
    Object.keys(map || {}).forEach(function (k) {
      var from = str(k, 60).trim(), to = str(map[k], 40).trim();
      if (from && to && from !== to && !/^__.*__$/.test(from)) out[from] = to;
    });
    if (Object.keys(out).length > 150) throw err('bad-input', 'at most 150 names');
    return out;
  }
  var PHOTO = /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/;
  function cleanPhoto(v) {
    v = String(v || '');
    if (v && (v.length > 90000 || !PHOTO.test(v))) throw err('bad-input', 'picture not accepted');
    return v;
  }
  function publicVip(uid, x) {
    return x ? { uid: uid, name: str(x.name, 40), publicId: str(x.publicId, 12), method: str(x.method, 10), sender: str(x.sender, 12),
      trx: str(x.trx, 20), to: str(x.to, 12), price: Number(x.price) || 0, days: Number(x.days) || 0, status: str(x.status, 10) || 'pending',
      createdAt: Number(x.createdAt) || 0, until: Number(x.until) || 0 } : null;
  }
  // What the admin's button does to a request.
  function vipDecision(x, action, now, days) {
    if (action === 'cancel') return { status: 'rejected', until: 0, decidedAt: now };
    if (!x || x.status !== 'pending') throw err('bad-input', 'already decided');
    if (action === 'reject') return { status: 'rejected', decidedAt: now };
    days = Number(days === undefined || days === null ? x.days : days);
    if (!Number.isInteger(days) || days < 1 || days > 3650) throw err('bad-input', 'days must be 1..3650');
    return { status: 'active', days: days, until: Math.max(now, Number(x.until) || 0) + days * 86400000, decidedAt: now };
  }

  function gameKey(id) {
    id = String(id == null ? '' : id);
    if (!/^[A-Za-z0-9_-]{1,60}$/.test(id) || /^__/.test(id)) throw err('bad-input', 'bad game id');
    return id;
  }
  function cleanBanner(b) {
    b = b || {};
    var image = String(b.image || '');
    if (!/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+=*$/.test(image)) throw err('bad-input', 'the picture must be PNG, JPEG, WebP or GIF');
    if (image.length > MAX_BANNER) throw err('bad-input', 'the picture is too large');
    return { image: image, title: str(b.title, 80).trim(), order: Date.now(), enabled: true };
  }
  function publicBanner(id, b) { return { id: id, image: String(b.image || ''), title: str(b.title, 80), order: Number(b.order) || 0 }; }
  function byOrder(a, b) { return a.order - b.order; }
  function cleanGameFile(html) {
    html = String(html == null ? '' : html);
    if (!html.trim()) throw err('bad-input', 'the file is empty');
    var size = new Blob([html]).size;
    if (size > MAX_FILE) throw err('bad-input', 'the file is larger than 4 MB');
    return { html: html, size: size };
  }
  // Cut into parts without splitting a surrogate pair.
  function splitParts(html) {
    var parts = [], i = 0;
    while (i < html.length) {
      var end = Math.min(html.length, i + PART), c = html.charCodeAt(end - 1);
      if (end < html.length && c >= 0xD800 && c <= 0xDBFF) end--;
      parts.push(html.slice(i, end));
      i = end;
    }
    return parts;
  }
  // The bonus is fixed when the deposit is added: the larger of "first deposit" and "Friday", never both.
  function depositBonus(amount, isFirst, rewards, now) {
    var friday = new Date(now + 6 * 3600000).getUTCDay() === 5;             // Asia/Dhaka is UTC+6, no DST
    var first = isFirst ? rewards.depositPct : 0, fri = friday ? rewards.fridayPct : 0;
    var bonus = Math.min(MAX_GRANT, Math.floor(amount * Math.max(first, fri) / 100));
    return { bonus: bonus, bonusType: !bonus ? '' : fri > first ? 'friday' : 'deposit' };
  }
  // rows: the account's grants of kind "deposit" and "reward". A reward row is the proof of a claim.
  function rewardList(rows, rewards) {
    var paid = {}, out = [];
    rows.forEach(function (g) { if (g.kind === 'reward') paid[g.src] = g; });
    var welcome = paid.welcome ? paid.welcome.amount : rewards.welcome;
    if (welcome > 0) out.push({ id: 'welcome', type: 'welcome', amount: welcome, claimed: !!paid.welcome });
    rows.filter(function (g) { return g.kind === 'deposit' && g.bonus > 0; })
      .sort(function (a, b) { return b.createdAt - a.createdAt; })
      .forEach(function (g) { out.push({ id: g.id, type: g.bonusType, amount: g.bonus, claimed: !!paid[g.id] }); });
    return out;
  }
  function rewardDue(rows, rewards, id) {
    var x = rewardList(rows, rewards).find(function (y) { return y.id === id; });
    if (!x) throw err('bad-input', 'no such reward');
    if (x.claimed) throw err('already-claimed', 'already claimed');
    return x;
  }
  var REWARD_NOTE = { welcome: 'Welcome reward', deposit: 'First deposit bonus', friday: 'Friday bonus' };
  function publicReferral(id, x) {
    return { id: id, referrerUid: String(x.referrerUid || ''), name: str(x.name, 40), status: x.status || 'pending',
      reward: Number(x.reward) || 0, createdAt: ms(x.createdAt), decidedAt: Number(x.decidedAt) || 0, did: str(x.did, 20) };
  }
  function byNewest(a, b) { return b.createdAt - a.createdAt; }

  /* ---------- helpers ---------- */
  function err(code, message, extra) {
    var e = new Error(message || code);
    e.code = code;
    if (extra) Object.assign(e, extra);
    return e;
  }
  function copy(v) { return v === undefined ? v : JSON.parse(JSON.stringify(v)); }
  function safeCall(cb, value) {
    try { return cb(value); } catch (e) { console.error('TS99 callback failed', e); return undefined; }
  }
  function str(v, max) { return String(v == null ? '' : v).slice(0, max); }
  function newId() { return Date.now().toString(36) + randomHex(6); }
  function randomHex(n) {
    var a = new Uint8Array(n);
    crypto.getRandomValues(a);
    return Array.prototype.map.call(a, function (b) { return (b + 256).toString(16).slice(1); }).join('');
  }
  function device() {
    var u = navigator.userAgent;
    return /Android/i.test(u) ? 'Android' : /iPhone|iPad|iPod/i.test(u) ? 'iPhone/iPad'
      : /Mac/i.test(u) ? 'Mac' : /Windows/i.test(u) ? 'Windows' : 'Other';
  }
  // Subscription handle: callable as unsubscribe and awaitable.
  function handle(promise, off) {
    var h = function () { off(); };
    h.then = function (res, rej) { return promise.then(function () { return function () { off(); }; }).then(res, rej); };
    h.catch = function (rej) { return h.then(undefined, rej); };
    return h;
  }
  function cleanEmail(email) { return String(email == null ? '' : email).trim().toLowerCase(); }
  // A username account is stored under a reserved address: no real e-mail, so no password reset.
  var NAME_DOMAIN = '@user.ts99.invalid';
  function loginId(v) { v = cleanEmail(v); return /^[a-z0-9_.]{3,20}$/.test(v) ? v + NAME_DOMAIN : v; }
  function shownEmail(v) { return String(v || '').replace(NAME_DOMAIN, ''); }
  function checkRegistration(name, email, password) {
    name = String(name == null ? '' : name).trim().slice(0, 40);
    email = loginId(email);
    if (!name) throw err('bad-credentials', 'name is required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120 || email.endsWith(ADMIN_DOMAIN)) {
      throw err('bad-credentials', 'invalid email');
    }
    if (String(password || '').length < 6) throw err('weak-password', 'password needs at least 6 characters');
    return { name: name, email: email, password: String(password) };
  }
  // Keep only what can be stored: plain JSON, sane balance, at most 50 history rows.
  function cleanState(state) {
    if (!state || typeof state !== 'object' || Array.isArray(state)) throw err('bad-input', 'state must be an object');
    var s = copy(state);
    var balance = Math.round(Number(s.balance));
    if (!isFinite(balance)) throw err('bad-input', 'state.balance must be a number');
    s.balance = Math.min(MAX_BALANCE, Math.max(0, balance));
    if (Array.isArray(s.history)) s.history = s.history.slice(0, 50);
    var json = JSON.stringify(s);
    while (json.length > MAX_STATE && s.history && s.history.length) {
      s.history = s.history.slice(0, Math.floor(s.history.length / 2));
      json = JSON.stringify(s);
    }
    if (json.length > MAX_STATE) throw err('bad-input', 'state is too large');
    return { json: json, balance: s.balance };
  }
  function parseState(json) {
    if (!json) return null;
    try {
      var v = JSON.parse(json);
      return v && typeof v === 'object' && !Array.isArray(v) ? v : null;
    } catch (e) { return null; }
  }
  function ms(v) { return v && typeof v.toMillis === 'function' ? v.toMillis() : v || 0; }
  function publicDoc(raw) {
    var doc = {
      uid: raw.uid, email: shownEmail(raw.email), name: raw.name || '',
      createdAt: ms(raw.createdAt), lastSeen: Math.min(Number(raw.lastSeen) || 0, Date.now()),   // the phone writes it: never in the future
      banned: !!raw.banned, banReason: raw.banReason || '',
      balance: raw.balance || 0, device: raw.device || '', publicId: raw.publicId || ''
    };
    // Parsed only when read: the admin list holds hundreds of docs and rarely needs the state.
    var state, parsed = false;
    Object.defineProperty(doc, 'state', { enumerable: true, get: function () {
      if (!parsed) { parsed = true; state = parseState(raw.stateJson); }
      return state;
    } });
    return doc;
  }
  function newUserDoc(uid, email, name, startCoins) {
    var now = Date.now();
    return {
      uid: uid, email: email, name: name, createdAt: now, lastSeen: now, banned: false,
      banReason: '', balance: startCoins, stateJson: '', device: device()
    };
  }
  // State JSON and balance after adding grants.
  function applyGrants(raw, grants) {
    var balance = raw.balance || 0;
    grants.forEach(function (g) { balance = Math.min(MAX_BALANCE, Math.max(0, balance + g.amount)); });
    var state = parseState(raw.stateJson);
    // No rev: if the app dies before it shows the coins, the cloud copy wins on the next start.
    if (state) { state.balance = balance; delete state.rev; }
    return { balance: balance, stateJson: state ? JSON.stringify(state) : (raw.stateJson || '') };
  }
  // Coins this account has received from the admin, rewards and referrals.
  function grantedCoins(rows) {
    return rows.reduce(function (s, g) { return g.applied && g.amount > 0 ? s + g.amount : s; }, 0);
  }
  function checkGrant(amount) {
    var n = Number(amount);
    if (!Number.isInteger(n) || n === 0 || Math.abs(n) > MAX_GRANT) {
      throw err('bad-input', 'amount must be a whole non-zero number up to ' + MAX_GRANT);
    }
    return n;
  }
  function idList(v) {
    if (!Array.isArray(v)) throw err('bad-input', 'expected a list of game ids');
    return Array.from(new Set(v.map(function (x) { return str(x, 80); }).filter(Boolean))).slice(0, 500);
  }
  // Validate an admin config patch; unknown keys are dropped.
  function cleanPatch(p) {
    if (!p || typeof p !== 'object') throw err('bad-input', 'config patch must be an object');
    var out = {};
    if ('disabledGames' in p) out.disabledGames = idList(p.disabledGames);
    if ('featuredGames' in p) out.featuredGames = idList(p.featuredGames);
    if ('announcement' in p) {
      var a = p.announcement;
      var text = a ? str(a.text, 500).trim() : '';
      out.announcement = text ? { text: text, id: str(a.id, 60) || newId() } : null;
    }
    if ('maintenance' in p) out.maintenance = !!p.maintenance;
    if ('maintenanceText' in p) out.maintenanceText = str(p.maintenanceText, 500);
    if ('minVersion' in p) out.minVersion = str(p.minVersion, 20);
    if ('startCoins' in p) {
      var n = Number(p.startCoins);
      if (!Number.isInteger(n) || n < 0 || n > 1e7) throw err('bad-input', 'startCoins must be 0..10000000');
      out.startCoins = n;
    }
    if ('customGames' in p) {
      if (!Array.isArray(p.customGames) || p.customGames.length > 100) throw err('bad-input', 'customGames must be a list (max 100)');
      out.customGames = p.customGames.map(function (g, i) {
        var id = String((g && g.id) || '');
        if (!/^[A-Za-z0-9_-]{1,60}$/.test(id)) throw err('bad-input', 'custom game id may use letters, digits, - and _');
        var cover = String(g.cover || '');
        if (/^\s*(javascript|vbscript|data:text)/i.test(cover)) throw err('bad-input', 'unsafe cover');
        var html = String(g.html || '');
        if (html.length + cover.length > MAX_GAME_HTML) throw err('bad-input', 'game "' + id + '" is too large (max about 900 KB)');
        return { id: id, name: str(g.name, 60) || id, cover: cover, html: html, enabled: g.enabled !== false, order: i };
      });
      if (new Set(out.customGames.map(function (g) { return g.id; })).size !== out.customGames.length) {
        throw err('bad-input', 'custom game ids must be unique');
      }
    }
    if ('referral' in p) out.referral = cleanReferral(p.referral);
    if ('rewards' in p) out.rewards = cleanRewards(p.rewards);
    if ('rtp' in p) out.rtp = cleanRtp(p.rtp);
    if ('vip' in p) out.vip = cleanVip(p.vip);
    if ('labels' in p) out.labels = cleanLabels(p.labels);
    if ('downloadUrl' in p) {
      out.downloadUrl = str(p.downloadUrl, 200).trim();
      if (out.downloadUrl && !/^https:\/\/[^\s?#]+$/.test(out.downloadUrl)) throw err('bad-input', 'link must start with https://');
    }
    return out;
  }
  function patchDetail(patch) {
    return Object.keys(patch).map(function (k) {
      if (k === 'customGames') return 'customGames: ' + patch[k].length;
      return k + ': ' + str(JSON.stringify(patch[k]), 120);
    }).join('; ');
  }

  function localBackend() { throw new Error('local mode is not in this build'); }
  /* =================================================================
   * Firebase mode backend (compat SDK)
   * ================================================================= */
  function firebaseBackend() {
    var app, auth, db, adminApp, adminAuth, adminDb, loading = null;
    var adminUser = null, adminReady, adminListeners = new Set();
    var pids = {}, idJobs = {};       // uid -> publicId; uid -> running ensureId

    function script(name) {
      return new Promise(function (res, rej) {
        var s = document.createElement('script'), src = SDK_BASE + 'firebase-' + name + '-compat.js';
        if (SDK_HASH[name]) s.integrity = SDK_HASH[name];
        s.src = src;
        s.crossOrigin = 'anonymous';          // lets the service worker see errors instead of caching them
        s.onload = res;
        s.onerror = function () { s.remove(); rej(err('offline', 'could not load ' + src)); };
        document.head.appendChild(s);
      });
    }
    function sdk() {
      if (window.firebase && window.firebase.firestore && window.firebase.auth) return Promise.resolve();
      return script('app').then(function () { return script('auth'); }).then(function () { return script('firestore'); });
    }
    function persist(store) {
      try { return store.enablePersistence({ synchronizeTabs: true }).catch(function () {}); }
      catch (e) { return Promise.resolve(); }
    }
    function init() {
      if (loading) return loading;
      loading = sdk().then(function () {
        var fb = window.firebase;
        app = fb.apps.find(function (a) { return a.name === '[DEFAULT]'; }) || fb.initializeApp(FB);
        adminApp = fb.apps.find(function (a) { return a.name === 'ts99admin'; }) || fb.initializeApp(FB, 'ts99admin');
        auth = app.auth(); db = app.firestore();
        adminAuth = adminApp.auth(); adminDb = adminApp.firestore();
        // Only the user app keeps an offline cache; the admin panel always reads live data.
        var cache = persist(db);
        // Admin sessions end when the tab / app is closed.
        adminAuth.setPersistence(fb.auth.Auth.Persistence.SESSION).catch(function () {});
        adminReady = new Promise(function (res) {
          adminAuth.onAuthStateChanged(function (u) {
            if (!u) { setAdmin(null); res(); return; }
            adminDb.collection('admins').doc(u.uid).get().then(function (s) {
              setAdmin(s.exists ? u : null); res();
            }, function () { setAdmin(null); res(); });
          });
        });
        return cache.then(function () {
          return new Promise(function (res) {
            var off = auth.onAuthStateChanged(function () { res(); setTimeout(function () { off(); }, 0); });
          });
        });
      }).catch(function (e) { loading = null; throw mapError(e); });
      return loading;
    }
    function mapError(e) {
      var c = (e && e.code) || '';
      if (['bad-credentials', 'email-in-use', 'weak-password', 'banned', 'not-admin', 'offline', 'bad-input', 'google-off', 'already-claimed'].indexOf(c) >= 0) return e;
      if (c === 'auth/email-already-in-use') return err('email-in-use');
      if (c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request' || c === 'auth/user-cancelled') return err('cancelled');
      if (c === 'auth/popup-blocked') return err('popup-blocked');
      if (c === 'auth/operation-not-allowed' || c === 'auth/unauthorized-domain') return err('google-off');
      if (c === 'auth/weak-password') return err('weak-password');
      if (c === 'auth/user-disabled') return err('banned', 'account is disabled');
      if (c === 'auth/network-request-failed' || c === 'unavailable' || c === 'deadline-exceeded') return err('offline');
      if (c === 'auth/too-many-requests') return err('bad-credentials', 'too many attempts, try later');
      if (c.indexOf('auth/') === 0) return err('bad-credentials', 'wrong email or password');
      return e;
    }
    function adminError(e) {
      return e && e.code === 'permission-denied' ? err('not-admin', 'permission denied') : mapError(e);
    }
    function userRef(uid) { return db.collection('users').doc(uid); }
    function startCoins() {
      return db.collection('config').doc('app').get().then(function (s) {
        var n = s.exists ? s.data().startCoins : undefined;
        return Number.isInteger(n) ? n : DEFAULT_CONFIG.startCoins;
      });
    }
    // The n-th ID of an account: digits of sha256(uid:n). firestore.rules computes the same.
    function idFor(uid, n) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(uid + ':' + n)).then(function (h) {
        var hex = Array.prototype.map.call(new Uint8Array(h), function (b) { return (b + 256).toString(16).slice(1); }).join('');
        return 'TS' + hex.replace(/[^0-9]/g, '').slice(0, 6);
      });
    }
    // First ID that is free or already ours; the next number is allowed only when the one before is taken.
    function freeId(uid, n) {
      n = n || 0;
      if (n > 20) return Promise.reject(err('bad-input', 'no free ID'));
      return idFor(uid, n).then(function (id) {
        return db.collection('ids').doc(id).get().then(function (s) {
          if (s.exists && s.data().uid !== uid) return freeId(uid, n + 1);
          return { id: id, n: n, mine: s.exists };
        });
      });
    }
    function rememberId(uid, id) {
      if (!id || pids[uid] === id) return;
      pids[uid] = id;
      try { localStorage.setItem('ts99_pid', JSON.stringify([uid, id])); } catch (e) { /* storage full */ }
    }
    function knownId(uid) {
      if (!pids[uid]) {
        try { var v = JSON.parse(localStorage.getItem('ts99_pid')); if (v && v[0] === uid && isPublicId(v[1])) pids[uid] = v[1]; } catch (e) { /* none */ }
      }
      return pids[uid] || '';
    }
    // Write the ID and its owner record together; write(batch, id) puts it on the user doc.
    function writeId(uid, write) {
      return freeId(uid).then(function (f) {
        var batch = db.batch();
        if (!f.mine) batch.set(db.collection('ids').doc(f.id), { uid: uid, did: deviceId(), n: f.n });
        write(batch, f.id);
        return batch.commit().then(function () { rememberId(uid, f.id); return f.id; });
      });
    }
    // An account from before IDs existed gets one. Resolves with the ID; a failure is retried at the next start.
    function ensureId(uid) {
      if (!idJobs[uid]) {
        idJobs[uid] = userRef(uid).get().then(function (s) {
          var d = s.exists ? s.data() : {};
          if (d.publicId) { rememberId(uid, d.publicId); return d.publicId; }
          return writeId(uid, function (batch, id) { batch.update(userRef(uid), { publicId: id }); });
        });
        idJobs[uid].catch(function () { delete idJobs[uid]; });
      }
      return idJobs[uid];
    }
    function codeRef(store, code) { return store.collection(isPublicId(code) ? 'ids' : 'codes').doc(code); }
    // A login waits a moment for the ID, never for a slow network.
    function idAtLogin(uid, d) {
      if (d.publicId) { rememberId(uid, d.publicId); return Promise.resolve(); }
      if (d.banned) return Promise.resolve();
      return Promise.race([
        ensureId(uid).catch(function (e) { console.warn('TS99 ID not added:', e.code || e.message); }),
        new Promise(function (res) { setTimeout(res, 4000); })
      ]);
    }
    // Create the user doc only when it is certainly missing.
    function ensureDoc(user, name) {
      var ref = userRef(user.uid);
      return ref.get().then(function (s) {
        if (s.exists) return s.data();
        return startCoins().then(function (coins) {
          var d = newUserDoc(user.uid, user.email, str(name || user.displayName || user.email.split('@')[0], 40), coins);
          d.createdAt = window.firebase.firestore.FieldValue.serverTimestamp();   // required by the rules
          return writeId(user.uid, function (batch, id) { d.publicId = id; batch.set(ref, d); }).catch(function (e) {
            // An ID problem must not block a new account: it gets the ID at the next login.
            console.warn('TS99 ID not added:', e.code || e.message);
            delete d.publicId;
            return ref.set(d);
          }).then(function () { return d; });
        });
      });
    }
    function simple(u) { return u ? { uid: u.uid, email: shownEmail(u.email), name: u.displayName || u.email.split('@')[0], publicId: knownId(u.uid) } : null; }

    function setAdmin(u) {
      adminUser = u;
      adminListeners.forEach(function (fn) { fn(); });
    }
    function needAdmin() { if (!adminUser) throw err('not-admin', 'admin login required'); }
    function logEntry(batch, action, target, detail) {
      batch.set(adminDb.collection('log').doc(), {
        time: Date.now(), admin: adminUser.email.split('@')[0], adminUid: adminUser.uid,
        action: action, target: target, detail: str(detail, 1000)
      });
    }
    function commit(batch) { return batch.commit().catch(function (e) { throw adminError(e); }); }
    // Leftover parts only cost space, so a failure here is not an error for the admin.
    function dropParts(ref, meta) {
      var jobs = [];
      for (var i = 0; i < meta.parts; i++) jobs.push(ref.collection('parts').doc(meta.version + '_' + i).delete());
      return Promise.all(jobs).catch(function (e) { console.warn('TS99 old parts left:', e.code || e.message); });
    }
    function snapshotError(what) { return function (e) { console.error('TS99 ' + what, e.code || e.message); }; }

    // deposits/{uid} marks the first deposit, so two quick deposits cannot both be "first".
    function deposit(uid, amount, note) {
      var user = adminDb.collection('users').doc(uid), mark = adminDb.collection('deposits').doc(uid);
      return adminDb.runTransaction(function (tx) {
        return Promise.all([tx.get(user), tx.get(mark), tx.get(adminDb.collection('config').doc('app'))]).then(function (r) {
          if (!r[0].exists) throw err('bad-input', 'no such user');
          var now = Date.now(), ref = user.collection('grants').doc();
          var rewards = Object.assign({}, DEFAULT_CONFIG.rewards, r[2].exists ? r[2].data().rewards : null);
          tx.set(ref, Object.assign({ amount: amount, note: note, applied: false, createdAt: now, adminUid: adminUser.uid, kind: 'deposit' },
            depositBonus(amount, !r[1].exists, rewards, now)));
          if (!r[1].exists) tx.set(mark, { first: ref.id });
          logEntry(tx, 'deposit', uid, '+' + amount + (note ? ' ' + note : ''));
        });
      }).catch(function (e) { throw adminError(e); });
    }

    return {
      init: init,
      currentUser: function () { return simple(auth && auth.currentUser); },
      onAuth: function (cb) {
        var last;
        return auth.onAuthStateChanged(function (u) {
          if (busy) return;                       // register/login report when fully done
          var v = simple(u), s = userKey(v);
          if (s !== last) { last = s; safeCall(cb, v); }
        });
      },
      register: function (d) {
        return auth.createUserWithEmailAndPassword(d.email, d.password).then(function (cred) {
          return cred.user.updateProfile({ displayName: d.name })
            .then(function () { return ensureDoc(cred.user, d.name); });
        }).catch(function (e) { throw mapError(e); });
      },
      login: function (email, password) {
        return auth.signInWithEmailAndPassword(email, password).then(function (cred) {
          return ensureDoc(cred.user).then(function (d) {
            if (d.banned) {
              return auth.signOut().then(function () { throw err('banned', 'account is banned', { reason: d.banReason }); });
            }
            userRef(cred.user.uid).update({ lastSeen: Date.now(), device: device() }).catch(function () {});
            return idAtLogin(cred.user.uid, d);
          });
        }).catch(function (e) { throw mapError(e); });
      },
      logout: function () { return auth.signOut(); },
      google: function (code, idToken) {
        var Provider = window.firebase.auth.GoogleAuthProvider;
        var self = this, signIn;
        if (idToken) {                                   // Android app: token from the phone's chooser
          signIn = auth.signInWithCredential(Provider.credential(idToken));
        } else {
          var provider = new Provider();
          provider.setCustomParameters({ prompt: 'select_account' });
          signIn = auth.signInWithPopup(provider);
        }
        return signIn.then(function (cred) {
          return ensureDoc(cred.user).then(function (d) {
            if (d.banned) return auth.signOut().then(function () { throw err('banned', 'account is banned', { reason: d.banReason }); });
            return idAtLogin(cred.user.uid, d);
          }).then(function () {
            if (code && cred.additionalUserInfo && cred.additionalUserInfo.isNewUser) {
              return self.claimReferral(cred.user.uid, code).catch(function (e) { console.warn('TS99 referral not added:', e.code || e.message); });
            }
          });
        }).catch(function (e) { throw mapError(e); });
      },
      resetPassword: function (email) {
        return auth.sendPasswordResetEmail(email).catch(function (e) {
          if (e.code === 'auth/user-not-found') return;            // do not reveal who is registered
          throw mapError(e);
        });
      },
      watchUser: function (uid, cb) {
        var last, creating = false, asked = false;
        return userRef(uid).onSnapshot({ includeMetadataChanges: true }, function (s) {
          if (!s.exists) {
            if (!s.metadata.fromCache && !creating && auth.currentUser && auth.currentUser.uid === uid) {
              creating = true;
              ensureDoc(auth.currentUser).catch(snapshotError('create user'));
            }
            return;
          }
          var d = publicDoc(s.data()), j = JSON.stringify(d);
          rememberId(uid, d.publicId);
          if (!d.publicId && !d.banned && !s.metadata.fromCache && !asked) {
            asked = true;
            ensureId(uid).catch(function (e) { console.warn('TS99 ID not added:', e.code || e.message); });
          }
          if (j !== last) { last = j; safeCall(cb, d); }
        }, snapshotError('watch user'));
      },
      saveState: function (uid, clean) {
        var patch = { stateJson: clean.json, balance: clean.balance, lastSeen: Date.now(), device: device() };
        var write = userRef(uid).update(patch).catch(function (e) {
          if (e.code === 'permission-denied') {
            // Report "banned" only when the account really is banned.
            return userRef(uid).get().then(function (s) {
              var d = s.exists ? s.data() : {};
              throw d.banned ? err('banned', 'account is banned', { reason: d.banReason }) : err('offline', 'write refused by the server');
            });
          }
          if (e.code === 'not-found' && auth.currentUser) {
            return ensureDoc(auth.currentUser).then(function () { return userRef(uid).update(patch); });
          }
          throw mapError(e);
        });
        // Offline the server never answers; the write is already queued in the local cache.
        return Promise.race([write, new Promise(function (res) { setTimeout(res, 2000); })]);
      },
      myCode: function (uid) {
        if (knownId(uid)) return Promise.resolve(knownId(uid));
        return ensureId(uid).catch(function (e) { throw mapError(e); });
      },
      watchRewards: function (uid, cb) {
        var rows = null, rewards = null, last;
        function send() {
          if (!rows || !rewards) return;
          var v = rewardList(rows, rewards), j = JSON.stringify(v);
          if (j !== last) { last = j; safeCall(cb, v); }
        }
        var a = db.collection('config').doc('app').onSnapshot(function (s) {
          rewards = Object.assign({}, DEFAULT_CONFIG.rewards, s.exists ? s.data().rewards : null); send();
        }, snapshotError('rewards'));
        var b = userRef(uid).collection('grants').where('kind', 'in', ['deposit', 'reward']).onSnapshot(function (s) {
          rows = s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }); send();
        }, snapshotError('rewards'));
        return function () { a(); b(); };
      },
      // The claim is one new grant with a fixed id, so a second claim can never be created.
      // A transaction (not a plain write) because takeGrants must see it only once the server has it.
      claimReward: function (uid, id) {
        var grants = userRef(uid).collection('grants'), claim = grants.doc('rw_' + id);
        return db.runTransaction(function (tx) {
          return Promise.all([tx.get(db.collection('config').doc('app')), tx.get(claim), id === 'welcome' ? null : tx.get(grants.doc(id))]).then(function (r) {
            var rows = r.slice(1).filter(function (s) { return s && s.exists; }).map(function (s) { return Object.assign({ id: s.id }, s.data()); });
            var x = rewardDue(rows, Object.assign({}, DEFAULT_CONFIG.rewards, r[0].exists ? r[0].data().rewards : null), id);
            tx.set(claim, { amount: x.amount, note: REWARD_NOTE[x.type], applied: false, createdAt: Date.now(), adminUid: uid, kind: 'reward', src: id });
          });
        }).catch(function (e) { throw e.code === 'permission-denied' ? err('bad-input', 'reward refused by the server') : mapError(e); });
      },
      watchPhoto: function (uid, cb) {
        return db.collection('photos').doc(uid).onSnapshot(function (s) { safeCall(cb, s.exists ? String(s.data().image || '') : ''); }, snapshotError('photo'));
      },
      savePhoto: function (uid, image) {
        var ref = db.collection('photos').doc(uid);
        var write = (image ? ref.set({ image: image, at: Date.now() }) : ref.delete()).catch(function (e) { throw mapError(e); });
        return Promise.race([write, new Promise(function (res) { setTimeout(res, 4000); })]);
      },
      getPhoto: function (uid) {
        needAdmin();
        return adminDb.collection('photos').doc(uid).get().then(function (s) { return s.exists ? String(s.data().image || '') : ''; },
          function (e) { throw adminError(e); });
      },
      removePhoto: function (uid) {
        needAdmin();
        var batch = adminDb.batch();
        batch.delete(adminDb.collection('photos').doc(uid));
        logEntry(batch, 'photo-remove', uid, '');
        return commit(batch);
      },
      watchVip: function (uid, cb) {
        return db.collection('vip').doc(uid).onSnapshot(function (s) {
          safeCall(cb, publicVip(uid, s.exists ? s.data() : null));
        }, snapshotError('vip'));
      },
      // One request per account; the TrxID is claimed in the same write, so it works once only.
      requestVip: function (uid, r) {
        var ref = db.collection('vip').doc(uid);
        return Promise.all([userRef(uid).get(), ref.get(), db.collection('config').doc('app').get()]).then(function (all) {
          var u = all[0].data(), old = all[1].exists ? all[1].data() : null;
          var conf = Object.assign({}, DEFAULT_CONFIG.vip, all[2].exists ? all[2].data().vip : null);
          var batch = db.batch();
          batch.set(db.collection('viptrx').doc(r.method + '_' + r.trx), { uid: uid });
          batch.set(ref, Object.assign({ uid: uid, name: str(u.name, 40), publicId: u.publicId || '', days: conf.days, to: conf[r.method] || '',
            status: 'pending', createdAt: Date.now(), until: old ? old.until : 0 }, r));
          return batch.commit();
        }).catch(function (e) { throw e.code === 'permission-denied' ? err('bad-input', 'request refused') : mapError(e); });
      },
      watchVipAll: function (cb) {
        needAdmin();
        return adminDb.collection('vip').orderBy('createdAt', 'desc').limit(1000).onSnapshot(function (s) {
          safeCall(cb, s.docs.map(function (d) { return publicVip(d.id, d.data()); }));
        }, snapshotError('watch vip'));
      },
      decideVip: function (uid, action, days) {
        needAdmin();
        var ref = adminDb.collection('vip').doc(uid);
        return adminDb.runTransaction(function (tx) {
          return tx.get(ref).then(function (s) {
            if (!s.exists) throw err('bad-input', 'no request');
            var x = s.data();
            tx.update(ref, vipDecision(x, action, Date.now(), days));
            logEntry(tx, 'vip-' + action, uid, x.method + ' ' + x.trx + ' ৳' + x.price);
          });
        }).catch(function (e) { throw e.code === 'bad-input' ? e : adminError(e); });
      },
      watchBanners: function (cb, asAdmin) {
        if (asAdmin) needAdmin();
        return (asAdmin ? adminDb : db).collection('banners').onSnapshot(function (s) {
          safeCall(cb, s.docs.filter(function (d) { return d.data().enabled !== false; })
            .map(function (d) { return publicBanner(d.id, d.data()); }).sort(byOrder));
        }, snapshotError('banners'));
      },
      addBanner: function (b) {
        needAdmin();
        var col = adminDb.collection('banners'), ref = col.doc();
        return col.get().catch(function (e) { throw adminError(e); }).then(function (s) {
          if (s.docs.length >= MAX_BANNERS) throw err('bad-input', 'at most ' + MAX_BANNERS + ' banners');
          var batch = adminDb.batch();
          batch.set(ref, b);
          logEntry(batch, 'banner-add', ref.id, b.title);
          return commit(batch);
        }).then(function () { return ref.id; });
      },
      removeBanner: function (id) {
        needAdmin();
        var batch = adminDb.batch();
        batch.delete(adminDb.collection('banners').doc(id));
        logEntry(batch, 'banner-remove', id, '');
        return commit(batch);
      },
      watchFiles: function (cb) {
        return db.collection('gamefiles').onSnapshot(function (s) {
          var out = {};
          s.docs.forEach(function (d) { out[d.id] = { version: d.data().version, size: d.data().size }; });
          safeCall(cb, out);
        }, snapshotError('game files'));
      },
      loadFile: function (gameId) {
        var ref = db.collection('gamefiles').doc(gameId);
        function part(name) {                       // a part never changes, so the phone's copy is good
          var p = ref.collection('parts').doc(name);
          return p.get({ source: 'cache' }).then(function (s) { return s.exists ? s : p.get(); }, function () { return p.get(); })
            .then(function (s) { return s.exists ? s.data().text : null; });
        }
        function load(again) {
          return ref.get().then(function (s) {
            if (!s.exists) throw err('bad-input', 'no replacement file');
            var m = s.data(), names = [];
            for (var i = 0; i < m.parts; i++) names.push(m.version + '_' + i);
            return Promise.all(names.map(part)).then(function (list) {
              if (list.indexOf(null) < 0) return list.join('');
              if (again) return load(false);        // replaced while loading
              throw err('offline', 'the game file is not complete');
            });
          });
        }
        return load(true).catch(function (e) { throw mapError(e); });
      },
      // New parts first, then the switch, then the old parts go: players never see half a file.
      setGameFile: function (gameId, file) {
        needAdmin();
        var ref = adminDb.collection('gamefiles').doc(gameId), version = newId(), parts = splitParts(file.html);
        return ref.get().then(function (old) {
          return parts.reduce(function (chain, text, i) {      // one by one: a single request may hold 10 MB
            return chain.then(function () { return ref.collection('parts').doc(version + '_' + i).set({ text: text }); });
          }, Promise.resolve()).then(function () {
            var batch = adminDb.batch();
            batch.set(ref, { version: version, size: file.size, parts: parts.length, updatedAt: Date.now() });
            logEntry(batch, 'game-file', gameId, file.size + ' bytes');
            return batch.commit();
          }).then(function () { if (old.exists) return dropParts(ref, old.data()); }, function (e) {
            dropParts(ref, { version: version, parts: parts.length });
            throw e;
          });
        }).catch(function (e) { throw adminError(e); });
      },
      removeGameFile: function (gameId) {
        needAdmin();
        var ref = adminDb.collection('gamefiles').doc(gameId);
        return ref.get().then(function (old) {
          if (!old.exists) return;
          var batch = adminDb.batch();
          batch.delete(ref);
          logEntry(batch, 'game-file-remove', gameId, '');
          return batch.commit().then(function () { return dropParts(ref, old.data()); });
        }).catch(function (e) { throw adminError(e); });
      },
      // The new account writes the referral and the referrer's coins in one batch; the rules check both.
      // When the server refuses (same phone, limit, switched off) the referral waits for the admin.
      claimReferral: function (uid, code) {
        var FV = window.firebase.firestore.FieldValue;
        return Promise.all([codeRef(db, code).get(), db.collection('config').doc('app').get()]).then(function (r) {
          var s = r[0];
          if (!s.exists || s.data().uid === uid) throw err('bad-input', 'referral code not accepted');
          var from = s.data().uid, ref = db.collection('referrals').doc(uid);
          var conf = Object.assign({}, DEFAULT_CONFIG.referral, r[1].exists ? r[1].data().referral : null);
          var data = { referrerUid: from, code: code, name: str(auth.currentUser.displayName || 'Player', 40), status: 'pending',
            reward: 0, createdAt: FV.serverTimestamp(), did: deviceId() };
          if (!conf.enabled) throw err('bad-input', 'referral is off');
          if (!conf.auto || !(conf.reward > 0)) return ref.set(data);
          var batch = db.batch();
          batch.set(ref, Object.assign({}, data, { status: 'approved', reward: conf.reward, decidedAt: Date.now() }));
          batch.set(userRef(from).collection('grants').doc('ref_' + uid), {
            amount: conf.reward, note: str('Referral: ' + data.name, 200), applied: false, createdAt: Date.now(), adminUid: uid
          });
          batch.set(db.collection('counts').doc(from), { n: FV.increment(1) }, { merge: true });
          return batch.commit().catch(function (e) {
            if (e.code !== 'permission-denied') throw e;
            return ref.set(data);
          });
        }).catch(function (e) { throw mapError(e); });
      },
      watchMyReferrals: function (uid, cb) {
        return db.collection('referrals').where('referrerUid', '==', uid).onSnapshot(function (s) {
          safeCall(cb, s.docs.map(function (d) { return publicReferral(d.id, d.data({ serverTimestamps: 'estimate' })); }).sort(byNewest));
        }, snapshotError('referrals'));
      },
      watchReferrals: function (cb) {
        needAdmin();
        var dids = {};                                    // code -> referrer's device id
        return adminDb.collection('referrals').orderBy('createdAt', 'desc').limit(1000).onSnapshot(function (s) {
          var rows = s.docs.map(function (d) { return Object.assign(publicReferral(d.id, d.data({ serverTimestamps: 'estimate' })), { code: d.data().code }); });
          Promise.all(rows.map(function (r) {
            if (!(r.code in dids)) dids[r.code] = codeRef(adminDb, String(r.code)).get()
              .then(function (c) { return c.exists ? c.data().did || '' : ''; }, function () { return ''; });
            return dids[r.code].then(function (did) { r.referrerDid = did; return r; });
          })).then(function (all) { safeCall(cb, all); });
        }, snapshotError('watch referrals'));
      },
      // One transaction: decide once and pay once (the grant id is tied to the new account).
      decideReferral: function (id, approve, reward) {
        needAdmin();
        var ref = adminDb.collection('referrals').doc(id);
        return adminDb.runTransaction(function (tx) {
          return tx.get(ref).then(function (s) {
            if (!s.exists || s.data().status !== 'pending') throw err('bad-input', 'already decided');
            var r = s.data();
            tx.update(ref, { status: approve ? 'approved' : 'rejected', reward: approve ? reward : 0, decidedAt: Date.now() });
            if (approve && reward) {
              tx.set(adminDb.collection('users').doc(r.referrerUid).collection('grants').doc('ref_' + id), {
                amount: reward, note: str('Referral: ' + r.name, 200), applied: false, createdAt: Date.now(), adminUid: adminUser.uid
              });
              tx.set(adminDb.collection('counts').doc(r.referrerUid), { n: window.firebase.firestore.FieldValue.increment(1) }, { merge: true });
            }
            logEntry(tx, approve ? 'referral-approve' : 'referral-reject', r.referrerUid, r.name + (approve ? ' +' + reward : ''));
          });
        }).catch(function (e) { throw adminError(e); });
      },
      watchGrants: function (uid, deliver, first) {
        var chain = Promise.resolve(), col = userRef(uid).collection('grants');
        return col.where('applied', '==', false).onSnapshot(function (snap) {
          if (snap.empty) { first(); return; }
          var refs = snap.docs.map(function (d) { return d.ref; });
          chain = chain.then(function () {
            return flushSave().catch(function () {}).then(function () {
              return db.runTransaction(function (tx) {
                return Promise.all([tx.get(userRef(uid))].concat(refs.map(function (r) { return tx.get(r); }))).then(function (all) {
                  var user = all[0];
                  if (!user.exists || user.data().banned) return [];
                  var open = all.slice(1).filter(function (g) { return g.exists && !g.data().applied; });
                  var out = open.map(function (g) { return { id: g.id, amount: g.data().amount, note: g.data().note || '' }; });
                  if (!out.length) return out;
                  open.forEach(function (g) { tx.update(g.ref, { applied: true }); });
                  var next = applyGrants(user.data(), out);
                  tx.update(userRef(uid), { balance: next.balance, stateJson: next.stateJson, lastSeen: Date.now() });
                  return out;
                });
              });
            }).then(function (out) { if (out.length) deliver(out); })
              .catch(snapshotError('grants'))        // offline: retried on the next snapshot / start
              .then(first);
          });
        }, function (e) { snapshotError('grants')(e); first(); });
      },
      watchConfig: function (cb) {
        var cfg = null, games = null, last;
        function send() {
          if (cfg === null || games === null) return;
          var v = Object.assign(copy(DEFAULT_CONFIG), cfg, { customGames: games }), j = JSON.stringify(v);
          if (j !== last) { last = j; safeCall(cb, v); }
        }
        var a = db.collection('config').doc('app').onSnapshot(function (s) {
          cfg = s.exists ? s.data() : {}; send();
        }, snapshotError('config'));
        var b = db.collection('games').onSnapshot(function (s) {
          games = s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); })
            .sort(function (x, y) { return (x.order || 0) - (y.order || 0); });
          send();
        }, snapshotError('games'));
        return function () { a(); b(); };
      },

      adminCurrent: function () { return adminUser ? { username: adminUser.email.split('@')[0] } : null; },
      onAdmin: function (cb) {
        var self = this, last, dead = false;
        function run() {
          if (dead) return;
          var v = self.adminCurrent(), j = JSON.stringify(v);
          if (j !== last) { last = j; safeCall(cb, v); }
        }
        adminListeners.add(run);
        adminReady.then(run);
        return function () { dead = true; adminListeners.delete(run); };
      },
      adminLogin: function (username, password) {
        username = String(username || '').trim().toLowerCase();
        if (!/^[a-z0-9._+-]{1,64}(@[a-z0-9.-]{3,100})?$/.test(username)) return Promise.reject(err('bad-credentials', 'wrong username or password'));
        // A full e-mail also works, for an admin account that can reset its own password.
        return adminAuth.signInWithEmailAndPassword(username.indexOf('@') > 0 ? username : username + ADMIN_DOMAIN, password).then(function (cred) {
          return adminDb.collection('admins').doc(cred.user.uid).get().then(function (s) {
            if (!s.exists) throw err('not-admin', 'this account is not an admin');
            setAdmin(cred.user);
          }).catch(function (e) {
            return adminAuth.signOut().then(function () { throw adminError(e); });
          });
        }).catch(function (e) { throw mapError(e); });
      },
      adminLogout: function () { setAdmin(null); return adminAuth.signOut(); },
      watchUsers: function (cb, max) {
        needAdmin();
        return adminDb.collection('users').orderBy('createdAt', 'desc').limit(max).onSnapshot(function (s) {
          safeCall(cb, s.docs.map(function (d) { return publicDoc(d.data()); }));
        }, snapshotError('watch users'));
      },
      getUser: function (uid) {
        needAdmin();
        if (isPublicId(uid)) {
          var self = this;
          return adminDb.collection('ids').doc(uid).get().then(function (s) { return s.exists ? self.getUser(s.data().uid) : null; },
            function (e) { throw adminError(e); });
        }
        var ref = adminDb.collection('users').doc(uid);
        return Promise.all([ref.get(), ref.collection('grants').get()]).then(function (r) {
          if (!r[0].exists) return null;
          var d = publicDoc(r[0].data());
          var rows = r[1].docs.map(function (g) { return Object.assign({ id: g.id }, g.data()); });
          d.pendingGrants = rows.filter(function (g) { return !g.applied; });
          d.grantedCoins = grantedCoins(rows);
          return d;
        }).catch(function (e) { throw adminError(e); });
      },
      setBanned: function (uid, banned, reason) {
        needAdmin();
        var batch = adminDb.batch();
        batch.update(adminDb.collection('users').doc(uid), { banned: banned, banReason: banned ? reason : '' });
        logEntry(batch, banned ? 'ban' : 'unban', uid, reason);
        return commit(batch);
      },
      grant: function (uid, amount, note, kind) {
        needAdmin();
        if (kind) return deposit(uid, amount, note);
        var batch = adminDb.batch();
        batch.set(adminDb.collection('users').doc(uid).collection('grants').doc(), {
          amount: amount, note: note, applied: false, createdAt: Date.now(), adminUid: adminUser.uid
        });
        logEntry(batch, 'grant', uid, (amount > 0 ? '+' : '') + amount + (note ? ' ' + note : ''));
        return commit(batch);
      },
      saveConfig: function (patch) {
        needAdmin();
        var main = Object.assign({}, patch), games = patch.customGames;
        delete main.customGames;
        var batch = adminDb.batch();
        if (Object.keys(main).length) batch.set(adminDb.collection('config').doc('app'), main, { mergeFields: Object.keys(main) });   // whole fields: a game removed from rtp must go
        logEntry(batch, 'config', 'app', patchDetail(patch));
        if (!games) return commit(batch);
        // One write per game: a single batch of large games would pass the request size limit.
        var col = adminDb.collection('games');
        return col.get().then(function (snap) {
          var keep = new Set(games.map(function (g) { return g.id; }));
          var writes = games.map(function (g) {
            var data = Object.assign({}, g);
            delete data.id;
            return col.doc(g.id).set(data);
          });
          snap.docs.forEach(function (d) { if (!keep.has(d.id)) writes.push(d.ref.delete()); });
          return Promise.all(writes);
        }).catch(function (e) { throw adminError(e); }).then(function () { return commit(batch); });
      },
      watchLog: function (cb) {
        needAdmin();
        return adminDb.collection('log').orderBy('time', 'desc').limit(200).onSnapshot(function (s) {
          safeCall(cb, s.docs.map(function (d) {
            var x = d.data();
            return { time: x.time, admin: x.admin, action: x.action, target: x.target, detail: x.detail };
          }));
        }, snapshotError('log'));
      }
    };
  }

  /* =================================================================
   * Public API
   * ================================================================= */
  var backend = FB ? firebaseBackend() : localBackend();
  var busy = false;                 // register/login in progress (Firebase mode)
  var authListeners = new Set();
  var userSubs = new Set();         // cancelled when the signed-in user changes
  var adminSubs = new Set();        // cancelled on admin logout
  var grantSub = null;
  var lastUid = null;

  var ready = backend.init();
  ready.catch(function (e) { console.warn('TS99 not ready:', e.code || e.message); });

  // Run fn after the backend is up (retries loading if it failed before).
  function run(fn) { return backend.init().then(fn); }

  function subscribe(start, set) {
    var off = null, dead = false;
    var stop = function () {
      dead = true;
      if (off) off();
      off = null;
      if (set) set.delete(stop);
    };
    if (set) set.add(stop);
    var p = run(function () { if (!dead) off = start(); });
    p.catch(function (e) { console.warn('TS99 subscribe failed:', e.code || e.message); if (set) set.delete(stop); });
    return handle(p, stop);
  }
  function cancelAll(set) { Array.from(set).forEach(function (stop) { stop(); }); }

  function uidNow() { var u = backend.currentUser(); return u ? u.uid : null; }
  // A publicId that arrives later is not a new sign-in, so it is not part of the comparison.
  function userKey(u) { return u ? JSON.stringify([u.uid, u.email, u.name]) : 'null'; }
  function needUid() {
    var uid = uidNow();
    if (!uid) throw err('bad-credentials', 'not signed in');
    return uid;
  }

  function announce() {
    var user = backend.currentUser();
    var uid = user ? user.uid : null;
    if (uid !== lastUid) {
      if (lastUid) { cancelAll(userSubs); grantSub = null; pending = null; }
      lastUid = uid;
    }
    authListeners.forEach(function (l) {
      var j = userKey(user);
      if (l.last !== j) { l.last = j; safeCall(l.cb, user); }
    });
  }
  ready.then(function () { backend.onAuth(function () { if (!busy) announce(); }); }, function () {});

  /* Saves are merged and spaced out to stay inside the free Firestore quota. */
  var SAVE_GAP = FB ? 4000 : 0;
  var pending = null, saveTimer = null, lastWrite = 0;
  function flushSave() {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    var job = pending;
    pending = null;
    if (!job) return Promise.resolve();
    if (job.uid !== uidNow()) { job.waiters.forEach(function (w) { w.reject(err('bad-credentials', 'user changed')); }); return Promise.resolve(); }
    lastWrite = Date.now();
    return backend.saveState(job.uid, job.clean).then(
      function () { job.waiters.forEach(function (w) { w.resolve(); }); },
      function (e) { job.waiters.forEach(function (w) { w.reject(e); }); });
  }
  function queueSave(uid, clean) {
    return new Promise(function (resolve, reject) {
      if (!pending || pending.uid !== uid) pending = { uid: uid, waiters: [] };
      pending.clean = clean;
      pending.waiters.push({ resolve: resolve, reject: reject });
      // Never longer than one gap, even if the phone clock was set back.
      var wait = Math.min(SAVE_GAP, Math.max(0, lastWrite + SAVE_GAP - Date.now()));
      if (!wait) flushSave();
      else if (!saveTimer) saveTimer = setTimeout(flushSave, wait);
    });
  }
  window.addEventListener('pagehide', function () { flushSave(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) flushSave(); });

  function authAction(fn) {
    return run(function () {
      busy = true;
      return fn().then(
        function () { busy = false; announce(); return backend.currentUser(); },
        function (e) { busy = false; announce(); throw e; });
    });
  }

  window.TS99 = {
    mode: FB ? 'firebase' : 'local',
    ready: ready,

    auth: {
      register: function (name, email, password, referralCode) {
        return run(function () {
          var d = checkRegistration(name, email, password), code = cleanCode(referralCode);
          return authAction(function () {
            return backend.register(d).then(function () {
              if (!code) return;
              // A bad or closed code never blocks the new account.
              return backend.claimReferral(backend.currentUser().uid, code).catch(function (e) { console.warn('TS99 referral not added:', e.code || e.message); });
            });
          });
        });
      },
      login: function (email, password) {
        return authAction(function () { return backend.login(loginId(email), String(password || '')); });
      },
      google: function (referralCode, idToken) {
        var code = cleanCode(referralCode);
        return authAction(function () { return backend.google(code, idToken); });
      },
      logout: function () {
        return run(function () {
          // Offline, do not let a pending save block logout.
          return Promise.race([flushSave(), new Promise(function (res) { setTimeout(res, 2500); })])
            .then(function () { cancelAll(userSubs); grantSub = null; return backend.logout(); })
            .then(announce);
        });
      },
      resetPassword: function (email) { return run(function () { return backend.resetPassword(cleanEmail(email)); }); },
      onChange: function (cb) {
        var entry = { cb: cb, last: undefined };
        authListeners.add(entry);
        var p = run(function () {
          if (authListeners.has(entry) && !busy) {
            var user = backend.currentUser();
            lastUid = user ? user.uid : null;
            entry.last = userKey(user);
            safeCall(cb, user);
          }
        });
        p.catch(function () {});
        return handle(p, function () { authListeners.delete(entry); });
      }
    },

    user: {
      watch: function (cb) {
        return subscribe(function () { return backend.watchUser(needUid(), cb); }, userSubs);
      },
      save: function (state) {
        return run(function () { return queueSave(needUid(), cleanState(state)); });
      },
      takeGrants: function (cb) {
        if (grantSub) grantSub();
        var done, first = new Promise(function (res) { done = res; });
        var sub = subscribe(function () {
          return backend.watchGrants(needUid(), function (grants) { safeCall(cb, grants); }, done);
        }, userSubs);
        grantSub = sub;
        // Resolves after the first check, so callers can await it.
        var p = sub.then(function () {
          return Promise.race([first, new Promise(function (res) { setTimeout(res, 3000); })]);
        });
        return handle(p, sub);
      }
    },

    referral: {
      myCode: function () { return run(function () { return backend.myCode(needUid()); }); },
      watch: function (cb) { return subscribe(function () { return backend.watchMyReferrals(needUid(), cb); }, userSubs); }
    },

    rewards: {
      watch: function (cb) { return subscribe(function () { return backend.watchRewards(needUid(), cb); }, userSubs); },
      claim: function (id) {
        return run(function () {
          id = String(id);
          if (!/^[A-Za-z0-9]{1,60}$/.test(id)) throw err('bad-input', 'no such reward');
          return backend.claimReward(needUid(), id);
        });
      }
    },

    vip: {
      watch: function (cb) { return subscribe(function () { return backend.watchVip(needUid(), cb); }, userSubs); },
      request: function (r) { return run(function () { return backend.requestVip(needUid(), cleanVipRequest(r)); }); }
    },

    photo: {
      watch: function (cb) { return subscribe(function () { return backend.watchPhoto(needUid(), cb); }, userSubs); },
      save: function (image) { return run(function () { return backend.savePhoto(needUid(), cleanPhoto(image)); }); }
    },

    banners: {
      watch: function (cb) { return subscribe(function () { return backend.watchBanners(cb); }, null); }
    },

    games: {
      watchFiles: function (cb) { return subscribe(function () { return backend.watchFiles(cb); }, null); },
      loadFile: function (gameId) { return run(function () { return backend.loadFile(gameKey(gameId)); }); }
    },

    config: {
      watch: function (cb) { return subscribe(function () { return backend.watchConfig(cb); }, null); }
    },

    admin: {
      login: function (username, password) {
        return run(function () { return backend.adminLogin(String(username || '').trim(), String(password || '')); });
      },
      logout: function () {
        return run(function () { cancelAll(adminSubs); return backend.adminLogout(); });
      },
      onChange: function (cb) { return subscribe(function () { return backend.onAdmin(cb); }, null); },
      watchUsers: function (cb, max) { max = max > 0 ? max : 500; return subscribe(function () { return backend.watchUsers(cb, max); }, adminSubs); },
      getUser: function (uid) { return run(function () { return backend.getUser(String(uid)); }); },
      setBanned: function (uid, banned, reason) {
        return run(function () { return backend.setBanned(String(uid), !!banned, str(reason, 200)); });
      },
      grant: function (uid, amount, note, kind) {
        return run(function () {
          kind = kind || '';
          if (kind && kind !== 'deposit') throw err('bad-input', 'unknown kind');
          amount = checkGrant(amount);
          if (kind && amount < 0) throw err('bad-input', 'a deposit must be positive');
          return backend.grant(String(uid), amount, str(note, 200), kind);
        });
      },
      addBanner: function (b) { return run(function () { return backend.addBanner(cleanBanner(b)); }); },
      removeBanner: function (id) { return run(function () { return backend.removeBanner(String(id)); }); },
      watchBanners: function (cb) { return subscribe(function () { return backend.watchBanners(cb, true); }, adminSubs); },
      setGameFile: function (gameId, html) { return run(function () { return backend.setGameFile(gameKey(gameId), cleanGameFile(html)); }); },
      removeGameFile: function (gameId) { return run(function () { return backend.removeGameFile(gameKey(gameId)); }); },
      saveConfig: function (partial) { return run(function () { return backend.saveConfig(cleanPatch(partial)); }); },
      watchReferrals: function (cb) { return subscribe(function () { return backend.watchReferrals(cb); }, adminSubs); },
      decideReferral: function (id, approve, reward) {
        return run(function () { return backend.decideReferral(String(id), !!approve, approve && reward ? checkGrant(Math.abs(reward)) : 0); });
      },
      watchVip: function (cb) { return subscribe(function () { return backend.watchVipAll(cb); }, adminSubs); },
      decideVip: function (uid, action, days) {
        return run(function () {
          if (['approve', 'reject', 'cancel'].indexOf(action) < 0) throw err('bad-input', 'unknown action');
          return backend.decideVip(String(uid), action, days);
        });
      },
      getPhoto: function (uid) { return run(function () { return backend.getPhoto(String(uid)); }).then(function (v) { return PHOTO.test(v) ? v : ''; }); },
      removePhoto: function (uid) { return run(function () { return backend.removePhoto(String(uid)); }); },
      log: function (cb) { return subscribe(function () { return backend.watchLog(cb); }, adminSubs); }
    }
  };
})();

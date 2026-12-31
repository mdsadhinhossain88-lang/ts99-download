// Forced update: when a newer release is online, the app is blocked until it is taken.
// Loaded first in both apps: <script src="update.js?v=ID" data-release="ID">. core/release.py stamps the ID.
(function () {
  'use strict';
  var me = document.currentScript.getAttribute('data-release');
  if (!me || !/^https?:$/.test(location.protocol)) return;
  var KEY = 'ts99_update:' + location.pathname.replace(/index\.html$/, '');
  var PENDING = KEY + ':pending';
  var shell = Number((/TS99Android\/(\d+)/.exec(navigator.userAgent) || [])[1] || 0);
  var admin = /admin/i.test(document.title);
  var APK = 'https://github.com/mdsadhinhossain88-lang/ts99-download/releases/latest/download/TS99.apk';
  var latest = null, box = null, working = false;

  function el(tag, css, text) {
    var e = document.createElement(tag);
    e.style.cssText = css;
    if (text) e.textContent = text;
    return e;
  }
  function block(title, text, label, action) {
    if (!document.body) return document.addEventListener('DOMContentLoaded', function () { block(title, text, label, action); });
    if (box) box.remove();
    box = el('div', 'position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(6,6,20,.94);font-family:system-ui,sans-serif');
    box.setAttribute('role', 'alertdialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', title);
    var card = el('div', 'max-width:360px;width:100%;box-sizing:border-box;padding:26px 22px;border-radius:20px;background:#fff;color:#14183a;text-align:center');
    card.appendChild(el('div', 'font-size:40px', '⬆️'));
    card.appendChild(el('h2', 'margin:8px 0;font-size:22px', title));
    card.appendChild(el('p', 'margin:0 0 18px;line-height:1.6;color:#475069', text));
    if (label) {
      var b = el('button', 'width:100%;min-height:54px;border:0;border-radius:14px;background:linear-gradient(90deg,#e0a03a,#f8d27c);color:#2b1703;font:800 17px system-ui,sans-serif', label);
      b.type = 'button';
      b.onclick = function () { action(b); };
      card.appendChild(b);
    }
    box.appendChild(card);
    document.body.appendChild(box);
    Array.prototype.forEach.call(document.body.children, function (c) { if (c !== box) c.inert = true; });
  }
  function clear() {
    if (!box) return;
    box.remove();
    box = null;
    Array.prototype.forEach.call(document.body.children, function (c) { c.inert = false; });
  }

  // Refresh every changed file past the browser cache, drop the offline copy, start again.
  function update(button) {
    if (working) return;
    working = true;
    button.disabled = true;
    button.textContent = 'আপডেট হচ্ছে…';
    var files = (latest.files || []).filter(function (f) { return f.indexOf('assets/') !== 0; });
    Promise.all(files.map(function (f) {
      return fetch(f, { cache: 'reload' }).then(function (r) { if (!r.ok) throw new Error(f); return r.blob(); });
    })).then(function () {
      var sw = navigator.serviceWorker;
      return Promise.all([
        sw ? sw.getRegistration().then(function (r) { return r && r.unregister(); }) : null,
        window.caches ? caches.keys().then(function (keys) {
          return Promise.all(keys.filter(function (k) { return /^ts99(app|-admin)-/.test(k); }).map(function (k) { return caches.delete(k); }));
        }) : null
      ]);
    }).then(function () {
      localStorage.setItem(KEY, latest.release);       // only this button accepts a release
      localStorage.removeItem(PENDING);
      location.reload();
    }).catch(function () {
      working = false;
      button.disabled = false;
      button.textContent = 'আবার চেষ্টা করুন';
    });
  }

  function newRelease() {
    block('নতুন আপডেট এসেছে', 'অ্যাপ চালাতে হলে আপডেট করুন। আপনার অ্যাকাউন্ট আর কয়েন ঠিক থাকবে।', 'আপডেট করুন', update);
  }
  function judge(v) {
    latest = v;
    if (shell && v.apk > shell) {
      block('নতুন অ্যাপ লাগবে', admin ? 'নতুন TS99 Admin APK বসান।' : 'নতুন APK নামিয়ে "Install" চাপুন। অ্যাকাউন্ট আর কয়েন ঠিক থাকবে।',
        admin ? '' : 'ডাউনলোড করুন', function () { location.href = APK; });
    } else if (v.release !== me || (localStorage.getItem(KEY) || me) !== v.release) {
      localStorage.setItem(PENDING, '1');
      newRelease();
    } else {
      localStorage.setItem(KEY, me);                   // first run, or already up to date
      localStorage.removeItem(PENDING);
      clear();
    }
  }
  function check() {
    if (working) return;
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('no version'); return r.json(); })
      .then(function (v) { if (v && typeof v.release === 'string') judge(v); })
      .catch(function () {});       // offline: keep whatever is already decided
  }

  // Opened offline after an update was seen but not taken: stay blocked.
  if (localStorage.getItem(PENDING)) {
    latest = { files: [] };
    block('আপডেট বাকি আছে', 'ইন্টারনেট চালু করে অ্যাপটা আবার খুলুন, তারপর আপডেট করুন।', '', null);
  }
  check();
  setInterval(check, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
  window.addEventListener('online', check);
})();

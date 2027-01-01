// Automatic update: when a newer release is online, the app takes it by itself (no button).
// It waits while a game is open or something is being typed. Only a new APK needs the user.
// Loaded first in both apps: <script src="update.js?v=ID" data-release="ID">. core/release.py stamps the ID.
(function () {
  'use strict';
  var me = document.currentScript.getAttribute('data-release');
  if (!me || !/^https?:$/.test(location.protocol)) return;
  var KEY = 'ts99_update:' + location.pathname.replace(/index\.html$/, '');
  var TRIED = KEY + ':tried';
  var shell = Number((/TS99Android\/(\d+)/.exec(navigator.userAgent) || [])[1] || 0);
  var admin = /admin/i.test(document.title);
  var APK = 'https://github.com/mdsadhinhossain88-lang/ts99-download/releases/latest/download/TS99.apk';
  var latest = null, box = null, working = false, waiting = 0;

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
  function update() {
    if (working) return;
    working = true;
    block('আপডেট হচ্ছে…', 'এক মুহূর্ত অপেক্ষা করুন। আপনার অ্যাকাউন্ট আর কয়েন ঠিক থাকবে।');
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
      localStorage.setItem(TRIED, latest.release + ' ' + Date.now());
      location.reload();
    }).catch(function () {          // connection dropped: keep using the app, try again at the next check
      working = false;
      clear();
    });
  }

  // Never reload in the middle of a game round or while a field is being filled in.
  function busy() {
    var a = document.activeElement;
    return window.ts99Playing || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.value);
  }
  function whenFree() {
    if (waiting) return;
    if (!busy()) return update();
    waiting = setInterval(function () {
      if (busy()) return;
      clearInterval(waiting);
      waiting = 0;
      update();
    }, 2000);
  }
  function judge(v) {
    latest = v;
    if (shell && v.apk > shell) {
      block('নতুন অ্যাপ লাগবে', admin ? 'নতুন TS99 Admin APK বসান।' : 'নতুন APK নামিয়ে "Install" চাপুন। অ্যাকাউন্ট আর কয়েন ঠিক থাকবে।',
        admin ? '' : 'ডাউনলোড করুন', function () { location.href = APK; });
    } else if (v.release !== me) {
      var tried = (localStorage.getItem(TRIED) || '').split(' ');
      // A server still handing out the old page must not cause a reload loop.
      if (tried[0] !== v.release || Date.now() - Number(tried[1]) > 120000) whenFree();
    } else {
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

  check();
  setInterval(check, 20000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
  window.addEventListener('online', check);
})();

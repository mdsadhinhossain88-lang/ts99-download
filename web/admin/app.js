/* Screens show the coin symbol instead of the word "coins", without "virtual"/"demo".
   Used by both apps. Shares n.__src / n.__out with the language switcher, so it still translates from the original text. */
(function () {
	"use strict";
	// The app's own gold coin, as a one-glyph colour font (client/make_coin_font.py).
	var S = "🪙", FONT = "TS99Coin";
	try {
		var face = new FontFace(FONT, "url(data:font/ttf;base64,AAEAAAAMAIAAAwBAQ09MUgAqAEAAAADMAAAAMENQQUy2+/KUAAAA/AAAACpPUy8ySXtidgAAASgAAABgY21hcAAS9WcAAAGIAAAAKGdseWaWdpZfAAABsAAACIBoZWFkYwdDogAACjAAAAA2aGhlYQduAyoAAApoAAAAJGhtdHgjKAAAAAAKjAAAACRsb2NhAAAkkAAACrAAAAAobWF4cAAOAMoAAArYAAAAIG5hbWUFuRYUAAAK+AAAAHRwb3N0/58AMgAAC2wAAAAgAAAAAQAAAA4AAAAUAAcAAQAAAAcAAgAAAAMAAQAEAAIABQADAAYABAAHAAUACAAGAAAABwABAAcAAAAOAAAAUo//AHjE/0zS//+o8///GrT1/wA6a//g+///AAAAAwPoAZAABQAAAooCWAAAAEsCigJYAAABXgAyASwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVFM5OQBA/////wOE/zgAAAOEAMgAAAABAAAAAAH0ArwAAAAgAAEAAAABAAMACgAAAAwADAAAAAAAHAAAAAAAAAABAAH6mQAB+pkAAAABAAEAE/+HA9UDSQAvAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB9AA/AD4AOwA5ADQALwAqACMAHAAUAAwABP/8//T/7P/k/93/1v/R/8z/x//F/8L/wf/B/8L/xf/H/8z/0f/W/93/5P/s//T//AAEAAwAFAAcACMAKgAvADQAOQA7AD4DSf/8//T/7P/k/93/1v/R/8z/x//F/8L/wf/B/8L/xf/H/8z/0f/W/93/5P/s//T//AAEAAwAFAAcACMAKgAvADQAOQA7AD4APwA/AD4AOwA5ADQALwAqACMAHAAUAAwAAQAT/4cD1QNJAC8AAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH0AD8APgA7ADkANAAvACoAIwAcABQADAAE//z/9P/s/+T/3f/W/9H/zP/H/8X/wv/B/8H/wv/F/8f/zP/R/9b/3f/k/+z/9P/8AAQADAAUABwAIwAqAC8ANAA5ADsAPgNJ//z/9P/s/+T/3f/W/9H/zP/H/8X/wv/B/8H/wv/F/8f/zP/R/9b/3f/k/+z/9P/8AAQADAAUABwAIwAqAC8ANAA5ADsAPgA/AD8APgA7ADkANAAvACoAIwAcABQADAABAD7/sgOqAx4ALwAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAfQAOQA4ADYANAAvACsAJgAgABkAEwALAAT//P/1/+3/5//g/9r/1f/R/8z/yv/I/8f/x//I/8r/zP/R/9X/2v/g/+f/7f/1//wABAALABMAGQAgACYAKwAvADQANgA4Ax7//P/1/+3/5//g/9r/1f/R/8z/yv/I/8f/x//I/8r/zP/R/9X/2v/g/+f/7f/1//wABAALABMAGQAgACYAKwAvADQANgA4ADkAOQA4ADYANAAvACsAJgAgABkAEwALAAEAS//oA3gDFAAvAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB4QA1ADQAMwAvAC0AKAAjAB0AGAARAAoABP/8//b/7//o/+P/3f/Y/9P/0f/N/8z/y//L/8z/zv/Q/9T/2P/d/+L/6f/v//X//QADAAsAEQAXAB4AIwAoACwAMAAyADQDFP/9//X/7//p/+L/3f/Y/9T/0P/O/8z/y//L/8z/zf/R/9T/2P/d/+L/6f/u//b//QADAAoAEgAXAB4AIwAoACwALwAzADQANQA1ADQAMgAwACwAKAAjAB4AFwARAAsAAQCQAAQDWALMAC8AAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH0AC4ALgAsACoAJwAjAB8AGgAUAA8ACQAD//3/9//x/+z/5v/h/93/2f/W/9T/0v/S/9L/0v/U/9b/2f/d/+H/5v/s//H/9//9AAMACQAPABQAGgAfACMAJwAqACwALgLM//3/9//x/+z/5v/h/93/2f/W/9T/0v/S/9L/0v/U/9b/2f/d/+H/5v/s//H/9//9AAMACQAPABQAGgAfACMAJwAqACwALgAuAC4ALgAsACoAJwAjAB8AGgAUAA8ACQABALUAHQM/AqcALwAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAfoAKwApACkAJgAjACAAHAAYABMADQAIAAP//f/4//P/7f/o/+T/4P/d/9r/1//X/9X/1v/W/9j/2v/c/+D/5P/p/+3/8v/4//0AAwAIAA4AEwAXABwAIAAkACYAKAAqAqf//f/4//L/7f/p/+T/4P/c/9r/2P/W/9b/1f/X/9f/2v/d/+D/5P/o/+3/8//4//0AAwAIAA0AEwAYABwAIAAjACYAKQApACsAKgAqACgAJgAkACAAHAAXABMADgAIAAIBWQBVAqgCVgA5AD0AAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBApj/6P/a/9P/0P/Q/9T/2//m//cACwAaACYALQArACMAGwATAAoAA//9//f/7f/m/+L/4f/l/+3/8f/CABgAJgAtADAAMAAsACUAGgAJ//X/5v/a/9P/1f/d/+X/7f/2//0AAwAJABMAGgAeAB8AGwATAA//iQAAADsAAAHnAB0AGgAPAAX/+f/w/+T/2//U/9T/3P/l//H/+v/9//b/8//z//T/9f/y//P/9v/8AAMACQANABT/0P/i/+f/8P/8AAYAEQAbACUALAAsACUAGgAQAAUABAAJAA0ADgALAAwADQAOAAkABP/+//f/8//sAJ/9/wAAAgEAAgFKAGgCmAJoADkAPQAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECiP/o/9r/0//Q/9D/1P/b/+f/9wAKABsAJQAtACwAIgAbABMACgAD//7/9v/u/+b/4f/i/+X/7P/x/8MAFwAnAC0AMAAwACwAJQAZAAn/9v/l/9r/1P/U/93/5v/t//b//QACAAoAEgAaAB4AHwAbABQADv+JAAAAPAAAAfoAHQAaAA8ABP/6/+//5f/b/9T/1P/c/+X/8P/7//3/9v/z//L/9f/0//P/8//2//wAAwAJAA0AE//Q/+P/5v/x//wABgARABsAJQAsACwAJAAbABAABQADAAoADQAOAAsADAANAA0ACgAE//3/9//z/+0Anv4AAAACAAABAAAAAQAAAAAAAF8PPPUACwPoAAAAAAAAAAAAAAAAAAAAAAAA/zgD6AOEAAAACAACAAEAAAAAAAEAAAOE/zgAAAPoAAAAAAPoAAEAAAAAAAAAAAAAAAAAAAAJA+gAAAPoAAAD6AAAA+gAAAPoAAAD6AAAA+gAAAPoAAAD6AAAAAAAAAAAAAAAAAD+AAAB/AAAAvoAAAP4AAAE9gAABfQAAAc6AAAIgAABAAAACQDIAAQAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAABAA2AAMAAQQJAAEAEAAAAAMAAQQJAAIADgAQAAMAAQQJAAQAEAAeAAMAAQQJAAYAEAAuAFQAUwA5ADkAQwBvAGkAbgBSAGUAZwB1AGwAYQByAFQAUwA5ADkAQwBvAGkAbgBUAFMAOQA5AEMAbwBpAG4AAwAAAAAAAP+cADIAAAAAAAAAAAAAAAAAAAAAAAAAAA==)", { unicodeRange: "U+1FA99" });
		document.fonts.add(face);
		face.load();
	} catch (e) {}
	// A text with the coin asks for that font first; everything else keeps its own font.
	function paint(el) {
		if (el && el.nodeName === "OPTION") paint(el.closest("select")); // the closed list shows the select's font
		if (!el || !el.style || el.__coin) return;
		el.__coin = true;
		el.style.fontFamily = FONT + "," + (getComputedStyle(el).fontFamily || "sans-serif");
	}

	var HAS = /virtual|demo|coin|ভার্চু|ডেমো|ক(?:য়|য়)েন/i;
	var RULES = [
		[/\bdemo (?:coins|credits) only\.?(?: tap to close\.?)?/gi, ""],
		[/\bdemo (?:play|credits) only\s*•\s*|\bdemo play\s*•\s*/gi, ""],
		[/\b(?:virtual|demo|(?:non-redeemable )?entertainment|reward)[\s-]+(?=(?:(?:virtual|entertainment|reward)[\s-]+)*(?:coins?|credits?)\b)/gi, ""],
		[/\bnon-redeemable\s+(?=coins?\b|credits?\b)/gi, ""],
		[/\b(?:virtual|demo)[\s-]+/gi, ""],
		[/(?:ভার্চুয়াল|ভার্চুয়াল|ডেমো)\s*/g, ""],
		[/\bcoins\b/gi, S],
		[/\bcoin(?= (?:payout|return|stake|multipliers?|score|cost|button|account|fish|on screen)\b)/gi, S],
		[/ক(?:য়|য়)েনের/g, S + "-এর"],
		[/ক(?:য়|য়)েন(?!\s*টস)/g, S],
		[/(🪙)(\s*[\d,]+)\s*\1/g, "$1$2"],
		[/(🪙)(\s*\1)+/g, "$1"],
		[/(🪙)\s*:/g, "$1"]
	];
	function clean(s) {
		if (typeof s !== "string" || !HAS.test(s)) return s;
		for (var i = 0; i < RULES.length; i++) s = s.replace(RULES[i][0], RULES[i][1]);
		return s;
	}
	// Player app only (window.ts99App): no win-rate claims, and the button names the admin chose.
	var labels = {};
	try { if (window.ts99App) labels = JSON.parse(localStorage.getItem("ts99_labels")) || {}; } catch (e) {}
	function has(k) { return Object.prototype.hasOwnProperty.call(labels, k); }
	function rename(s) {
		if (typeof s !== "string") return s;
		var t = s.trim();
		if (!t) return s;
		if (has(t)) return s.replace(t, function () { return labels[t]; });
		// keep icons in front and counts like "(81)" behind
		var m = t.match(/^([^A-Za-z0-9\u0980-\u09FF]*)([\s\S]*?)([\s0-9\u09E6-\u09EF()!.:\u2192\u203a\u00bb\u25b6\u2713-]*)$/);
		if (!m || !has(m[2])) return s;
		return s.replace(t, function () { return m[1] + labels[m[2]] + m[3]; });
	}
	function noRtp(s) {
		if (!window.ts99App || typeof s !== "string" || !/RTP|returns about/.test(s)) return s;
		return s.replace(/\s*[|\u2022,]\s*RTP \d+(\.\d+)?%/g, "").replace(/RTP \d+(\.\d+)?%\s*[|\u2022,.]?\s*/g, "").replace(/On average it returns about \d+(\.\d+)?% of the bet\.?/g, "");
	}
	function final(s) { return rename(clean(noRtp(s))); }
	window.ts99Clean = final;

	var SKIP = /^(SCRIPT|STYLE|TEXTAREA)$/;
	var ATTRS = ["placeholder", "aria-label", "title", "alt"];
	function text(n, again) {
		var v = n.nodeValue;
		if (n.parentNode && SKIP.test(n.parentNode.nodeName)) return;
		if (v.indexOf(S) >= 0) paint(n.parentElement); // also texts the translator already cleaned
		if (n.__out === v && !again) return;
		var source = n.__out === v && n.__src !== undefined ? n.__src : v;
		var c = final(source);
		if (c !== v) { n.__src = source; n.__out = c; n.nodeValue = c; }
		if (c.indexOf(S) >= 0) paint(n.parentElement);
	}
	function attrs(el) {
		ATTRS.forEach(function (a) {
			var v = el.getAttribute(a), c = v && clean(v);
			if (c !== v) el.setAttribute(a, c);
		});
	}
	function walk(n) {
		if (n.nodeType === 3) return text(n);
		if (n.nodeType !== 1 || SKIP.test(n.nodeName) || n.isContentEditable) return;
		attrs(n);
		for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
	}
	function start() {
		walk(document.body);
		new MutationObserver(function (list) {
			list.forEach(function (m) {
				if (m.type === "characterData") text(m.target);
				else if (m.type === "attributes") attrs(m.target);
				else m.addedNodes.forEach(walk);
			});
		}).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
	}
	function again(n) {
		if (n.nodeType === 3) return text(n, true);
		if (n.nodeType === 1 && !SKIP.test(n.nodeName)) for (var c = n.firstChild; c; c = c.nextSibling) again(c);
	}
	window.ts99SetLabels = function (map) {
		var next = map && typeof map === "object" ? map : {};
		if (JSON.stringify(next) === JSON.stringify(labels)) return;
		labels = next;
		var lang = "";
		try { localStorage.setItem("ts99_labels", JSON.stringify(labels)); lang = localStorage.getItem("rp_lang") || ""; } catch (e) {}
		// The language switcher keeps the original texts, so let it redraw when it is on.
		if (lang && window.appLang) window.appLang.set(lang); else again(document.body);
	};
	// After the language switcher's own observer, which is set up on the same event.
	if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
	else start();

	// Text drawn on canvases and in system dialogs.
	var P = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
	if (P) ["fillText", "strokeText", "measureText"].forEach(function (f) {
		var original = P[f];
		P[f] = function (s) {
			var a = [].slice.call(arguments);
			a[0] = clean(s);
			if (typeof a[0] !== "string" || a[0].indexOf(S) < 0) return original.apply(this, a);
			var font = this.font;
			this.font = font.replace(/([\d.]+(?:px|pt|em|rem)(?:\/[\d.]+\w*)?\s+)/, "$1" + FONT + ",");
			var out = original.apply(this, a);
			this.font = font;
			return out;
		};
	});
	["alert", "confirm", "prompt"].forEach(function (f) {
		var original = window[f];
		window[f] = function (s) { var a = [].slice.call(arguments); a[0] = clean(s); return original.apply(window, a); };
	});
})();
// TS99 Admin. All user supplied text goes to the DOM through textContent / text nodes only.
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  // GitHub Pages cannot send X-Frame-Options, so the panel refuses to work inside another site's frame.
  if (window.top !== window.self) { document.body.replaceChildren("TS99 Admin"); return; }
  const GAMES = window.TS99_GAMES || [];
  const GAME_NAME = new Map(GAMES.map((g) => [g.id, g.name]));
  const MAX_AMOUNT = 1000000000;
  const MAX_GAME_HTML = 200000;
  const MAX_GAMES = 100;
  const MAX_START = 10000000;
  const MAX_FILE_HTML = 4 * 1024 * 1024; // replacement of a built-in game (bytes)
  const MAX_BANNER = 600000; // data URL characters
  const COVERS = window.TS99_COVERS || {};

  // ---------- small helpers ----------
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith("on")) el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === "class") el.className = v;
      else if (k === "value" || k === "checked") el[k] = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) {
      if (kid == null || kid === false) continue;
      el.append(kid instanceof Node ? kid : document.createTextNode(String(plain(kid))));
    }
    return el;
  }
  // Player state is written by the player, so any value in it can be the wrong type on purpose.
  const plain = (v) => (v != null && typeof v === "object" ? "?" : v);
  const num = (v) => { const n = Number(plain(v)); return Number.isFinite(n) ? n : 0; };
  const obj = (v) => (v && typeof v === "object" ? v : {});
  const fmt = (n) => Math.round(num(n)).toLocaleString("en-US");
  function toMs(t) {
    if (!t) return 0;
    if (typeof t === "number") return t;
    if (typeof t.toMillis === "function") return t.toMillis();
    if (Number.isFinite(t.seconds)) return t.seconds * 1000;
    return Date.parse(plain(t)) || 0;
  }
  const when = (t) => (toMs(t) ? new Date(toMs(t)).toLocaleString("bn-BD", { dateStyle: "medium", timeStyle: "short" }) : "—");
  const balanceOf = (u) => num(u.balance ?? u.state?.balance);
  const historyOf = (u) => (Array.isArray(u.state?.history) ? u.state.history : []);
  const nameOf = (u) => u.name || u.email || u.uid || "—";
  const isToday = (t) => toMs(t) >= new Date().setHours(0, 0, 0, 0);
  const publicIdOf = (u) => (typeof u.publicId === "string" && u.publicId) || "";
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  const ERRORS = {
    "bad-credentials": "ইউজারনেম বা পাসওয়ার্ড ভুল।",
    "not-admin": "এই অ্যাকাউন্ট অ্যাডমিন নয়।",
    "offline": "ইন্টারনেট সংযোগ নেই।",
    "banned": "এই অ্যাকাউন্ট ব্যান করা।",
    "weak-password": "পাসওয়ার্ড খুব দুর্বল।"
  };
  const errText = (e) => ERRORS[e && e.code] || "কাজটা হয়নি। আবার চেষ্টা করুন।";

  let toastTimer;
  const toastEl = $("toast"); // kept here: a dialog that replaces its content must not lose it
  function toast(msg, bad) {
    const t = toastEl;
    t.textContent = msg;
    t.className = "toast on" + (bad ? " bad" : "");
    // a modal dialog sits in the top layer, so the message has to live inside it to be visible
    ($("dlg").open ? $("dlg") : document.body).append(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.className = "toast"; }, 2600);
  }

  // Run one admin write: button disabled meanwhile, result shown as a toast.
  async function act(button, work, ok) {
    if (button) button.disabled = true;
    try {
      await work();
      toast(ok);
      return true;
    } catch (e) {
      console.warn("admin action failed", e && (e.code || e.message));
      toast(errText(e), true);
      return false;
    } finally {
      if (button) button.disabled = false;
    }
  }

  // ---------- state ----------
  let users = [];
  let config = {};
  let logs = [];
  let tab = "dash";
  let refreshView = null; // updates the live parts of the current tab without touching typed input
  let openUid = null;
  let refreshUser = null;

  const cfg = (key) => (Array.isArray(config[key]) ? config[key] : []);
  const save = (partial) => window.TS99.admin.saveConfig(partial);

  // ---------- dialog ----------
  const dlg = $("dlg");
  function openDialog(title, ...body) {
    stopPreview();
    refreshUser = null;
    dlg.replaceChildren(
      h("div", { class: "dlg-head" }, h("h2", { id: "dlgTitle" }, title),
        h("button", { class: "btn sm", type: "button", onClick: () => dlg.close() }, "বন্ধ")),
      ...body);
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }
  dlg.addEventListener("close", () => {
    if (dlg.open) return; // the event arrives late: another dialog is already showing
    openUid = null;
    refreshUser = null;
    stopPreview();
    document.body.append(toastEl);
    dlg.replaceChildren();
  });

  // ---------- dashboard ----------
  function viewDash(root) {
    const stats = h("div", { class: "cards" });
    const top = h("ul", { class: "list" });
    const recent = h("ul", { class: "list" });
    const status = h("div", { class: "card row" });
    root.append(h("h1", null, "ড্যাশবোর্ড"), stats, status,
      h("div", { class: "two" },
        h("section", null, h("h2", null, "সবচেয়ে বেশি কয়েন"), top),
        h("section", null, h("h2", null, "শেষ যারা এসেছে"), recent)));
    refreshView = () => {
      const stat = (label, value) => h("div", { class: "card stat" }, h("b", null, fmt(value)), label);
      stats.replaceChildren(
        stat(users.length < userMax ? "মোট ইউজার" : "আনা হয়েছে (নতুনরা)", users.length),
        stat("আজ সক্রিয়", users.filter((u) => isToday(u.lastSeen)).length),
        stat("মোট কয়েন", users.reduce((s, u) => s + balanceOf(u), 0)),
        stat("ব্যান করা", users.filter((u) => u.banned).length));
      status.replaceChildren(
        h("span", { class: "chip " + (config.maintenance ? "bad" : "good") }, config.maintenance ? "মেইনটেন্যান্স চালু" : "অ্যাপ চালু আছে"),
        h("span", { class: "chip" }, "লুকানো গেম: " + cfg("disabledGames").length),
        h("span", { class: "chip" }, "নিজের যোগ করা গেম: " + cfg("customGames").length),
        h("span", { class: "chip" }, config.announcement?.text ? "ঘোষণা চলছে" : "কোনো ঘোষণা নেই"));
      const rows = (list, side) => list.length ? list.map((u) => userRow(u, side(u))) : [h("li", { class: "muted" }, "এখনো কোনো ইউজার নেই।")];
      top.replaceChildren(...rows([...users].sort((a, b) => balanceOf(b) - balanceOf(a)).slice(0, 5), (u) => fmt(balanceOf(u))));
      recent.replaceChildren(...rows([...users].sort((a, b) => toMs(b.lastSeen) - toMs(a.lastSeen)).slice(0, 5), (u) => when(u.lastSeen)));
    };
  }

  // ---------- users ----------
  // Profile pictures are read once per admin session.
  const photos = new Map();
  const photoOf = (uid) => {
    if (!photos.has(uid)) photos.set(uid, window.TS99.admin.getPhoto(uid).catch(() => { photos.delete(uid); return ""; }));
    return photos.get(uid);
  };
  function avatarOf(u) {
    const box = h("span", { class: "avatar", "aria-hidden": "true" }, Array.from(String(nameOf(u)))[0].toUpperCase());
    photoOf(u.uid).then((src) => { if (src) box.replaceChildren(h("img", { src, alt: "" })); });
    return box;
  }
  function photoCard(uid) {
    const card = h("div", { class: "card photo" });
    card.hidden = true;
    photos.delete(uid); // an opened user shows the latest picture
    photoOf(uid).then((src) => {
      if (!src) return;
      const remove = h("button", { class: "btn danger sm", type: "button", onClick: async (e) => {
        if (!confirm("এই ইউজারের প্রোফাইল ছবি সরাবেন?")) return;
        if (await act(e.currentTarget, () => window.TS99.admin.removePhoto(uid), "ছবি সরানো হলো।")) { photos.delete(uid); card.hidden = true; refresh(); }
      } }, "ছবি সরান");
      card.replaceChildren(h("img", { src, alt: "প্রোফাইল ছবি" }), remove);
      card.hidden = false;
    });
    return card;
  }

  function userRow(u, side) {
    return h("li", null, h("button", { class: "item", type: "button", onClick: () => openUser(u.uid) },
      avatarOf(u),
      h("span", { class: "grow" }, h("b", null, nameOf(u)), h("br"), h("span", { class: "muted small" }, [publicIdOf(u), u.email].filter(Boolean).join(" · "))),
      isVip(u.uid) ? h("span", { class: "chip good" }, "👑 VIP") : null,
      u.banned ? h("span", { class: "chip bad" }, "ব্যান") : null,
      h("span", { class: "gold small" }, side)));
  }

  function viewUsers(root) {
    let limit = 100;
    const search = h("input", { type: "search", placeholder: "আইডি (TS…), নাম বা ইমেইল", "aria-label": "ইউজার খুঁজুন", maxlength: 80 });
    const filter = h("select", { "aria-label": "ফিল্টার" },
      h("option", { value: "all" }, "সব ইউজার"), h("option", { value: "today" }, "আজ সক্রিয়"), h("option", { value: "banned" }, "ব্যান করা"));
    const sort = h("select", { "aria-label": "সাজানো" },
      h("option", { value: "seen" }, "শেষ দেখা"), h("option", { value: "coins" }, "কয়েন"), h("option", { value: "new" }, "নতুন যোগ"), h("option", { value: "name" }, "নাম"));
    const count = h("p", { class: "muted small" });
    const list = h("ul", { class: "list cols" });
    const more = h("button", { class: "btn wide", type: "button", onClick: () => { limit += 100; refreshView(); } }, "আরও দেখুন");
    const older = h("button", { class: "btn wide", type: "button", onClick: () => { userMax += USER_STEP; loadUsers(); } }, "আরও পুরনো ইউজার আনুন");
    root.append(h("h1", null, "ইউজার"), h("div", { class: "toolbar" }, search, filter, sort), count, list, more, older);
    refreshView = () => {
      const q = search.value.trim().toLowerCase();
      const idQ = q.replace(/[\s-]+/g, ""); // "TS 607881" and "607881" both work
      const found = users.filter((u) =>
        (filter.value !== "banned" || u.banned) && (filter.value !== "today" || isToday(u.lastSeen)) &&
        (!q || [u.name, u.email].some((v) => String(v || "").toLowerCase().includes(q)) || (idQ && publicIdOf(u).toLowerCase().includes(idQ))));
      const by = {
        seen: (a, b) => toMs(b.lastSeen) - toMs(a.lastSeen),
        coins: (a, b) => balanceOf(b) - balanceOf(a),
        new: (a, b) => toMs(b.createdAt) - toMs(a.createdAt),
        name: (a, b) => String(nameOf(a)).localeCompare(String(nameOf(b)))
      };
      found.sort(by[sort.value]);
      older.hidden = users.length < userMax;
      // A full ID that is not among the newest accounts: keep loading older ones until it turns up.
      const searching = !found.length && !older.hidden && /^(ts)?\d{6}$/.test(idQ);
      if (searching && loadedMax === userMax) { userMax += USER_STEP; loadUsers(); }
      count.textContent = searching ? "পুরনো অ্যাকাউন্টে খোঁজা হচ্ছে…" : found.length + " জন" + (older.hidden ? "" : " (নতুন " + users.length + " জনের মধ্যে)");
      list.replaceChildren(...found.slice(0, limit).map((u) => userRow(u, fmt(balanceOf(u)) + " কয়েন")));
      more.hidden = found.length <= limit;
    };
    for (const el of [search, filter, sort]) el.addEventListener("input", () => { limit = 100; refreshView(); });
  }

  function deviceText(d) {
    if (!d) return "—";
    if (typeof d === "string") return d;
    return Object.entries(d).map(([k, v]) => k + ": " + (typeof v === "object" ? JSON.stringify(v) : v)).join(", ");
  }

  // The balance is saved by the player's own phone, so compare it with what the account can have earned.
  // 50,000 is the largest start amount older accounts got.
  function suspicious(u) {
    if (u.grantedCoins == null) return false;
    return balanceOf(u) > num(obj(u.state?.stats).totalWonCoins) + u.grantedCoins + Math.max(50000, num(config.startCoins));
  }

  function userInfo(u) {
    const st = u.state || {};
    const s = obj(st.stats);
    const kv = (pairs) => h("dl", { class: "kv" }, pairs.flatMap(([k, v]) => [h("dt", null, k), h("dd", null, v)]));
    const gameName = (id) => GAME_NAME.get(id) || cfg("customGames").find((g) => g.id === id)?.name || String(plain(id));
    const history = historyOf(u).slice(0, 50);
    const favorites = Array.isArray(st.favorites) ? st.favorites : [];
    return [
      h("div", { class: "card stat" }, h("b", null, fmt(balanceOf(u))), "কয়েন"),
      suspicious(u) ? h("p", { class: "err" }, "⚠ হিসাব মেলে না: জেতা আর পাওয়া কয়েনের চেয়ে ব্যালেন্স বেশি। ইউজার হিসাব রিসেট করলেও এমন দেখাতে পারে, তাই আগে নিচের খেলাগুলো দেখুন; কারচুপি হলে ব্যান করুন।") : null,
      u.pendingGrants?.length ? h("p", { class: "muted" }, "অপেক্ষায় থাকা কয়েন: " + fmt(u.pendingGrants.reduce((t, g) => t + (Number(g.amount) || 0), 0)) + " (ইউজার অ্যাপ খুললে যোগ হবে)") : null,
      u.banned ? h("p", { class: "err" }, "ব্যান করা। কারণ: " + (u.banReason || "লেখা নেই")) : null,
      kv([["নাম", u.name || "—"], ["ইমেইল", u.email || "—"], ["আইডি", publicIdOf(u) || "এখনো নেই (পরের লগইনে পাবে)"], ["যোগ দিয়েছে", when(u.createdAt)],
        ["শেষ দেখা", when(u.lastSeen)], ["ডিভাইস", deviceText(u.device)]]),
      h("h3", null, "খেলার হিসাব"),
      kv([["মোট খেলা", fmt(s.totalPlayed)], ["জিত", fmt(s.totalWins)], ["হার", fmt(s.totalLosses)], ["মোট জেতা কয়েন", fmt(s.totalWonCoins)],
        ["সবচেয়ে বড় জিত", fmt(s.biggestWin)], ["টানা সেরা", fmt(s.bestStreak)],
        ["কয়টা গেম খেলেছে", fmt(Array.isArray(s.playedGameIds) ? s.playedGameIds.length : 0)],
        ["পছন্দের গেম", favorites.length ? favorites.map(gameName).join(", ") : "—"]]),
      h("h3", null, "সাম্প্রতিক খেলা"),
      history.length ? h("ul", { class: "list" }, history.map((row) => {
        const e = obj(row);
        const net = e.net == null ? num(e.payout) - num(e.wager) : num(e.net);
        return h("li", { class: "item" },
          h("span", { class: "grow" }, e.gameName || gameName(e.gameId), h("br"), h("span", { class: "muted small" }, when(e.timestamp) + " · বাজি " + fmt(e.wager))),
          h("span", { class: "chip " + (net > 0 ? "good" : net < 0 ? "bad" : "") }, (net > 0 ? "+" : "") + fmt(net)));
      })) : h("p", { class: "muted" }, "কোনো ইতিহাস নেই।")
    ];
  }

  async function openUser(uid) {
    openUid = uid;
    let user = users.find((u) => u.uid === uid);
    const info = h("div");
    const banBox = h("div", { class: "card" });
    let banShown = null;
    const paint = () => {
      if (banShown !== !!user.banned) paintBan(); // first, so a ban is always possible
      info.replaceChildren(...userInfo(user).filter(Boolean));
    };
    function paintBan() {
      banShown = !!user.banned;
      const reason = h("input", { maxlength: 200, placeholder: "যেমন: নিয়ম ভঙ্গ" });
      const button = h("button", { class: "btn " + (banShown ? "primary" : "danger") + " wide", type: "submit" }, banShown ? "আনব্যান করুন" : "ব্যান করুন");
      const ban = !banShown;
      banBox.replaceChildren(h("form", {
        onSubmit: (e) => {
          e.preventDefault();
          const why = reason.value.trim();
          if (ban && !why) return toast("ব্যানের কারণ লিখুন।", true);
          if (ban && !confirm("এই ইউজারকে ব্যান করবেন?")) return;
          act(button, () => window.TS99.admin.setBanned(uid, ban, ban ? why : ""), ban ? "ব্যান করা হলো।" : "আনব্যান করা হলো।").then((ok) => ok && reload());
        }
      }, h("h3", null, banShown ? "ব্যান তুলে নিন" : "ব্যান"), ban ? h("label", null, "কারণ", reason) : null, button));
    }
    async function reload() {
      try {
        const fresh = await window.TS99.admin.getUser(uid);
        if (fresh && openUid === uid) { user = { uid, ...fresh }; paint(); }
      } catch (e) { toast(errText(e), true); }
    }

    const amount = h("input", { type: "number", inputmode: "numeric", min: 1, max: MAX_AMOUNT, step: 1 });
    const note = h("input", { maxlength: 200, placeholder: "যেমন: উপহার" });
    const deposit = h("input", { type: "checkbox" });
    const give = (sign) => (e) => {
      const n = Number(amount.value);
      if (!Number.isInteger(n) || n < 1 || n > MAX_AMOUNT) return toast("১ থেকে ১০০ কোটির মধ্যে পূর্ণ সংখ্যা দিন।", true);
      if (sign < 0 && !confirm(fmt(n) + " কয়েন কমাবেন?")) return;
      const button = e.currentTarget;
      const kind = sign > 0 && deposit.checked ? "deposit" : "";
      act(button, () => window.TS99.admin.grant(uid, sign * n, note.value.trim(), kind), (kind ? "ডিপোজিট যোগ হলো: +" : sign > 0 ? "কয়েন পাঠানো হলো: +" : "কয়েন কমানোর আদেশ: -") + fmt(n))
        .then((ok) => { if (ok) { amount.value = ""; note.value = ""; deposit.checked = false; reload(); } });
    };
    const coins = h("div", { class: "card" }, h("h3", null, "কয়েন যোগ বা বাদ"),
      h("label", null, "পরিমাণ", amount), h("label", null, "নোট", note),
      h("label", { class: "switch" }, deposit, "ডিপোজিট হিসেবে"),
      h("p", { class: "muted small" }, "টিক দিলে ইউজার প্রথম ডিপোজিট বা শুক্রবারের বোনাস ক্লেইম করতে পারবে। বাদ দেওয়ার সময় টিক কাজ করে না।"),
      h("div", { class: "row" },
        h("button", { class: "btn primary grow", type: "button", onClick: give(1) }, "যোগ করুন"),
        h("button", { class: "btn danger grow", type: "button", onClick: give(-1) }, "বাদ দিন")),
      h("p", { class: "muted small" }, "ইউজারের অ্যাপ খোলা না থাকলে, পরের বার খোলার পর হিসাবে বসবে।"));

    openDialog("ইউজারের তথ্য", photoCard(uid), h("div", { class: "two" }, coins, banBox), info);
    refreshUser = () => {
      const fresh = users.find((u) => u.uid === uid);
      if (fresh) { user = { ...fresh, pendingGrants: user?.pendingGrants, grantedCoins: user?.grantedCoins }; paint(); if (user.pendingGrants?.length) reload(); }
    };
    if (user) paint(); else info.textContent = "লোড হচ্ছে…";
    await reload();
  }

  // ---------- games ----------
  const SAMPLE = `<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;text-align:center;gap:14px;font-family:system-ui;background:#1c1030;color:#fff}
button{font-size:20px;padding:14px 30px;border:0;border-radius:14px;background:#f6cb6e}</style>
<h2>Coin Flip x1.9</h2>
<p id="out">Press play (bet 100)</p>
<button id="play">PLAY</button>
<script>
// Coin protocol: send "bet", wait for {ts99:"bet",ok:true}, then send "win" if the player won.
var BET = 100, busy = false;
var out = document.getElementById("out");
document.getElementById("play").onclick = function () {
  if (busy) return;
  busy = true;
  parent.postMessage({ ts99: "bet", amount: BET }, "*");
};
addEventListener("message", function (e) {
  if (e.source !== parent || !e.data || e.data.ts99 !== "bet") return;
  busy = false;
  if (!e.data.ok) { out.textContent = "Not enough coins"; return; }
  if (Math.random() < 0.5) {
    out.textContent = "You win " + BET * 1.9;
    parent.postMessage({ ts99: "win", amount: BET * 1.9 }, "*");
  } else {
    out.textContent = "You lose";
  }
});
</script>`;

  let previewStop = null;
  function stopPreview() {
    if (previewStop) previewStop();
    previewStop = null;
  }
  // Sandboxed preview with a pretend wallet: no real user's coins are touched.
  async function startPreview(box, html, game) {
    stopPreview();
    const kit = !!game && window.TS99Src.isKit(html);
    if (kit) {
      try { html = await window.TS99Src.page(html); }
      catch (e) { toast(errText(e), true); return; }
      stopPreview(); // a second tap while the kit was loading
    }
    let coins = 10000, bet = 0;
    const bets = new Map(); // games that keep several bets give each one an id
    const wallet = h("p", { class: "muted small" }, "পরীক্ষার কয়েন: 10,000");
    const frame = h("iframe", { class: "preview", title: "গেমের প্রিভিউ", sandbox: "allow-scripts", src: "preview.html" });
    const play = kit && window.TS99Src.wallet(frame, game.id, config.rtp && config.rtp[game.id] ? config.rtp[game.id] / 100 : null,
      (left) => { wallet.textContent = "পরীক্ষার কয়েন: " + fmt(left); },
      (text) => { if (box.contains(frame)) wallet.textContent = "কোডে ভুল আছে: " + text; });
    const onMessage = (e) => {
      if (e.source !== frame.contentWindow || !e.data) return;
      const d = e.data;
      if (d.ts99 === "kit") { if (play) play(d); return; }
      if (d.ts99preview === "ready") return frame.contentWindow.postMessage({ ts99preview: html }, "*");
      if (d.ts99 === "ready") return frame.contentWindow.postMessage({ ts99: "balance", amount: coins }, "*");
      const n = Math.floor(Number(d.amount));
      if (Number.isInteger(d.id)) {
        const open = bets.get(d.id);
        if (d.ts99 === "bet") {
          const ok = n > 0 && n <= coins;
          if (ok) { coins -= n; bets.set(d.id, n); }
          frame.contentWindow.postMessage({ ts99: "bet", id: d.id, ok }, "*");
        } else if (open && d.ts99 === "cancel") { coins += open; bets.delete(d.id); }
        else if (open && d.ts99 === "win" && n >= 0) { coins += Math.min(n, open * 100); bets.delete(d.id); }
        else return;
        wallet.textContent = "পরীক্ষার কয়েন: " + fmt(coins);
        frame.contentWindow.postMessage({ ts99: "balance", amount: coins }, "*");
        return;
      }
      if (!(n > 0)) return;
      if (d.ts99 === "bet") {
        const ok = n <= coins;
        if (ok) { coins -= n; bet = n; }
        frame.contentWindow.postMessage({ ts99: "bet", ok }, "*");
      } else if (d.ts99 === "win" && bet) {
        coins += Math.min(n, bet * 100);
        bet = 0;
      } else return;
      wallet.textContent = "পরীক্ষার কয়েন: " + fmt(coins);
      frame.contentWindow.postMessage({ ts99: "balance", amount: coins }, "*");
    };
    addEventListener("message", onMessage);
    previewStop = () => removeEventListener("message", onMessage);
    box.replaceChildren(wallet, frame);
  }

  // Shrink the chosen picture to a small data URL so it fits in the config document.
  function shrinkImage(file) {
    return new Promise((resolve, reject) => {
      if (!file || !/^image\/(png|jpeg|webp|gif)$/.test(file.type) || file.size > 8e6) return reject(new Error("type"));
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const c = h("canvas", { width: 320, height: 240 });
          const k = Math.max(320 / img.width, 240 / img.height);
          c.getContext("2d").drawImage(img, (320 - img.width * k) / 2, (240 - img.height * k) / 2, img.width * k, img.height * k);
          resolve(c.toDataURL("image/jpeg", 0.72));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }
  const safeCover = (src) => (/^(data:image\/(png|jpeg|webp|gif);|https:\/\/)/.test(src || "") ? src : "");

  function editGame(game) {
    let cover = game?.cover || "";
    const name = h("input", { maxlength: 60, value: game?.name || "" });
    const file = h("input", { type: "file", accept: "image/png,image/jpeg,image/webp,image/gif" });
    const thumb = h("img", { class: "avatar", alt: "কভারের নমুনা", width: 40, height: 40 });
    const showThumb = () => { thumb.hidden = !safeCover(cover); if (!thumb.hidden) thumb.src = cover; };
    const code = h("textarea", { class: "code", spellcheck: "false", autocapitalize: "none", value: game?.html || "" });
    const enabled = h("input", { type: "checkbox", checked: game ? game.enabled !== false : true });
    const box = h("div");
    const error = h("p", { class: "err", role: "alert" });
    const submit = h("button", { class: "btn primary grow", type: "submit" }, "সেভ করুন");
    showThumb();
    file.addEventListener("change", async () => {
      try { cover = await shrinkImage(file.files[0]); showThumb(); error.textContent = ""; }
      catch { error.textContent = "ছবিটা নেওয়া গেল না। PNG, JPG বা WEBP দিন (৮ MB-র কম)।"; }
    });
    const form = h("form", {
      novalidate: true,
      onSubmit: async (e) => {
        e.preventDefault();
        const title = name.value.trim();
        const html = code.value;
        const others = cfg("customGames").filter((g) => g.id !== game?.id);
        error.textContent = !title ? "গেমের নাম দিন।" : !html.trim() ? "গেমের HTML কোড দিন।" :
          html.length > MAX_GAME_HTML ? "কোড খুব বড় (সর্বোচ্চ ২ লাখ অক্ষর)।" :
          !game && others.length >= MAX_GAMES ? "সর্বোচ্চ ১০০টা গেম রাখা যায়।" : "";
        if (error.textContent) return;
        const item = { id: game?.id || "custom-" + newId(), name: title, cover, html, enabled: enabled.checked };
        const all = cfg("customGames");
        const next = game ? all.map((g) => (g.id === game.id ? item : g)) : [...all, item];
        if (await act(submit, () => save({ customGames: next }), "গেম সেভ হলো।")) dlg.close();
      }
    },
      h("label", null, "গেমের নাম", name),
      h("label", null, "কভার ছবি (না দিলেও চলে)", file), thumb,
      h("label", null, "গেমের পুরো HTML কোড", code),
      h("label", { class: "switch" }, enabled, "ইউজাররা দেখতে পাবে"),
      error,
      h("div", { class: "row" },
        h("button", { class: "btn", type: "button", onClick: () => { if (!code.value.trim() || confirm("লেখা কোড মুছে নমুনা বসাবেন?")) { code.value = SAMPLE; if (!name.value) name.value = "Coin Flip"; } } }, "নমুনা বসান"),
        h("button", { class: "btn", type: "button", onClick: () => startPreview(box, code.value) }, "প্রিভিউ"),
        submit),
      box);
    openDialog(game ? "গেম সম্পাদনা" : "নতুন গেম", form);
  }

  // ---------- replace a built-in game with an own HTML file ----------
  let gameFiles = {};
  const sizeText = (n) => (num(n) >= 1048576 ? (num(n) / 1048576).toFixed(2) + " MB" : Math.max(1, Math.round(num(n) / 1024)) + " KB");
  const coverImg = (id) => (COVERS[id]
    ? h("img", { class: "cover", src: COVERS[id], alt: "", width: 56, height: 42, loading: "lazy" })
    : h("span", { class: "cover", "aria-hidden": "true" }, "♣"));

  function replaceGame(game) {
    let fromFile = null; // { name, html } — kept out of the textarea, big text is slow on a phone
    const status = h("p", { class: "card" });
    const file = h("input", { type: "file", accept: ".html,.htm,text/html" });
    const picked = h("p", { class: "muted small" });
    const code = h("textarea", { class: "code", spellcheck: "false", autocapitalize: "none", placeholder: "<!doctype html> …" });
    const box = h("div");
    const error = h("p", { class: "err", role: "alert" });
    const submit = h("button", { class: "btn primary grow", type: "submit" }, "গেম বদলান");
    const remove = h("button", { class: "btn danger wide", type: "button" }, "বদলি সরিয়ে আসল গেম ফেরান");
    const view = h("button", { class: "btn", type: "button" }, "এখনকার কোড আবার আনুন");
    const original = h("button", { class: "btn", type: "button" }, "আসল গেমের কোড আনুন");
    const copy = h("button", { class: "btn", type: "button" }, "কপি করুন");
    const source = () => window.TS99Src.fix(game.id, fromFile ? fromFile.html : code.value);
    // Puts code in the box; typed text is never lost without asking.
    let filled = "", turn = 0, seen;
    const fill = async (button, load) => {
      if (code.value.trim() && code.value !== filled && !confirm("বাক্সের লেখা মুছে নতুন করে কোড আনবেন?")) return;
      button.disabled = true;
      error.textContent = "";
      const before = code.value, mine = ++turn;
      if (!before) code.placeholder = "কোড আসছে…";
      try {
        const html = await load();
        if (mine !== turn || code.value !== before || fromFile) return; // something was typed or picked meanwhile
        file.value = ""; picked.textContent = "";
        code.value = html || "";
        filled = code.value;
        code.scrollTop = 0;
      } catch (e) { error.textContent = errText(e); }
      finally { button.disabled = false; code.placeholder = "<!doctype html> …"; }
    };
    const paint = () => {
      const f = gameFiles[game.id];
      status.textContent = f ? "বদলি ফাইল চালু আছে (" + sizeText(f.size) + ")" : "আসল গেম চলছে, কোনো বদলি নেই।";
      remove.hidden = original.hidden = !f;
      // The list of replaced games can arrive after the dialog opened: untouched code follows it.
      const version = f ? String(f.version) : "";
      if (seen !== undefined && version !== seen && code.value === filled && !fromFile) fill(view, current);
      seen = version;
    };
    const problem = () => {
      const html = source();
      if (!html.trim()) return "আগে HTML ফাইল বাছুন বা কোড পেস্ট করুন।";
      if (new Blob([html]).size > MAX_FILE_HTML) return "ফাইল খুব বড় (সর্বোচ্চ ৪ MB)।";
      return "";
    };
    file.addEventListener("change", async () => {
      const f = file.files[0];
      fromFile = null;
      picked.textContent = error.textContent = "";
      if (!f) return;
      if (!/\.html?$/i.test(f.name) && f.type !== "text/html") { error.textContent = "শুধু .html ফাইল দিন।"; file.value = ""; return; }
      if (f.size > MAX_FILE_HTML) { error.textContent = "ফাইল খুব বড় (সর্বোচ্চ ৪ MB)।"; file.value = ""; return; }
      try {
        fromFile = { name: f.name, html: await f.text() };
        code.value = "";
        picked.textContent = "বাছা হয়েছে: " + f.name + " (" + sizeText(f.size) + ")";
      } catch { error.textContent = "ফাইলটা পড়া গেল না।"; }
    });
    code.addEventListener("input", () => {
      if (fromFile) { fromFile = null; file.value = ""; picked.textContent = ""; }
    });
    const current = () => (gameFiles[game.id] ? window.TS99.games.loadFile(game.id) : window.TS99Src.original(game.id));
    view.addEventListener("click", () => { fromFile = null; fill(view, current); });
    original.addEventListener("click", () => { fromFile = null; fill(original, () => window.TS99Src.original(game.id)); });
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(source()); }
      catch { code.focus(); code.select(); if (!document.execCommand("copy")) { error.textContent = "কপি হলো না। কোডে চেপে ধরে সব বেছে কপি করুন।"; return; } }
      toast("কোড কপি হলো।");
    });
    remove.addEventListener("click", async () => {
      if (!confirm("“" + game.name + "” এর বদলি ফাইল মুছে আসল গেম ফেরাবেন?")) return;
      if (await act(remove, () => window.TS99.admin.removeGameFile(game.id), "আসল গেম ফিরে এলো।")) {
        delete gameFiles[game.id];
        paint();
        refresh();
      }
    });
    const form = h("form", {
      novalidate: true,
      onSubmit: async (e) => {
        e.preventDefault();
        error.textContent = problem();
        if (error.textContent) return;
        if (gameFiles[game.id] && !confirm("আগের বদলি ফাইলটা মুছে নতুনটা বসবে। ঠিক আছে?")) return;
        const html = source();
        if (await act(submit, () => window.TS99.admin.setGameFile(game.id, html), "নতুন গেম বসানো হলো।")) dlg.close();
      }
    },
      h("label", null, "HTML ফাইল আপলোড করুন", file), picked,
      h("label", null, "গেমের কোড (কপি করে বদলান, তারপর এখানেই পেস্ট করুন)", code),
      h("div", { class: "row" }, copy, view, original),
      error,
      h("div", { class: "row" },
        h("button", { class: "btn", type: "button", onClick: () => { error.textContent = problem(); if (!error.textContent) startPreview(box, source(), game); } }, "প্রিভিউ"),
        submit),
      box);
    openDialog("এডিট: " + game.name, h("div", { class: "row" }, coverImg(game.id), h("b", null, game.name)), status, form, h("p"), remove);
    refreshUser = paint; // the dialog follows live updates
    paint();
    fill(view, current);
  }

  function viewGames(root) {
    const customList = h("ul", { class: "list cols" });
    const search = h("input", { type: "search", placeholder: "গেমের নাম খুঁজুন", "aria-label": "গেম খুঁজুন", maxlength: 60 });
    const count = h("p", { class: "muted small" });
    const list = h("ul", { class: "list cols" });
    const rows = GAMES.map((g) => {
      const show = h("input", { type: "checkbox", class: "check" });
      const star = h("input", { type: "checkbox", class: "check" });
      const toggle = (input, key, present) => async () => {
        const on = present();
        const next = cfg(key).filter((id) => id !== g.id);
        if (on) next.push(g.id);
        config = { ...config, [key]: next }; // at once, so a second quick tap builds on this one
        const ok = await act(input, () => save({ [key]: next }), "সেভ হলো: " + g.name);
        if (!ok) { // undo only this game's change
          const back = cfg(key).filter((id) => id !== g.id);
          if (!on) back.push(g.id);
          config = { ...config, [key]: back };
        }
        if (refreshView) refreshView();
      };
      show.addEventListener("change", toggle(show, "disabledGames", () => !show.checked));
      star.addEventListener("change", toggle(star, "featuredGames", () => star.checked));
      const badge = h("span", { class: "chip good", hidden: true }, "বদলি চালু");
      const li = h("li", { class: "item game" },
        coverImg(g.id),
        h("span", { class: "grow" }, g.name, h("br"), h("span", { class: "muted small" }, g.cat + " "), badge),
        h("div", { class: "controls" },
          h("label", { class: "check-label" }, show, "দেখাও"),
          h("label", { class: "check-label" }, star, "বিশেষ"),
          h("button", { class: "btn sm", type: "button", onClick: () => replaceGame(g), "aria-label": "এডিট: " + g.name }, "এডিট")));
      return { g, li, show, star, badge };
    });
    list.append(...rows.map((r) => r.li));
    root.append(h("h1", null, "গেম"),
      h("section", { class: "card" },
        h("div", { class: "row" }, h("h2", { class: "grow" }, "নিজের যোগ করা গেম"),
          h("button", { class: "btn primary", type: "button", onClick: () => editGame(null) }, "+ নতুন গেম")),
        customList),
      h("h2", null, "আগে থেকে থাকা গেম (" + GAMES.length + ")"),
      h("div", { class: "toolbar" }, search), count, list);
    refreshView = () => {
      const custom = cfg("customGames");
      customList.replaceChildren(...(custom.length ? custom.map((g) => {
        const src = safeCover(g.cover);
        const remove = h("button", { class: "btn sm danger", type: "button" }, "মুছুন");
        remove.addEventListener("click", () => {
          if (confirm("“" + g.name + "” গেমটা স্থায়ীভাবে মুছবেন?")) act(remove, () => save({ customGames: cfg("customGames").filter((x) => x.id !== g.id) }), "গেম মোছা হলো।");
        });
        return h("li", { class: "item" },
          src ? h("img", { class: "avatar", src, alt: "", width: 40, height: 40, loading: "lazy" }) : h("span", { class: "avatar", "aria-hidden": "true" }, "★"),
          h("span", { class: "grow" }, g.name, h("br"), h("span", { class: "muted small" }, g.enabled !== false ? "চালু" : "বন্ধ")),
          h("button", { class: "btn sm", type: "button", onClick: () => editGame(g) }, "বদলান"), remove);
      }) : [h("li", { class: "muted" }, "এখনো কোনো গেম যোগ করা হয়নি।")]));
      const off = new Set(cfg("disabledGames"));
      const featured = new Set(cfg("featuredGames"));
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      for (const r of rows) {
        r.show.checked = !off.has(r.g.id);
        r.star.checked = featured.has(r.g.id);
        r.badge.hidden = !gameFiles[r.g.id];
        r.li.hidden = !!q && !(r.g.name + " " + r.g.id + " " + r.g.cat).toLowerCase().includes(q);
        if (!r.li.hidden) shown++;
      }
      count.textContent = shown + "টি দেখাচ্ছে · লুকানো " + off.size + " · বিশেষ " + featured.size;
    };
    search.addEventListener("input", () => refreshView());
  }

  // ---------- win rate ----------
  // Skill games: the player decides the result, so a rate has no effect (same list as client/rtp.js).
  const SKILL_GAMES = new Set(["memory-match", "card-21-columns", "cup-shuffle", "archery-master", "hoop-shot", "block-stacker", "whack-mole", "snake-gold", "brick-breaker", "flappy-phoenix", "fruit-slice", "coin-catch", "claw-machine", "darts-501", "bowling-strike", "mini-golf", "knife-throw", "space-blaster", "neon-pong", "simon-lights", "reflex-rush", "color-match", "math-sprint", "tic-tac-toe", "connect-four", "slide-puzzle", "lights-out", "code-breaker", "word-hunter"]);
  function viewRate(root) {
    let dirty = false;
    const valid = (v) => v === "" || (/^\d+$/.test(v) && Number(v) >= 10 && Number(v) <= 100);
    const percent = (label) => h("input", { type: "number", inputmode: "numeric", min: 10, max: 100, step: 1, placeholder: "ডিফল্ট", "aria-label": label, class: "pct" });
    const search = h("input", { type: "search", placeholder: "গেমের নাম খুঁজুন", "aria-label": "গেম খুঁজুন", maxlength: 60 });
    const all = percent("সব গেমের শতাংশ");
    const count = h("p", { class: "muted small" });
    const rows = GAMES.map((g) => {
      const input = percent(g.name + " — শতাংশ");
      const skill = SKILL_GAMES.has(String(g.id));
      if (skill) { input.disabled = true; input.placeholder = "—"; }
      input.addEventListener("input", () => { dirty = true; input.removeAttribute("aria-invalid"); tally(); });
      const li = h("li", { class: "item" }, coverImg(g.id),
        h("span", { class: "grow" }, g.name, h("br"), h("span", { class: "muted small" }, skill ? g.cat + " · দক্ষতার খেলা, হার কাজ করে না" : g.cat)), input, h("span", { class: "muted" }, "%"));
      return { g, input, li };
    });
    function tally() {
      const n = rows.filter((r) => r.input.value !== "").length;
      count.textContent = n + "টি গেমে আলাদা হার, বাকিগুলো ডিফল্ট" + (dirty ? " · সেভ করা হয়নি" : "");
    }
    const setAll = () => {
      const v = all.value.trim();
      if (!valid(v) || all.validity.badInput) return toast("১০ থেকে ১০০ এর মধ্যে দিন, অথবা ফাঁকা রাখুন।", true);
      for (const r of rows) if (!r.input.disabled) { r.input.value = v; r.input.removeAttribute("aria-invalid"); }
      dirty = true;
      tally();
      toast((v ? "সব গেমে " + v + "% বসানো হলো।" : "সব গেম ডিফল্ট করা হলো।") + " এখন সেভ করুন।");
    };
    const button = h("button", { class: "btn primary wide", type: "submit" }, "সেভ করুন");
    const form = h("form", {
      novalidate: true,
      onSubmit: async (e) => {
        e.preventDefault();
        const bad = rows.find((r) => !valid(r.input.value.trim()) || r.input.validity.badInput);
        if (bad) {
          search.value = ""; filter();
          bad.input.setAttribute("aria-invalid", "true");
          bad.input.focus();
          return toast(bad.g.name + ": ১০ থেকে ১০০ এর মধ্যে পূর্ণ সংখ্যা দিন।", true);
        }
        const rtp = {};
        for (const r of rows) if (r.input.value !== "") rtp[r.g.id] = Number(r.input.value);
        if (await act(button, () => save({ rtp }), "উইন রেট সেভ হলো।")) { dirty = false; config = { ...config, rtp }; tally(); }
      }
    }, h("ul", { class: "list cols" }, rows.map((r) => r.li)), h("div", { class: "savebar" }, button));
    function filter() {
      const q = search.value.trim().toLowerCase();
      for (const r of rows) r.li.hidden = !!q && !(r.g.name + " " + r.g.id + " " + r.g.cat).toLowerCase().includes(q);
    }
    search.addEventListener("input", filter);
    root.append(h("h1", null, "উইন রেট"),
      h("p", { class: "muted small" }, "প্রতিটা গেমে অনেক রাউন্ডের গড়ে বাজির কত শতাংশ কয়েন ফেরত আসবে (১০–১০০)। ফাঁকা রাখলে গেমটা আগের মতোই চলবে। এক-দুই রাউন্ডে ফল অনেক কম-বেশি হতে পারে।"),
      h("div", { class: "card" }, h("h3", null, "সব গেমে একসাথে"),
        h("div", { class: "row" }, all, h("span", { class: "muted" }, "%"), h("button", { class: "btn grow", type: "button", onClick: setAll }, "সবগুলোতে বসান"))),
      h("div", { class: "toolbar" }, search), count, form);
    refreshView = () => {
      if (!dirty) {
        const rtp = obj(config.rtp);
        for (const r of rows) r.input.value = r.input.disabled ? "" : rtp[r.g.id] ?? "";
      }
      tally();
    };
  }

  // ---------- banners ----------
  let banners = [];
  const safeImage = (src) => (/^data:image\/(png|jpeg|webp|gif);base64,/.test(src || "") ? src : "");
  // Scale down and re-encode until the data URL fits; the picture keeps its own shape.
  function bannerImage(file) {
    return new Promise((resolve, reject) => {
      if (!file || !/^image\/(png|jpeg|webp|gif)$/.test(file.type) || file.size > 15e6) return reject(new Error("type"));
      const url = URL.createObjectURL(file);
      const img = new Image();
      const done = () => new Promise((r) => { const reader = new FileReader(); reader.onload = () => r(reader.result); reader.readAsDataURL(file); });
      img.onerror = () => reject(new Error("decode"));
      img.onload = () => {
        const c = h("canvas");
        const g = c.getContext("2d");
        let width = Math.min(1200, img.width, Math.round(800 * img.width / img.height));
        let quality = 0.82, out = "";
        for (let i = 0; i < 12; i++) {
          c.width = Math.max(1, width);
          c.height = Math.max(1, Math.round(width * img.height / img.width));
          g.fillStyle = "#140a22";
          g.fillRect(0, 0, c.width, c.height);
          g.drawImage(img, 0, 0, c.width, c.height);
          out = c.toDataURL("image/jpeg", quality);
          if (out.length <= MAX_BANNER / 2) break; // half the limit keeps the app fast
          if (quality > 0.6) quality -= 0.1; else width = Math.round(width * 0.82);
        }
        out.length <= MAX_BANNER ? resolve(out) : reject(new Error("size"));
      };
      done().then((data) => { URL.revokeObjectURL(url); img.src = data; }, reject);
    });
  }

  function viewBanners(root) {
    let image = "";
    const file = h("input", { type: "file", accept: "image/png,image/jpeg,image/webp,image/gif" });
    const title = h("input", { maxlength: 80, placeholder: "যেমন: শুক্রবারের বোনাস" });
    const thumb = h("img", { class: "banner", alt: "নতুন ব্যানারের নমুনা", hidden: true });
    const error = h("p", { class: "err", role: "alert" });
    const button = h("button", { class: "btn primary wide", type: "submit" }, "ব্যানার যোগ করুন");
    file.addEventListener("change", async () => {
      image = "";
      thumb.hidden = true;
      error.textContent = "";
      if (!file.files[0]) return;
      button.disabled = true;
      try {
        image = await bannerImage(file.files[0]);
        thumb.src = image;
        thumb.hidden = false;
      } catch { error.textContent = "ছবিটা নেওয়া গেল না। PNG, JPG বা WEBP দিন (১৫ MB-র কম)।"; }
      button.disabled = false;
    });
    const form = h("form", {
      class: "card", novalidate: true,
      onSubmit: async (e) => {
        e.preventDefault();
        error.textContent = image ? "" : "আগে একটা ছবি বাছুন।";
        if (!image) return;
        if (banners.length >= 12) { error.textContent = "সর্বোচ্চ ১২টা ব্যানার রাখা যায়। আগে একটা মুছুন।"; return; }
        if (await act(button, () => window.TS99.admin.addBanner({ image, title: title.value.trim() }), "ব্যানার যোগ হলো।")) {
          image = ""; file.value = ""; title.value = ""; thumb.hidden = true;
        }
      }
    }, h("h2", null, "নতুন ব্যানার"),
      h("label", null, "ছবি (চওড়া ছবি ভালো দেখায়)", file), thumb,
      h("label", null, "শিরোনাম (না দিলেও চলে)", title), error, button);
    const list = h("ul", { class: "list" });
    root.append(h("h1", null, "ব্যানার"), h("p", { class: "muted small" }, "এখানে যোগ করা ছবি অ্যাপের হোমের স্লাইডারে দেখা যাবে।"),
      h("div", { class: "two" }, form, h("section", null, h("h2", null, "চালু ব্যানার"), list)));
    let seen = null;
    refreshView = () => {
      const key = banners.map((b) => b.id + "|" + b.title + "|" + b.order).join();
      if (key === seen) return;
      seen = key;
      list.replaceChildren(...(banners.length ? banners.map((b) => {
        const remove = h("button", { class: "btn danger sm", type: "button", "aria-label": "মুছুন: " + (b.title || "ব্যানার") }, "মুছুন");
        remove.addEventListener("click", () => {
          if (confirm("এই ব্যানারটা মুছবেন?")) act(remove, () => window.TS99.admin.removeBanner(b.id), "ব্যানার মোছা হলো।");
        });
        const src = safeImage(b.image);
        return h("li", { class: "card" }, src ? h("img", { class: "banner", src, alt: "", loading: "lazy" }) : null,
          h("div", { class: "row" }, h("span", { class: "grow" }, b.title || "শিরোনাম নেই"), remove));
      }) : [h("li", { class: "muted" }, "এখনো কোনো ব্যানার নেই।")]));
    };
  }

  // ---------- settings ----------
  function viewSettings(root) {
    const dirty = new Set();
    const field = (el, key) => { el.addEventListener("input", () => dirty.add(key)); return el; };
    const ann = field(h("textarea", { maxlength: 500, placeholder: "সব ইউজারের জন্য ঘোষণা লিখুন" }), "ann");
    const annNow = h("p", { class: "muted small" });
    const maint = field(h("input", { type: "checkbox" }), "maint");
    const maintText = field(h("textarea", { maxlength: 300, placeholder: "যেমন: কিছুক্ষণ পরে আবার আসুন" }), "maint");
    const start = field(h("input", { type: "number", inputmode: "numeric", min: 0, max: MAX_START, step: 1 }), "start");
    const minVersion = field(h("input", { maxlength: 20, placeholder: "যেমন: 1.0.0", autocapitalize: "none" }), "ver");

    const form = (title, key, onSave, ...body) => {
      const button = h("button", { class: "btn primary wide", type: "submit" }, "সেভ করুন");
      return h("form", {
        class: "card", novalidate: true,
        onSubmit: async (e) => {
          e.preventDefault();
          const partial = onSave();
          if (!partial) return;
          if (await act(button, () => save(partial), "সেভ হলো।")) dirty.delete(key);
        }
      }, h("h2", null, title), ...body, button);
    };

    const whole = () => field(h("input", { type: "number", inputmode: "numeric", min: 0, step: 1 }), "rewards");
    const welcome = whole(), depositPct = whole(), fridayPct = whole();
    const download = field(h("input", { type: "url", inputmode: "url", maxlength: 200, placeholder: "https://…", autocapitalize: "none", spellcheck: "false" }), "download");

    const removeAnn = h("button", { class: "btn danger wide", type: "button" }, "ঘোষণা সরান");
    removeAnn.addEventListener("click", async () => {
      if (await act(removeAnn, () => save({ announcement: null }), "ঘোষণা সরানো হলো।")) { dirty.delete("ann"); ann.value = ""; }
    });

    root.append(h("h1", null, "সেটিংস"), h("div", { class: "two" },
      h("div", null,
        form("রিওয়ার্ড", "rewards", () => {
          const rewards = { welcome: Number(welcome.value), depositPct: Number(depositPct.value), fridayPct: Number(fridayPct.value) };
          const bad = (el, v, max) => el.value === "" || !Number.isInteger(v) || v < 0 || v > max;
          if (bad(welcome, rewards.welcome, 1000000)) { toast("স্বাগত বোনাস: ০ থেকে ১০ লাখের মধ্যে পূর্ণ সংখ্যা দিন।", true); return null; }
          if (bad(depositPct, rewards.depositPct, 500) || bad(fridayPct, rewards.fridayPct, 500)) { toast("বোনাসের হার ০ থেকে ৫০০ এর মধ্যে দিন।", true); return null; }
          return { rewards };
        }, h("label", null, "স্বাগত বোনাস (কয়েন, একবার)", welcome), h("label", null, "প্রথম ডিপোজিট বোনাস (%)", depositPct), h("label", null, "শুক্রবারের ডিপোজিট বোনাস (%)", fridayPct),
          h("p", { class: "muted small" }, "ইউজার নিজে ক্লেইম করে। এক ডিপোজিটে একটাই বোনাস (যেটা বড়)।")),
        form("ডাউনলোড লিংক", "download", () => {
          const url = download.value.trim();
          if (url && !/^https:\/\/[^\s?#]+$/.test(url)) { toast("লিংক https:// দিয়ে শুরু হবে, ? বা # থাকবে না।", true); return null; }
          return { downloadUrl: url };
        }, h("label", null, "রেফারেল লিংক যে পাতায় যাবে", download),
          h("p", { class: "muted small" }, "ইউজারের লিংক হবে: এই ঠিকানা + ?ref=আইডি")),
        form("ঘোষণা", "ann", () => {
          const text = ann.value.trim();
          if (!text) { toast("ঘোষণার লেখা দিন।", true); return null; }
          return { announcement: { text, id: newId() } };
        }, annNow, h("label", null, "নতুন ঘোষণা", ann)),
        removeAnn, h("p")),
      form("মেইনটেন্যান্স", "maint", () => {
        if (maint.checked && !config.maintenance && !confirm("অ্যাপ সবার জন্য বন্ধ হয়ে যাবে। চালু করবেন?")) return null;
        return { maintenance: maint.checked, maintenanceText: maintText.value.trim() };
      }, h("label", { class: "switch" }, maint, "অ্যাপ সাময়িক বন্ধ রাখো"), h("label", null, "ইউজারকে কী দেখাবে", maintText)),
      form("শুরুর কয়েন", "start", () => {
        const n = Number(start.value);
        if (start.value === "" || !Number.isInteger(n) || n < 0 || n > MAX_START) { toast("০ থেকে ১ কোটির মধ্যে পূর্ণ সংখ্যা দিন।", true); return null; }
        return { startCoins: n };
      }, h("label", null, "নতুন ইউজার কত কয়েন পাবে", start)),
      form("সর্বনিম্ন ভার্সন", "ver", () => {
        const v = minVersion.value.trim();
        if (v && !/^\d+(\.\d+){0,3}$/.test(v)) { toast("ভার্সন সংখ্যায় দিন, যেমন 1.2.0", true); return null; }
        return { minVersion: v };
      }, h("label", null, "এর চেয়ে পুরনো অ্যাপকে আপডেট করতে বলবে", minVersion))));

    refreshView = () => {
      annNow.textContent = config.announcement?.text ? "এখন চলছে: " + config.announcement.text : "এখন কোনো ঘোষণা নেই।";
      removeAnn.hidden = !config.announcement?.text;
      if (!dirty.has("maint")) { maint.checked = !!config.maintenance; maintText.value = config.maintenanceText || ""; }
      if (!dirty.has("start")) start.value = config.startCoins ?? "";
      if (!dirty.has("ver")) minVersion.value = config.minVersion ?? "";
      if (!dirty.has("rewards")) {
        const r = Object.assign({ welcome: 10, depositPct: 100, fridayPct: 100 }, obj(config.rewards));
        welcome.value = r.welcome; depositPct.value = r.depositPct; fridayPct.value = r.fridayPct;
      }
      if (!dirty.has("download")) download.value = config.downloadUrl ?? "";
    };
  }

  // ---------- referrals ----------
  const refCfg = () => Object.assign({ enabled: true, reward: 5000, minRounds: 10, minHours: 0, auto: true, fraud: true, limit: 50, linkBase: "" }, obj(config.referral));
  let referrals = [];
  const approvedOf = (uid) => referrals.filter((r) => r.referrerUid === uid && r.status === "approved").length;
  // Reasons to look twice. Empty when fraud detection is off.
  function flagsOf(r) {
    if (!refCfg().fraud) return [];
    const out = [];
    if (r.did && r.did === r.referrerDid) out.push("নিজের ফোন থেকেই অ্যাকাউন্ট");
    if (r.did && referrals.some((x) => x.id !== r.id && x.did === r.did)) out.push("এক ফোনে একাধিক অ্যাকাউন্ট");
    if (referrals.filter((x) => x.referrerUid === r.referrerUid && Math.abs(x.createdAt - r.createdAt) < 3600000).length > 5) out.push("১ ঘণ্টায় অনেকগুলো");
    return out;
  }
  // Does the new account meet the minimum? Looks the player up.
  async function eligibility(r) {
    const c = refCfg(), u = await window.TS99.admin.getUser(r.id);
    if (!u || u.banned) return { ok: false, text: "অ্যাকাউন্ট নেই বা ব্যান করা" };
    const rounds = num(u.state?.stats?.totalPlayed), hours = (Date.now() - toMs(u.createdAt)) / 3600000;
    return { ok: rounds >= c.minRounds && hours >= c.minHours, text: "খেলেছে " + fmt(rounds) + "/" + fmt(c.minRounds) + " রাউন্ড · বয়স " + fmt(Math.floor(hours)) + "/" + fmt(c.minHours) + " ঘণ্টা" };
  }
  function viewReferrals(root) {
    let dirty = false, filter = "pending";
    const box = (label, el) => h("label", { class: "switch" }, el, label);
    const on = h("input", { type: "checkbox" }), auto = h("input", { type: "checkbox" }), fraud = h("input", { type: "checkbox" });
    const number = (max) => h("input", { type: "number", inputmode: "numeric", min: 0, max, step: 1 });
    const reward = number(10000000), rounds = number(100000), hours = number(8760), limit = number(100000);
    const button = h("button", { class: "btn primary wide", type: "submit" }, "সেভ করুন");
    const form = h("form", {
      class: "card", novalidate: true, onInput: () => { dirty = true; },
      onSubmit: async (e) => {
        e.preventDefault();
        const referral = { enabled: on.checked, auto: auto.checked, fraud: fraud.checked, reward: Number(reward.value), minRounds: Number(rounds.value), minHours: Number(hours.value), limit: Number(limit.value), linkBase: refCfg().linkBase || "" };
        const bad = [reward, rounds, hours, limit].some((el) => el.value === "" || !Number.isInteger(Number(el.value)) || Number(el.value) < 0 || Number(el.value) > Number(el.max));
        if (bad) return toast("চারটা ঘরেই পূর্ণ সংখ্যা দিন (ফাঁকা বা বেশি বড় নয়)।", true);
        if (await act(button, () => save({ referral }), "সেভ হলো।")) dirty = false;
      }
    }, h("h2", null, "রেফারেল নিয়ম"),
      box("রেফারেল চালু", on), box("বন্ধু অ্যাকাউন্ট খুললেই কয়েন যোগ হবে", auto), box("জালিয়াতি ধরা চালু", fraud),
      h("label", null, "প্রতি রেফারেলে পুরস্কার (কয়েন)", reward), h("label", null, "হাতে অনুমোদনের শর্ত: কত রাউন্ড খেলা", rounds),
      h("label", null, "হাতে অনুমোদনের শর্ত: অ্যাকাউন্টের বয়স (ঘণ্টা)", hours), h("label", null, "একজন সর্বোচ্চ কতটা পুরস্কার পাবে", limit),
      h("p", { class: "muted small" }, "রেফারেল লিংকের ঠিকানা এখন সেটিংস → ডাউনলোড লিংক।"), button);
    const summary = h("div", { class: "row" }), list = h("ul", { class: "list" });
    const pick = h("select", { onChange: (e) => { filter = e.target.value; refreshView(); } },
      h("option", { value: "pending" }, "অপেক্ষমাণ"), h("option", { value: "approved" }, "অনুমোদিত"), h("option", { value: "rejected" }, "বাতিল"), h("option", { value: "all" }, "সব"));
    root.append(h("h1", null, "রেফারেল"), h("div", { class: "two" }, form, h("section", null, h("h2", null, "রেফারেল হিস্টোরি"), summary, h("label", null, "দেখাও", pick), list)));

    const label = { pending: "অপেক্ষমাণ", approved: "অনুমোদিত", rejected: "বাতিল" };
    let seen = "";
    refreshView = () => {
      if (!dirty) {
        const c = refCfg();
        on.checked = !!c.enabled; auto.checked = !!c.auto; fraud.checked = !!c.fraud;
        reward.value = c.reward; rounds.value = c.minRounds; hours.value = c.minHours; limit.value = c.limit;
      }
      const count = (s) => referrals.filter((r) => r.status === s).length;
      summary.replaceChildren(
        h("span", { class: "chip" }, "মোট " + referrals.length), h("span", { class: "chip" }, "অপেক্ষমাণ " + count("pending")),
        h("span", { class: "chip good" }, "অনুমোদিত " + count("approved")), h("span", { class: "chip bad" }, "বাতিল " + count("rejected")));
      const shown = referrals.filter((r) => filter === "all" || r.status === filter).slice(0, 200);
      const key = JSON.stringify([filter, shown.map((r) => [r.id, r.status, flagsOf(r)]), users.length, refCfg()]);
      if (key === seen) return; // keep buttons in place while nothing changed
      seen = key;
      list.replaceChildren(...(shown.length ? shown.map((r) => {
        const from = users.find((u) => u.uid === r.referrerUid), info = h("span", { class: "muted small" }, when(r.createdAt));
        const flags = flagsOf(r);
        const decide = (approve) => async (e) => {
          const c = refCfg(), b = e.currentTarget;
          if (approve && approvedOf(r.referrerUid) >= c.limit) return toast("এই ইউজারের রেফারেল সীমা শেষ।", true);
          if (approve) {
            if (b.disabled) return;
            b.disabled = true;
            const el = await eligibility(r).finally(() => { b.disabled = false; });
            if ((!el.ok || flags.length) && !confirm([el.text, ...flags].join("\n") + "\n\nতবুও অনুমোদন করবেন?")) return;
          }
          act(b, () => window.TS99.admin.decideReferral(r.id, approve, c.reward), approve ? "অনুমোদন হলো।" : "বাতিল হলো।");
        };
        if (r.status === "pending") eligibility(r).then((el) => { info.textContent = when(r.createdAt) + " · " + el.text; }, () => {});
        return h("li", { class: "item" }, h("span", { class: "grow" },
          h("b", null, from ? nameOf(from) : r.referrerUid), " → ", h("span", { class: "gold" }, r.name || "—"), h("br"), info, h("br"),
          h("span", { class: "chip " + (r.status === "approved" ? "good" : r.status === "rejected" ? "bad" : "") }, label[r.status] || r.status),
          r.status === "approved" ? " +" + fmt(r.reward) : "", ...flags.map((f) => h("span", { class: "chip bad" }, "⚠ " + f))),
          r.status === "pending" ? h("button", { class: "btn primary sm", type: "button", onClick: decide(true) }, "অনুমোদন") : null,
          r.status === "pending" ? h("button", { class: "btn danger sm", type: "button", onClick: decide(false) }, "বাতিল") : null);
      }) : [h("li", { class: "muted" }, "এখানে কিছু নেই।")]));
    };
  }

  // ---------- VIP subscriptions ----------
  let vips = [];
  const isVip = (uid) => vips.some((v) => v.uid === uid && v.until > Date.now());
  const vipCfg = () => Object.assign({ enabled: true, price: 50, days: 30, bkash: "", nagad: "", rocket: "" }, obj(config.vip));
  const PAY = { bkash: "বিকাশ", nagad: "নগদ", rocket: "রকেট" };
  function viewVip(root) {
    let dirty = false, filter = "pending", seen = "";
    const on = h("input", { type: "checkbox" });
    const price = h("input", { type: "number", inputmode: "numeric", min: 1, max: 100000, step: 1 }), days = h("input", { type: "number", inputmode: "numeric", min: 1, max: 366, step: 1 });
    const phone = () => h("input", { type: "tel", inputmode: "numeric", maxlength: 14, placeholder: "01XXXXXXXXX" });
    const numbers = { bkash: phone(), nagad: phone(), rocket: phone() };
    const button = h("button", { class: "btn primary wide", type: "submit" }, "সেভ করুন");
    const form = h("form", {
      class: "card", novalidate: true, onInput: () => { dirty = true; },
      onSubmit: async (e) => {
        e.preventDefault();
        const vip = { enabled: on.checked, price: Number(price.value), days: Number(days.value) };
        if (!Number.isInteger(vip.price) || vip.price < 1 || vip.price > 100000) return toast("দাম ১ থেকে ১ লাখ টাকার মধ্যে দিন।", true);
        if (!Number.isInteger(vip.days) || vip.days < 1 || vip.days > 366) return toast("মেয়াদ ১ থেকে ৩৬৬ দিনের মধ্যে দিন।", true);
        for (const m of Object.keys(PAY)) {
          vip[m] = numbers[m].value.replace(/[\s-]/g, "");
          if (vip[m] && !/^01[0-9]{9,10}$/.test(vip[m])) return toast(PAY[m] + " নম্বর ঠিক নেই।", true);
        }
        if (await act(button, () => save({ vip }), "সেভ হলো।")) dirty = false;
      }
    }, h("h2", null, "VIP দাম ও পেমেন্ট নম্বর"), h("label", { class: "switch" }, on, "VIP কেনা চালু"),
      h("label", null, "হিসাবের দাম (টাকা)", price), h("label", null, "ওই দামে মেয়াদ (দিন)", days),
      ...Object.keys(PAY).map((m) => h("label", null, PAY[m] + " নম্বর (ফাঁকা রাখলে দেখাবে না)", numbers[m])),
      h("p", { class: "muted small" }, "VIP শুধু সাজের সুবিধা, কোনো কয়েন যোগ হয় না।"), button);
    const summary = h("div", { class: "row" }), list = h("ul", { class: "list" });
    const pick = h("select", { onChange: (e) => { filter = e.target.value; refreshView(); } },
      h("option", { value: "pending" }, "অপেক্ষমাণ"), h("option", { value: "vip" }, "এখন VIP"), h("option", { value: "all" }, "সব"));
    root.append(h("h1", null, "VIP"), h("div", { class: "two" }, form, h("section", null, h("h2", null, "VIP অনুরোধ"), summary, h("label", null, "দেখাও", pick), list)));

    const label = { pending: "অপেক্ষমাণ", active: "অনুমোদিত", rejected: "বাতিল" };
    refreshView = () => {
      if (!dirty) {
        const c = vipCfg();
        on.checked = !!c.enabled; price.value = c.price; days.value = c.days;
        for (const m of Object.keys(PAY)) numbers[m].value = c[m] || "";
      }
      const now = Date.now();
      summary.replaceChildren(h("span", { class: "chip" }, "অপেক্ষমাণ " + vips.filter((v) => v.status === "pending").length),
        h("span", { class: "chip good" }, "এখন VIP " + vips.filter((v) => v.until > now).length));
      const shown = vips.filter((v) => filter === "all" || (filter === "vip" ? v.until > now : v.status === "pending")).slice(0, 200);
      const key = JSON.stringify([filter, shown]);
      if (key === seen) return; // keep buttons in place while nothing changed
      seen = key;
      list.replaceChildren(...(shown.length ? shown.map((v) => {
        const decide = (action, ask, ok) => (e) => { if (confirm(ask)) act(e.currentTarget, () => window.TS99.admin.decideVip(v.uid, action), ok); };
        const c = vipCfg();
        const span = h("input", { type: "number", inputmode: "numeric", min: 1, max: 3650, step: 1, value: Math.max(1, Math.min(3650, Math.floor(v.price * c.days / c.price))) });
        const approve = (e) => {
          const n = Number(span.value);
          if (!Number.isInteger(n) || n < 1 || n > 3650) return toast("মেয়াদ ১ থেকে ৩৬৫০ দিনের মধ্যে দিন।", true);
          if (confirm(PAY[v.method] + " অ্যাপে TrxID " + v.trx + " আর ৳" + v.price + " মিলিয়ে দেখেছেন? অনুমোদন করলে " + n + " দিনের VIP চালু হবে।")) act(e.currentTarget, () => window.TS99.admin.decideVip(v.uid, "approve", n), "VIP চালু হলো।");
        };
        return h("li", { class: "item" }, h("span", { class: "grow" },
          h("b", null, v.name || v.uid), " ", h("span", { class: "muted small" }, v.publicId), h("br"),
          h("span", { class: "gold" }, (PAY[v.method] || v.method) + " ৳" + fmt(v.price) + " · TrxID " + v.trx), h("br"),
          h("span", { class: "small" }, "পাঠিয়েছে: " + v.sender + " নম্বর থেকে"), h("br"),
          h("span", { class: "small gold" }, "আমাদের নম্বরে: " + (PAY[v.method] || v.method) + " " + (v.to || "—")), h("br"),
          h("span", { class: "muted small" }, when(v.createdAt) + (v.until > now ? " · VIP " + when(v.until) + " পর্যন্ত" : "")), h("br"),
          h("span", { class: "chip " + (v.status === "active" ? "good" : v.status === "rejected" ? "bad" : "") }, label[v.status] || v.status),
          v.status === "pending" ? h("label", null, "কত দিনের VIP দেবেন", span) : null),
          v.status === "pending" ? h("button", { class: "btn primary sm", type: "button", onClick: approve }, "অনুমোদন") : null,
          v.status === "pending" ? h("button", { class: "btn danger sm", type: "button", onClick: decide("reject", "এই অনুরোধ বাতিল করবেন?", "বাতিল হলো।") }, "বাতিল") : null,
          v.status !== "pending" && v.until > now ? h("button", { class: "btn danger sm", type: "button", onClick: decide("cancel", "এই ইউজারের VIP বন্ধ করবেন?", "VIP বন্ধ হলো।") }, "VIP বন্ধ") : null);
      }) : [h("li", { class: "muted" }, "এখানে কিছু নেই।")]));
    };
  }

  // ---------- names on the player app's buttons ----------
  // [shown in English, shown in Bangla]; a new name replaces both.
  const NAMES = [["Home", "হোম"], ["Games", "গেম"], ["Rewards", "পুরস্কার", "রিওয়ার্ড"], ["Ranks", "র‍্যাঙ্ক"], ["Profile", "প্রোফাইল"],
    ["Play Now", "খেলুন"], ["Play"], ["Claim rewards", "রিওয়ার্ড নিন"], ["Claim", "নিন"], ["Browse All Games", "সব গেম দেখুন"], ["View All", "সব দেখুন"],
    ["Featured Games", "বাছাই করা গেম"], ["Featured", "বাছাই করা"], ["All Games", "সব গেম"], ["Leaderboard", "লিডারবোর্ড"],
    ["Crash & Arcade", "ক্র্যাশ ও আর্কেড"], ["Slots", "স্লট"], ["Wheels", "হুইল"], ["Cards", "কার্ড"], ["Dice", "ডাইস"],
    ["VIP সাবস্ক্রিপশন"], ["রেফার করে 🪙 পান"], ["প্রোফাইল ছবি"], ["Log out"], ["Copy"]];
  function viewNames(root) {
    let dirty = false;
    const now = () => obj(config.labels);
    const inputs = NAMES.map((n) => h("input", { maxlength: 40, placeholder: n[0] }));
    const custom = h("div"), rows = [];
    const addRow = (from = "", to = "") => {
      const a = h("input", { maxlength: 60, placeholder: "অ্যাপে এখন যা লেখা", value: from }), b = h("input", { maxlength: 40, placeholder: "নতুন নাম", value: to });
      const row = h("div", { class: "row name-row" }, a, b);
      rows.push([a, b]);
      custom.append(row);
    };
    const button = h("button", { class: "btn primary wide", type: "submit" }, "সেভ করুন");
    const form = h("form", {
      class: "card", novalidate: true, onInput: () => { dirty = true; },
      onSubmit: async (e) => {
        e.preventDefault();
        const labels = {};
        NAMES.forEach((n, i) => { const v = inputs[i].value.trim(); if (v) n.forEach((from) => { labels[from] = v; }); });
        for (const [a, b] of rows) if (a.value.trim() && b.value.trim()) labels[a.value.trim()] = b.value.trim();
        if (await act(button, () => save({ labels }), "সেভ হলো। ইউজারের অ্যাপে এখনই বদলে যাবে।")) dirty = false;
      }
    }, h("h2", null, "বোতাম ও লেখার নাম"), h("p", { class: "muted small" }, "যেটা বদলাতে চান সেখানে নতুন নাম লিখুন। ফাঁকা রাখলে আগের নাম থাকবে।"),
      ...NAMES.map((n, i) => h("label", null, n.join(" / "), inputs[i])),
      h("h3", null, "অন্য যেকোনো লেখা"), h("p", { class: "muted small" }, "বাঁ পাশে অ্যাপে যেমন লেখা ঠিক তেমন, ডান পাশে নতুন নাম।"), custom,
      h("button", { class: "btn wide", type: "button", onClick: () => addRow() }, "+ আরেকটা যোগ করুন"), button);
    root.append(h("h1", null, "নাম বদলান"), form);
    refreshView = () => {
      if (dirty) return;
      const map = now(), known = new Set(NAMES.flat());
      NAMES.forEach((n, i) => { inputs[i].value = map[n[0]] || ""; });
      custom.replaceChildren();
      rows.length = 0;
      Object.keys(map).filter((k) => !known.has(k)).forEach((k) => addRow(k, map[k]));
      addRow();
    };
  }

  // ---------- action log ----------
  function viewLog(root) {
    const list = h("ul", { class: "list" });
    root.append(h("h1", null, "অ্যাডমিন লগ"), list);
    const text = (v) => (v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v));
    refreshView = () => {
      const rows = [...logs].sort((a, b) => toMs(b.time) - toMs(a.time)).slice(0, 200);
      list.replaceChildren(...(rows.length ? rows.map((r) => {
        const target = users.find((u) => u.uid === r.target);
        return h("li", { class: "item" }, h("span", { class: "grow" },
          h("b", null, text(r.action)), " ", h("span", { class: "gold" }, target ? nameOf(target) : text(r.target)), h("br"),
          h("span", { class: "small" }, text(r.detail).slice(0, 300)), h("br"),
          h("span", { class: "muted small" }, when(r.time) + " · " + text(r.admin))));
      }) : [h("li", { class: "muted" }, "এখনো কোনো কাজ লেখা হয়নি।")]));
    };
  }

  // ---------- shell ----------
  const TABS = [["dash", "◈", "ড্যাশবোর্ড", viewDash], ["users", "☺", "ইউজার", viewUsers], ["games", "♣", "গেম", viewGames], ["rate", "％", "উইন রেট", viewRate], ["banner", "▣", "ব্যানার", viewBanners],
    ["ref", "🎁", "রেফারেল", viewReferrals], ["vip", "👑", "VIP", viewVip], ["names", "✎", "নাম", viewNames], ["settings", "⚙", "সেটিংস", viewSettings], ["log", "≡", "লগ", viewLog]];
  const nav = document.querySelector(".nav");

  function go(id) {
    tab = id;
    for (const b of nav.children) {
      if (b.dataset.tab === id) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    }
    const root = h("div", { class: "enter" });
    refreshView = null;
    TABS.find((t) => t[0] === id)[3](root);
    $("view").replaceChildren(root);
    if (refreshView) refreshView();
    scrollTo(0, 0);
  }
  for (const [id, icon, label] of TABS) {
    nav.append(h("button", { type: "button", "data-tab": id, onClick: () => go(id) }, h("b", { "aria-hidden": "true" }, icon), label));
  }

  let queued = false;
  function refresh() { // batch bursts of live updates into one frame
    if (queued) return;
    queued = true;
    setTimeout(() => {
      queued = false;
      if (refreshView) refreshView();
      if (refreshUser) refreshUser();
    }, 60);
  }

  const USER_STEP = 500;
  let userMax = USER_STEP, stopUsers = null;
  let loadedMax = 0; // the userMax whose list has arrived
  function loadUsers() { // newest userMax players; "load older" raises it
    if (stopUsers) stopUsers();
    const max = userMax;
    stopUsers = window.TS99.admin.watchUsers((list) => { users = Array.isArray(list) ? list.filter(Boolean) : []; loadedMax = max; refresh(); }, max);
  }

  function start() {
    userMax = USER_STEP;
    $("login").hidden = true;
    $("app").hidden = false;
    $("mode").textContent = window.TS99_CONFIG?.firebase ? "অনলাইন" : "পরীক্ষা মোড";
    $("mode").title = window.TS99_CONFIG?.firebase ? "Firebase" : "তথ্য শুধু এই ব্রাউজারে থাকে";
    loadUsers();
    window.TS99.config.watch((c) => { config = c || {}; refresh(); });
    window.TS99.admin.watchReferrals((list) => { referrals = list; refresh(); });
    window.TS99.admin.watchVip((list) => { vips = list; refresh(); });
    window.TS99.games.watchFiles((files) => { gameFiles = { ...obj(files) }; refresh(); });
    window.TS99.admin.watchBanners((list) => { banners = Array.isArray(list) ? list.filter(Boolean) : []; refresh(); });
    window.TS99.admin.log((list) => { logs = Array.isArray(list) ? list : []; refresh(); });
    go("dash");
  }

  // ---------- login / logout ----------
  let failures = 0;
  $("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget, button = $("loginBtn"), error = $("loginErr");
    const username = $("lu").value.trim(), password = $("lp").value;
    error.textContent = "";
    form.classList.remove("shake");
    if (!username || !password) { error.textContent = "ইউজারনেম আর পাসওয়ার্ড দুটোই দিন।"; return; }
    if (!window.TS99) { error.textContent = "ডেটা ফাইল লোড হয়নি। পাতাটা আবার খুলুন।"; return; }
    button.disabled = true;
    button.textContent = "যাচাই হচ্ছে…";
    try {
      await window.TS99.ready;
      await window.TS99.admin.login(username, password);
      $("lp").value = "";
      start();
    } catch (err) {
      failures++;
      error.textContent = errText(err);
      void form.offsetWidth; // restart the shake animation
      form.classList.add("shake");
      if (failures >= 5) await new Promise((r) => setTimeout(r, Math.min(30000, 2000 * (failures - 4))));
    } finally {
      button.disabled = false;
      button.textContent = "লগইন";
    }
  });
  $("logoutBtn").addEventListener("click", async () => {
    try { await window.TS99.admin.logout(); } catch (e) { console.warn("logout failed", e && e.code); }
    location.reload(); // drops every listener and all user data held in memory
  });

  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();

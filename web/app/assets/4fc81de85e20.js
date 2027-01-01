window.ts99App=1;/* Screens show the coin symbol instead of the word "coins", without "virtual"/"demo".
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
// TS99 app shell: login screen, cloud sync, ban / maintenance / announcement / game control.
(function () {
	"use strict";
	var VERSION = window.TS99_VERSION || "1.0.0";
	var STATE_KEY = "royal_play_50_state_v1";
	var gate = document.getElementById("tsGate"), block = document.getElementById("tsBlock"), root = document.getElementById("root");
	var $ = function (id) { return document.getElementById(id); };
	var API = window.TS99;
	var user = null, entered = false, leaving = false, offs = [], saveT = 0, firstDirty = 0, config = null, ban = null;

	var T = {
		bn: {
			tagline: "গেমের জগৎ", welcome: "স্বাগতম!", welcomeSub: "চালিয়ে যেতে লগ ইন করুন", refCode: "রেফারেল কোড (থাকলে)", checking: "অ্যাকাউন্ট দেখা হচ্ছে…", login: "লগ ইন", register: "নতুন অ্যাকাউন্ট", name: "আপনার নাম", email: "ইমেইল বা ইউজারনেম", emailOnly: "ইমেইল", emailPh: "ইমেইল বা ইউজারনেম", or: "অথবা", google: "Continue with Google", googleNote: "Google দিয়ে চালিয়ে গেলে ধরে নেওয়া হবে আপনার বয়স ১৮+ এবং আপনি শর্তে রাজি।", terms: "শর্তাবলি", privacy: "গোপনীয়তা নীতি",
			password: "পাসওয়ার্ড", password2: "পাসওয়ার্ড আবার লিখুন", age: "আমার বয়স ১৮+ এবং আমি শর্তাবলি ও গোপনীয়তা নীতিতে রাজি।", forgot: "পাসওয়ার্ড ভুলে গেছেন?", back: "লগ ইন-এ ফিরে যান",
			resetHelp: "আপনার অ্যাকাউন্টের ইমেইল দিন, পাসওয়ার্ড বদলানোর লিংক পাঠানো হবে।", foot: "শুধু ১৮+। কয়েন কেনা যায় না, টাকায় বদলানো যায় না।",
			goLogin: "ঢুকুন", goRegister: "অ্যাকাউন্ট খুলুন", goReset: "রিসেট লিংক পাঠান", show: "দেখুন", hide: "লুকান",
			eName: "অন্তত ২ অক্ষরের নাম লিখুন।", eEmail: "সঠিক ইমেইল, অথবা ৩-২০ অক্ষরের ইউজারনেম (ইংরেজি অক্ষর, সংখ্যা, _ বা .) লিখুন।", eReset: "রিসেট লিংক শুধু ইমেইল অ্যাকাউন্টে যায়। ইউজারনেম অ্যাকাউন্টে রিসেট হয় না।", "google-off": "Google লগইন এখনো চালু করা হয়নি।", "no-google-account": "এই ফোনে কোনো Google অ্যাকাউন্ট পাওয়া যায়নি।", "google-failed": "Google লগইন হলো না। আবার চেষ্টা করুন।", "popup-blocked": "Google-এর জানালা আটকে গেছে। পপ-আপ অনুমতি দিন।", ePass: "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।", eEmpty: "পাসওয়ার্ড লিখুন।", eMatch: "দুটো পাসওয়ার্ড মিলছে না।", eAge: "১৮+ বক্সে টিক দিন।",
			"bad-credentials": "ইমেইল বা পাসওয়ার্ড ঠিক নয়।", "email-in-use": "এই ইমেইল বা ইউজারনেমে আগেই অ্যাকাউন্ট আছে।", "weak-password": "পাসওয়ার্ড দুর্বল, আরও বড় দিন।", banned: "আপনার অ্যাকাউন্ট বন্ধ করা হয়েছে।", offline: "ইন্টারনেট সংযোগ নেই। সংযোগ দেখে আবার চেষ্টা করুন।", other: "কিছু একটা ঠিক হয়নি। আবার চেষ্টা করুন।",
			resetSent: "অ্যাকাউন্ট থাকলে ইমেইলে লিংক যাবে।", resetLocal: "পরীক্ষা মোডে ইমেইল পাঠানো যায় না।", welcome: "স্বাগতম!",
			bannedT: "অ্যাকাউন্ট বন্ধ", reason: "কারণ: ", ok: "ঠিক আছে", maintT: "রক্ষণাবেক্ষণ চলছে", maintD: "কিছুক্ষণ পরে আবার আসুন।", updT: "নতুন সংস্করণ এসেছে", updD: "চালিয়ে যেতে অ্যাপ আপডেট করুন।", reload: "আপডেট করুন", logout: "লগ আউট", close: "বন্ধ করুন"
		},
		en: {
			tagline: "A world of games", welcome: "Welcome Back!", welcomeSub: "Login to Continue Your Journey", refCode: "Referral code (optional)", checking: "Checking your account…", login: "Log in", register: "Register", name: "Your name", email: "Email or username", emailOnly: "Email", emailPh: "Email or username", or: "or", google: "Continue with Google", googleNote: "By continuing with Google you confirm you are 18+ and accept the terms.", terms: "Terms & Conditions", privacy: "Privacy Policy",
			password: "Password", password2: "Repeat password", age: "I am 18+ and accept the Terms and Privacy Policy.", forgot: "Forgot password?", back: "Back to log in",
			resetHelp: "Enter your account email and we will send a reset link.", foot: "18+ only. Coins cannot be bought or cashed out.",
			goLogin: "Enter", goRegister: "Create account", goReset: "Send reset link", show: "Show", hide: "Hide",
			eName: "Enter a name of at least 2 letters.", eEmail: "Enter a valid email, or a 3-20 letter username (a-z, 0-9, _ or .).", eReset: "Reset links only work for email accounts.", "google-off": "Google sign-in is not switched on yet.", "no-google-account": "No Google account was found on this phone.", "google-failed": "Google sign-in did not work. Please try again.", "popup-blocked": "The Google window was blocked. Allow pop-ups.", ePass: "Password needs 8 characters or more.", eEmpty: "Enter your password.", eMatch: "The passwords do not match.", eAge: "Please tick the 18+ box.",
			"bad-credentials": "Wrong email or password.", "email-in-use": "That email or username is already taken.", "weak-password": "Password is too weak.", banned: "Your account has been blocked.", offline: "No internet connection. Check it and try again.", other: "Something went wrong. Please try again.",
			resetSent: "If the account exists, a link is on its way.", resetLocal: "Test mode cannot send email.", welcome: "Welcome!",
			bannedT: "Account blocked", reason: "Reason: ", ok: "OK", maintT: "Under maintenance", maintD: "Please come back a little later.", updT: "New version available", updD: "Update the app to continue.", reload: "Update", logout: "Log out", close: "Close"
		}
	};
	var lang = store("rp_lang") === "bn" ? "bn" : "en";
	function t(k) { return T[lang][k] || T.en[k] || k; }
	function store(k, v) {
		try {
			if (v === undefined) return localStorage.getItem(k);
			if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v);
		} catch (e) {}
		return null;
	}

	/* ---------- login screen ---------- */
	var mode = "boot", busy = false;
	function paint() {
		gate.querySelectorAll("[data-t]").forEach(function (e) { e.textContent = t(e.getAttribute("data-t")); });
		gate.lang = block.lang = lang;
		$("tsLang").textContent = lang === "bn" ? "EN" : "বাংলা";
		$("tsGoText").textContent = t(mode === "register" ? "goRegister" : mode === "reset" ? "goReset" : "goLogin");
		gate.querySelector('label[for="tsEmail"]').textContent = t(mode === "reset" ? "emailOnly" : "email");
		$("tsEmail").placeholder = mode === "reset" ? "name@example.com" : t("emailPh");
		$("tsEye").textContent = t($("tsPass").type === "password" ? "show" : "hide");
	}
	function say(text, bad) {
		var m = $("tsMsg");
		m.textContent = text || "";
		m.classList.toggle("bad", !!bad);
		if (bad) {
			var p = gate.querySelector(".ts-panel");
			p.classList.remove("ts-shake"); void p.offsetWidth; p.classList.add("ts-shake");
		}
	}
	function setMode(m) {
		mode = m;
		gate.setAttribute("data-mode", m);
		$("tsTabLogin").setAttribute("aria-selected", m === "login");
		$("tsTabReg").setAttribute("aria-selected", m === "register");
		$("tsPass").placeholder = m === "register" ? "8+" : " ";
		$("tsPass").autocomplete = m === "register" ? "new-password" : "current-password";
		$("tsForm").querySelectorAll("[aria-invalid]").forEach(function (e) { e.removeAttribute("aria-invalid"); });
		say("");
		paint();
	}
	function setBusy(b) { busy = b; $("tsGo").disabled = b; }
	function showGate() {
		gate.hidden = false;
		gate.classList.remove("ts-leave");
		root.inert = true;
		setBusy(false);
		if (mode === "boot") setMode($("tsRef").value ? "register" : "login");
	}
	function hideGate() {
		root.inert = false;
		gate.classList.add("ts-leave");
		setTimeout(function () { gate.hidden = true; }, 460);
	}
	function fail(input, key) {
		if (input) { input.setAttribute("aria-invalid", "true"); input.focus(); }
		say(t(key), true);
	}
	function errorText(e) {
		var code = e && e.code, text = t(T.en[code] ? code : "other");
		if (code === "banned" && e.reason) text += " " + t("reason") + e.reason;
		return text;
	}
	// The picture keeps one size while the phone keyboard is open.
	(function () {
		var w = 0;
		function fit() { if (window.innerWidth !== w) { w = window.innerWidth; gate.style.setProperty("--vh", window.innerHeight + "px"); } }
		window.addEventListener("resize", fit); fit();
		// Speaker button: a soft tune drawn in code, off until tapped.
		var ctx, timer, step = 0, notes = [523, 659, 784, 1047, 880, 784, 659, 587];
		$("tsSound").onclick = function () {
			var on = !timer, AC = window.AudioContext || window.webkitAudioContext;
			if (on && AC) {
				ctx = ctx || new AC(); ctx.resume();
				timer = setInterval(function () {
					if (gate.hidden || document.hidden) return;
					var o = ctx.createOscillator(), v = ctx.createGain(), n = ctx.currentTime;
					o.type = "triangle"; o.frequency.value = notes[step++ % notes.length];
					v.gain.setValueAtTime(.05, n); v.gain.exponentialRampToValueAtTime(.001, n + .45);
					o.connect(v); v.connect(ctx.destination); o.start(n); o.stop(n + .5);
				}, 300);
			} else { clearInterval(timer); timer = 0; }
			this.setAttribute("aria-pressed", String(!!timer));
		};
	})();
	// Login-screen extras: password strength, coin burst, gentle tilt on mouse screens.
	(function () {
		var calm = function () { return window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches; };
		var meter = gate.querySelector(".ts-meter"), box = gate.querySelector(".ts-box"), go = $("tsGo");
		$("tsPass").addEventListener("input", function () {
			var p = this.value, n = !p ? 0 : (p.length >= 8) + (p.length >= 12) + /\d/.test(p) + /[^A-Za-z0-9]|(?=.*[a-z])(?=.*[A-Z])/.test(p);
			meter.setAttribute("data-n", p ? Math.max(1, n) : 0);
		});
		go.addEventListener("click", function () {
			if (calm()) return;
			var r = go.getBoundingClientRect();
			for (var i = 0; i < 14; i++) {
				var c = document.createElement("i"), an = Math.PI * 2 * i / 14, d = 70 + Math.random() * 90;
				c.className = "ts-burst";
				c.style.left = r.left + r.width / 2 + "px"; c.style.top = r.top + r.height / 2 + "px";
				c.style.setProperty("--dx", Math.cos(an) * d + "px"); c.style.setProperty("--dy", Math.sin(an) * d - 40 + "px");
				gate.appendChild(c);
				setTimeout(c.remove.bind(c), 850);
			}
		});
		if (window.matchMedia && matchMedia("(pointer:fine)").matches) {
			gate.addEventListener("pointermove", function (e) {
				if (calm()) return;
				var x = e.clientX / window.innerWidth - .5, y = e.clientY / window.innerHeight - .5;
				box.style.transform = "rotateY(" + (x * 7).toFixed(2) + "deg) rotateX(" + (-y * 5).toFixed(2) + "deg)";
			});
		}
	})();
	$("tsTabLogin").onclick = function () { setMode("login"); };
	$("tsTabReg").onclick = function () { setMode("register"); };
	$("tsMake").onclick = function () { setMode("register"); };
	$("tsForgot").onclick = function () { setMode("reset"); $("tsEmail").focus(); };
	$("tsBack").onclick = function () { setMode("login"); };
	$("tsLang").onclick = function () {
		lang = lang === "bn" ? "en" : "bn";
		if (window.appLang) window.appLang.set(lang); else store("rp_lang", lang);
		say("");
		paint();
	};
	$("tsEye").onclick = function () {
		var show = $("tsPass").type === "password";
		$("tsPass").type = $("tsPass2").type = show ? "text" : "password";
		this.setAttribute("aria-pressed", show);
		paint();
	};
	$("tsForm").onsubmit = function (ev) {
		ev.preventDefault();
		if (busy || !API) return;
		var name = $("tsName").value.trim(), email = $("tsEmail").value.trim(), pass = $("tsPass").value;
		this.querySelectorAll("[aria-invalid]").forEach(function (e) { e.removeAttribute("aria-invalid"); });
		if (mode === "register" && name.length < 2) return fail($("tsName"), "eName");
		var isMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), isName = /^[A-Za-z0-9_.]{3,20}$/.test(email);
		if (mode === "reset" && isName) return fail($("tsEmail"), "eReset");
		if (!isMail && !isName) return fail($("tsEmail"), "eEmail");
		if (mode === "register") {
			if (pass.length < 8) return fail($("tsPass"), "ePass");
			if (pass !== $("tsPass2").value) return fail($("tsPass2"), "eMatch");
			if (!$("tsAge").checked) return fail($("tsAge"), "eAge");
		} else if (mode === "login" && !pass) return fail($("tsPass"), "eEmpty");
		say("");
		setBusy(true);
		var p = mode === "register" ? API.auth.register(name, email, pass, $("tsRef").value) : mode === "reset" ? API.auth.resetPassword(email) : API.auth.login(email, pass);
		var was = mode;
		p.then(function () {
			if (was === "reset") { setBusy(false); say(t(API.mode === "local" ? "resetLocal" : "resetSent")); }
		}, function (e) { setBusy(false); say(errorText(e), true); });
	};

	// Google's web window does not open inside an Android WebView. Our own shell shows the
	// phone's account chooser instead; any other WebView gets no button.
	var shell = /TS99Android\//.test(navigator.userAgent);
	function google(token) {
		API.auth.google($("tsRef").value, token).then(null, googleFailed);
	}
	function googleFailed(e) {
		setBusy(false);
		if (!e || e.code !== "cancelled") say(errorText(e), true);
	}
	if (!shell && /; wv\)/.test(navigator.userAgent)) gate.querySelector(".ts-social").remove();
	else $("tsGoogle").onclick = function () {
		if (busy || !API) return;
		say("");
		setBusy(true);
		if (shell) window.location.href = "ts99google://signin";
		else google();
	};
	if (shell) window.ts99GoogleDone = function (token, error) {
		if (token) google(token);
		else googleFailed({ code: error });
	};

	/* ---------- terms and privacy ---------- */
	var DOCS = {
		terms: {
			bn: ["TS99 একটি বিনোদনের গেম অ্যাপ। শুধু ১৮ বছর বা তার বেশি বয়সীরা ব্যবহার করতে পারবেন।", "কয়েনের কোনো টাকার মূল্য নেই; কেনা, বিক্রি, তোলা বা বদল করা যায় না।", "নিজের পাসওয়ার্ড গোপন রাখবেন।", "VIP সাবস্ক্রিপশন টাকা দিয়ে কেনা যায়। এটা শুধু সাজের সুবিধা; কোনো কয়েন, বাজি বা জেতার বাড়তি সুযোগ দেয় না। টাকা মিলিয়ে অনুমোদনের পর চালু হয়।", "জালিয়াতি, ভুয়া অ্যাকাউন্ট বানিয়ে রেফারেল নেওয়া বা অ্যাপে কারচুপি করলে অ্যাডমিন অ্যাকাউন্ট বন্ধ করতে পারেন ও কয়েন কমাতে পারেন।", "অ্যাডমিন যেকোনো গেম, পুরস্কার বা নিয়ম বদলাতে কিংবা বন্ধ করতে পারেন।", "অ্যাপটি যেমন আছে তেমনই দেওয়া; কখনো বন্ধ থাকতে বা ভুল হতে পারে।"],
			en: ["TS99 is an entertainment game app for people aged 18 or older.", "Coins have no money value and cannot be bought, sold, cashed out or exchanged.", "Keep your password private.", "VIP is a paid subscription for looks only. It gives no coins and no better chances. It starts after the admin checks the payment.", "Cheating, fake accounts made for referrals or tampering with the app can get the account blocked and coins removed.", "The admin may change or stop any game, reward or rule.", "The app is provided as it is and may sometimes be unavailable or contain mistakes."]
		},
		privacy: {
			bn: ["যা রাখা হয়: নাম, ইমেইল বা ইউজারনেম, কয়েন ও খেলার অগ্রগতি, শেষ কবে এসেছেন, ডিভাইসের ধরন, আর রেফারেল জালিয়াতি ধরতে একটি এলোমেলো ডিভাইস নম্বর।", "Google দিয়ে ঢুকলে Google থেকে আপনার নাম ও ইমেইল আসে; আপনার Google পাসওয়ার্ড আমরা দেখি না।", "তথ্য Google Firebase-এ থাকে। অ্যাপের অ্যাডমিন অ্যাকাউন্টের তথ্য দেখতে ও অ্যাকাউন্ট বন্ধ করতে পারেন।", "আপনাকে রেফার করা ব্যবহারকারী আপনার নাম ও যোগ দেওয়ার দিন দেখতে পান।", "আমরা তথ্য বিক্রি করি না।", "VIP কিনলে যে নম্বর থেকে টাকা পাঠান সেই নম্বর আর TrxID রাখা হয়।", "প্রোফাইল ছবি দিলে সেটা রাখা হয়; অ্যাডমিন দেখতে ও সরাতে পারেন।", "অ্যাকাউন্ট ও তথ্য মুছতে চাইলে অ্যাপের অ্যাডমিনকে জানান।"],
			en: ["We keep: your name, email or username, coins and game progress, last visit, device type, and a random device number used to catch referral cheating.", "With Google sign-in we receive your name and email from Google. We never see your Google password.", "Data is stored in Google Firebase. The app admin can view account details and block accounts.", "The person who referred you can see your name and the day you joined.", "We do not sell your data.", "For VIP we keep the sending number and the TrxID.", "A profile picture, if you add one, is stored; the admin can see and remove it.", "To delete your account and data, ask the app admin."]
		}
	};
	function showDoc(kind) {
		$("tsDocTitle").textContent = t(kind);
		var body = $("tsDocBody");
		body.textContent = "";
		DOCS[kind][lang].forEach(function (line) { var p = document.createElement("p"); p.textContent = line; body.appendChild(p); });
		$("tsDoc").hidden = false;
		body.scrollTop = 0;
		$("tsDocClose").focus();
	}
	$("tsTerms").onclick = function () { showDoc("terms"); };
	$("tsPrivacy").onclick = function () { showDoc("privacy"); };
	$("tsDocClose").onclick = function () { $("tsDoc").hidden = true; };

	/* ---------- block screens ---------- */
	var blockKind = "";
	function showBlock(kind, title, text, button, action) {
		blockKind = kind;
		$("tsBlockTitle").textContent = title;
		$("tsBlockText").textContent = text;
		$("tsBlockBtn").textContent = button;
		$("tsBlockBtn").onclick = action;
		block.hidden = false;
		root.inert = true;
		window.dispatchEvent(new Event("ts99-home"));
		$("tsBlockBtn").focus();
	}
	function hideBlock(kind) {
		if (blockKind !== kind) return;
		blockKind = "";
		block.hidden = true;
		if (gate.hidden) root.inert = false;
	}
	function onBanned(reason) {
		if (ban) return;
		ban = true;
		entered = false;
		stopWatching();
		showBlock("ban", t("bannedT"), reason ? t("reason") + reason : t("banned"), t("ok"), function () { location.reload(); });
		API.auth.logout().catch(function () {}).then(clearUserData);
	}

	/* ---------- per-user local data ---------- */
	function clearUserData() {
		var keys = [];
		try { keys = Object.keys(localStorage); } catch (e) {}
		keys.forEach(function (k) {
			if (k !== "rp_lang" && (k.indexOf("rp_") === 0 || k.indexOf("royal_play_") === 0 || k === "ts99_owner" || k === "ts99_rev")) store(k, null);
		});
	}

	/* ---------- cloud sync ---------- */
	function stopWatching() {
		offs.forEach(function (off) { try { off(); } catch (e) {} });
		offs = [];
		clearTimeout(saveT);
	}
	// Last few saves of this phone. If the cloud copy is one of them, no other device has played since
	// and the local copy is the newer one (the app may have been closed before its last upload).
	function myRevs() { return (store("ts99_rev") || "").split(",").filter(Boolean); }
	function saveNow() {
		clearTimeout(saveT);
		saveT = 0;
		firstDirty = 0;
		if (!entered || leaving) return Promise.resolve();
		var state = Object.assign({}, window.ts99Arcade.get());
		store(STATE_KEY, JSON.stringify(state));   // before the rev: the rev claims this state is on the phone
		state.history = (state.history || []).slice(0, 50);
		state.rev = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
		store("ts99_rev", [state.rev].concat(myRevs()).slice(0, 10).join(","));
		return API.user.save(state).catch(function (e) {
			if (e && e.code === "banned") onBanned("");
			else console.warn("TS99 save failed:", e && e.code);
		});
	}
	window.ts99OnState = function (state) {
		if (!entered || leaving || state === followed) return;
		var now = Date.now();
		if (!firstDirty) firstDirty = now;
		clearTimeout(saveT);
		saveT = setTimeout(saveNow, Math.max(0, Math.min(700, firstDirty + 2500 - now)));
	};
	// The same account played on another device: follow it instead of overwriting its coins later.
	var followed = null;
	function follow(doc) {
		var rev = doc.state && doc.state.rev;
		if (!entered || saveT || window.ts99InGame || !rev || myRevs().indexOf(rev) >= 0) return;
		followed = Object.assign({}, window.ts99Arcade.get(), doc.state, { balance: Math.max(0, Math.round(Number(doc.balance) || 0)) });
		delete followed.rev;
		store(STATE_KEY, JSON.stringify(followed));
		store("ts99_rev", [rev].concat(myRevs()).slice(0, 10).join(","));
		window.ts99Arcade.replace(followed);
	}
	function flush() { if (saveT) saveNow(); }
	window.addEventListener("pagehide", flush);
	document.addEventListener("visibilitychange", function () {
		document.documentElement.classList.toggle("ts-hidden", document.hidden);
		if (document.hidden) flush();
	});

	function setUser(doc) {
		window.ts99User = doc ? { uid: doc.uid || user.uid, name: doc.name || user.name, email: doc.email || user.email, publicId: doc.publicId || user.publicId || "" } : null;
		window.dispatchEvent(new Event("ts99-user"));
	}

	function publish(key, event, value) {
		window[key] = value;
		window.dispatchEvent(new Event(event));
	}
	// Replaced games: one download per version while the app is open.
	var htmlCache = {};
	window.ts99GameHtml = function (id, version) {
		var key = id + "@" + version;
		if (!htmlCache[key]) {
			htmlCache[key] = Promise.resolve(API.games.loadFile(id)).then(function (text) {
				if (typeof text !== "string" || !text) throw new Error("empty game file");
				return text;
			});
			htmlCache[key].catch(function () { delete htmlCache[key]; });
		}
		return htmlCache[key];
	};
	window.ts99Copy = function (text) {
		var fallback = function () {
			var a = document.createElement("textarea"), ok = false;
			a.value = text; a.readOnly = true; a.style.cssText = "position:fixed;top:0;left:0;opacity:0";
			document.body.appendChild(a); a.select();
			try { ok = document.execCommand("copy"); } catch (e) {}
			a.remove();
			return ok;
		};
		return navigator.clipboard ? navigator.clipboard.writeText(text).then(function () { return true; }, fallback) : Promise.resolve(fallback());
	};

	function adopt(doc) {
		var arcade = window.ts99Arcade, cloud = doc.state, name = String(doc.name || user.name || "TS99 Player").slice(0, 20);
		var sameOwner = store("ts99_owner") === user.uid;
		if (!sameOwner) clearUserData();
		var keepLocal = sameOwner && cloud && myRevs().indexOf(cloud.rev) >= 0;
		var next;
		if (keepLocal) next = Object.assign({}, arcade.get());
		else {
			var base = arcade.fresh();
			next = Object.assign(base, cloud || {}, { stats: Object.assign({}, base.stats, cloud && cloud.stats) });
			next.balance = Math.max(0, Math.round(Number(doc.balance) || 0));
		}
		next.displayName = name;
		if (!next.themePicked) next.theme = "day";   // day until the user picks another one
		delete next.guestId;
		next.notifications = (next.notifications || []).filter(function (n) { return !/^daily-/.test(n.id); });
		delete next.rev;
		store("ts99_owner", user.uid);
		entered = true;
		store("ts99_ref", null);
		window.ts99RefConfig = null;
		arcade.replace(next);
		setUser(doc);
		offs.push(API.user.takeGrants(function (grants) {
			var sum = 0, notes = [];
			(grants || []).forEach(function (g) {
				sum += Math.round(Number(g.amount) || 0);
				var bn = lang === "bn", note = g.note || "";
				if (bn) note = { "Welcome reward": "স্বাগতম বোনাস", "First deposit bonus": "প্রথম ডিপোজিট বোনাস", "Friday bonus": "শুক্রবারের বোনাস" }[note] || note;
				notes.push({ id: "grant-" + g.id, title: g.amount < 0 ? (bn ? "কয়েন কাটা হয়েছে" : "Coins removed") : (bn ? "কয়েন পেয়েছেন" : "Coins received"), message: (g.amount > 0 ? "+" : "") + Math.round(g.amount).toLocaleString() + (note ? " · " + note : ""), timestamp: Date.now(), read: false, type: "bonus" });
			});
			if (!notes.length) return;
			var s = arcade.get();
			arcade.replace(Object.assign({}, s, { balance: Math.max(0, s.balance + sum), notifications: notes.concat(s.notifications || []).slice(0, 20) }));
			saveNow();
		}));
		offs.push(API.config.watch(applyConfig));
		if (API.rewards) offs.push(API.rewards.watch(function (list) { publish("ts99Rewards", "ts99-rewards", list || []); }));
		if (API.banners) offs.push(API.banners.watch(function (list) {
			publish("ts99Banners", "ts99-banners", (list || []).filter(function (b) { return /^data:image\/(png|jpe?g|webp|gif);base64,/.test(b.image); }));
		}));
		if (API.games) offs.push(API.games.watchFiles(function (files) { window.ts99Files = files || {}; }));
		hideGate();
		saveNow();
	}

	function enter(u) {
		if (user && user.uid === u.uid) return;
		stopWatching();
		user = u;
		entered = false;
		var adopted = false;
		offs.push(API.user.watch(function (doc) {
			if (!doc || leaving || ban) return;
			if (doc.banned) return onBanned(doc.banReason);
			if (!adopted) { adopted = true; adopt(doc); }
			else { setUser(doc); follow(doc); }
		}));
	}

	/* ---------- admin config ---------- */
	function older(a, b) {
		var x = String(a).split("."), y = String(b).split(".");
		for (var i = 0; i < 3; i++) { var d = (+x[i] || 0) - (+y[i] || 0); if (d) return d < 0; }
		return false;
	}
	var gamesKey = "";
	function applyConfig(c) {
		if (!c) return;
		config = c;
		window.ts99RefConfig = Object.assign({}, c.referral, { downloadUrl: c.downloadUrl || "" });
		window.ts99VipConfig = c.vip || {};
		window.dispatchEvent(new Event("ts99-vipconfig"));
		publish("ts99RewardConf", "ts99-rewards", c.rewards || {});
		window.dispatchEvent(new Event("ts99-refconfig"));
		var key = JSON.stringify([c.disabledGames, c.featuredGames, c.customGames]);
		if (key !== gamesKey) { gamesKey = key; window.ts99Games.apply(c); }
		if (c.maintenance) showBlock("maint", t("maintT"), c.maintenanceText || t("maintD"), t("logout"), window.ts99Logout);
		else hideBlock("maint");
		if (c.minVersion && older(VERSION, c.minVersion)) showBlock("update", t("updT"), t("updD"), t("reload"), function () {
			var sw = navigator.serviceWorker;
			(sw ? sw.getRegistration().then(function (r) { return r && r.update(); }) : Promise.resolve()).catch(function () {}).then(function () { location.reload(); });
		});
		else hideBlock("update");
		announce(c.announcement);
	}
	function announce(a) {
		var old = $("tsAnn");
		if (!a || !a.text || !a.id) { if (old) old.remove(); return; }
		var key = "ts99_ann_" + user.uid;
		if (store(key) === String(a.id)) return;
		if (old) old.remove();
		var box = document.createElement("div"), p = document.createElement("p"), x = document.createElement("button");
		box.id = "tsAnn";
		box.setAttribute("role", "status");
		p.textContent = "📢 " + a.text;
		x.type = "button";
		x.textContent = "✕";
		x.setAttribute("aria-label", t("close"));
		x.onclick = function () { store(key, String(a.id)); box.remove(); };
		box.append(p, x);
		document.body.appendChild(box);
	}

	/* ---------- logout ---------- */
	window.ts99Logout = function () {
		if (leaving) return;
		var p = saveNow();
		leaving = true;
		root.inert = true;
		// A stuck save (for example after the phone's clock was moved back) must not block logout; logout flushes it too.
		Promise.race([p, new Promise(function (res) { setTimeout(res, 3000); })]).then(function () { return API.auth.logout(); }).catch(function () {}).then(function () {
			clearUserData();
			location.reload();
		});
	};

	// Android back button: leave the open game first, never the whole app.
	window.ts99Back = function () {
		// An open terms window or referral panel closes first.
		if (!$("tsDoc").hidden) { $("tsDoc").hidden = true; return true; }
		var x = document.querySelector("#tsRefPanel header button, #tsVipPanel header button, #tsPhotoPanel header button, #tsBetPanel .ts-betno");
		if (x) { x.click(); return true; }
		if (!window.ts99InGame || blockKind) return false;
		window.dispatchEvent(new Event("ts99-home"));
		return true;
	};

	/* ---------- start ---------- */
	// A referral link (?ref=TSxxxx) opens the register form with the code filled in.
	var ref = (/[?&]ref=(TS[A-Za-z0-9]{3,10})(&|$)/i.exec(location.search) || [])[1];
	if (ref) store("ts99_ref", ref.toUpperCase());
	$("tsRef").value = store("ts99_ref") || "";
	root.inert = true;
	paint();
	if (!API || !window.ts99Arcade) {
		setMode("login");
		say(t("other"), true);
		return;
	}
	API.ready.then(function () {
		API.auth.onChange(function (u) {
			if (leaving || ban) return;
			if (u) enter(u);
			else if (user) { leaving = true; clearUserData(); location.reload(); }
			else showGate();
		});
	}, function (e) {
		showGate();
		say(errorText(e || { code: "offline" }), true);
		addEventListener("online", function () { location.reload(); });
	});
})();
// Referral dashboard: the player's code, share buttons, totals and history.
(function () {
	"use strict";
	var API = window.TS99;
	if (!API || !API.referral) return;
	var panel = null, off = null, rows = [], code = "", failed = false;
	function el(tag, cls, text) {
		var e = document.createElement(tag);
		if (cls) e.className = cls;
		if (text != null) e.textContent = text;
		return e;
	}
	function conf() { return Object.assign({ enabled: true, reward: 5000, minRounds: 10, minHours: 0, auto: true, linkBase: "" }, window.ts99RefConfig); }
	function fmt(n) { return Math.round(n).toLocaleString("en-US"); }
	// The share link exists only when the app has a public web address.
	function link() {
		var base = /^https:\/\//.test(conf().downloadUrl || "") ? conf().downloadUrl : conf().linkBase;
		if (!base && location.protocol === "https:" && !/^(localhost|127\.|appassets\.)/.test(location.hostname)) base = location.origin + location.pathname;
		return base && code ? base + (base.indexOf("?") < 0 ? "?" : "&") + "ref=" + code : "";
	}
	function message() {
		return "TS99 গেম খেলুন (টাকার বাজি নেই)। আমার রেফারেল কোড: " + code + (link() ? " " + link() : "");
	}
	function copy(text, button) {
		var done = function () { var old = button.textContent; button.textContent = "কপি হয়েছে ✓"; setTimeout(function () { button.textContent = old; }, 1500); };
		window.ts99Copy(text).then(function (ok) { if (ok) done(); });
	}
	function share(label, cls, url) {
		var a = el("a", "ts-share " + cls, label);
		a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
		return a;
	}
	function draw() {
		if (!panel) return;
		var c = conf(), body = panel.querySelector(".ts-refbody");
		var approved = rows.filter(function (r) { return r.status === "approved"; });
		var pending = rows.filter(function (r) { return r.status === "pending"; });
		var earned = approved.reduce(function (s, r) { return s + r.reward; }, 0);
		body.textContent = "";
		if (!c.enabled) body.appendChild(el("p", "ts-refnote", "রেফারেল এখন বন্ধ আছে। আগের হিস্টোরি নিচে দেখতে পাবেন।"));
		if (failed) body.appendChild(el("p", "ts-refnote bad", "রেফারেল কোড আনা গেল না। ইন্টারনেট দেখে আবার খুলুন।"));
		if (c.enabled && code) {
			var card = el("section", "ts-refcard");
			card.appendChild(el("small", null, "আমার রেফারেল কোড"));
			card.appendChild(el("b", "ts-code", code));
			card.appendChild(el("p", null, c.auto ? "বন্ধু আপনার কোড দিয়ে অ্যাকাউন্ট খুললেই " + fmt(c.reward) + " কয়েন আপনার ব্যালেন্সে যোগ হবে।" : "বন্ধু এই কোড দিয়ে অ্যাকাউন্ট খুলে " + fmt(c.minRounds) + " রাউন্ড খেললে, অনুমোদনের পর আপনি " + fmt(c.reward) + " কয়েন পাবেন।"));
			var row = el("div", "ts-refrow");
			var cc = el("button", null, "কোড কপি"); cc.type = "button"; cc.onclick = function () { copy(code, cc); };
			var cl = el("button", null, link() ? "লিংক কপি" : "বার্তা কপি"); cl.type = "button"; cl.onclick = function () { copy(link() || message(), cl); };
			row.append(cc, cl);
			card.appendChild(row);
			if (link()) card.appendChild(el("p", "ts-reflink", link()));
			var s = el("div", "ts-refrow");
			if (navigator.share) {
				var sh = el("button", null, "শেয়ার করুন"); sh.type = "button";
				sh.onclick = function () { navigator.share(link() ? { title: "TS99", text: "TS99 গেম খেলুন। কোড: " + code, url: link() } : { title: "TS99", text: message() }).catch(function () {}); };
				s.appendChild(sh);
			}
			s.append(share("WhatsApp", "wa", "https://wa.me/?text=" + encodeURIComponent(message())),
				share("Telegram", "tg", "https://t.me/share/url?url=" + encodeURIComponent(link() || code) + "&text=" + encodeURIComponent(message())));
			if (link()) s.appendChild(share("Facebook", "fb", "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(link())));
			card.appendChild(s);
			body.appendChild(card);
		}
		var stats = el("div", "ts-refstats");
		[["মোট রেফারেল", rows.length], ["সফল", approved.length], ["অপেক্ষমাণ", pending.length], ["মোট আয়", earned], ["পাওয়ার অপেক্ষায়", pending.length * c.reward]].forEach(function (x) {
			var d = el("div"); d.append(el("b", null, fmt(x[1])), el("span", null, x[0])); stats.appendChild(d);
		});
		body.appendChild(stats);
		body.appendChild(el("h3", null, "রেফারেল ও রিওয়ার্ড হিস্টোরি"));
		var list = el("ul", "ts-reflist");
		rows.forEach(function (r) {
			var li = el("li"), left = el("div");
			left.append(el("b", null, r.name || "Player"), el("small", null, new Date(r.createdAt).toLocaleDateString("bn-BD")));
			li.append(left, el("span", "ts-st " + r.status, r.status === "approved" ? "+" + fmt(r.reward) : r.status === "rejected" ? "বাতিল" : "অপেক্ষমাণ"));
			list.appendChild(li);
		});
		if (!rows.length) list.appendChild(el("li", "empty", "এখনো কেউ যোগ দেয়নি।"));
		body.appendChild(list);
	}
	function close() {
		if (off) off();
		off = null;
		if (panel) panel.remove();
		panel = null;
	}
	window.ts99Referral = function () {
		close();
		rows = []; code = (window.ts99User || {}).publicId || ""; failed = false;
		panel = el("div");
		panel.id = "tsRefPanel";
		panel.setAttribute("role", "dialog");
		panel.setAttribute("aria-label", "রেফারেল");
		var head = el("header"), x = el("button", null, "✕");
		x.type = "button"; x.setAttribute("aria-label", "বন্ধ করুন"); x.onclick = close;
		head.append(el("h2", null, "🎁 রেফার করুন"), x);
		panel.append(head, el("div", "ts-refbody"));
		document.body.appendChild(panel);
		draw();
		if (!code) API.referral.myCode().then(function (c) { code = c; draw(); }, function () { failed = true; draw(); });
		off = API.referral.watch(function (list) { rows = list; draw(); });
	};
	addEventListener("ts99-refconfig", draw);
	addEventListener("ts99-home", close);
	addEventListener("ts99-user", function () { if (!window.ts99User) close(); });
})();
// VIP subscription: looks only (badge, gold frame, name colour, gold theme). Never coins or better chances.
(function () {
	"use strict";
	var API = window.TS99;
	if (!API || !API.vip) return;
	var NAMES = { bkash: "বিকাশ", nagad: "নগদ", rocket: "রকেট" };
	var panel = null, off = null, uid = "", sub = null, loaded = false, method = "", note = "", sending = false;
	function el(tag, cls, text) {
		var e = document.createElement(tag);
		if (cls) e.className = cls;
		if (text != null) e.textContent = text;
		return e;
	}
	function conf() { return Object.assign({ enabled: true, price: 50, days: 30, bkash: "", nagad: "", rocket: "" }, window.ts99VipConfig); }
	function active() { return !!sub && sub.until > Date.now(); }
	function day(t) { return new Date(t).toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" }); }
	function gold() { try { return localStorage.getItem("ts99_vipgold") !== "0"; } catch (e) { return true; } }
	function paint() {
		var root = document.documentElement.classList;
		root.toggle("ts-vip", active());
		root.toggle("ts-vipgold", active() && gold());
	}
	function form(c, methods) {
		var f = el("form", "ts-vform");
		f.noValidate = true;
		if (methods.indexOf(method) < 0) method = methods[0];
		var tabs = el("div", "ts-vmethods");
		methods.forEach(function (m) {
			var b = el("button", m === method ? "on " + m : m, NAMES[m]);
			b.type = "button"; b.setAttribute("aria-pressed", String(m === method));
			b.onclick = function () { method = m; note = ""; draw(); };
			tabs.appendChild(b);
		});
		var num = el("b", "ts-vnum", c[method]), cp = el("button", "ts-vcopy", "নম্বর কপি");
		cp.type = "button";
		cp.onclick = function () { window.ts99Copy(c[method]).then(function (ok) { if (ok) cp.textContent = "কপি হয়েছে ✓"; }); };
		var steps = el("ol", "ts-vsteps");
		[NAMES[method] + " অ্যাপে “Send Money” বেছে নিন।", "ওপরের নম্বরে ঠিক ৳" + c.price + " পাঠান।", "যে নম্বর থেকে পাঠালেন আর TrxID নিচে লিখুন।"].forEach(function (s) { steps.appendChild(el("li", null, s)); });
		function field(label, name, extra) {
			var l = el("label", null, label), i = el("input");
			i.name = name; i.autocomplete = "off"; Object.assign(i, extra);
			l.appendChild(i); return l;
		}
		var go = el("button", "ts-vgo", sending ? "পাঠানো হচ্ছে…" : "VIP অনুরোধ পাঠান");
		go.type = "submit"; go.disabled = sending;
		f.append(tabs, num, cp, steps, field("আপনার " + NAMES[method] + " নম্বর", "sender", { inputMode: "numeric", maxLength: 14, placeholder: "01XXXXXXXXX" }),
			field("ট্রানজেকশন আইডি (TrxID)", "trx", { maxLength: 20, placeholder: "যেমন 9A7B6C5D4E", autocapitalize: "characters" }), go);
		f.onsubmit = function (e) {
			e.preventDefault();
			if (sending) return;
			var sender = f.elements.sender.value.replace(/[\s-]/g, ""), trx = f.elements.trx.value.trim().toUpperCase();
			var bad = !/^01[0-9]{9,10}$/.test(sender) ? "সঠিক মোবাইল নম্বর দিন।" : !/^[A-Z0-9]{8,20}$/.test(trx) ? "সঠিক TrxID দিন (৮-২০ অক্ষর, ইংরেজি)।" : "";
			var msg = f.querySelector(".ts-vmsg");
			if (bad) { msg.textContent = bad; return; }
			sending = true; go.disabled = true; go.textContent = "পাঠানো হচ্ছে…"; msg.textContent = "";
			API.vip.request({ method: method, sender: sender, trx: trx }).then(function () {
				sending = false; note = ""; draw();
			}, function (err) {
				sending = false; go.disabled = false; go.textContent = "VIP অনুরোধ পাঠান";
				msg.textContent = err && err.code === "offline" ? "ইন্টারনেট সংযোগ নেই।" : "অনুরোধ নেওয়া গেল না। TrxID আগে ব্যবহার হয়ে থাকতে পারে, আবার দেখে দিন।";
			});
		};
		var m = el("p", "ts-vmsg", note); m.setAttribute("role", "alert");
		f.appendChild(m);
		return f;
	}
	function draw() {
		if (!panel) return;
		var c = conf(), body = panel.querySelector(".ts-vbody");
		var methods = Object.keys(NAMES).filter(function (m) { return c[m]; });
		var pending = !!sub && sub.status === "pending";
		body.textContent = "";
		var card = el("section", "ts-vcard");
		card.append(el("b", "ts-vcrown", "👑"), el("h3", null, active() ? "আপনি VIP সদস্য" : "TS99 VIP"),
			el("p", null, active() ? "মেয়াদ: " + day(sub.until) + " পর্যন্ত" : "৳" + c.price + " · " + c.days + " দিন"));
		var list = el("ul");
		["নামের পাশে 👑 VIP ব্যাজ", "প্রোফাইলে সোনালি ফ্রেম", "নামের সোনালি রং", "রয়্যাল গোল্ড থিম"].forEach(function (t) { list.appendChild(el("li", null, t)); });
		card.append(list, el("small", null, "VIP শুধু সাজের সুবিধা। এতে কোনো কয়েন বা জেতার বাড়তি সুযোগ নেই।"));
		body.appendChild(card);
		if (active()) {
			var lab = el("label", "ts-vtoggle"), box = el("input");
			box.type = "checkbox"; box.checked = gold();
			box.onchange = function () { try { localStorage.setItem("ts99_vipgold", box.checked ? "1" : "0"); } catch (e) {} paint(); };
			lab.append(box, el("span", null, "রয়্যাল গোল্ড থিম চালু"));
			body.appendChild(lab);
		}
		if (!loaded) body.appendChild(el("p", "ts-vnote", "লোড হচ্ছে…"));
		else if (pending) body.appendChild(el("p", "ts-vnote", "আপনার অনুরোধ যাচাই হচ্ছে (৳" + sub.price + ", TrxID " + sub.trx + ")। টাকা মিলিয়ে অনুমোদন হলে VIP চালু হবে।"));
		else {
			if (sub && sub.status === "rejected") body.appendChild(el("p", "ts-vnote bad", "আগের অনুরোধটি বাতিল হয়েছে। টাকা পাঠিয়ে থাকলে অ্যাডমিনকে জানান।"));
			if (!c.enabled || !methods.length) body.appendChild(el("p", "ts-vnote", "VIP কেনা এখনো চালু হয়নি।"));
			else { body.appendChild(el("h4", null, active() ? "মেয়াদ বাড়ান (৳" + c.price + " · " + c.days + " দিন)" : "VIP কিনুন")); body.appendChild(form(c, methods)); }
		}
	}
	function close() {
		if (panel) panel.remove();
		panel = null; note = ""; sending = false;
	}
	window.ts99Vip = function () {
		close();
		panel = el("div");
		panel.id = "tsVipPanel";
		panel.setAttribute("role", "dialog");
		panel.setAttribute("aria-label", "VIP সাবস্ক্রিপশন");
		var head = el("header"), x = el("button", null, "✕");
		x.type = "button"; x.setAttribute("aria-label", "বন্ধ করুন"); x.onclick = close;
		head.append(el("h2", null, "👑 VIP সাবস্ক্রিপশন"), x);
		panel.append(head, el("div", "ts-vbody"));
		document.body.appendChild(panel);
		draw();
	};
	// VIP is read as soon as someone is signed in, so the looks apply without opening the page.
	function follow() {
		var now = window.ts99User ? window.ts99User.uid || window.ts99User.publicId || window.ts99User.email : "";
		if (now === uid) return;
		uid = now;
		if (off) off();
		off = null; sub = null; loaded = false; paint();
		if (!uid) return close();
		off = API.vip.watch(function (v) {
			var key = JSON.stringify(v);
			if (loaded && key === JSON.stringify(sub)) return;
			sub = v; loaded = true; paint(); draw();
		});
	}
	addEventListener("ts99-user", follow);
	addEventListener("ts99-vipconfig", draw);
	addEventListener("ts99-home", close);
	follow();
})();
// Profile picture from the phone's gallery. Shrunk to a small square before it is saved.
(function () {
	"use strict";
	var API = window.TS99;
	if (!API || !API.photo) return;
	var uid = "", off = null, image = "", panel = null;
	var OK = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
	var style = document.createElement("style");
	document.head.appendChild(style);
	function el(tag, cls, text) {
		var e = document.createElement(tag);
		if (cls) e.className = cls;
		if (text != null) e.textContent = text;
		return e;
	}
	function paint() {
		style.textContent = image ? '.ts-chip i,.ts-pic{background:url("' + image + '") center/cover no-repeat!important;color:transparent!important}' : "";
		var x = panel && panel.querySelector(".ts-pdel");
		if (x) x.hidden = !image;
	}
	function shrink(file) {
		return new Promise(function (done, fail) {
			if (!file || !/^image\//.test(file.type) || file.size > 20 * 1024 * 1024) return fail();
			var url = URL.createObjectURL(file), img = new Image();
			img.onload = function () {
				var side = Math.min(img.width, img.height), c = document.createElement("canvas"), out = "";
				c.width = c.height = 256;
				c.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 256, 256);
				URL.revokeObjectURL(url);
				for (var q = 0.85; q > 0.3 && (!out || out.length > 90000); q -= 0.15) out = c.toDataURL("image/jpeg", q);
				OK.test(out) && out.length <= 90000 ? done(out) : fail();
			};
			img.onerror = function () { URL.revokeObjectURL(url); fail(); };
			img.src = url;
		});
	}
	function close() { if (panel) panel.remove(); panel = null; }
	window.ts99Photo = function () {
		close();
		panel = el("div");
		panel.id = "tsPhotoPanel";
		panel.setAttribute("role", "dialog");
		panel.setAttribute("aria-label", "প্রোফাইল ছবি");
		var head = el("header"), x = el("button", null, "✕");
		x.type = "button"; x.setAttribute("aria-label", "বন্ধ করুন"); x.onclick = close;
		head.append(el("h2", null, "প্রোফাইল ছবি"), x);
		var pic = el("div", "ts-pic ts-pbig"), input = el("input"), pick = el("button", "ts-pgo", "গ্যালারি থেকে ছবি বাছুন"), del = el("button", "ts-pdel", "ছবি সরান"), msg = el("p", "ts-pmsg");
		input.type = "file"; input.accept = "image/*"; input.hidden = true;
		pick.type = del.type = "button";
		pick.onclick = function () { msg.textContent = ""; input.click(); };
		function save(data, ok) {
			pick.disabled = del.disabled = true; msg.textContent = "সেভ হচ্ছে…";
			API.photo.save(data).then(function () { msg.textContent = ok; }, function () { msg.textContent = "সেভ হলো না। ইন্টারনেট দেখে আবার চেষ্টা করুন।"; })
				.then(function () { pick.disabled = del.disabled = false; });
		}
		input.onchange = function () {
			var file = input.files[0];
			input.value = "";
			if (file) shrink(file).then(function (d) { save(d, "ছবি সেভ হয়েছে ✓"); }, function () { msg.textContent = "এই ছবিটা নেওয়া গেল না। অন্য ছবি দিন।"; });
		};
		del.onclick = function () { save("", "ছবি সরানো হয়েছে।"); };
		panel.append(head, pic, input, pick, del, msg, el("small", null, "অশালীন বা অন্যের ছবি দেবেন না। অ্যাডমিন এই ছবি দেখতে ও সরাতে পারেন।"));
		document.body.appendChild(panel);
		paint();
	};
	function follow() {
		var now = window.ts99User ? window.ts99User.uid || window.ts99User.publicId || window.ts99User.email : "";
		if (now === uid) return;
		uid = now;
		if (off) off();
		off = null; image = ""; paint();
		if (!uid) return close();
		off = API.photo.watch(function (d) { image = OK.test(d) ? d : ""; paint(); });
	}
	addEventListener("ts99-user", follow);
	addEventListener("ts99-home", close);
	follow();
})();
// Button names chosen by the admin: live, also on the login screen.
(function () {
	var API = window.TS99;
	if (API && API.config && window.ts99SetLabels) API.config.watch(function (c) { if (c) window.ts99SetLabels(c.labels); });
})();
// Betting: every tap on a number adds it (50, 100, 150 …) and the amount can also be typed.
(function () {
	"use strict";
	var cur = null, fresh = {}, panel = null, button = null;
	function el(tag, cls, text) {
		var e = document.createElement(tag);
		if (cls) e.className = cls;
		if (text != null) e.textContent = text;
		return e;
	}
	function balance() { var s = window.ts99Arcade && window.ts99Arcade.get(); return s ? s.balance : 0; }
	function limit(v) {
		var min = cur.min || 10, max = Math.max(min, Math.min(cur.max || 5000, balance()));
		return Math.max(min, Math.min(max, Math.floor(v)));
	}
	// Each game hands over its bet and the way to change it, every time it draws.
	window.ts99Bet = function (value, set, min, max) { cur = { value: value, set: set, min: min, max: max }; show(); };
	// The first tap after a round takes the number, the next taps add to it.
	window.ts99Add = function (key, value, v) {
		var out = fresh[key] === false ? value + v : v;
		fresh[key] = false;
		return out;
	};
	// A round started: the next tap starts from the number again.
	window.ts99RoundStart = function () { window.ts99Round = 1; fresh = {}; close(); show(); };
	window.ts99RoundEnd = function () { window.ts99Round = 0; show(); };

	function show() {
		var on = !!(cur && window.ts99InGame);
		if (!button) {
			if (!on || !document.body) return;
			button = el("button", null);
			button.id = "tsBetBtn"; button.type = "button"; button.onclick = open;
			document.body.appendChild(button);
		}
		button.hidden = !on;
		button.disabled = !!window.ts99Round;
		var label = on ? "✎ বাজি " + Number(cur.value).toLocaleString("en-US") : "";
		if (button.textContent !== label) button.textContent = label;
		if (on) dodge();
	}
	// Move out of the way when the button would sit on one of the game's own controls.
	var spots = [["right", 74], ["left", 74], ["right", 140], ["left", 140], ["right", 210], ["left", 210], ["right", 280]];
	function free() {
		var r = button.getBoundingClientRect();
		return [[r.left + 3, r.top + 3], [r.right - 3, r.top + 3], [r.left + r.width / 2, r.top + r.height / 2], [r.left + 3, r.bottom - 3], [r.right - 3, r.bottom - 3]].every(function (p) {
			return !document.elementsFromPoint(p[0], p[1]).some(function (e) { return e !== button && e.closest("button,input,select,label,a"); });
		});
	}
	function put(spot) {
		button.style.left = spot[0] === "left" ? "10px" : "auto";
		button.style.right = spot[0] === "right" ? "10px" : "auto";
		button.style.bottom = "calc(" + spot[1] + "px + env(safe-area-inset-bottom))";
	}
	function dodge() {
		for (var i = 0; i < spots.length; i++) { put(spots[i]); if (free()) return; }
		put(spots[0]);
	}
	var waiting = 0;
	addEventListener("scroll", function () { if (!waiting) waiting = setTimeout(function () { waiting = 0; if (button) show(); }, 120); }, true);
	function close() { if (panel) panel.remove(); panel = null; }
	function open() {
		if (!cur || window.ts99Round) return;
		close();
		panel = el("div"); panel.id = "tsBetPanel";
		panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "বাজির পরিমাণ");
		var box = el("form", "ts-betbox"), input = el("input"), chips = el("div", "ts-betchips"), row = el("div", "ts-betrow");
		box.noValidate = true;
		input.type = "number"; input.inputMode = "numeric"; input.min = 0; input.placeholder = "পরিমাণ লিখুন";
		input.setAttribute("aria-label", "বাজির পরিমাণ");
		[10, 50, 100, 500, 1000].forEach(function (v) {
			var b = el("button", null, "+" + v); b.type = "button";
			b.onclick = function () { input.value = (Math.max(0, Math.floor(+input.value || 0)) + v); };
			chips.appendChild(b);
		});
		var clear = el("button", "ts-betclear", "মুছুন"), no = el("button", "ts-betno", "বাতিল"), ok = el("button", "ts-betok", "বাজি ঠিক করুন");
		clear.type = no.type = "button"; ok.type = "submit";
		clear.onclick = function () { input.value = ""; };
		no.onclick = close;
		row.append(clear, no, ok);
		box.append(el("b", null, "বাজির পরিমাণ (এখন " + Number(cur.value).toLocaleString("en-US") + ")"), input, chips,
			el("small", null, "কমপক্ষে " + (cur.min || 10) + ", সর্বোচ্চ " + Math.max(cur.min || 10, Math.min(cur.max || 5000, balance())).toLocaleString("en-US")), row);
		box.onsubmit = function (e) {
			e.preventDefault();
			var v = Number(input.value);
			if (v > 0 && !window.ts99Round) { cur.set(limit(v)); fresh = { game: false }; }
			close();
		};
		panel.onclick = function (e) { if (e.target === panel) close(); };
		panel.appendChild(box);
		document.body.appendChild(panel);
	}
	// The games' own number chips add as well. Only chip rows, never number boards such as roulette.
	document.addEventListener("click", function (e) {
		if (!cur || !window.ts99InGame) return;
		var b = e.target.closest && e.target.closest("button");
		if (!b || b.disabled) return;
		var label = b.getAttribute("aria-label") || "", m = label.match(/^(?:Chip|Bet) ([\d,]+)$/);
		var row = b.parentElement && /(^|[\s-])(chips|dk-quick)($|\s)|-chips/.test(b.parentElement.className);
		if (!m && !row) return;
		var text = m ? m[1] : b.textContent.trim();
		if (!/^(\d{1,3}(,\d{3})*|\d+|\d+K)$/.test(text)) return;
		var v = /K$/.test(text) ? parseInt(text, 10) * 1000 : Number(text.replace(/,/g, ""));
		var before = cur.value, game = cur;
		if (fresh.game !== false) { fresh.game = false; return; } // first tap: the game takes the number itself
		setTimeout(function () { if (cur && cur.set && !window.ts99Round) { cur = cur || game; cur.set(limit(before + v)); } }, 0);
	}, true);
	addEventListener("ts99-home", function () { cur = null; fresh = {}; window.ts99Round = 0; close(); show(); });
	// Leaving a game by its own back button also removes the bet button.
	setInterval(function () { if (!window.ts99InGame) { cur = null; fresh = {}; window.ts99Round = 0; close(); } if (button) show(); }, 500);
})();

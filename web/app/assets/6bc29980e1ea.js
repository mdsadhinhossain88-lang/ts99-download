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
			tagline: "ভার্চুয়াল কয়েনের গেম জগৎ", welcome: "স্বাগতম!", welcomeSub: "চালিয়ে যেতে লগ ইন করুন", refCode: "রেফারেল কোড (থাকলে)", checking: "অ্যাকাউন্ট দেখা হচ্ছে…", login: "লগ ইন", register: "নতুন অ্যাকাউন্ট", name: "আপনার নাম", email: "ইমেইল বা ইউজারনেম", emailOnly: "ইমেইল", emailPh: "ইমেইল বা ইউজারনেম", or: "অথবা", google: "Continue with Google", googleNote: "Google দিয়ে চালিয়ে গেলে ধরে নেওয়া হবে আপনার বয়স ১৮+ এবং আপনি শর্তে রাজি।", terms: "শর্তাবলি", privacy: "গোপনীয়তা নীতি",
			password: "পাসওয়ার্ড", password2: "পাসওয়ার্ড আবার লিখুন", age: "আমার বয়স ১৮+ এবং আমি শর্তাবলি ও গোপনীয়তা নীতিতে রাজি।", forgot: "পাসওয়ার্ড ভুলে গেছেন?", back: "লগ ইন-এ ফিরে যান",
			resetHelp: "আপনার অ্যাকাউন্টের ইমেইল দিন, পাসওয়ার্ড বদলানোর লিংক পাঠানো হবে।", foot: "শুধু ১৮+। শুধু ভার্চুয়াল কয়েন। কোনো আসল টাকা নেই, কয়েন কেনা বা তোলা যায় না।",
			goLogin: "ঢুকুন", goRegister: "অ্যাকাউন্ট খুলুন", goReset: "রিসেট লিংক পাঠান", show: "দেখুন", hide: "লুকান",
			eName: "অন্তত ২ অক্ষরের নাম লিখুন।", eEmail: "সঠিক ইমেইল, অথবা ৩-২০ অক্ষরের ইউজারনেম (ইংরেজি অক্ষর, সংখ্যা, _ বা .) লিখুন।", eReset: "রিসেট লিংক শুধু ইমেইল অ্যাকাউন্টে যায়। ইউজারনেম অ্যাকাউন্টে রিসেট হয় না।", "google-off": "Google লগইন এখনো চালু করা হয়নি।", "no-google-account": "এই ফোনে কোনো Google অ্যাকাউন্ট পাওয়া যায়নি।", "google-failed": "Google লগইন হলো না। আবার চেষ্টা করুন।", "popup-blocked": "Google-এর জানালা আটকে গেছে। পপ-আপ অনুমতি দিন।", ePass: "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।", eEmpty: "পাসওয়ার্ড লিখুন।", eMatch: "দুটো পাসওয়ার্ড মিলছে না।", eAge: "১৮+ বক্সে টিক দিন।",
			"bad-credentials": "ইমেইল বা পাসওয়ার্ড ঠিক নয়।", "email-in-use": "এই ইমেইল বা ইউজারনেমে আগেই অ্যাকাউন্ট আছে।", "weak-password": "পাসওয়ার্ড দুর্বল, আরও বড় দিন।", banned: "আপনার অ্যাকাউন্ট বন্ধ করা হয়েছে।", offline: "ইন্টারনেট সংযোগ নেই। সংযোগ দেখে আবার চেষ্টা করুন।", other: "কিছু একটা ঠিক হয়নি। আবার চেষ্টা করুন।",
			resetSent: "অ্যাকাউন্ট থাকলে ইমেইলে লিংক যাবে।", resetLocal: "পরীক্ষা মোডে ইমেইল পাঠানো যায় না।", welcome: "স্বাগতম!",
			bannedT: "অ্যাকাউন্ট বন্ধ", reason: "কারণ: ", ok: "ঠিক আছে", maintT: "রক্ষণাবেক্ষণ চলছে", maintD: "কিছুক্ষণ পরে আবার আসুন।", updT: "নতুন সংস্করণ এসেছে", updD: "চালিয়ে যেতে অ্যাপ আপডেট করুন।", reload: "আপডেট করুন", logout: "লগ আউট", close: "বন্ধ করুন"
		},
		en: {
			tagline: "A world of virtual coin games", welcome: "Welcome Back!", welcomeSub: "Login to Continue Your Journey", refCode: "Referral code (optional)", checking: "Checking your account…", login: "Log in", register: "Register", name: "Your name", email: "Email or username", emailOnly: "Email", emailPh: "Email or username", or: "or", google: "Continue with Google", googleNote: "By continuing with Google you confirm you are 18+ and accept the terms.", terms: "Terms & Conditions", privacy: "Privacy Policy",
			password: "Password", password2: "Repeat password", age: "I am 18+ and accept the Terms and Privacy Policy.", forgot: "Forgot password?", back: "Back to log in",
			resetHelp: "Enter your account email and we will send a reset link.", foot: "18+ only. Virtual coins only. No real money, coins cannot be bought or cashed out.",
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
			bn: ["TS99 একটি বিনোদনের গেম অ্যাপ। শুধু ১৮ বছর বা তার বেশি বয়সীরা ব্যবহার করতে পারবেন।", "সব কয়েন ভার্চুয়াল। কয়েনের কোনো টাকার মূল্য নেই; কেনা, বিক্রি, তোলা বা বদল করা যায় না।", "নিজের পাসওয়ার্ড গোপন রাখবেন।", "জালিয়াতি, ভুয়া অ্যাকাউন্ট বানিয়ে রেফারেল নেওয়া বা অ্যাপে কারচুপি করলে অ্যাডমিন অ্যাকাউন্ট বন্ধ করতে পারেন ও কয়েন কমাতে পারেন।", "অ্যাডমিন যেকোনো গেম, পুরস্কার বা নিয়ম বদলাতে কিংবা বন্ধ করতে পারেন।", "অ্যাপটি যেমন আছে তেমনই দেওয়া; কখনো বন্ধ থাকতে বা ভুল হতে পারে।"],
			en: ["TS99 is an entertainment game app for people aged 18 or older.", "All coins are virtual. They have no money value and cannot be bought, sold, cashed out or exchanged.", "Keep your password private.", "Cheating, fake accounts made for referrals or tampering with the app can get the account blocked and coins removed.", "The admin may change or stop any game, reward or rule.", "The app is provided as it is and may sometimes be unavailable or contain mistakes."]
		},
		privacy: {
			bn: ["যা রাখা হয়: নাম, ইমেইল বা ইউজারনেম, কয়েন ও খেলার অগ্রগতি, শেষ কবে এসেছেন, ডিভাইসের ধরন, আর রেফারেল জালিয়াতি ধরতে একটি এলোমেলো ডিভাইস নম্বর।", "Google দিয়ে ঢুকলে Google থেকে আপনার নাম ও ইমেইল আসে; আপনার Google পাসওয়ার্ড আমরা দেখি না।", "তথ্য Google Firebase-এ থাকে। অ্যাপের অ্যাডমিন অ্যাকাউন্টের তথ্য দেখতে ও অ্যাকাউন্ট বন্ধ করতে পারেন।", "আপনাকে রেফার করা ব্যবহারকারী আপনার নাম ও যোগ দেওয়ার দিন দেখতে পান।", "আমরা তথ্য বিক্রি করি না।", "অ্যাকাউন্ট ও তথ্য মুছতে চাইলে অ্যাপের অ্যাডমিনকে জানান।"],
			en: ["We keep: your name, email or username, coins and game progress, last visit, device type, and a random device number used to catch referral cheating.", "With Google sign-in we receive your name and email from Google. We never see your Google password.", "Data is stored in Google Firebase. The app admin can view account details and block accounts.", "The person who referred you can see your name and the day you joined.", "We do not sell your data.", "To delete your account and data, ask the app admin."]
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
		var x = document.querySelector("#tsRefPanel header button");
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
		return "TS99 গেম খেলুন (শুধু ভার্চুয়াল কয়েন, আসল টাকা নেই)। আমার রেফারেল কোড: " + code + (link() ? " " + link() : "");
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
				sh.onclick = function () { navigator.share(link() ? { title: "TS99", text: "TS99 গেম খেলুন (শুধু ভার্চুয়াল কয়েন)। কোড: " + code, url: link() } : { title: "TS99", text: message() }).catch(function () {}); };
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

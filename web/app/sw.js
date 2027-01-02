// TS99 service worker: full offline copy; a new build is picked up on the next open.
const CACHE = "ts99app-27ef2000bb87";
const FILES = ["assets/019384b5279b.js", "assets/4f0fa3915b2b.css", "assets/8ba105711b05.js", "assets/a6096253968a.js", "assets/img/02a2bc8f24de.webp", "assets/img/097f2d53a771.webp", "assets/img/0a3cf8ce4e6d.webp", "assets/img/0a7a076465f5.webp", "assets/img/0bd65816b744.webp", "assets/img/10b1d1af4a75.webp", "assets/img/11dde2463be3.webp", "assets/img/14339ddf0831.webp", "assets/img/1536e1187e4f.webp", "assets/img/17a796a40a72.webp", "assets/img/183e768066b0.webp", "assets/img/1a77e11462a2.webp", "assets/img/1b27b10c0970.jpg", "assets/img/1bd7cd5c4c7e.webp", "assets/img/1cac3db2c039.webp", "assets/img/1e19fab8bc98.jpg", "assets/img/1e48c3f459d9.webp", "assets/img/1eab69cb20b4.webp", "assets/img/2268daeb16bf.webp", "assets/img/2556cc60f73e.webp", "assets/img/2588e97bd426.webp", "assets/img/2b03b1d8d063.webp", "assets/img/2eaa05fc6a86.jpg", "assets/img/344fcb883cf8.webp", "assets/img/37dfe9ac229a.jpg", "assets/img/39902eaf26f4.jpg", "assets/img/3e2246694cfe.webp", "assets/img/3f81379d941d.webp", "assets/img/40c07abfbf07.jpg", "assets/img/440a7def274a.webp", "assets/img/4439b7b5fadb.webp", "assets/img/447a2c60d323.webp", "assets/img/4616a57850dd.webp", "assets/img/46d615eac7ec.webp", "assets/img/4711940d50b2.jpg", "assets/img/48a1b07a8586.webp", "assets/img/52350683dd31.webp", "assets/img/526aa3d525ca.webp", "assets/img/52c80d908f91.jpg", "assets/img/575ce67e1320.jpg", "assets/img/57640d31a184.webp", "assets/img/57aef6dc9eac.webp", "assets/img/5837bbaa6f32.webp", "assets/img/5b24c8b4a1cb.webp", "assets/img/5c4326df6b84.webp", "assets/img/5c873e71499f.jpg", "assets/img/5c96ff0b5e5d.webp", "assets/img/5dc712e100ef.webp", "assets/img/5e6749c22490.webp", "assets/img/600b21910c2f.jpg", "assets/img/61f1819c7976.webp", "assets/img/6241364ebb2f.webp", "assets/img/62a5425cba94.webp", "assets/img/69368d8ae2b2.webp", "assets/img/6a2f0a2a061b.webp", "assets/img/6a7c736c5002.jpg", "assets/img/6b6f7ddd1a83.webp", "assets/img/7373eb41d3e7.webp", "assets/img/741bd680f01b.jpg", "assets/img/75b8a4617022.webp", "assets/img/78d8fa83fc1c.webp", "assets/img/7b3fe4900c4b.webp", "assets/img/7bd822c9848f.webp", "assets/img/7c6f15132d9e.webp", "assets/img/7cab550daf0e.webp", "assets/img/7d13a3b764c5.webp", "assets/img/7dfef6d673df.webp", "assets/img/801813b5129b.jpg", "assets/img/81976d73b9d9.webp", "assets/img/81f9ff04dba2.webp", "assets/img/8467105aa99e.webp", "assets/img/87275a4ebfad.jpg", "assets/img/87b80f1b8faf.jpg", "assets/img/8b62e1591dfa.webp", "assets/img/8e6a3d123d09.webp", "assets/img/92350c2afc40.webp", "assets/img/93eb2612dc6b.webp", "assets/img/95e52afea6a8.webp", "assets/img/96d64a52701b.webp", "assets/img/9714750176c3.webp", "assets/img/97cbb90b823e.webp", "assets/img/997528b91009.jpg", "assets/img/9d57dec425a0.webp", "assets/img/9d7d7ac03cbb.jpg", "assets/img/9e51b8d091c5.jpg", "assets/img/9f47c284152a.webp", "assets/img/a156d6bfebf0.webp", "assets/img/a28f58943109.jpg", "assets/img/a5bb682a8414.jpg", "assets/img/a5ff6bbe4376.webp", "assets/img/a6fdbf05283c.webp", "assets/img/abc2d93b480e.webp", "assets/img/ac5d59ac9e84.jpg", "assets/img/acb94341a51d.webp", "assets/img/b20014e52a0f.webp", "assets/img/b403514c9756.webp", "assets/img/b50573cd24cd.jpg", "assets/img/b5bba8d97af9.webp", "assets/img/b602174f2222.webp", "assets/img/b62757953a54.webp", "assets/img/b78d53e4187f.jpg", "assets/img/b93cf2d5c3f2.webp", "assets/img/baeb8136db04.webp", "assets/img/bd3124cb7386.webp", "assets/img/bdcde3f3f696.jpg", "assets/img/c01d723ed343.webp", "assets/img/c3d5307fb176.webp", "assets/img/c583cb347b41.webp", "assets/img/c5d56df44ae3.webp", "assets/img/c64ad99e9bc5.webp", "assets/img/c7f8a608e533.webp", "assets/img/c9073d7a7c27.webp", "assets/img/ca9ee3615083.jpg", "assets/img/cc4e70cdf8f7.webp", "assets/img/ccb4dc85f5fa.jpg", "assets/img/ce4d4506bdbb.webp", "assets/img/ced5af8917f9.webp", "assets/img/d1cf91ce4aa5.webp", "assets/img/d3011ef3bb1a.webp", "assets/img/d5cb858f5879.webp", "assets/img/d8a2f26645b3.webp", "assets/img/dbadb0dfad7b.jpg", "assets/img/dd4d16844bd5.jpg", "assets/img/df6df265be32.webp", "assets/img/e05222465951.jpg", "assets/img/e1419ea7e57b.webp", "assets/img/e41c29420041.webp", "assets/img/e6692c7a29ff.webp", "assets/img/e744e04fd278.webp", "assets/img/e75bc6ad7d0b.webp", "assets/img/e85adc3fe934.jpg", "assets/img/ed3813cfecea.jpg", "assets/img/ed68e304c4d0.webp", "assets/img/f2bd07db69f4.webp", "assets/img/f4b4a863636d.webp", "assets/img/fb11c681eefc.webp", "assets/img/fb5eacf59dea.jpg", "assets/img/fd8ddade0ed9.webp", "assets/img/fde329f1f02d.webp", "core/config.js?v=38c4d31a06c7", "core/ts99-data.js?v=ab37a435775a", "games/crash-lite.html", "games/crystal.html", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "kit/v1.html", "manifest.webmanifest", "update.js"];
self.addEventListener("install", (e) => {
	e.waitUntil((async () => {
		const cache = await caches.open(CACHE);
		await Promise.all(FILES.map(async (url) => {
			// Content-hashed files never change, so reuse an older copy when there is one.
			const old = url.startsWith("assets/") && await caches.match(url);
			if (old) return cache.put(url, old);
			const res = await fetch(url, { cache: "reload" });
			if (!res.ok) throw new Error(url + " " + res.status);
			return cache.put(url, res);
		}));
		await self.skipWaiting();
	})());
});
self.addEventListener("activate", (e) => {
	e.waitUntil((async () => {
		for (const key of await caches.keys()) if (key.startsWith("ts99app-") && key !== CACHE) await caches.delete(key);
		await self.clients.claim();
	})());
});
self.addEventListener("fetch", (e) => {
	const req = e.request, url = new URL(req.url);
	if (req.method !== "GET" || url.pathname.endsWith("/version.json")) return;   // update check: always the network
	const external = /^(fonts\.(googleapis|gstatic)\.com|www\.gstatic\.com)$/.test(url.hostname);
	if (url.origin !== location.origin && !external) return;
	if (external) {
		e.respondWith(caches.open("ts99ext").then(async (c) => (await c.match(req)) || fetch(req).then((r) => { if (r.ok || (r.type === "opaque" && url.hostname.startsWith("fonts."))) c.put(req, r.clone()); return r; })));
		return;
	}
	if (req.mode === "navigate") {
		e.respondWith((async () => {
			try {
				const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 3500);
				const res = await fetch(req.url, { cache: "no-store", signal: ctl.signal });
				clearTimeout(timer);
				if (res.ok) return res;
			} catch (err) {}
			return (await caches.match("index.html")) || Response.error();
		})());
		return;
	}
	e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});

// release 5f9e16b41668

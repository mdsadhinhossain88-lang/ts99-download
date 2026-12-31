/* TS99 game balance: config.rtp[gameId] (10..100) = the average share of the bet a game gives back.
   Virtual coins only. The games call this file through the patches in rtp.py.
   A game without a setting plays exactly as before. */
(function () {
	"use strict";
	var set = {}, cache = {}, subs = 0;

	/* 0 <= x < 1, 53 random bits */
	function rnd() { var a = crypto.getRandomValues(new Uint32Array(2)); return ((a[0] >>> 5) * 67108864 + (a[1] >>> 6)) / 9007199254740992; }

	function apply(map) {
		var next = {}, id, v;
		for (id in map || {}) { v = map[id]; if (v !== "" && v !== null && isFinite(v)) next[id] = Math.max(10, Math.min(100, +v)) / 100; }
		set = next;
	}
	/* the chosen return as 0.1 .. 1, or null when the admin left the game alone */
	function target(id) { return Object.prototype.hasOwnProperty.call(set, id) ? set[id] : null; }

	/* ---- one-draw games ----
	   A result is drawn by the game's own code; sometimes it is drawn again until it is a losing
	   (or a small winning) one. The result shown is always a real result of the game, paid by its pay table.
	   Numbers: r0 = natural return, rl = mean of results below x1, rmin = smallest result, rw = mean of the wins up to `cap`. */
	function stats(dist) {
		var s = { r0: 0, rl: null, rmin: Infinity, rw: null, cap: 0 }, p = 0, w = 0, all = 0;
		dist.forEach(function (d) { if (d[0] > 0) { all += d[0]; s.r0 += d[0] * d[1]; if (d[1] < s.rmin) s.rmin = d[1]; if (d[1] < 1) { p += d[0]; w += d[0] * d[1]; } } });
		s.r0 /= all;
		if (p) s.rl = w / p;
		[5, 20, 100, Infinity].some(function (cap) {
			var q = 0, v = 0;
			dist.forEach(function (d) { if (d[0] > 0 && d[1] >= 1 && d[1] <= cap) { q += d[0]; v += d[0] * d[1]; } });
			if (q) { s.rw = v / q; s.cap = cap; }
			return q && s.rw > 1.0001;
		});
		return s;
	}
	/* [chance, kind]: how often a round is limited to one kind of result */
	function plan(t, s) {
		if (t < s.r0) {
			if (s.rl !== null && t >= s.rl) return [(s.r0 - t) / (s.r0 - s.rl), "low"];
			if (s.rl !== null && s.rl > s.rmin) return t > s.rmin ? [(s.rl - t) / (s.rl - s.rmin), "min", "low"] : [1, "min"];
			return s.r0 > s.rmin ? [Math.min(1, (s.r0 - t) / (s.r0 - s.rmin)), "min"] : [0];
		}
		return s.rw !== null && s.rw > s.r0 ? [Math.min(1, (t - s.r0) / (s.rw - s.r0)), "win"] : [0];
	}
	function pick(id, gen, value, dist, key) {
		var t = target(id);
		if (t === null) return gen();
		var k = id + (key === undefined ? "" : ":" + key), s = STATS[k] || cache[k];
		if (!s) { s = stats(dist()); if (key !== undefined || dist.fixed) cache[k] = s; }
		var p = plan(t, s), kind = rnd() < p[0] ? p[1] : p[2];
		if (!kind) return gen();
		var best = null, gap = Infinity;
		for (var i = 0; i < 4000; i++) {
			var r = gen(), v = value(r), d = kind === "low" ? (v < 1 ? 0 : v) : kind === "min" ? v - s.rmin : v >= 1 && v <= s.cap ? 0 : v < 1 ? 2 - v : v;
			if (d < 1e-9) return r;
			if (d < gap) { gap = d; best = r; }
		}
		return best;
	}

	/* ---- games with choices during the round ----
	   -1: this round will not pay, 1: this round gets help, 0: plain. low/high = mean return of such rounds. */
	function flag(id) {
		var t = target(id), f = FLAGS[id];
		if (t === null) return 0;
		if (t < f[0]) return rnd() < (f[0] - t) / (f[0] - t + (f[3] || 1) * (t - f[1])) ? -1 : 0;
		return f[2] > f[0] && rnd() < (t - f[0]) / (f[2] - f[0]) ? 1 : 0;
	}
	/* ---- step games ---- true / false = next step is safe, null = leave it to the game.
	   Before the first step the round is worth `t`, afterwards every step is fair, so any stopping point returns t. */
	function step(id, first, factor) {
		var t = target(id);
		return t === null ? null : rnd() < (first ? t : 1) / factor;
	}
	/* scale only the first step of a game whose best play returns r0 */
	function open(id, p) { var t = target(id); return t === null ? null : rnd() < Math.min(1, p * t / FLAGS[id][0]); }
	/* the war after a tie: fair value for the surrendered half plus the setting on the added bet; the winner gets 3 of 2 bets */
	function war(id) { var t = target(id); return t === null ? null : rnd() < (.5 + t) / 3; }
	/* what a free-spin win (or one bell of the meter) is worth, in bets */
	function free(id) { return STATS[id] && STATS[id].v || 0; }

	/* Burning Hot: the win streak multiplies later wins, so the change of the win chance is solved from the whole chain. */
	function streakPlan(t, b) {
		var F = [1, 2, 3, 5];
		function ret(q) {
			var w = q >= 0 ? b.w * (1 - q) : b.w + (1 - b.w) * -q, m = q >= 0 ? b.r0 * (1 - q) : b.r0 * (1 + q) - q * b.rw;
			return m * ((1 - w) * (F[0] + F[1] * w + F[2] * w * w) + F[3] * w * w * w);
		}
		var lo = -1, hi = 1;
		for (var i = 0; i < 50; i++) { var q = (lo + hi) / 2; if (ret(q) > t) lo = q; else hi = q; }
		return lo;
	}
	function streak(id, gen, value) {
		var t = target(id);
		if (t === null) return gen();
		var b = STATS[id], k = id + "@" + t, q = k in cache ? cache[k] : cache[k] = streakPlan(t, b);
		if (rnd() >= Math.abs(q)) return gen();
		for (var i = 0; i < 4000; i++) { var r = gen(), v = value(r); if (q > 0 ? v === 0 : v >= 1 && v <= b.cap) return r; }
		return gen();
	}

	/* leaving a table early must not return more than playing does */
	function leave(id, share) { var t = target(id); return t === null ? share : Math.min(share, t); }

	/* Deal Boxes: [offer factor] so that taking any offer is worth the same share as playing to the end */
	function boxOffer(id, left, VAL) {
		var t = target(id), f = FLAGS[id];
		if (t === null) return .97;
		var v = VAL.slice().sort(function (a, b) { return a - b; }), n = left.length, sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0) / n; };
		var p = t < f[0] ? (f[0] - t) / f[0] : (t - f[0]) / (f[2] - f[0]);
		return .97 * t / ((1 - p) * f[0] + p * sum(t < f[0] ? v.slice(0, n) : v.slice(-n)));
	}

	/* texts */
	function pct(id) { var t = target(id); return t === null ? null : +(t * 100).toFixed(1); }
	function text(id, s) { var v = pct(id); return v === null || typeof s !== "string" ? s : s.replace(/(RTP )\d+(\.\d+)?%/g, "$1" + v + "%").replace(/about 96%/, "about " + v + "%"); }
	function note(id, chart) {
		var v = pct(id);
		if (v === null || SKILL.indexOf(id) >= 0) return null;
		return window.appLang && window.appLang.get() === "bn"
			? "এই গেমের গড় ফেরত " + v + "% ঠিক করা আছে; ফলাফল ও গুণক সেই অনুযায়ী মেলানো হয়।" + (chart ? " ছবির RTP ও নমুনা গুণক সাধারণ সেটিংয়ের।" : "")
			: "The average return of this game is set to " + v + "%. Results and multipliers are balanced to it." + (chart ? " The RTP and sample figures in the picture are for the standard setting." : "");
	}

	/* Not steered: the player's own skill decides, not chance. */
	var SKILL = ["memory-match", "card-21-columns", "cup-shuffle", "archery-master", "hoop-shot", "block-stacker", "whack-mole", "snake-gold", "brick-breaker", "flappy-phoenix", "fruit-slice", "coin-catch", "claw-machine", "darts-501", "bowling-strike", "mini-golf", "knife-throw", "space-blaster", "neon-pong", "simon-lights", "reflex-rush", "color-match", "math-sprint", "tic-tac-toe", "connect-four", "slide-puzzle", "lights-out", "code-breaker", "word-hunter"];

	/* measured by simulation of the games' own code */
	var STATS = {
		"crystal-cascade": { r0: 0.94992, rl: 0.12621, rmin: 0, rw: 2.36719, cap: 5 },
		"xm-frost-angler": { r0: 0.96829, rl: 0.05794, rmin: 0, rw: 2.05299, cap: 5 },
		"western-slots": { r0: 0.95259, rl: 0.00000, rmin: 0, rw: 2.13117, cap: 5, v: 26.70836 },
		"royal-spin-777": { r0: 0.96332, rl: 0.18457, rmin: 0, rw: 1.90775, cap: 5, v: 9.67059 },
		"xm-nutcracker": { r0: 1.10601, rl: 0.11896, rmin: 0, rw: 2.16563, cap: 5 },
		"xm-gift-dawn": { r0: 0.95974, rl: 0.12735, rmin: 0, rw: 2.16343, cap: 5 },
		"xm-golden-tide": { r0: 0.96620, rl: 0.08405, rmin: 0, rw: 2.12963, cap: 5 },
		"xm-crab-pier": { r0: 0.96052, rl: 0.11376, rmin: 0, rw: 2.17563, cap: 5 },
		"xm-chime-meter": { r0: 0.96773, rl: 0.42815, rmin: 0, rw: 1.67782, cap: 5, v: 0.64755 },
		"xm-cabin-express": { r0: 0.95142, rl: 0.12656, rmin: 0, rw: 2.26880, cap: 5 },
		"xm-hearth": { r0: 0.96261, rl: 0.12485, rmin: 0, rw: 2.26710, cap: 5 },
		"xm-elf-lake": { r0: 0.93969, rl: 0.05647, rmin: 0, rw: 1.77716, cap: 5 },
		"bingo-75": { r0: 0.88025, rl: 0.00000, rmin: 0, rw: 2.36163, cap: 5 },
		"xm-bauble-lock": { r0: 0.98053, rl: 0.06950, rmin: 0, rw: 1.98807, cap: 5 },
		"xm-gift-ladder": { r0: 0.96347, rl: 0.17555, rmin: 0, rw: 2.32398, cap: 5 },
		"burning-hot": { r0: 0.77990, w: 0.16593, rw: 2.14120, cap: 5 }
	};
	/* [natural return with good play, mean of the "no pay" rounds, mean of the helped rounds (0 = none), coins bet in "no pay" rounds compared with plain ones (1 if left out)] */
	var FLAGS = {
		"craps-table": [.98586, 0, 2],
		"three-doors": [.96667, 0, 1.45],
		"deal-boxes": [.94167, 0, 4],
		"video-poker": [.975, 0, 0],
		"poker-dice": [4.3, 0, 0],
		"blackjack": [.993, .07, 0],
		"teen-patti": [1.05, 0, 0, 1.19],
		"pig-dice": [.947, 0, 0]
	};

	window.TS99RTP = { target: target, pick: pick, flag: flag, step: step, open: open, war: war, free: free, streak: streak, leave: leave, boxOffer: boxOffer, text: text, note: note, rnd: rnd, skill: SKILL, apply: apply, _: { stats: stats, plan: plan, STATS: STATS, FLAGS: FLAGS, cache: cache } };

	function watch() {
		if (subs || !window.TS99 || !TS99.config) return;
		subs = 1;
		TS99.config.watch(function (c) { apply(c && c.rtp); });
	}
	if (window.TS99 && TS99.ready && TS99.ready.then) TS99.ready.then(watch, watch); else window.addEventListener("load", watch);
})();

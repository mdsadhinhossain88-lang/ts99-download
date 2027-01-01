// Code of the built-in games for the "edit" box: src/<id>.html, made by client/standalone.py.
(function () {
  "use strict";
  const MARK = /^\s*<!-- ts99-kit:(\d{1,3}) game:[a-z0-9-]+ -->/;
  const PICTURE = /assets\/img\/[0-9a-f]{12}\.(?:webp|jpg|png|gif)/g;
  const get = (url) => fetch(url).then((r) => { if (!r.ok) throw new Error("গেমের কোড আনা গেল না। ইন্টারনেট দেখুন।"); return r.text(); });
  const files = {};
  const once = (url) => files[url] || (files[url] = get(url).catch((e) => { delete files[url]; throw e; }));

  window.TS99Src = {
    isKit: (html) => MARK.test(html),
    original: (id) => once("src/" + encodeURIComponent(id) + ".html"),
    // An AI tool often puts ``` around the answer or drops the first line; both would break the game.
    fix(id, text) {
      text = text.replace(/^\s*```[a-z]*\s*\n/i, "").replace(/\n```\s*$/, "\n");
      if (!MARK.test(text) && /\bTS99Kit\.start\s*\(/.test(text) && !/<html[\s>]/i.test(text)) text = "<!-- ts99-kit:1 game:" + id + " -->\n" + text;
      return text;
    },
    // The whole page for the preview: kit + game. Web fonts are left out, the preview may not load them.
    async page(html) {
      const m = html.match(MARK);
      if (!m) return html;
      const kit = await once("src/kit-v" + m[1] + ".html");
      const base = new URL("../app/", location.href).href;
      return kit.replace(/<link rel="stylesheet"[^>]*>/, "") + html.replace(PICTURE, (x) => base + x);
    },
    // Pretend coins for the preview. Returns the message handler of a kit game.
    wallet(frame, id, rate, show, failed) {
      let coins = 10000, n = 0, sound = true;
      const send = (more) => frame.contentWindow.postMessage({
        ts99: "host", n, id, balance: coins, sound, rtp: rate, lang: "bn", theme: "day", motion: true, vh: 700, saved: {}, ...more
      }, "*");
      const count = (v) => Math.max(0, Math.round(Number(v)) || 0);
      return (d) => {
        let refused = false;
        if (Number.isInteger(d.n)) n = d.n;
        if (d.op === "error") return failed(String(d.text));
        if (d.op === "size") { frame.style.height = Math.min(1600, Math.max(200, count(d.height))) + "px"; return; }
        if (d.op === "sound") sound = !sound;
        else if (d.op === "bet") { const v = count(d.amount); if (v >= 10 && v <= coins) coins -= v; else refused = true; }
        else if (d.op === "refund") coins += count(d.amount);
        else if (d.op === "settle" && d.round) coins += count(d.round.payout);
        else if (d.op === "instant" && d.round) { if (count(d.round.wager) <= coins) coins += count(d.round.payout) - count(d.round.wager); else refused = true; }
        else if (d.op !== "ready") return;
        show(coins);
        send(refused ? { refused } : null);
      };
    }
  };
})();

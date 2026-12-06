// After each successful production deploy, tell IndexNow (Bing, Yandex, Seznam, Naver…) about
// pages in the sitemap that changed in the last 3 days. Never fails the deploy.
const HOST = "himanshubhardwaj.com";
const KEY = "d3f4864c00d56f2d62d156e07ca76220";

module.exports = {
  async onSuccess({ utils }) {
    if (process.env.CONTEXT !== "production") return;
    try {
      const xml = await (await fetch(`https://${HOST}/sitemap.xml`, { headers: { "cache-control": "no-cache" } })).text();
      const since = Date.now() - 3 * 24 * 3600 * 1000;
      const urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
        .map(([, block]) => ({ loc: block.match(/<loc>([^<]+)<\/loc>/)?.[1], mod: block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] }))
        .filter(u => u.loc && (!u.mod || Date.parse(u.mod) >= since))
        .map(u => u.loc.trim());
      if (!urls.length) return console.log("IndexNow: no recently changed URLs");
      const res = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "content-type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
      });
      console.log(`IndexNow: submitted ${urls.length} URL(s), HTTP ${res.status}`);
    } catch (error) {
      utils.status.show({ title: "IndexNow skipped", summary: String(error) });
    }
  },
};

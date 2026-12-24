// Tells Bing and other IndexNow search engines about new or changed pages (Google does not use it).
// Run after the page is live: node tools/indexnow.mjs <slug> [slug ...]
// The key is public by design; it only proves that we own the site.
const key = "721ce676073256db0a4797526d5537de";
const site = "https://mintmatch.in/";
const urlList = [...process.argv.slice(2).map((s) => `${site}${s}.html`), `${site}blog.html`];
for (const u of urlList) if (!(await fetch(u)).ok) throw new Error(`Not live yet: ${u}`);
const r = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "mintmatch.in", key, keyLocation: `${site}${key}.txt`, urlList }),
});
console.log(r.status, r.status === 200 || r.status === 202 ? "accepted" : await r.text());

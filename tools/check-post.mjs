// Checks one finished post in a real browser: node tools/check-post.mjs <slug> <folder for screenshots>
import { createRequire } from "module";
import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const [slug, shots] = process.argv.slice(2);
const puppeteer = createRequire(path.join(here, "../../launch-film/"))("puppeteer-core");
const TYPE = { html: "text/html", css: "text/css", js: "text/javascript", webp: "image/webp", svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg" };
const bad = [];
const srv = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split("?")[0]));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.writeHead(404).end();
  r.writeHead(200, { "content-type": TYPE[f.split(".").pop()] || "text/plain" }).end(fs.readFileSync(f));
});
await new Promise((r) => srv.listen(0, r));
const at = `http://localhost:${srv.address().port}/`;
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const p = await b.newPage();
p.on("pageerror", (e) => bad.push(`script error: ${e.message}`));
p.on("response", (r) => r.status() >= 400 && r.url().startsWith(at) && !r.url().includes("/api/") && bad.push(`${r.status()} ${r.url()}`));
for (const [w, h] of [[360, 740], [1280, 850]]) {
  await p.setViewport({ width: w, height: h });
  await p.goto(`${at}${slug}.html`, { waitUntil: "networkidle2" });
  const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (over > 0) bad.push(`${w}px: page is ${over}px too wide`);
  if ((await p.$$("h1")).length !== 1) bad.push("needs exactly one h1");
  // Pictures load as they come into view.
  await p.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    scrollTo(0, 0);
  });
  await p.screenshot({ path: path.join(shots, `${slug}-${w}.png`), fullPage: true });
}
await p.goto(`${at}blog.html`, { waitUntil: "networkidle2" });
if (!(await p.$(`.bb-post a[href="${slug}.html"]`))) bad.push("missing on blog.html");
const html = fs.readFileSync(path.join(root, `${slug}.html`), "utf8");
JSON.parse(html.match(/ld\+json">(.*?)<\/script>/s)[1]);
if (!fs.readFileSync(path.join(root, "sitemap.xml"), "utf8").includes(`/${slug}.html<`)) bad.push("missing in sitemap.xml");
await b.close();
srv.close();
console.log(bad.length ? "PROBLEMS\n" + bad.join("\n") : "OK");
process.exit(bad.length ? 1 : 0);

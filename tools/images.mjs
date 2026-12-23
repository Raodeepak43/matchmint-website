// Draws the blog pictures: node tools/images.mjs [name ...]
// Each entry in tools/images/<name>.html is the inside of a 1600x900 board.
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const here = path.dirname(fileURLToPath(import.meta.url));
const puppeteer = createRequire(path.join(here, "../../launch-film/"))("puppeteer-core");
const names = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(path.join(here, "images")).filter((f) => f.endsWith(".html")).map((f) => f.slice(0, -5));
const CSS = `@import url("https://fonts.googleapis.com/css2?family=Figtree:wght@500;700;800&display=swap");
*{box-sizing:border-box;margin:0}body{width:1600px;height:900px;overflow:hidden;font-family:Figtree,sans-serif;font-weight:500;color:#0c0b0d;background:#ff3355;position:relative}
body.dark{background:#0c0b0d;color:#fff}body.pale{background:#ffe3e8}
.phone{position:absolute;width:560px;background:#0c0b0d;border-radius:64px;border:10px solid #2b282e;padding:38px 32px;color:#fff;display:flex;flex-direction:column;gap:18px}
.b{max-width:84%;padding:20px 26px;border-radius:32px;font-size:32px;line-height:1.25;background:#29262c;align-self:flex-start}.b.me{align-self:flex-end;background:#d11f43}
.b.w{background:#fff;color:#0c0b0d;font-weight:700}.who{font-size:26px;font-weight:700;color:#cfc8cc}
h1{font-size:92px;line-height:1;letter-spacing:-.03em;font-weight:800}.pad{padding:90px}.row{display:flex;gap:28px}
.card{flex:1;background:#fff;color:#0c0b0d;border-radius:40px;padding:36px}.n{font-size:64px;font-weight:800;color:#d11f43;line-height:1}.t{font-size:38px;font-weight:800;line-height:1.12;letter-spacing:-.015em}.s{font-size:28px;line-height:1.3;color:#4d474b;margin-top:12px}`;
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
for (const n of names) {
  const [cls, ...body] = fs.readFileSync(path.join(here, "images", `${n}.html`), "utf8").split("\n");
  const p = await b.newPage();
  await p.setViewport({ width: 1600, height: 900 });
  await p.setContent(`<style>${CSS}</style><body class="${cls}">${body.join("\n")}</body>`, { waitUntil: "networkidle0" });
  await p.evaluate(() => document.fonts.ready);
  const out = path.join(here, "../assets/blog", n);
  await p.screenshot({ path: `${out}.webp`, type: "webp", quality: 86 });
  await p.setViewport({ width: 1600, height: 900, deviceScaleFactor: 0.75 });
  if (fs.readdirSync(path.join(here, "posts")).some((f) => fs.readFileSync(path.join(here, "posts", f), "utf8").split("\n")[0].includes(`"img":"${n}"`))) await p.screenshot({ path: `${out}-share.jpg`, type: "jpeg", quality: 84 });
  await p.close();
}
await b.close();

#!/usr/bin/env python3
"""Builds the blog: tools/posts/<slug>.html (first line JSON, then the article) -> <slug>.html,
and refreshes blog.html, the home page cards (js/site.js) and sitemap.xml.
Run from the website folder: python3 tools/build-blog.py"""
import html, json, re
from pathlib import Path

B = "https://mintmatch.in"
ROOT = Path(__file__).resolve().parent.parent
OLD = [  # written by hand before this builder
    dict(slug="first-date-ideas", h1="First-date ideas that aren't just coffee", cat="Dating", date="2026-12-21", image="assets/photos/story-date.jpg", excerpt="Low-pressure plans that make it easy to talk, from street-food walks to bookshop dates."),
    dict(slug="make-friends-new-city", h1="How to make friends in a new city", cat="Friendship", date="2026-12-21", image="assets/photos/story-bff.jpg", excerpt="Moving somewhere new? A practical guide to finding your people, one plan at a time."),
    dict(slug="meeting-safely-checklist", h1="Meeting someone from the app: a checklist", cat="Safety", date="2026-12-21", image="assets/photos/story-friends.jpg", excerpt="Verify, share your plans, meet in public. The simple habits that keep first meetings safe."),
]
MONTHS = "January February March April May June July August September October November December".split()
day = lambda d: f"{int(d[8:])} {MONTHS[int(d[5:7]) - 1]} {d[:4]}"
e = lambda s: html.escape(s, quote=True)
plain = lambda s: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s))).strip()
base = (ROOT / "blog.html").read_text()
graph = json.loads(re.search(r'ld\+json">(.*?)</script>', base, re.S).group(1))["@graph"]
ORG, SITE = graph[0], graph[1]
FONT = re.search(r'  <link rel="apple-touch-icon".*?<link rel="stylesheet" href="css/site.css">', base, re.S).group(0)

posts = []
for f in (ROOT / "tools/posts").glob("*.html"):
    head, body = f.read_text().split("\n", 1)
    p = json.loads(head)
    p.update(slug=f.stem, body=body, image=f"assets/blog/{p['img']}.webp")
    assert len(p["title"]) <= 60 and 110 <= len(p["desc"]) <= 160, (f.name, len(p["title"]), len(p["desc"]))
    posts.append(p)
every = sorted(posts + OLD, key=lambda p: (p["date"], p["slug"]), reverse=True)

def card(p):
    return f'''          <article class="bb-post reveal">
            <a href="{p['slug']}.html" class="bb-post-media"><img src="{p['image']}" alt="" loading="lazy"><span class="bb-post-cat">{p['cat']}</span></a>
            <time datetime="{p['date']}">{day(p['date'])}</time>
            <h3><a href="{p['slug']}.html">{e(p['h1'])}</a></h3>
            <p>{e(p['excerpt'])}</p>
            <a class="bb-link" href="{p['slug']}.html">Read more</a>
          </article>
'''

for p in posts:
    url, body, toc = f"{B}/{p['slug']}.html", p["body"], []
    def h2(m):
        i = re.sub(r"[^a-z0-9]+", "-", plain(m.group(1)).lower()).strip("-")
        toc.append((i, plain(m.group(1))))
        return f'<h2 id="{i}">{m.group(1)}</h2>'
    body = re.sub(r"<h2>(.*?)</h2>", h2, body)
    def fig(m):
        n, alt, cap = m.group(1).split("|")
        assert (ROOT / f"assets/blog/{n}.webp").exists(), n
        return f'<figure><img src="assets/blog/{n}.webp" alt="{e(alt)}" width="1600" height="900" loading="lazy"><figcaption>{cap}</figcaption></figure>'
    body = re.sub(r"\{\{fig:(.*?)\}\}", fig, body)
    body = body.replace("<table>", '<div class="table" tabindex="0" role="region" aria-label="Table"><table>').replace("</table>", "</table></div>")
    for link in re.findall(r'href="([a-z0-9-]+\.html)', body):
        assert (ROOT / link).exists() or any(link == q["slug"] + ".html" for q in posts), f"dead link {link} in {p['slug']}"
    words = len(plain(body).split())
    updated = p.get("updated", p["date"])
    ld = {"@context": "https://schema.org", "@graph": [ORG, SITE,
        {"@type": "WebPage", "@id": url + "#page", "url": url, "name": p["title"], "description": p["desc"], "isPartOf": {"@id": B + "/#site"}, "inLanguage": "en"},
        {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": u} for i, (n, u) in enumerate([("Home", B + "/"), ("Blog", B + "/blog.html"), (p["h1"], url)])]},
        {"@type": "BlogPosting", "headline": p["h1"], "description": p["desc"], "image": [f"{B}/{p['image']}"], "datePublished": p["date"], "dateModified": updated, "wordCount": words, "articleSection": p["cat"], "author": {"@type": "Organization", "name": "MatchMint", "url": B + "/"}, "publisher": {"@id": B + "/#org"}, "mainEntityOfPage": {"@id": url + "#page"}, "inLanguage": "en"}]}
    # Same category first, then the newest others.
    more = sorted((q for q in every if q["slug"] != p["slug"]), key=lambda q: q["cat"] != p["cat"])[:3]
    og = "".join(f'  <meta {k} content="{e(v)}">\n' for k, v in [('property="og:type"', "article"), ('property="og:site_name"', "MatchMint"), ('property="og:title"', p["title"]), ('property="og:description"', p["desc"]), ('property="og:url"', url), ('property="og:image"', f"{B}/assets/blog/{p['img']}-share.jpg"), ('property="og:image:width"', "1200"), ('property="og:image:height"', "675"), ('property="article:published_time"', p["date"]), ('property="article:modified_time"', updated), ('name="twitter:card"', "summary_large_image"), ('name="twitter:title"', p["title"]), ('name="twitter:description"', p["desc"]), ('name="twitter:image"', f"{B}/assets/blog/{p['img']}-share.jpg")])
    tool = '\n  <script src="js/blog-tools.js" defer></script>' if 'class="tool"' in body else ""
    ldjson = json.dumps(ld, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    out = f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{e(p['title'])}</title>
  <meta name="description" content="{e(p['desc'])}">
  <link rel="canonical" href="{url}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#ff3355">
{og}{FONT}
  <script type="application/ld+json">{ldjson}</script>
</head>
<body>
  <div data-header></div>

  <main>
    <section class="page-hero">
      <div class="wrap">
        <p class="label">{p['cat']}</p>
        <h1>{e(p['h1'])}</h1>
        <p class="lead">{e(p['lead'])}</p>
      </div>
    </section>
    <article class="legal wrap post">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="blog.html">Blog</a> / {p['cat']}</nav>
      <p class="meta">By the MatchMint team · <time datetime="{updated}">{'Updated ' if updated != p['date'] else ''}{day(updated)}</time> · {max(1, round(words / 220))} min read</p>
      <img class="post-hero" src="{p['image']}" alt="{e(p['imgalt'])}" width="1600" height="900" fetchpriority="high">
      <nav class="toc" aria-label="On this page"><b>On this page</b><ul>{''.join(f'<li><a href="#{i}">{e(t)}</a></li>' for i, t in toc)}</ul></nav>
{body.strip()}
      <div class="next"><h2>Read next</h2><ul>{''.join(f'<li><a href="{q["slug"]}.html">{e(q["h1"])}</a></li>' for q in more)}</ul></div>
    </article>
  </main>

  <div data-footer></div>
  <script src="js/site.js" defer></script>{tool}
</body>
</html>
'''
    (ROOT / f"{p['slug']}.html").write_text(out)
    print(f"{p['slug']}: {words} words, {len(toc)} sections")

cards = '      <div class="wrap"><div class="bb-posts">\n' + "".join(map(card, every)) + "      </div></div>\n"
(ROOT / "blog.html").write_text(re.sub(r'      <div class="wrap"><div class="bb-posts">\n.*?      </div></div>\n', lambda m: cards, base, flags=re.S))
js = ROOT / "js/site.js"
latest = "const POSTS = [\n" + "".join("  " + json.dumps(dict(cat=p["cat"], date=day(p["date"]), href=p["slug"] + ".html", title=p["h1"], excerpt=p["excerpt"], img=p["image"]), ensure_ascii=False) + ",\n" for p in every[:3]) + "];\n"
js.write_text(re.sub(r"const POSTS = \[\n.*?\n\];\n", lambda m: latest, js.read_text(), count=1, flags=re.S))
sm = ROOT / "sitemap.xml"
s = sm.read_text()
for p in posts:
    s = re.sub(rf"  <url><loc>{B}/{p['slug']}\.html</loc>.*?</url>\n", "", s)
    s = s.replace("</urlset>", f"  <url><loc>{B}/{p['slug']}.html</loc><lastmod>{p.get('updated', p['date'])}</lastmod><image:image><image:loc>{B}/{p['image']}</image:loc></image:image></url>\n</urlset>")
newest = every[0]["date"]
s = re.sub(rf"(<loc>{B}/blog\.html</loc><lastmod>)[^<]*", rf"\g<1>{newest}", s)
sm.write_text(s)

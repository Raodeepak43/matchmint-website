// Fill `trust` only with real, verifiable figures; empty values hide their sections.
const CONFIG = {
  siteUrl: "https://mintmatch.in",
  apkUrl: "https://github.com/Raodeepak43/matchmint-website/releases/latest/download/MatchMint.apk",
  apkSize: "142 MB",
  playUrl: null,
  // vercel.json passes /api/site/* on to the MatchMint server.
  waitlistEndpoint: "/api/site/waitlist",
  contactEndpoint: "/api/site/contact",
  trust: {
    rating: null,
    downloads: null,
    press: [],
    awards: [],
  },
};

// Refreshing starts the page from the top. Going back, and links to a part of a page, work as before.
if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  scrollTo({ top: 0, behavior: "instant" });
  addEventListener("load", () => {
    scrollTo({ top: 0, behavior: "instant" });
    // Only for this refresh: leaving and coming back keeps the place.
    setTimeout(() => (history.scrollRestoration = "auto"), 300);
  });
}

const PLAY_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00d7fe" d="M3.6 1.8 13.4 12l-9.8 10.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2Z"/><path fill="#ffce00" d="m17 8.4-3.6 3.6L17 15.6l4.1-2.3c1.2-.7 1.2-2 0-2.6L17 8.4Z"/><path fill="#ff3a44" d="M13.4 12 3.6 22.2c.4.2.9.2 1.4-.1L17 15.6 13.4 12Z"/><path fill="#00f076" d="M5 1.9c-.5-.3-1-.3-1.4-.1L13.4 12 17 8.4 5 1.9Z"/></svg>`;

const HINDI = document.documentElement.lang === "hi";

const NAV = [
  ["index.html", "Home"],
  ["features.html", "Features"],
  ["safety.html", "Safety"],
  ["download.html", "Download"],
  ["hi.html", "हिन्दी"],
];

const ANDROID_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="#3ddc84"><path d="M17.6 9.48l1.84-3.18a.38.38 0 0 0-.66-.38l-1.86 3.22a11.4 11.4 0 0 0-9.84 0L5.22 5.92a.38.38 0 0 0-.66.38L6.4 9.48A10.8 10.8 0 0 0 1 18h22a10.8 10.8 0 0 0-5.4-8.52ZM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"/></svg>`;

function storeButton(light = false) {
  const cls = `store${light ? " light" : ""}`;
  if (CONFIG.playUrl) {
    return `<a class="${cls}" href="${CONFIG.playUrl}" target="_blank" rel="noopener">${PLAY_ICON}<span><small>GET IT ON</small><b>Google Play</b></span></a>`;
  }
  // An APK is no use on an iPhone, so offer the waitlist there.
  if (/iPhone|iPad|iPod/.test(navigator.userAgent)) {
    return `<a class="${cls}" href="download.html#waitlist"><span><small>${HINDI ? "iPhone है?" : "ON IPHONE?"}</small><b>${HINDI ? "ईमेल छोड़ दें" : "Join the waitlist"}</b></span></a>`;
  }
  return `<a class="${cls}" href="${CONFIG.apkUrl}" download>${ANDROID_ICON}<span><small>${HINDI ? "Android के लिए" : "DOWNLOAD FOR ANDROID"}</small><b>${HINDI ? "ऐप डाउनलोड करें" : "Get the APK"}</b></span></a>`;
}

function header() {
  const here = location.pathname.split("/").pop() || "index.html";
  const links = NAV.map(
    ([href, label]) =>
      `<li><a href="${href}"${href === here ? ' aria-current="page"' : ""}>${label}</a></li>`,
  ).join("");
  return `
    <header class="site-header">
      <nav class="nav wrap" aria-label="Main">
        <a class="brand" href="index.html"><img src="assets/icon.png" alt="" width="36" height="36"><b>Match<span>Mint</span></b></a>
        <ul class="nav-links">${links}</ul>
        <div class="nav-cta">
          <a class="btn btn-primary" href="download.html">${HINDI ? "ऐप डाउनलोड करें" : "Download the app"}</a>
        </div>
        <button class="nav-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
      </nav>
    </header>`;
}

const POSTS = [
  {"cat": "Safety", "date": "26 December 2026", "href": "meeting-safely-checklist.html", "title": "First date safety checklist: what to do before, during and after", "excerpt": "A tick list for your phone, messages for your friend, the café bill trap, and how to call 112 fast.", "img": "assets/blog/safety-checklist.webp"},
  {"cat": "Friendship", "date": "25 December 2026", "href": "make-friends-new-city.html", "title": "How to make friends in a new city in India: a 30-day plan", "excerpt": "A week-by-week plan, a calculator for friendship hours, and messages you can copy.", "img": "assets/blog/new-city-friends.webp"},
  {"cat": "Dating", "date": "24 December 2026", "href": "questions-to-ask-on-a-first-date.html", "title": "60 questions to ask on a first date, each with a follow-up", "excerpt": "Sorted by mood, each with a follow-up, plus Hinglish questions and what to leave for later.", "img": "assets/blog/first-date-questions.webp"},
];

function blog() {
  const cards = POSTS.map(
    (p) => `
          <article class="bb-post">
            <a href="${p.href}" class="bb-post-media"><img src="${p.img}" alt="" loading="lazy"><span class="bb-post-cat">${p.cat}</span></a>
            <time>${p.date}</time>
            <h3><a href="${p.href}">${p.title}</a></h3>
            <p>${p.excerpt}</p>
            <a class="bb-link" href="${p.href}">Read more</a>
          </article>`,
  ).join("");
  return `
    <section class="bb-blog" aria-labelledby="blog-h">
      <div class="wrap">
        <div class="bb-blog-head">
          <h2 id="blog-h">From the blog</h2>
          <a class="bb-link" href="blog.html">View all posts</a>
        </div>
        <div class="bb-posts">${cards}
        </div>
      </div>
    </section>`;
}

function footer() {
  const year = new Date().getFullYear();
  return `
    <footer class="site-footer">
      <div class="wrap">
        <div class="footer-grid">
          <div>
            <a class="brand" href="index.html"><img src="assets/icon.png" alt="" width="36" height="36"><b>Match<span>Mint</span></b></a>
            <p class="footer-tag">One app for dating, best friends and meetups. Kam swipe, zyada chai.</p>
            ${storeButton(true)}
            <a class="social" href="https://x.com/MatchMint_" target="_blank" rel="noopener me" aria-label="${HINDI ? "X पर MatchMint" : "MatchMint on X"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z"/></svg><span>@MatchMint_</span></a>
          </div>
          <div>
            <h5>The app</h5>
            <ul>
              <li><a href="features.html#date">Date</a></li>
              <li><a href="features.html#bff">BFF</a></li>
              <li><a href="features.html#friends">Friends</a></li>
              <li><a href="features.html#plus">MatchMint+</a></li>
            </ul>
          </div>
          <div>
            <h5>Help</h5>
            <ul>
              <li><a href="safety.html">Safety centre</a></li>
              <li><a href="index.html#faq">FAQ</a></li>
              <li><a href="safety.html#contact">Contact us</a></li>
              <li><a href="blog.html">Blog</a></li>
              <li><a href="download.html">Download</a></li>
            </ul>
          </div>
          <div>
            <h5>Legal</h5>
            <ul>
              <li><a href="terms.html">Terms of service</a></li>
              <li><a href="privacy.html">Privacy policy</a></li>
              <li><a href="guidelines.html">Community guidelines</a></li>
              <li><a href="child-safety.html">Child safety</a></li>
              <li><a href="delete-account.html">Delete your account</a></li>
              <li><a href="disclaimer.html">Disclaimer</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <em>Make it mutual</em>
          <span>© ${year} MatchMint. For people 18 and over. Photos show models, not members.</span>
        </div>
      </div>
    </footer>`;
}

document.querySelector("[data-header]")?.insertAdjacentHTML("afterbegin", header());
const footerSlot = document.querySelector("[data-footer]");
const blogSlot = document.querySelector("[data-blog]") || footerSlot;
if (blogSlot && !document.body.classList.contains("no-blog")) blogSlot.insertAdjacentHTML("beforebegin", blog());
footerSlot?.insertAdjacentHTML("afterbegin", footer());
document.querySelectorAll("[data-store]").forEach((el) => {
  el.innerHTML = storeButton(el.dataset.store === "light");
});

// Instagram, Facebook and WhatsApp open links in their own small browser, and that one blocks app downloads.
// There the button opens this page in Chrome; everywhere else a note says what happens next.
{
  const ua = navigator.userAgent;
  const android = /Android/i.test(ua);
  const inside = /Instagram|FBAN|FBAV|FB_IAB|Line\/|Snapchat|Twitter|LinkedInApp|; wv\)/i.test(ua);
  const say = HINDI
    ? {
        chrome: "Chrome में खोला जा रहा है। वहाँ फिर से डाउनलोड दबाएँ।",
        go: "डाउनलोड शुरू हो गया (142 MB)। पूरा होने पर ऊपर की नोटिफ़िकेशन से फ़ाइल खोलें और Install दबाएँ। अगर फ़ोन पूछे, तो इस ब्राउज़र को ऐप इंस्टॉल करने की इजाज़त दें।",
        desk: "यह फ़ाइल Android फ़ोन के लिए है। फ़ोन के कैमरे से QR कोड स्कैन करें।",
        again: "शुरू नहीं हुआ? यहाँ दबाएँ",
      }
    : {
        chrome: "Opening Chrome. Tap download again there.",
        go: "Download started (142 MB). When it is done, open the file from your notifications and tap Install. If your phone asks, allow this browser to install apps.",
        desk: "This file is for Android phones. Scan the QR code with your phone camera.",
        again: "Nothing happened? Tap here",
      };
  const note = (text, link) => {
    document.querySelector(".dl-note")?.remove();
    const n = document.createElement("div");
    n.className = "dl-note";
    n.setAttribute("role", "status");
    const p = document.createElement("p");
    p.textContent = text;
    n.append(p);
    if (link) {
      const a = document.createElement("a");
      a.href = link;
      a.textContent = say.again;
      n.append(a);
    }
    const x = document.createElement("button");
    x.type = "button";
    x.setAttribute("aria-label", HINDI ? "बंद करें" : "Close");
    x.textContent = "×";
    x.onclick = () => n.remove();
    n.append(x);
    document.body.append(n);
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.(`a[href="${CONFIG.apkUrl}"]`);
    if (!a || a.closest(".dl-note")) return;
    if (android && inside) {
      e.preventDefault();
      note(say.chrome);
      location.href = `intent://${location.host}/download.html#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(CONFIG.apkUrl)};end`;
    } else if (android) note(say.go, CONFIG.apkUrl);
    else {
      // On a computer the file is of no use: show the code to scan.
      e.preventDefault();
      note(say.desk);
      const qr = document.querySelector(".qr");
      if (qr) qr.scrollIntoView({ behavior: "smooth", block: "center" });
      else location.href = "download.html";
    }
  });
}

const siteHeader = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
toggle?.addEventListener("click", () => {
  const open = siteHeader.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }
  },
  { rootMargin: "0px 0px 12% 0px" },
);
document.querySelectorAll(".reveal").forEach((el) => {
  const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
  el.style.setProperty("--i", String(Math.max(0, siblings.indexOf(el))));
  io.observe(el);
});

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

const progress = document.createElement("div");
progress.className = "progress";
document.body.prepend(progress);

const parallax = document.querySelector(".bb-wave img");
const drift = [...document.querySelectorAll(".bb-photo")];
parallax?.classList.add("parallax");

let ticking = false;
function onScroll() {
  const y = scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.setProperty("--p", String(max > 0 ? y / max : 0));
  siteHeader?.classList.toggle("scrolled", y > 40);
  if (parallax && !reducedMotion && y < innerHeight) {
    parallax.style.transform = `translateY(${y * 0.08}px) scale(${1 + y * 0.0002})`;
  }
  if (!reducedMotion) {
    for (const el of drift) {
      const r = el.getBoundingClientRect();
      const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      if (Math.abs(k) < 1.2) el.style.setProperty("--drift", `${k * -36}px`);
    }
  }
  ticking = false;
}
addEventListener("scroll", () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(onScroll);
  }
}, { passive: true });
onScroll();

if (finePointer && !reducedMotion) {
  document.querySelectorAll(".tile").forEach((tile) => {
    tile.addEventListener("pointermove", (e) => {
      const r = tile.getBoundingClientRect();
      tile.style.setProperty("--mx", `${e.clientX - r.left}px`);
      tile.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  document.querySelectorAll(".mode").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

const counters = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    counters.unobserve(e.target);
    const el = e.target;
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? "";
    if (reducedMotion) {
      el.textContent = target + suffix;
      continue;
    }
    const start = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - start) / 1400);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}, { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach((el) => counters.observe(el));

function renderTrust() {
  const t = CONFIG.trust;
  document.querySelectorAll("[data-rating]").forEach((el) => {
    if (!t.rating) return el.remove();
    el.innerHTML = `<span class="stars" aria-hidden="true">★★★★★</span><b>${t.rating.value}</b><span>from ${t.rating.count} ratings</span>${t.downloads ? `<span class="dot"></span><b>${t.downloads}</b><span>downloads</span>` : ""}`;
  });
  document.querySelectorAll("[data-press]").forEach((el) => {
    if (!t.press.length) return el.closest("section")?.remove();
    el.innerHTML = t.press.map((name, i) => `<li class="press-logo press-${i % 5}">${name}</li>`).join("");
  });
  document.querySelectorAll("[data-awards]").forEach((el) => {
    if (!t.awards.length) return el.remove();
    el.innerHTML = t.awards.map((a) => `<div class="award"><span class="laurel" aria-hidden="true">❦</span><div><b>${a.title}</b><small>${a.by}</small></div><span class="laurel flip" aria-hidden="true">❦</span></div>`).join("");
  });
}
renderTrust();

async function send(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "");
}

document.querySelectorAll("form[data-waitlist]").forEach((form) => {
  const input = form.querySelector("input[type=email]");
  const msg = form.querySelector(".form-msg");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      form.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
      msg.textContent = "Enter a valid email, like you@example.com.";
      input.focus();
      return;
    }
    form.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
    form.classList.add("loading");
    msg.textContent = "";
    try {
      await send(CONFIG.waitlistEndpoint, { email, about: "website" });
      form.classList.add("done");
      msg.textContent = "You're on the list. We'll write when MatchMint reaches iPhone or your city.";
    } catch {
      msg.textContent = "Something went wrong. Please try again in a moment.";
    } finally {
      form.classList.remove("loading");
    }
  });
});

document.querySelectorAll("form[data-contact]").forEach((form) => {
  const msg = form.querySelector(".form-msg");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const bad = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())
      ? [form.email, "Enter a valid email so we can reply."]
      : data.message.trim().length < 10
        ? [form.message, "Tell us a little more, at least a sentence."]
        : null;
    form.classList.toggle("invalid", !!bad);
    if (bad) {
      msg.textContent = bad[1];
      bad[0].focus();
      return;
    }
    const button = form.querySelector("button");
    button.disabled = true;
    msg.textContent = "Sending…";
    try {
      await send(CONFIG.contactEndpoint, data);
      form.classList.add("done");
      form.reset();
      msg.textContent = "Sent. A person will read it and reply by email.";
    } catch (err) {
      form.classList.add("invalid");
      msg.textContent = err.message || "It didn't send. Please try again, or use Help & support in the app.";
    }
    button.disabled = false;
  });
});

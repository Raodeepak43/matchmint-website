// Edit these when the real values exist. Trust items with `sample: true` show a "Sample" tag.
const CONFIG = {
  siteUrl: "https://matchmint-website.vercel.app",
  apkUrl: "https://github.com/Raodeepak43/matchmint-website/releases/latest/download/MatchMint.apk",
  apkSize: "142 MB",
  playUrl: null,
  waitlistEndpoint: null,
  trust: {
    sample: true,
    rating: { value: "4.6", count: "1.2K" },
    downloads: "10K+",
    press: ["The Daily Brief", "Metro Weekly", "Startup Ledger", "Culture Desk", "The Swipe Report"],
    awards: [
      { title: "Best new social app", by: "Sample award · 2026" },
      { title: "Editors' pick", by: "Sample listing · 2026" },
    ],
  },
};

const PLAY_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00d7fe" d="M3.6 1.8 13.4 12l-9.8 10.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2Z"/><path fill="#ffce00" d="m17 8.4-3.6 3.6L17 15.6l4.1-2.3c1.2-.7 1.2-2 0-2.6L17 8.4Z"/><path fill="#ff3a44" d="M13.4 12 3.6 22.2c.4.2.9.2 1.4-.1L17 15.6 13.4 12Z"/><path fill="#00f076" d="M5 1.9c-.5-.3-1-.3-1.4-.1L13.4 12 17 8.4 5 1.9Z"/></svg>`;

const NAV = [
  ["index.html", "Home"],
  ["features.html", "Features"],
  ["safety.html", "Safety"],
  ["download.html", "Download"],
];

const ANDROID_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="#3ddc84"><path d="M17.6 9.48l1.84-3.18a.38.38 0 0 0-.66-.38l-1.86 3.22a11.4 11.4 0 0 0-9.84 0L5.22 5.92a.38.38 0 0 0-.66.38L6.4 9.48A10.8 10.8 0 0 0 1 18h22a10.8 10.8 0 0 0-5.4-8.52ZM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"/></svg>`;

function storeButton(light = false) {
  const cls = `store${light ? " light" : ""}`;
  if (CONFIG.playUrl) {
    return `<a class="${cls}" href="${CONFIG.playUrl}" target="_blank" rel="noopener">${PLAY_ICON}<span><small>GET IT ON</small><b>Google Play</b></span></a>`;
  }
  return `<a class="${cls}" href="${CONFIG.apkUrl}" download>${ANDROID_ICON}<span><small>DOWNLOAD FOR ANDROID</small><b>Get the APK</b></span></a>`;
}

function header() {
  const here = location.pathname.split("/").pop() || "index.html";
  const links = NAV.map(
    ([href, label]) =>
      `<li><a href="${href}"${href === here ? ' aria-current="page"' : ""}>${label}</a></li>`,
  ).join("");
  return `
    <div class="announce">New: Crossed Paths shows who you walked past today. <a href="features.html#crossed-paths">See how it works →</a></div>
    <header class="site-header">
      <nav class="nav wrap" aria-label="Main">
        <a class="brand" href="index.html"><img src="assets/icon.png" alt="" width="36" height="36">Match<span>Mint</span></a>
        <ul class="nav-links">${links}</ul>
        <div class="nav-cta">
          <a class="btn btn-ghost" href="download.html">Sign in</a>
          <a class="btn btn-primary" href="download.html">Download the app</a>
        </div>
        <button class="nav-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
      </nav>
    </header>`;
}

function footer() {
  const year = new Date().getFullYear();
  return `
    <footer class="site-footer">
      <div class="wrap">
        <div class="footer-grid">
          <div>
            <a class="brand" href="index.html"><img src="assets/icon.png" alt="" width="36" height="36">Match<span>Mint</span></a>
            <p class="footer-tag">One app for dating, best friends and meetups. Real people, verified profiles.</p>
            ${storeButton(true)}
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
              <li><a href="mailto:support@matchmint.app">Contact us</a></li>
              <li><a href="download.html">Download</a></li>
            </ul>
          </div>
          <div>
            <h5>Legal</h5>
            <ul>
              <li><a href="terms.html">Terms of service</a></li>
              <li><a href="privacy.html">Privacy policy</a></li>
              <li><a href="guidelines.html">Community guidelines</a></li>
              <li><a href="disclaimer.html">Disclaimer</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <em>Make it mutual</em>
          <span>© ${year} MatchMint. For people 18 and over.</span>
        </div>
      </div>
    </footer>`;
}

document.querySelector("[data-header]")?.insertAdjacentHTML("afterbegin", header());
document.querySelector("[data-footer]")?.insertAdjacentHTML("afterbegin", footer());
document.querySelectorAll("[data-store]").forEach((el) => {
  el.innerHTML = storeButton(el.dataset.store === "light");
});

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
  { threshold: 0.12 },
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

const parallax = document.querySelector(".hero-art .blob");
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
  const tag = t.sample ? '<span class="sample-tag" title="Replace in js/site.js CONFIG.trust">Sample</span>' : "";
  document.querySelectorAll("[data-rating]").forEach((el) => {
    if (!t.rating) return el.remove();
    el.innerHTML = `<span class="stars" aria-hidden="true">★★★★★</span><b>${t.rating.value}</b><span>from ${t.rating.count} ratings</span>${t.downloads ? `<span class="dot"></span><b>${t.downloads}</b><span>downloads</span>` : ""}${tag}`;
  });
  document.querySelectorAll("[data-press]").forEach((el) => {
    if (!t.press.length) return el.closest("section")?.remove();
    el.innerHTML = t.press.map((name, i) => `<li class="press-logo press-${i % 5}">${name}</li>`).join("") + (tag ? `<li class="press-tag">${tag}</li>` : "");
  });
  document.querySelectorAll("[data-awards]").forEach((el) => {
    if (!t.awards.length) return el.remove();
    el.innerHTML = t.awards.map((a) => `<div class="award"><span class="laurel" aria-hidden="true">❦</span><div><b>${a.title}</b><small>${a.by}</small></div><span class="laurel flip" aria-hidden="true">❦</span></div>`).join("") + tag;
  });
}
renderTrust();

function cookieBanner() {
  const KEY = "mm-consent";
  if (localStorage.getItem(KEY)) return;
  const bar = document.createElement("div");
  bar.className = "cookie";
  bar.setAttribute("role", "dialog");
  bar.setAttribute("aria-label", "Cookie preferences");
  bar.innerHTML = `<p>We use essential storage to remember your choices. With your OK we'd also measure visits to improve the site. <a href="privacy.html">Privacy policy</a></p>
    <div><button class="btn btn-ghost" data-c="essential">Essential only</button><button class="btn btn-primary" data-c="all">Accept all</button></div>`;
  document.body.append(bar);
  requestAnimationFrame(() => bar.classList.add("show"));
  bar.addEventListener("click", (e) => {
    const choice = e.target.closest("button")?.dataset.c;
    if (!choice) return;
    localStorage.setItem(KEY, JSON.stringify({ choice, at: new Date().toISOString() }));
    bar.classList.remove("show");
    setTimeout(() => bar.remove(), 400);
  });
}
cookieBanner();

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
      if (CONFIG.waitlistEndpoint) {
        const res = await fetch(CONFIG.waitlistEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ email, source: location.pathname }),
        });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        const list = JSON.parse(localStorage.getItem("mm-waitlist") || "[]");
        localStorage.setItem("mm-waitlist", JSON.stringify([...new Set([...list, email])]));
      }
      form.classList.add("done");
      msg.textContent = "You're on the list. We'll email you when the iPhone app and new cities launch.";
    } catch {
      msg.textContent = "Something went wrong. Please try again in a moment.";
    } finally {
      form.classList.remove("loading");
    }
  });
});

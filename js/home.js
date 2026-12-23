// Home page: the card you can swipe, the ticking clock, the verified switch and the town finder.
{
  const HI = document.documentElement.lang === "hi";
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  // [photo, title, line]
  const MODES = HI
    ? {
        date: { word: "प्यार", cards: [["kai", "Kai, 24", "मसाला चाय कॉफ़ी से बेहतर है। बहस कर लीजिए।"], ["ishita", "Ishita, 23", "खिड़की वाली सीट मेरी है।"], ["rohan", "Rohan, 24", "क्रिकेट, मोमोज़ और बुरे चुटकुले।"]], title: "मैच हो गया", say: ["चाय या कॉफ़ी?", "शनिवार, 11 बजे?"] },
        bff: { word: "दोस्त", cards: [["maya", "Maya, 21", "सुबह की सैर के लिए कोई चाहिए।"], ["jules", "Jules, 25", "शहर में नए हैं, लोग ढूँढ रहे हैं।"], ["noor", "Noor, 23", "किताबें, गाने और लंबी बातें।"]], title: "दोस्ती पक्की", say: ["रविवार को सैर?", "इस शहर में नए हो?"] },
        friends: { word: "रविवार", cards: [["hug", "सूर्योदय ट्रेक", "शनिवार, सुबह 5 बजे"], ["friends", "रोपवे और लंच", "रविवार, दोपहर 12 बजे"], ["maya", "फ़ोटो वॉक", "रविवार, शाम 5 बजे"]], title: "आप शामिल हैं", say: ["मैं भी चलूँ?", "कहाँ मिलना है?"] },
      }
    : {
        date: { word: "date", cards: [["kai", "Kai, 24", "Masala chai beats coffee. Argue with me."], ["ishita", "Ishita, 23", "The window seat is mine."], ["rohan", "Rohan, 24", "Cricket, momos and bad jokes."]], title: "It's mutual", say: ["So, chai or coffee?", "Saturday, 11 am?"] },
        bff: { word: "bestie", cards: [["maya", "Maya, 21", "Need someone to drag me out for morning walks."], ["jules", "Jules, 25", "New in town, looking for my people."], ["noor", "Noor, 23", "Books, gigs and very long voice notes."]], title: "It's mutual", say: ["Walk on Sunday?", "New here too. Hi!"] },
        friends: { word: "Sunday", cards: [["hug", "Sunrise trek", "Saturday, 5 am"], ["friends", "Ropeway and lunch", "Sunday, 12 noon"], ["maya", "Photo walk", "Sunday, 5 pm"]], title: "You're in", say: ["Count me in!", "Where do we meet?"] },
      };
  const L = HI
    ? { you: "आप", left: "हैलो बोलने के लिए बचे हैं", group: "अब आप सीधे ग्रुप चैट में हैं।", sent: "ऐप में यह मैसेज अभी पहुँच जाता।", again: "और स्वाइप कीजिए" }
    : { you: "You", left: "left to say hi", group: "You go straight into the group chat.", sent: "In the app, they would have it by now.", again: "Keep swiping" };

  // One clock for the hero and the "24 hours" tile
  const start = Date.now();
  const clock = () => {
    const s = 86399 - (Math.floor((Date.now() - start) / 1000) % 86399);
    return [s / 3600, (s / 60) % 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, "0")).join(":");
  };
  setInterval(() => {
    for (const n of document.querySelectorAll("[data-clock]")) n.textContent = clock();
  }, 1000);

  const hero = $("[data-hero]");
  const deck = $("[data-deck]");
  const HEART = $("[data-yes] svg").innerHTML;
  const CROSS = $("[data-no] svg").innerHTML;
  const stamp = (cls, box, inner) => `<svg class="stamp ${cls}" viewBox="${box}" aria-hidden="true">${inner}</svg>`;
  let mode = "date";
  let at = 0;

  function card(i, first) {
    const [img, title, line] = MODES[mode].cards[i % MODES[mode].cards.length];
    const c = el("article", "dcard");
    c.innerHTML = `<img src="assets/cards/${img}.jpg" alt="" width="780" height="1100" draggable="false">${stamp("y", "0 0 100 100", HEART)}${stamp("n", "0 0 24 24", CROSS)}`;
    const t = el("div", "t");
    t.append(el("b", "", title), el("span", "", line));
    c.append(t);
    if (first && !calm) c.classList.add("hint");
    return c;
  }
  function fill(first) {
    $(".mutual", deck)?.remove();
    hero.classList.remove("is-mutual");
    deck.replaceChildren(...[2, 1, 0].map((k) => card(at + k, first && !k)));
  }
  const top = () => deck.querySelector(".dcard:nth-last-child(1)");

  function go(like) {
    const c = top();
    if (!c || hero.classList.contains("is-mutual")) return;
    const now = MODES[mode].cards[at % MODES[mode].cards.length];
    c.classList.remove("drag", "hint");
    c.style.pointerEvents = "none";
    c.style.transform = `translateX(${like ? 130 : -130}%) rotate(${like ? 24 : -24}deg)`;
    c.style.opacity = "0";
    at++;
    setTimeout(() => {
      c.remove();
      deck.prepend(card(at + 2));
      if (like) mutual(now);
    }, calm ? 0 : 240);
    if (like) hero.classList.add("is-mutual");
  }

  function mutual([img]) {
    const m = MODES[mode];
    const box = el("div", "mutual");
    box.tabIndex = -1;
    const pair = el("div", "pair");
    const pic = el("img");
    pic.src = `assets/cards/${img}.jpg`;
    pic.alt = "";
    pair.append(pic, el("span", "", L.you));
    const p = el("p");
    if (mode === "friends") p.textContent = L.group;
    else {
      const b = el("b", "", clock());
      b.dataset.clock = "";
      p.append(b, " " + L.left);
    }
    const open = el("div", "open");
    for (const s of m.say) {
      const b = el("button", "", s);
      b.type = "button";
      b.onclick = () => {
        open.replaceWith(el("div", "sent", s));
        p.textContent = L.sent;
        again.focus();
      };
      open.append(b);
    }
    const again = el("button", "again", L.again);
    again.type = "button";
    again.onclick = () => {
      fill();
      $("[data-yes]").focus({ preventScroll: true });
    };
    box.append(pair, el("h2", "", m.title), p, open, again);
    deck.append(box);
    box.focus({ preventScroll: true });
  }

  let drag = null;
  deck.addEventListener("pointerdown", (e) => {
    const c = top();
    if (!c || !c.contains(e.target) || e.button) return;
    drag = { c, x: e.clientX, dx: 0 };
    c.classList.remove("hint");
    c.classList.add("drag");
    deck.setPointerCapture(e.pointerId);
  });
  deck.addEventListener("pointermove", (e) => {
    if (!drag) return;
    drag.dx = e.clientX - drag.x;
    drag.c.style.transform = `translateX(${drag.dx}px) rotate(${drag.dx / 16}deg)`;
    $(".stamp.y", drag.c).style.opacity = String(Math.min(1, Math.max(0, drag.dx / 90)));
    $(".stamp.n", drag.c).style.opacity = String(Math.min(1, Math.max(0, -drag.dx / 90)));
  });
  const drop = (e) => {
    if (!drag) return;
    const { c, dx } = drag;
    drag = null;
    c.classList.remove("drag");
    if (e.type === "pointerup" && Math.abs(dx) > 80) return go(dx > 0);
    c.style.transform = "";
    for (const s of c.querySelectorAll(".stamp")) s.style.opacity = "0";
  };
  deck.addEventListener("pointerup", drop);
  deck.addEventListener("pointercancel", drop);
  $("[data-yes]").onclick = () => go(true);
  $("[data-no]").onclick = () => go(false);

  const tabs = [...document.querySelectorAll("[data-mode]")];
  const word = $("[data-word]");
  function pick(m, first) {
    mode = m;
    at = 0;
    for (const t of tabs) {
      t.setAttribute("aria-selected", String(t.dataset.mode === m));
      t.tabIndex = t.dataset.mode === m ? 0 : -1;
    }
    word.textContent = MODES[m].word;
    if (!first) {
      word.classList.remove("swap");
      void word.offsetWidth;
      word.classList.add("swap");
    }
    fill(first);
  }
  tabs.forEach((t, i) => {
    t.onclick = () => pick(t.dataset.mode);
    t.onkeydown = (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length];
      n.focus();
      pick(n.dataset.mode);
    };
  });
  pick("date", true);

  $("[data-verified]").onchange = (e) => $("[data-faces]").classList.toggle("only", e.target.checked);

  const panels = [...document.querySelectorAll(".modes article")];
  for (const p of panels) p.addEventListener("pointerenter", () => panels.forEach((x) => x.classList.toggle("on", x === p)));

  // Town finder. The list loads when the map is close.
  const map = $("[data-map]");
  const pin = $("[data-pin]");
  const input = $("#town");
  const list = $("[data-list]");
  const say = $("[data-say]");
  let places = [];
  let tour = 0;
  const label = (p) => (HI ? p.hi || p.name : p.name);
  function show(p) {
    pin.hidden = false;
    pin.style.left = `${((p.x - 10) / 980) * 100}%`;
    pin.style.top = `${((p.y - 70) / 1010) * 100}%`;
    pin.classList.toggle("left", p.x > 560);
    $("b", pin).textContent = label(p);
  }
  function choose(p) {
    input.value = label(p);
    list.replaceChildren();
    show(p);
    say.textContent = HI ? `हाँ, ${label(p)} (${p.stateHi || p.state}) है।` : `Yes. ${p.name}, ${p.state} is on it.`;
  }
  function search() {
    clearInterval(tour);
    const q = input.value.trim().toLowerCase();
    say.textContent = "";
    if (!q) return list.replaceChildren();
    const hits = places
      .filter((p) => p.find.some((w) => w.startsWith(q)))
      .sort((a, b) => a.name.length - b.name.length)
      .slice(0, 5);
    list.replaceChildren(
      ...hits.map((p) => {
        const b = el("button", "", `${label(p)}, ${HI ? p.stateHi || p.state : p.state}`);
        b.type = "button";
        b.onclick = () => choose(p);
        return b;
      }),
    );
    if (hits.length) show(hits[0]);
    else if (places.length) say.textContent = HI ? "यह अभी नहीं है। पास का बड़ा शहर चुन लीजिए।" : "Not yet. Pick the nearest bigger town for now.";
  }
  input.addEventListener("input", search);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") list.querySelector("button")?.click();
  });
  new IntersectionObserver(
    ([e], io) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const s = el("script");
      s.src = "js/places.js";
      s.onload = () => {
        places = window.MM_PLACES.split("\n").map((r) => {
          const [name, state, hi, stateHi, old, x, y] = r.split("|");
          return { name, state, hi, stateHi, x: Number(x), y: Number(y), find: [name, hi, ...old.split(",")].map((w) => w.trim().toLowerCase()).filter(Boolean) };
        });
        if (input.value) return search();
        const stops = ["Jaipur", "Shillong", "Kochi", "Leh", "Gaya", "Bhuj", "Puri", "Pune"].map((n) => places.find((p) => p.name === n)).filter(Boolean);
        let i = 0;
        show(stops[0]);
        if (!calm) tour = setInterval(() => show(stops[++i % stops.length]), 2400);
      };
      document.body.append(s);
    },
    { rootMargin: "400px" },
  ).observe(map);
}

// The film plays by itself, without sound, while it is on the screen. One tap brings the sound.
document.querySelectorAll("[data-film]").forEach((box) => {
  const v = box.querySelector("video");
  const b = box.querySelector(".film-sound");
  const show = () => {
    b.innerHTML = `${v.muted ? "🔇" : "🔊"} <span>${v.muted ? b.dataset.on : b.dataset.off}</span>`;
  };
  // Phones that do not allow it (battery saver) keep the picture and get the normal player.
  const play = () => v.play().catch(() => (v.controls = true));
  b.addEventListener("click", () => {
    v.muted = !v.muted;
    if (!v.muted) v.currentTime = 0;
    show();
    play();
  });
  let byHand = false;
  v.addEventListener("click", () => {
    byHand = !v.paused;
    if (v.paused) play();
    else v.pause();
  });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    v.controls = true;
    return;
  }
  new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting && !byHand) play();
      else if (!e.isIntersecting) v.pause();
    },
    { threshold: 0.35 },
  ).observe(v);
});

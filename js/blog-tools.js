// Small tools inside blog posts. Everything runs in the browser; nothing is sent or saved.
document.querySelectorAll("[data-tod]").forEach((box) => {
  const out = box.querySelector("[data-out]");
  let set = "new";
  let last = "";
  box.querySelectorAll("[data-set]").forEach((b) =>
    b.addEventListener("click", () => {
      set = b.dataset.set;
      box.querySelectorAll("[data-set]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    }),
  );
  box.querySelectorAll("[data-kind]").forEach((b) =>
    b.addEventListener("click", () => {
      const all = [...document.querySelectorAll(`[data-list="${set}-${b.dataset.kind}"] li`)].map((x) => x.textContent);
      const pool = all.filter((x) => x !== last);
      last = pool[Math.floor(Math.random() * pool.length)];
      out.textContent = last;
    }),
  );
});

document.querySelectorAll("[data-scam]").forEach((box) => {
  const RULES = [
    [/\b(otp|cvv|upi pin|atm pin|one[- ]time (password|code)|verification code)\b|ओटीपी/i, "It mentions a code or PIN.", "Never share an OTP, PIN or CVV. It opens your own account."],
    [/\b(crypto|bitcoin|usdt|forex|trading|invest\w*|guaranteed returns?|double your|daily profit)\b/i, "It talks about investing or trading.", "Advice about money from a match is one of the most common scams."],
    [/\b(send|lend|transfer|give|need|bhej\w*|de ?do)\b.{0,30}(money|cash|paise|paisa|rs\.? ?\d+|₹ ?\d+|\d+ ?(rs|rupees|rupaye|inr|k)\b)|\b(send|lend|transfer|bhej\w*) (me |mujhe )?\d{3,}\b|\b(paise|paisa|rupees|rupaye) (bhej|de ?do|transfer|chahiye)|[\w.-]{2,}@(ok\w{3,8}|ybl|ibl|axl|paytm|upi|apl)\b|\b(gift cards?|western union)\b|पैसे? (भेज|दे ?दो|चाहिए)|पैसा (भेज|दे ?दो|चाहिए)/i, "It asks for money.", "Don’t send money to someone you have not met, however small the amount."],
    [/\b(customs|parcel|courier|clearance fee|processing fee)\b/i, "It mentions a parcel or a fee.", "A gift stuck at customs is a well-known trick. There is no parcel."],
    [/\b(any ?desk|team ?viewer|quick ?support|screen ?shar\w*|\.apk)\b/i, "It asks you to install or share something.", "Don’t install apps or share your screen. It gives them control of your phone."],
    [/https?:\/\/|\bwww\.|\b[\w-]+\.(com|in|net|org|xyz|top|link|site|online|shop|info|io|click|live)\b/i, "It has a link.", "Don’t open it unless you know the site and expected the link."],
    [/\b(telegram|whats ?app|signal)\b/i, "It wants to move to another app.", "That can be innocent. Stay here until you have had a video call."],
  ];
  const out = box.querySelector("[data-out]");
  box.querySelector("[data-check]").addEventListener("click", () => {
    const text = box.querySelector("textarea").value.trim();
    out.replaceChildren();
    const add = (tag, t) => {
      const e = document.createElement(tag);
      e.textContent = t;
      out.append(e);
    };
    if (!text) return add("p", "Paste a message first.");
    const hits = RULES.filter(([re]) => re.test(text));
    if (!hits.length) {
      add("b", "We found no common scam words.");
      return add("p", "That does not prove it is safe. If something feels wrong, trust that feeling and ask for a video call.");
    }
    add("b", hits.length > 1 ? `Careful: ${hits.length} warning signs.` : "Careful: 1 warning sign.");
    hits.forEach(([, what, why]) => add("p", `${what} ${why}`));
  });
});

// First date picker: the plans are the table rows on the page.
document.querySelectorAll("[data-plan]").forEach((box) => {
  const out = box.querySelector("[data-out]");
  const pick = { b: "0", w: "any" };
  let last = null;
  for (const k of ["b", "w"])
    box.querySelectorAll(`[data-${k}]`).forEach((btn) =>
      btn.addEventListener("click", () => {
        pick[k] = btn.dataset[k];
        box.querySelectorAll(`[data-${k}]`).forEach((x) => x.setAttribute("aria-pressed", String(x === btn)));
      }),
    );
  box.querySelector("[data-go]").addEventListener("click", () => {
    const rows = [...document.querySelectorAll(`[data-ideas="${pick.b}"] tbody tr`)].filter((r) => r !== last && (pick.w === "any" || r.dataset.in === "1"));
    last = rows[Math.floor(Math.random() * rows.length)];
    out.textContent = `${last.querySelector("b").textContent}. ${last.cells[1].textContent}`;
  });
});

// First date questions: the questions are the table rows on the page.
document.querySelectorAll("[data-ask]").forEach((box) => {
  const out = box.querySelector("[data-out]");
  let mood = "easy";
  let last = null;
  box.querySelectorAll("[data-mood]").forEach((btn) =>
    btn.addEventListener("click", () => {
      mood = btn.dataset.mood;
      box.querySelectorAll("[data-mood]").forEach((x) => x.setAttribute("aria-pressed", String(x === btn)));
    }),
  );
  box.querySelector("[data-go]").addEventListener("click", () => {
    const rows = [...document.querySelectorAll(`[data-ask-list="${mood}"] tbody tr`)].filter((r) => r !== last);
    last = rows[Math.floor(Math.random() * rows.length)];
    const q = document.createElement("b");
    q.textContent = last.cells[0].textContent;
    const f = document.createElement("p");
    f.textContent = `Then: ${last.cells[1].textContent}`;
    out.replaceChildren(q, f);
  });
});

// Friendship hours: divides the hours from the Kansas study by the time you spend together.
document.querySelectorAll("[data-hours]").forEach((box) => {
  const out = box.querySelector("[data-out]");
  const pick = { t: 1, h: 2 };
  const time = (hours) => {
    const weeks = Math.ceil(hours / (pick.t * pick.h));
    const months = Math.round(weeks / 4.35);
    return weeks < 9 ? `${weeks} weeks` : months < 24 ? `${months} months` : `${Math.round(months / 6) / 2} years`;
  };
  const show = () => {
    const head = document.createElement("b");
    head.textContent = `Casual friends in about ${time(50)}.`;
    const more = document.createElement("p");
    more.textContent = `That is 50 hours together. At the slower adult estimate of 94 hours, it is about ${time(94)}. Close friends, at 200 hours: about ${time(200)}.`;
    out.replaceChildren(head, more);
  };
  for (const k of ["t", "h"])
    box.querySelectorAll(`[data-${k}]`).forEach((btn) =>
      btn.addEventListener("click", () => {
        pick[k] = Number(btn.dataset[k]);
        box.querySelectorAll(`[data-${k}]`).forEach((x) => x.setAttribute("aria-pressed", String(x === btn)));
        show();
      }),
    );
  show();
});

// Safety checklist: says what is still open. Ticks are not stored anywhere.
document.querySelectorAll("[data-safe]").forEach((box) => {
  const out = box.querySelector("[data-out]");
  const all = [...box.querySelectorAll("input")];
  // Some browsers bring old ticks back on reload. A new date starts with an empty list.
  all.forEach((i) => (i.checked = false));
  box.addEventListener("change", () => {
    const done = all.filter((i) => i.checked).length;
    const must = all.filter((i) => i.dataset.must && !i.checked);
    const extra = all.length - done - must.length;
    const head = document.createElement("b");
    head.textContent = must.length ? `Not yet: ${must.length} important ${must.length > 1 ? "things" : "thing"} left.` : extra ? "The important things are done." : "All done. Have a good time.";
    const lines = must.length ? must.map((i) => i.dataset.must) : [extra ? `${extra} small ${extra > 1 ? "things" : "thing"} left. Do what you can before you leave.` : "Message your friend when you are home."];
    out.replaceChildren(head, ...lines.map((t) => Object.assign(document.createElement("p"), { textContent: t })));
  });
});

// Fills the event sections from events.js. No need to edit this file.
(function () {
  const NEWS = "https://eepurl.com/SMXtyL7am1";
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const link = (href, text, cls) => { const a = el("a", cls === undefined ? "btn" : cls, text); a.href = href; return a; };
  const at = (e, time) => new Date(e.date + "T" + time);
  const show = (e, opts) => at(e, "12:00").toLocaleDateString("en-US", opts);
  // An event stays "next" until 6am the morning after.
  const over = e => at(e, "06:00").getTime() + 864e5 <= Date.now();
  const coming = EVENTS.filter(e => !over(e));
  const next = coming[0];

  document.querySelectorAll("[data-form]").forEach(a => { a.href = FORM; });
  document.querySelectorAll("[data-rsvp]").forEach(a => { a.href = next && next.rsvp ? next.rsvp : "events.html"; });

  // The next event link: button plus flyer on the home page, button alone (data-next="bar") elsewhere.
  document.querySelectorAll("[data-next]").forEach(hero => {
    const cta = el("span", "cta"), label = el("span", "label", "Next event");
    label.append(el("small", "", next ? show(next, { weekday: "long", month: "long", day: "numeric" }) : "Coming soon"));
    cta.append(label, el("span", "go", next && next.rsvp ? "RSVP here" : "Get the invite"));
    hero.href = next && next.rsvp ? next.rsvp : NEWS;
    const kids = [cta];
    if (hero.dataset.next === "bar") { /* button only */ }
    else if (next && next.flyer) {
      const img = el("img"); img.src = next.flyer; img.alt = next.alt; img.width = img.height = 1200; kids.push(img);
    } else if (next) {
      const d = el("span", "noflyer");
      d.append(el("strong", "", next.title), el("span", "", next.venue || [next.address, next.area].filter(Boolean).join(", ")), el("span", "", next.vibe));
      kids.push(d);
    }
    hero.replaceChildren(...kids);
  });

  document.querySelectorAll("[data-slide]").forEach(b => b.addEventListener("click", () => {
    const s = document.querySelector(".slider");
    s.scrollBy({ left: b.dataset.slide * (s.firstElementChild.offsetWidth + 16), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }));

  const row = (e, full) => {
    const li = el("li"), when = el("div", "m", e.month), d = el("div");
    when.append(el("span", "", show(e, { weekday: "short", month: "short", day: "numeric" })));
    d.append(el("h3", "", e.title));
    const where = el("p", "", e.venue ? e.venue + ", " : "");
    if (e.address) {
      const q = encodeURIComponent((e.venue || e.title) + ", " + e.address.replace(/^Starts at /, "") + ", San Antonio, TX");
      where.append(link("https://www.google.com/maps/search/?api=1&query=" + q, e.address, ""), e.area ? ", " + e.area : "");
    } else where.append("Address to be announced");
    d.append(where, el("p", "", [e.time, e.vibe].filter(Boolean).join(". ")));
    li.append(when, d);
    if (full) {
      const facts = el("dl");
      [["Dancing", e.dancing], ["Cost", e.price], ["Free parking", e.parkingFree], ["Paid parking", e.parkingPaid]]
        .forEach(([k, v]) => { if (v) { const g = el("div"); g.append(el("dt", "", k), el("dd", "", v)); facts.append(g); } });
      if (facts.children.length) d.append(facts);
    }
    if (over(e)) li.append(el("span", "note", "Past event"));
    else li.append(e.rsvp ? link(e.rsvp, "RSVP") : el("span", "note", "RSVP soon"));
    return li;
  };
  const three = document.querySelector("[data-three]");
  if (three) three.replaceChildren(...coming.slice(0, 3).map(e => row(e, false)));
  const all = document.querySelector("[data-all]");
  if (all) all.replaceChildren(...EVENTS.map(e => row(e, true)));
})();

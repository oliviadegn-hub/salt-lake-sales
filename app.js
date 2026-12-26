(() => {
  const D = window.SITE, $ = id => document.getElementById(id);
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  // "9:00 AM" -> minutes after midnight, or null if the time is mistyped
  const mins = t => { const m = /^\s*(\d{1,2})(?::(\d\d))?\s*([ap])\.?m\.?\s*$/i.exec(t); return m ? (m[1] % 12 + (/p/i.test(m[3]) ? 12 : 0)) * 60 + +(m[2] || 0) : null; };
  const say = n => `${Math.floor(n / 60) % 12 || 12}${n % 60 ? ":" + String(n % 60).padStart(2, "0") : ""} ${n < 720 ? "a.m." : "p.m."}`;
  const time = t => { const n = mins(t); return n === null ? t : n === 0 ? "12 a.m. (midnight)" : say(n); };
  const denver = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Denver" }).format(new Date());
  let today = denver();
  const clamp = d => d < D.firstDay ? D.firstDay : d > D.lastDay ? D.lastDay : d;
  const label = d => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  // What a store's sale should be on a given day, and what comes next
  function deal(s, d) {
    const dates = Object.keys(s.steps).sort(), at = dates.filter(k => k <= d).pop(), next = dates.find(k => k > d);
    const over = !!s.ends && d > s.ends;
    return { over, price: over || !at ? "No sale listed" : s.steps[at], fresh: !over && at === d && d !== D.firstDay,
      next: over ? "Sale ended " + label(s.ends) : next ? `Next: ${s.steps[next]} on ${label(next)}` : s.ends ? (s.ends === d ? "Last day" : "Ends " + label(s.ends)) : s.basis === "posted" ? "No end date given" : "" };
  }

  // Hero
  const slides = [
    ["6:00 AM", "Doors at 6 a.m.", "Walmart, Home Depot and Lowe’s are first up.", "rowboat", "50% 72%"],
    ["7:00 AM", "Then 7 a.m.", "Target, CVS and Walgreens join in.", "storm", "50% 60%"],
    ["9:00 AM", "Most by 9 a.m.", "Hobby Lobby, Kohl’s, Michaels, Best Buy and more.", "lane", "50% 62%"],
    ["10:00 AM", "Malls at 10 a.m.", "City Creek, Fashion Place and the Semi-Annual Sales.", "farm", "50% 55%"]
  ];
  $("slides").innerHTML = slides.map(([t, h, p, img, pos]) => `<div class="slide"><img src="assets/${img}.jpg" alt="" style="object-position:${pos}"><h2>${h}</h2><p>${p}</p><svg class="stroke" aria-hidden="true"><use href="#stroke"/></svg><a href="#h${mins(t)}">See the ${time(t)} stores <svg aria-hidden="true"><use href="#arrow"/></svg></a></div>`).join("");
  const S = [...document.querySelectorAll(".slide")];
  let cur = 0, timer, paused = matchMedia("(prefers-reduced-motion:reduce)").matches;
  slides.forEach(([t], i) => $("hours").append(el("button", { type: "button", textContent: time(t), ariaLabel: time(t), onclick: () => { show(i); setPaused(true); } })));
  function show(i) { cur = i; S.forEach((s, k) => s.classList.toggle("on", k === i)); [...$("hours").children].forEach((b, k) => b.setAttribute("aria-current", k === i)); }
  function setPaused(p) { paused = p; clearInterval(timer); if (!p) timer = setInterval(() => show((cur + 1) % S.length), 6500); $("pause").setAttribute("aria-pressed", p); $("pause").setAttribute("aria-label", p ? "Play slideshow" : "Pause slideshow"); document.querySelector(".lbl").textContent = p ? "Play" : "Pause"; }
  $("pause").onclick = () => setPaused(!paused);
  // A slide link must work even when an area filter has hidden that hour.
  $("slides").onclick = e => { if (e.target.closest("a") && area !== "all") { area = "all"; list(); } };
  show(0); setPaused(paused);
  const bar = document.querySelector(".top"), onScroll = () => bar.classList.toggle("on", scrollY > innerHeight * .7);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Marquee
  const pic = n => `<img src="assets/${n}.jpg" alt="">`;
  [[".a", `Half off Saturday${pic("lane")}Half off Saturday${pic("rowboat")}`], [".b", `Ninety by January${pic("farm")}Ninety by January${pic("storm")}`]]
    .forEach(([c, h]) => document.querySelectorAll(`.row${c}>div`).forEach(d => d.innerHTML = h));

  // Stores, grouped by earliest opening. 24-hour branches don't set the group.
  let area = "all";
  Object.entries(D.areas).forEach(([k, v]) => $("areas").append(el("button", { type: "button", textContent: v, onclick: () => { area = k; list(); } })));
  const allDay = b => /24/.test(b[3]);
  const saleText = s => { const x = deal(s, clamp(today)); return x.over ? x.next : `${x.price}, ${s.on}`; };
  function list() {
    [...$("areas").children].forEach((b, i) => b.setAttribute("aria-pressed", Object.keys(D.areas)[i] === area));
    const groups = {};
    D.stores.forEach(s => {
      const br = s.branches.filter(b => area === "all" || b[0] === area); if (!br.length) return;
      const timed = br.filter(b => !allDay(b)).map(b => mins(b[3])).sort((x, y) => x - y);
      (groups[timed[0] ?? -1] ??= []).push([s, br, timed.at(-1) > timed[0]]);
    });
    $("list").replaceChildren(...Object.keys(groups).map(Number).sort((x, y) => x - y).map(t => {
      const h = el("h3"); h.innerHTML = t < 0 ? "All day" : say(t).replace(/ (.*)/, "<small>$1</small>");
      return el("section", { className: "hour", id: "h" + t }, h, el("div", {}, ...groups[t].map(([s, br, later]) =>
        el("details", {}, el("summary", {}, el("b", { textContent: s.name }), el("span", { textContent: saleText(s) + (s.note ? ". " + s.note : "") + (later ? ". Some open later" : "") }), el("i", { textContent: br.length + (br.length > 1 ? " stores" : " store") })),
          el("ul", { className: "br" }, ...br.map(b => el("li", {},
            el("div", {}, el("a", { href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${s.name} ${b[1]} Salt Lake County UT`), target: "_blank", rel: "noopener", textContent: b[1] }), el("em", { textContent: ", " + b[2] })),
            el("span", { textContent: allDay(b) ? "Open 24 hours" : `${time(b[3])} to ${time(b[4])}` }))))))));
    }));
  }

  // Prices by day
  const days = [];
  for (let t = Date.parse(D.firstDay); t <= Date.parse(D.lastDay); t += 864e5) days.push(new Date(t).toISOString().slice(0, 10));
  let picked = null; // null follows today's date
  function day() {
    const d = picked || clamp(today);
    [...$("days").children].forEach((b, i) => { b.setAttribute("aria-pressed", days[i] === d); b.querySelector("small").textContent = days[i] === today ? "Today" : ""; });
    $("dayhead").textContent = (d === today ? "Today, " : "") + new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
    $("drops").replaceChildren(...D.stores.map(s => {
      const x = deal(s, d), why = s.basis === "posted" ? "Posted by the store" : "Expected";
      return el("li", { className: x.fresh ? "new" : x.over ? "over" : "" },
        el("div", {}, el("strong", { textContent: s.name }), el("small", { textContent: x.over ? x.next : `${s.on[0].toUpperCase() + s.on.slice(1)}. ${why}${x.fresh ? ", starts this day" : ""}` }), ...(x.next && !x.over ? [el("em", { textContent: x.next })] : [])),
        el("b", { textContent: x.price }));
    }));
  }
  days.forEach(d => $("days").append(el("button", { type: "button", onclick: () => { picked = d; day(); } }, label(d), el("small"))));

  function refresh() {
    const open = new Set([...document.querySelectorAll("#list details[open] summary b")].map(b => b.textContent));
    list();
    document.querySelectorAll("#list details").forEach(x => { x.open = open.has(x.querySelector("b").textContent); });
    day();
    $("past").hidden = today <= "2026-12-26";
    $("checked").textContent = `Sales last checked ${label(D.checked)}.` + (today > D.lastDay ? " This guide stopped on Jan 7." : "");
  }
  refresh();
  // Roll over at midnight, or when someone comes back to an open tab
  const tick = () => { const n = denver(); if (n !== today) { today = n; refresh(); } };
  setInterval(tick, 60000); document.addEventListener("visibilitychange", tick);
})();

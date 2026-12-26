(() => {
  const D = window.SITE, H = window.HOURS, $ = id => document.getElementById(id);
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  // "9:00 AM" -> minutes after midnight, or null if the time is mistyped
  const mins = t => { const m = /^\s*(\d{1,2})(?::(\d\d))?\s*([ap])\.?m\.?\s*$/i.exec(t); return m ? (m[1] % 12 + (/p/i.test(m[3]) ? 12 : 0)) * 60 + +(m[2] || 0) : null; };
  const say = n => `${Math.floor(n / 60) % 12 || 12}${n % 60 ? ":" + String(n % 60).padStart(2, "0") : ""} ${n < 720 ? "a.m." : "p.m."}`;
  const time = t => { const n = mins(t); return n === null ? t : n === 0 ? "12 a.m. (midnight)" : n === 720 ? "12 p.m. (noon)" : say(n); };
  const denver = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Denver" }).format(new Date());
  let today = denver();
  const clamp = d => d < D.firstDay ? D.firstDay : d > D.lastDay ? D.lastDay : d;
  const label = d => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  const long = d => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
  let picked = null, area = "all"; // picked null follows today's date
  const chosen = () => picked || clamp(today);

  // Hours. hours.js holds eight entries per address; these are the days they start.
  const slots = ["2026-12-26", "2026-12-27", "2026-12-28", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04"];
  const hoursOn = (name, address, d) => H[name + "|" + address]?.[slots.findLastIndex(k => k <= d)] || "Not posted yet";
  const opens = h => /24/.test(h) ? -1 : h.includes("-") ? mins(h.split("-")[0]) ?? 9000 : h === "Closed" ? 9999 : 9000;
  const show24 = h => /24/.test(h) ? "Open 24 hours" : h.includes("-") ? h.split("-").map(time).join(" to ") : h;
  const groupName = t => t === -1 ? "All day" : t === 9999 ? "Closed" : t === 9000 ? "Call first" : say(t);
  // Stores grouped by their earliest opening on a day. 24-hour branches don't set the group.
  function groupsFor(d, where) {
    const g = {};
    D.stores.forEach(s => {
      const br = s.branches.filter(b => where === "all" || b[0] === where).map(b => ({ address: b[1], city: b[2], h: hoursOn(s.name, b[1], d) }));
      if (!br.length) return;
      const o = br.map(b => opens(b.h)), timed = o.filter(x => x >= 0 && x < 9000).sort((x, y) => x - y);
      const key = timed[0] ?? (o.includes(9000) ? 9000 : o.includes(-1) ? -1 : 9999);
      const more = [timed.at(-1) > timed[0] && "Some open later", o.includes(9999) && key !== 9999 && "Some closed"].filter(Boolean).join(". ");
      (g[key] ??= []).push([s, br, more]);
    });
    return g;
  }
  // What a store's sale should be on a given day, and what comes next
  function deal(s, d) {
    const dates = Object.keys(s.steps).sort(), at = dates.filter(k => k <= d).pop(), next = dates.find(k => k > d);
    const over = !!s.ends && d > s.ends;
    return { over, price: over || !at ? "No sale listed" : s.steps[at], fresh: !over && at === d && d !== D.firstDay,
      next: over ? "Sale ended " + label(s.ends) : next ? `Next: ${s.steps[next]} on ${label(next)}` : s.ends ? (s.ends === d ? "Last day" : "Ends " + label(s.ends)) : s.basis === "posted" ? "No end date given" : "" };
  }

  // Smallest discount first. A range or an "up to" sorts by its highest number; no number goes last.
  const size = (s, d) => {
    const x = deal(s, d), n = (x.price.match(/\d+/g) || []).map(Number);
    return x.over ? [999, 0] : n.length ? [Math.max(...n), /up to/i.test(x.price) ? 0 : Math.min(...n)] : [998, 0];
  };
  const bySale = d => (a, b) => { const p = size(a, d), q = size(b, d); return p[0] - q[0] || p[1] - q[1] || a.name.localeCompare(b.name); };

  // Hero: the main opening hours for today
  const art = [["rowboat", "50% 72%"], ["storm", "50% 60%"], ["lane", "50% 62%"], ["farm", "50% 55%"]];
  const lead = ["Doors at ", "Then ", "More at ", "Also at "];
  let S = [], cur = 0, timer, paused = matchMedia("(prefers-reduced-motion:reduce)").matches;
  function hero() {
    const g = groupsFor(clamp(today), "all"), all = Object.keys(g).map(Number).filter(t => t >= 0 && t < 9000).sort((a, b) => a - b);
    const keep = [all[0], ...all.slice(1).sort((a, b) => g[b].length - g[a].length).slice(0, 3)].sort((a, b) => a - b);
    $("slides").innerHTML = keep.map((t, i) => {
      const n = g[t].map(x => x[0].name.replace("The Home", "Home")), names = n.length > 4 ? `${n.slice(0, 3).join(", ")} and ${n.length - 3} more` : n.length > 1 ? `${n.slice(0, -1).join(", ")} and ${n.at(-1)}` : n[0];
      return `<div class="slide"><img src="assets/${art[i][0]}.jpg" alt="" style="object-position:${art[i][1]}"><h2>${lead[i]}${say(t)}</h2><p>${names}</p><svg class="stroke" aria-hidden="true"><use href="#stroke"/></svg><a href="#h${t}">See the ${say(t)} stores <svg aria-hidden="true"><use href="#arrow"/></svg></a></div>`;
    }).join("");
    S = [...document.querySelectorAll(".slide")];
    $("hours").replaceChildren(...keep.map((t, i) => el("button", { type: "button", textContent: say(t), onclick: () => { show(i); setPaused(true); } })));
    $("herodate").textContent = long(clamp(today));
    show(Math.min(cur, S.length - 1));
  }
  function show(i) { cur = i; S.forEach((s, k) => s.classList.toggle("on", k === i)); [...$("hours").children].forEach((b, k) => b.setAttribute("aria-current", k === i)); }
  function setPaused(p) { paused = p; clearInterval(timer); if (!p) timer = setInterval(() => show((cur + 1) % S.length), 6500); $("pause").setAttribute("aria-pressed", p); $("pause").setAttribute("aria-label", p ? "Play slideshow" : "Pause slideshow"); document.querySelector(".lbl").textContent = p ? "Play" : "Pause"; }
  $("pause").onclick = () => setPaused(!paused);
  // A slide link shows today and the whole county, so its hour is always in the list.
  $("slides").onclick = e => { if (e.target.closest("a")) { area = "all"; picked = null; draw(); } };
  const bar = document.querySelector(".top"), onScroll = () => bar.classList.toggle("on", scrollY > innerHeight * .7);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Marquee
  const pic = n => `<img src="assets/${n}.jpg" alt="">`;
  [[".a", `Half off to start${pic("lane")}Half off to start${pic("rowboat")}`], [".b", `Ninety by January${pic("farm")}Ninety by January${pic("storm")}`]]
    .forEach(([c, h]) => document.querySelectorAll(`.row${c}>div`).forEach(d => d.innerHTML = h));

  // Stores
  Object.entries(D.areas).forEach(([k, v]) => $("areas").append(el("button", { type: "button", textContent: v, onclick: () => { area = k; list(); } })));
  const saleText = s => { const x = deal(s, chosen()); return x.over ? x.next : `${x.price}, ${s.on}`; };
  function list() {
    [...$("areas").children].forEach((b, i) => b.setAttribute("aria-pressed", Object.keys(D.areas)[i] === area));
    const d = chosen(), groups = groupsFor(d, area);
    $("storeday").textContent = (d === today ? "Today, " : "") + long(d);
    const note = d === "2026-12-31" ? "New Year’s Eve: many stores close early." : d === "2027-01-01" ? "New Year’s Day: hours are short and many aren’t posted yet. Call before you go." : d > "2027-01-01" ? "These are each store’s usual hours. Check before a long drive." : "";
    $("daynote").textContent = note; $("daynote").hidden = !note;
    const open = new Set([...document.querySelectorAll("#list details[open] summary b")].map(b => b.textContent));
    $("list").replaceChildren(...Object.keys(groups).map(Number).sort((x, y) => x - y).map(t => {
      const h = el("h3"), m = groupName(t).match(/^(\S+) ([ap]\.m\.)$/);
      m ? h.append(m[1], el("small", { textContent: m[2] })) : h.append(groupName(t));
      return el("section", { className: "hour", id: "h" + t }, h, el("div", {}, ...groups[t].sort((a, b) => bySale(d)(a[0], b[0])).map(([s, br, more]) =>
        el("details", { open: open.has(s.name) }, el("summary", {}, el("b", { textContent: s.name }), el("span", { textContent: [saleText(s), more].filter(Boolean).join(". ") }), el("i", { textContent: br.length + (br.length > 1 ? " stores" : " store") })),
          el("ul", { className: "br" }, ...br.map(b => el("li", {},
            el("div", {}, el("a", { href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${s.name} ${b.address} ${D.region ? b.city + " " + D.region : "Salt Lake County UT"}`), target: "_blank", rel: "noopener", textContent: b.address }), el("em", { textContent: ", " + b.city })),
            el("span", { textContent: show24(b.h) }))))))));
    }));
    document.querySelectorAll("[data-mall]").forEach(m => { m.textContent = `${label(d)}: ${show24(hoursOn(...m.dataset.mall.split("|"), d))}`; });
  }

  // Prices by day
  const days = [];
  for (let t = Date.parse(D.firstDay); t <= Date.parse(D.lastDay); t += 864e5) days.push(new Date(t).toISOString().slice(0, 10));
  function day() {
    const d = chosen();
    document.querySelectorAll(".days").forEach(w => [...w.children].forEach((b, i) => { b.setAttribute("aria-pressed", days[i] === d); b.querySelector("small").textContent = days[i] === today ? "Today" : ""; }));
    $("dayhead").textContent = (d === today ? "Today, " : "") + long(d);
    $("drops").replaceChildren(...[...D.stores].sort(bySale(d)).map(s => {
      const x = deal(s, d), why = s.basis === "posted" ? "Posted by the store" : "Expected";
      return el("li", { className: x.fresh ? "new" : x.over ? "over" : "" },
        el("div", {}, el("strong", { textContent: s.name }), el("small", { textContent: x.over ? x.next : `${s.on[0].toUpperCase() + s.on.slice(1)}. ${why}${x.fresh ? ", starts this day" : ""}` }), ...(x.next && !x.over ? [el("em", { textContent: x.next })] : [])),
        el("b", { textContent: x.price }));
    }));
  }
  // The store list and the price list share one chosen day.
  document.querySelectorAll(".days").forEach(w => days.forEach(d => w.append(el("button", { type: "button", onclick: () => { picked = d; draw(); } }, label(d), el("small")))));
  // Peak: how each sale grows through the guide, and the first day it reaches its highest discount
  const beats = (a, b) => a[0] - b[0] || a[1] - b[1];
  const inks = ["#dba372", "#cd8850", "#b96c35", "#9c5122", "#7a3813", "#4d1f08"]; // 40% or less up to 90%
  function peakOf(s) {
    const runs = [];
    days.forEach((d, i) => {
      const x = deal(s, d); if (x.over || x.price === "No sale listed") return;
      const z = size(s, d), last = runs.at(-1);
      if (last && last.price === x.price && last.at + last.n === i) { last.n++; return; }
      let ink = z[0] >= 998 ? -1 : Math.max(0, Math.min(5, Math.floor((z[0] - 40) / 10)));
      const rank = z[0] >= 998 ? [0, 0] : z;
      if (last && beats(rank, last.rank) > 0) ink = Math.min(5, Math.max(ink, last.ink + 1)); // every increase is darker
      runs.push({ at: i, n: 1, price: x.price, rank, ink });
    });
    if (!runs.length) return null;
    const top = runs.reduce((m, r) => beats(r.rank, m.rank) > 0 ? r : m), end = runs.at(-1);
    const from = days[runs[0].at], to = days[end.at + end.n - 1], peakTo = days[top.at + top.n - 1];
    const open = d => d === D.lastDay && s.ends !== D.lastDay;
    return { s, runs, top, from, to, peakTo, peakDay: days[top.at], known: top.rank[0] > 0, saleOpen: open(to), peakOpen: open(peakTo) };
  }
  function peak() {
    const rows = D.stores.map(peakOf).filter(Boolean).sort((a, b) => b.known - a.known || beats(a.top.rank, b.top.rank) || a.s.name.localeCompare(b.s.name));
    $("peakdays").replaceChildren(...days.map(d => el("span", { className: d === today ? "now" : "", textContent: +d.slice(8) })));
    $("peakscale").replaceChildren(...inks.map((c, i) => { const n = el("span", { textContent: `${40 + i * 10}%` }); n.style.background = c; n.style.color = i < 3 ? "#1e1b14" : "#eae5d2"; return n; }));
    $("peaklist").replaceChildren(...rows.map(p => {
      const { s, top } = p, gone = today > p.to, chart = el("div", { className: "chart", ariaHidden: "true" });
      p.runs.forEach(r => {
        const seg = el("i", { className: r.ink < 0 ? "plain" : "" }), t = (r.price.match(/[\d–-]+%/) || [""])[0];
        if (r.n >= (t.length > 3 ? 3 : 2)) seg.textContent = t;
        seg.style.gridColumn = `${r.at + 1} / span ${r.n}`;
        if (r.ink >= 0) { seg.style.background = inks[r.ink]; seg.style.color = r.ink < 3 ? "#1e1b14" : "#eae5d2"; }
        chart.append(seg);
      });
      if (p.known) {
        const tag = el("span", { className: "tag", textContent: "Peak day" }), dot = el("u");
        const late = top.at > 9;
        tag.style.gridColumn = late ? `1 / ${top.at + 1}` : `${top.at + 2} / -1`; if (late) tag.style.justifySelf = "end";
        dot.style.gridColumn = top.at + 1; chart.append(tag, dot);
      }
      const lasts = `${top.n} day${top.n > 1 ? "s" : ""}${p.peakOpen ? " or more" : ""}`;
      const state = gone ? "Sale is over" : !p.known ? "" : today === p.peakDay ? "Peak day is today" : today > p.peakTo ? "Peak is over" : today > p.peakDay ? "At its peak now" : "";
      return el("li", { className: gone ? "gone" : "" },
        el("div", { className: "who" }, el("strong", { textContent: s.name }), el("small", { textContent: s.on[0].toUpperCase() + s.on.slice(1) + (s.basis === "posted" ? ". Posted by the store" : ". Expected") })),
        el("b", { textContent: top.price }),
        el("div", { className: "when" }, el("span", { textContent: p.known ? "Peak day: " + label(p.peakDay) : "No percentage given" }),
          el("small", { textContent: p.known ? `Peak lasts ${lasts}` : "" }), el("small", { textContent: `On sale ${label(p.from)} to ${label(p.to)}${p.saleOpen ? " or later" : ""}` }), ...(state ? [el("em", { textContent: state })] : [])), chart);
    }));
  }
  function draw() { list(); day(); }

  function refresh() {
    hero(); draw(); peak();
    $("checked").textContent = `Sales last checked ${label(D.checked)}.` + (today > D.lastDay ? " This guide stopped on Jan 7." : "");
  }
  refresh(); setPaused(paused);
  // Roll over at midnight, or when someone comes back to an open tab
  const tick = () => { const n = denver(); if (n !== today) { today = n; refresh(); } };
  setInterval(tick, 60000); document.addEventListener("visibilitychange", tick);
})();

/* ===== Store page design: KARINDERYA (food stores, ordering first) =====
   Based on RJ's "CarinderiaExpress" design, rebuilt in our own code.
   store.html loads this file for a store whose page.template is "karinderya"
   (or whose category uses it). Everything shown comes from the owner's dashboard;
   anything left empty is hidden. Colors come only from the palettes table.
   Views: the store page, #checkout, and #thank-you.
   ONE ENGINE, MANY LOOKS: another design can reuse the header, order list, checkout and footer by
   calling KabungtoTemplates.karinderya({ ...ctx, look: { cls, words, nav, main(api), ready(root, api) } }).
   template-panaderya.js (bakeries) does this, so online orders only need to be connected here.
   CHECKOUT IS A PLACEHOLDER: nothing is saved or sent yet. When online orders are ready,
   connect them in the "Checkout" part below (button #kd-place). */
(function () {
  const T = window.KabungtoTemplates = window.KabungtoTemplates || {};
  const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const DAY_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const ORDER = [1, 2, 3, 4, 5, 6, 0];
  const svg = (d, w = 18) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const I = {
    bag: w => svg("M6 8h12l1 12H5zM9 10V7a3 3 0 0 1 6 0v3", w), call: w => svg("M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z", w),
    clock: w => svg("M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2", w), pin: w => svg("M12 21s-7-6.3-7-11.5a7 7 0 0 1 14 0C19 14.7 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", w),
    bike: w => svg("M6 19a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18 19a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM6 15.5l4-6h5l3 6M10 9.5l3 6M15 9.5L14 6h2.5", w),
    wallet: w => svg("M4 7h15a1 1 0 0 1 1 1v11H5a1 1 0 0 1-1-1zM4 7l11-3v3M20 12h-4a1.5 1.5 0 0 0 0 3h4", w), plate: w => svg("M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z", w),
    arrow: w => svg("M4 12h15M13 6l6 6-6 6", w), back: w => svg("M15 6l-6 6 6 6", w), menu: w => svg("M4 7h16M4 12h16M4 17h16", w), check: w => svg("M5 12.5l4.5 4.5L19 7.5", w),
    trash: w => svg("M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13", w), copy: w => svg("M8 8h12v12H8zM16 8V4H4v12h4", w), sms: w => svg("M4 4h16v12H8l-4 4z", w), mail: w => svg("M4 6h16v12H4zM4 7l8 6 8-6", w),
    heart: w => svg("M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.200 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z", w), flask: w => svg("M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400a2 2 0 0 0 1.800-3l-5-9V3M7.500 15h9", w), video: w => svg("M4 7h11v10H4zM15 11l5-3v8l-5-3", w), card: w => svg("M3 6h18v12H3zM3 10h18M7 15h4", w), cal: w => svg("M4 6h16v14H4zM4 10h16M8 3v5M16 3v5", w), alert: w => svg("M12 4l9 16H3zM12 10v4M12 17v.010", w), x: w => svg("M6 6l12 12M18 6L6 18", w),
    tool: w => svg("M15 6.5a4.5 4.5 0 0 0-5.8 5.6L4 17.300a1.900 1.900 0 0 0 2.700 2.700l5.200-5.200A4.500 4.500 0 0 0 17.500 9l-2.700 2.700-2.500-.5-.5-2.500z", w), home: w => svg("M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-6h4v6", w), shield: w => svg("M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4", w), tag: w => svg("M4 4h8l8 8-8 8-8-8zM8.500 8.500h.01", w),
    msg: (w = 18) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.5 5.5 3.8 7.2V22l3.5-1.9c.9.3 1.8.4 2.7.4 5.5 0 10-4.1 10-9.2S17.5 2 12 2zm1 12.4l-2.6-2.7-4.9 2.7 5.4-5.7 2.6 2.7 4.9-2.7-5.4 5.7z" fill="currentColor"/></svg>`
  };

  function isLight(hex) {
    const n = parseInt(String(hex || "").replace("#", ""), 16);
    if (isNaN(n)) return false;
    const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] > 0.45;
  }
  const toMin = t => { const [a, b] = t.split(":").map(Number); return a * 60 + b; };
  // Days with the same hours together: "Mon – Sat  6:00 AM – 8:00 PM"
  function hourRows(hours) {
    const rows = [];
    ORDER.forEach(d => {
      const h = hours.find(r => r.day === d), t = !h || h.is_closed || !h.opens ? "Closed" : `${K.fmtTime(h.opens)} – ${K.fmtTime(h.closes)}`;
      const last = rows[rows.length - 1];
      if (last && last.t === t) last.days.push(d); else rows.push({ t, days: [d] });
    });
    return rows.map(r => ({ ...r, name: r.days.length === 7 ? "Every day" : r.days.length === 1 ? DAY_LONG[r.days[0]] : `${DAY[r.days[0]]} – ${DAY[r.days[r.days.length - 1]]}` }));
  }
  function openFact(hours, tempClosed) {
    if (tempClosed) return { open: false, t: "Closed today" };
    const now = new Date(), day = now.getDay(), mins = now.getHours() * 60 + now.getMinutes(), h = hours.find(r => r.day === day);
    if (h && !h.is_closed && h.opens && h.closes) {
      if (mins >= toMin(h.opens) && mins < toMin(h.closes)) return { open: true, t: `Open now until ${K.fmtTime(h.closes)}` };
      if (mins < toMin(h.opens)) return { open: false, t: `Closed now, opens ${K.fmtTime(h.opens)}` };
    }
    for (let i = 1; i <= 7; i++) {
      const d = (day + i) % 7, n = hours.find(r => r.day === d);
      if (n && !n.is_closed && n.opens) return { open: false, t: `Closed now, opens ${i === 1 ? "tomorrow" : DAY_LONG[d]} ${K.fmtTime(n.opens)}` };
    }
    return { open: false, t: "Closed now" };
  }

  T.karinderya = function (ctx) {
    const { s, town, cat, hours, groups, items, photos, view } = ctx;
    const esc = K.esc, P = s.page || {}, show = s.show_sections || {}, name = s.name || "";
    const L = ctx.look || {}, W = Object.assign({ browse: "Order now", empty: "Nothing here yet. Add a dish from the menu and it shows up right here.", emptyBig: "Pick a dish from the menu and it will be waiting here.",
      checkout: "Almost on the table", notes: "Notes for the kitchen (optional)", notesHint: "Extra rice, less spicy, no onions",
      box: "Your order", view: "View order", back: "Back to the menu", foot: "Order now", visit: "Visit and order", noPrice: "Ask for a price", go: "Ask for a price", goEmpty: "Describe the problem", sendTo: "the shop", nameLabel: "Your name" }, L.words), ask = !!L.ask;
    const ph = k => photos.filter(p => p.kind === k), url = p => K.photoUrl(p.path);
    const cover = ph("cover")[0], logo = ph("logo")[0];
    const gallery = show.gallery === false ? [] : ph("gallery"), boards = show.menu_boards === false ? [] : ph("menu_board");
    const place = s.barangay && s.barangay.toLowerCase().includes(town.name.toLowerCase()) ? s.barangay : [s.barangay, town.name].filter(Boolean).join(", ");
    const fullAddr = [s.address, place, town.province].filter(Boolean).join(", ");
    const msgUrl = s.messenger_url, tel = s.phone ? K.telHref(s.phone) : null, mapUrl = K.mapHref(fullAddr);
    const site = (K.siteName && K.siteName()) || "ProudPlaza";
    const sv = Array.isArray(P.services) ? P.services : [], delivers = sv.includes("delivery");
    const fact = openFact(hours, s.temp_closed), rows = hourRows(hours), today = new Date().getDay();
    const peso = v => K.peso(v).replace(/&#8369;/g, "₱");
    const initial = t => esc((String(t).match(/[A-Za-z0-9Ññ]/) || ["•"])[0].toUpperCase());
    const soldOut = i => i.stock === "out" || i.is_available === false;
    // Items that must be ordered ahead: items.extra.lead_days (1 = order a day before). extra.writing = a message can be written on it (cakes)
    const leadOf = i => Math.max(0, Math.min(60, Math.floor(Number((i.extra || {}).lead_days)) || 0)), aheadText = n => `Order ${n} ${n === 1 ? "day" : "days"} ahead`;
    const byId = new Map(items.map(i => [String(i.id), i]));
    const about = show.about !== false && s.about;
    const links = [P.facebook && [P.facebook, "Facebook"], P.instagram && [P.instagram, "Instagram"], P.tiktok && [P.tiktok, "TikTok"]].filter(Boolean);

    // ----- Menu, in the dashboard's order. Sold-out dishes go last in their group. -----
    const tidy = l => l.slice().sort((a, b) => soldOut(a) - soldOut(b) || (a.sort || 0) - (b.sort || 0));
    const secs = groups.map(g => ({ name: g.name, list: tidy(items.filter(i => i.group_id === g.id)) })).filter(x => x.list.length);
    const loose = items.filter(i => !groups.some(g => g.id === i.group_id));
    if (loose.length) secs.push({ name: secs.length ? "Others" : "", list: tidy(loose) });
    const available = items.filter(i => !soldOut(i)).length;
    const withPhoto = secs.flatMap(x => x.list).filter(i => i.photo_path);
    view.items = withPhoto.map(i => ({ src: K.photoUrl(i.photo_path), alt: i.name, cap: `<b>${esc(i.name)}</b>${i.price != null ? " &middot; " + K.peso(i.price) : ""}${soldOut(i) ? " &middot; Sold out" : ""}` }));
    view.boards = boards.map(p => ({ src: url(p), alt: "Menu board", cap: "Menu board" }));
    view.gallery = gallery.map(p => ({ src: url(p), alt: name, cap: esc(name) }));

    // ----- Tray (kept on this device, one per store) -----
    const KEY = "proudplaza_tray_" + s.id;
    let tray = {};
    try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === "object") tray = o; } catch (e) {}
    Object.keys(tray).forEach(id => { const i = byId.get(id), q = Math.floor(Number(tray[id])); if (!i || soldOut(i) || (i.price == null && !ask) || !(q > 0)) delete tray[id]; else tray[id] = ask ? 1 : Math.min(99, q); });
    const lines = () => items.filter(i => tray[i.id]).map(i => ({ i, q: tray[i.id], t: Number(i.price) * tray[i.id] }));
    const total = () => lines().reduce((a, l) => a + l.t, 0), count = () => lines().reduce((a, l) => a + l.q, 0);

    const thumb = i => i.photo_path ? `<img src="${K.photoUrl(i.photo_path)}" alt="" loading="lazy">` : `<span class="kd-ph">${initial(i.name)}</span>`;
    const qty = i => `<div class="kd-qty"><button type="button" data-dec="${i.id}" aria-label="One less ${esc(i.name)}">&minus;</button><b>${tray[i.id]}</b><button type="button" data-inc="${i.id}" aria-label="One more ${esc(i.name)}">+</button></div>`;
    const cost = i => i.price == null ? W.noPrice : `${(i.extra || {}).from ? "from " : ""}${K.peso(i.price)}`;
    const pick = i => soldOut(i) ? `<span class="kd-sold">Not available</span>` : `<button class="kd-add ${tray[i.id] ? "on" : "line"}" type="button" data-${tray[i.id] ? "dec" : "inc"}="${i.id}" aria-pressed="${!!tray[i.id]}" aria-label="${esc(i.name)}: ${tray[i.id] ? "remove from" : "add to"} your request">${tray[i.id] ? I.check(16) + "Added" : "Add"}</button>`;
    const action = i => ask ? pick(i) : soldOut(i) ? `<span class="kd-sold">Sold out</span>`
      : i.price == null ? (msgUrl || tel ? `<a class="kd-add line" href="${esc(msgUrl || tel)}">Ask price</a>` : "")
      : tray[i.id] ? qty(i) : `<button class="kd-add" type="button" data-inc="${i.id}" aria-label="Add ${esc(i.name)}">Add</button>`;
    const tag = i => i.is_best ? '<span class="kd-tag">Best seller</span>' : i.is_new ? '<span class="kd-tag">New</span>' : i.stock === "low" ? '<span class="kd-tag">Few left</span>' : "";
    const dish = i => `<li class="kd-dish ${soldOut(i) ? "out" : ""}">
        ${i.photo_path ? `<button class="kd-pic" type="button" data-view="items" data-i="${withPhoto.indexOf(i)}" aria-label="View photo of ${esc(i.name)}">${thumb(i)}</button>` : `<div class="kd-pic">${thumb(i)}</div>`}
        <div class="kd-info"><div class="kd-nm"><h4>${esc(i.name)}</h4>${tag(i)}</div>${i.description ? `<p>${esc(i.description)}</p>` : ""}</div>
        <div class="kd-buy"><span class="kd-price">${i.price != null ? K.peso(i.price) + (i.unit ? `<small> ${esc(i.unit)}</small>` : "") : ""}</span><span data-act="${i.id}">${action(i)}</span></div></li>`;

    const trayRows = () => lines().map(l => `<li><span class="th">${thumb(l.i)}</span><div class="nm"><b>${esc(l.i.name)}</b>${qty(l.i)}</div><span class="tt">${K.peso(l.t)}</span></li>`).join("");
    const askRows = () => lines().map(l => `<li><span class="th">${thumb(l.i)}</span><div class="nm"><b>${esc(l.i.name)}</b><small>${cost(l.i)}</small></div><button type="button" class="rm" data-dec="${l.i.id}" aria-label="Remove ${esc(l.i.name)}">${I.trash(18)}</button></li>`).join("");
    const askHtml = () => `${lines().length ? `<ul class="kd-tray">${askRows()}</ul>` : `<div class="kd-none"><span>${(I[L.icon] || I.bag)(22)}</span><p>${esc(W.empty)}</p></div>`}
         <a class="kd-btn main wide" href="#checkout">${esc(lines().length ? W.go : W.goEmpty)}</a>`;
    const trayHtml = () => ask ? askHtml() : lines().length
      ? `<ul class="kd-tray">${trayRows()}</ul><div class="kd-sum"><span>Subtotal</span><b>${K.peso(total())}</b></div>
         <a class="kd-btn main wide" href="#checkout">Checkout &middot; ${K.peso(total())}</a>`
      : `<div class="kd-none"><span>${I.bag(22)}</span><p>${esc(W.empty)}</p></div>`;

    const how = [["Pick your ulam", "Tap Add on any dish and set how many you need."],
      delivers ? ["Choose pick-up or delivery", `Pick up at the store, or ask for delivery around ${town.name}.`] : ["Pick up at the store", `Find us in ${place || town.name}.`],
      ["Pay when you get it", "Pay the store when you receive your order. No account needed."]];
    const cards = [
      [I.clock(18), "Open hours", rows.map(r => `<span class="${r.days.includes(today) ? "today" : ""}">${esc(r.name)}, ${esc(r.t)}</span>`).join("") + (P.hours_note ? `<em>${esc(P.hours_note)}</em>` : "")],
      [I.pin(18), "Find us", `<span>${esc(fullAddr)}</span>${show.map !== false ? `<a href="${mapUrl}" target="_blank" rel="noopener">Get directions</a>` : ""}`],
      [I.wallet(18), "Payment", `<span>Pay the store on pick-up${delivers ? " or delivery" : ""}</span>`]];
    const facts = [sv.includes("dine_in") && [I.plate(15), "Dine-in"], sv.includes("take_out") && [I.bag(15), "Take-out"], delivers && [I.bike(15), "Delivery available"], [I.wallet(15), "Pay when you receive it"]].filter(Boolean);
    const nav = L.nav ? L.nav({ about, P }) : [["#menu", "Menu"], ["#how", "How to order"], about && ["#about", "About"]].filter(Boolean);
    const headline = P.headline || s.tagline || name, lead = P.headline ? s.tagline : "";

    const ways = L.ways ? L.ways({ P, place, town }) : [["Pick-up", place || town.name], delivers && ["Delivery", `Around ${town.name}`]].filter(Boolean);
    const panel = ask ? `<aside class="kd-panel" aria-label="${esc(W.box)}"><div class="hd"><h2>${esc(W.box)}</h2><small data-items></small></div><div data-tray></div><p class="kd-calm">${esc(W.calm)}</p></aside>`
      : `<aside class="kd-panel" aria-label="Your order"><div class="hd"><h2>Your order</h2><small data-items></small></div><div data-tray></div>
        <dl><div><dt>Pick-up</dt><dd>${esc(s.barangay || town.name)}</dd></div>${delivers ? `<div><dt>Delivery</dt><dd>Fee depends on your address</dd></div>` : ""}<div><dt>Payment</dt><dd>When you receive it</dd></div></dl></aside>`;
    const storeHtml = () => `    <section class="kd-hero ${cover ? "" : "nopic"}" id="top"><div class="kd-wrap">
      <div class="tx">
        <p class="kd-eye">${esc([cat && cat.name, place].filter(Boolean).join(" · "))}</p>
        <h1 class="${headline.length > 46 ? "long" : ""}">${esc(headline)}</h1>
        ${lead ? `<p class="lead">${esc(lead)}</p>` : ""}
        <div class="go"><a class="kd-ghost" href="#menu">Start your order ${I.arrow(19)}</a><a class="lk" href="#how">How ordering works</a></div>
        <ul>${facts.map(f => `<li>${f[0]}${esc(f[1])}</li>`).join("")}</ul>
      </div>
      ${cover ? `<figure><img src="${url(cover)}" alt="${esc(name)}" fetchpriority="high">${P.since ? `<figcaption>Since ${esc(P.since)}</figcaption>` : ""}</figure>` : ""}
    </div></section>

    <div class="kd-wrap kd-main">
      <section id="menu">
        <div class="kd-mh"><div><h2>Today&rsquo;s menu</h2><p>${items.length ? `${available} of ${items.length} ${items.length === 1 ? "dish" : "dishes"} available` : "The menu is coming soon. Call or message us to ask what's cooking."}</p></div></div>
        ${secs.length > 1 ? `<div class="kd-chips">${secs.map((x, n) => `<a href="#g${n}">${esc(x.name)}</a>`).join("")}</div>` : ""}
        ${secs.map((x, n) => `<div class="kd-sec" id="g${n}">${x.name ? `<h3>${esc(x.name)}</h3>` : ""}<ul>${x.list.map(dish).join("")}</ul></div>`).join("")}
        ${boards.length ? `<div class="kd-sec"><h3>Menu board</h3><div class="kd-boards">${boards.map((p, n) => `<button type="button" data-view="boards" data-i="${n}" aria-label="View menu board"><img src="${url(p)}" alt="Menu board" loading="lazy"></button>`).join("")}</div></div>` : ""}
      </section>
      ${panel}
    </div>

    <section class="kd-how" id="how"><div class="kd-wrap"><h2>How ordering works</h2>
      <ol>${how.map((h, n) => `<li><i>${n + 1}</i><div><b>${esc(h[0])}</b><p>${esc(h[1])}</p></div></li>`).join("")}</ol>
      <div class="kd-cards">${cards.map(c => `<div>${c[0]}<div><small>${c[1]}</small>${c[2]}</div></div>`).join("")}</div>
      ${tel ? `<p class="q">Questions before ordering? Call <a href="${tel}">${esc(s.phone)}</a></p>` : ""}
    </div></section>

    ${about || gallery.length ? `<section class="kd-about" id="about"><div class="kd-wrap">
      ${about ? `<div class="tx"><h2>About ${esc(name)}</h2>${String(s.about).split(/\n\s*\n/).map(t => `<p>${esc(t.trim())}</p>`).join("")}</div>` : ""}
      ${gallery.length ? `<div class="kd-gal">${gallery.map((p, n) => `<button type="button" data-view="gallery" data-i="${n}" aria-label="View photo"><img src="${url(p)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
    </div></section>` : ""}`;
    // What a look (e.g. template-panaderya.js) can use to draw its own store page
    const api = { s, P, town, cat, items, secs, gallery, boards, cover, logo, about, name, headline, lead, place, fullAddr, mapUrl, tel, msgUrl, delivers, facts, fact, rows, hours, today, show, I, esc, url,
      thumb, action, cost, tag, soldOut, available, leadOf, aheadText, panel };
    const bands = ctx.palette && Array.isArray(ctx.palette.bands) && ctx.palette.bands.length === 3 ? ctx.palette.bands : null;
    const html = `<div class="kd ${L.cls || ""}" id="kd">
  <div class="kd-strip"><div class="kd-wrap">
    <a href="index.html#/search?town=${encodeURIComponent(town.slug)}" class="bk">${I.back(14)}Back to Stores</a>
    <span class="st ${fact.open ? "on" : ""}"><i></i>${esc(fact.t)}</span>
    ${tel ? `<a class="ph" href="${tel}">${I.call(13)}${esc(s.phone)}</a>` : ""}
  </div></div>
  <header class="kd-head"><div class="kd-wrap">
    <a class="kd-brand" href="#top">${logo ? `<img src="${url(logo)}" alt="">` : ""}<b>${esc(name)}</b></a>
    <nav>${nav.map(n => `<a href="${n[0]}">${n[1]}</a>`).join("")}</nav>
    <button class="kd-cart" type="button" id="kd-open" aria-label="Open: ${esc(W.box)}">${(I[L.icon] || I.bag)(20)}<em data-count hidden></em><span data-total></span></button>
    <a class="kd-now" href="${ask ? "#checkout" : "#menu"}">${esc(W.browse)}</a>
  </div></header>

  <main data-v="store">
${L.main ? L.main(api) : storeHtml()}
  </main>

  <main data-v="checkout" class="kd-wrap kd-co" hidden>
    <a class="kd-bk" href="#menu">${I.back(16)}${esc(W.back)}</a>
    <div data-empty class="kd-blank"><span>${I.bag(26)}</span><h1>Your order is empty</h1><p>${esc(W.emptyBig)}</p><a class="kd-btn main" href="#menu">See the menu</a></div>
    <div data-full><h1>${esc(W.checkout)}</h1>
      <form class="kd-form" id="kd-form" autocomplete="on"><div class="fl">
        ${L.form ? L.form(api) : `${ask ? `<h2>What needs fixing?</h2><label>Brand and model<input id="kd-unit" maxlength="80" placeholder="${esc(W.unitHint)}"></label><label>${esc(W.notes)}<textarea id="kd-notes" rows="4" maxlength="400" placeholder="${esc(W.notesHint)}"></textarea></label>` : ""}
        <h2>${ask ? "How will the shop see it?" : "How do you want to get it?"}</h2>
        <div class="kd-pick ${ways.length < 2 ? "one" : ways.length > 2 ? "three" : ""}">${ways.map((w, n) => `<label><input type="radio" name="way" value="${esc(w[0])}" ${n ? "" : "checked"}><span><b>${esc(w[0])}</b><small>${esc(w[1])}</small></span></label>`).join("")}</div>`}
        <h2>Your details</h2>
        <div class="two"><label>${esc(W.nameLabel)}<input id="kd-name" name="name" maxlength="60" autocomplete="name" placeholder="Juan Dela Cruz"></label>
          <label>Mobile number<input id="kd-phone" name="tel" type="tel" maxlength="20" autocomplete="tel" placeholder="09XX XXX XXXX"></label></div>
        <div id="kd-addr" hidden><label>${ask ? "Your address" : "Delivery address"}<input id="kd-address" maxlength="160" autocomplete="street-address" placeholder="House number, street, barangay"></label>
          <label>Landmark<input id="kd-mark" maxlength="120" placeholder="Near the church, blue gate"></label></div>
        <div id="kd-when" hidden><h2>When do you need it?</h2><p class="kd-hint" id="kd-whenwhy"></p>
          <div class="two"><label>Date<input id="kd-date" type="date"></label><label>Time<select id="kd-time"></select></label></div><p class="kd-warn" id="kd-closed" role="status" hidden></p></div>
        <label id="kd-writebox" hidden>Message on the cake (optional)<input id="kd-write" maxlength="60" placeholder="Happy birthday, Ana!"></label>
        ${ask ? "" : `<label>${esc(W.notes)}<textarea id="kd-notes" rows="3" maxlength="300" placeholder="${esc(W.notesHint)}"></textarea></label>`}
      </div>
      <aside class="kd-panel"><div class="hd"><h2>${esc(W.box)}</h2><small data-items></small></div><ul class="kd-tray" data-lines></ul>
        ${ask ? `<p class="kd-calm">${esc(W.calm)}</p>` : `<div class="kd-sum"><span>Subtotal</span><b data-total></b></div>`}<p class="fee" id="kd-fee" hidden>${ask ? "Ask the shop if there is a fee for this." : "The delivery fee is not included yet."}</p>
        <button class="kd-btn off wide" type="button" id="kd-place" disabled>${ask ? "Online requests coming soon" : "Online ordering coming soon"}</button>
        <p class="note">${ask ? (msgUrl || tel ? `For now, send it straight to ${esc(W.sendTo)}:` : `For now, please visit ${esc(W.sendTo)}.`) : msgUrl || tel ? "For now, send your order straight to the store:" : "For now, please order at the store."}</p>
        <div class="send">${msgUrl ? `<button class="kd-btn main" type="button" data-send="msg">${I.msg(17)}Messenger</button>` : ""}
          ${tel ? `<a class="kd-btn ${msgUrl ? "line" : "main"}" href="${tel}">${I.call(16)}Call</a><button class="kd-btn line" type="button" data-send="sms">${I.sms(16)}Text</button>` : ""}
          <button class="kd-btn line" type="button" data-send="copy">${I.copy(16)}Copy</button></div>
      </aside></form></div>
  </main>

  <main data-v="thank-you" class="kd-wrap kd-co" hidden><div class="kd-thanks">
    <div class="pv">Design preview only. No order was sent.</div><span class="ok">${I.check(32)}</span><h1>Salamat! Your order is in.</h1>
    <p>Order <b>#SAMPLE</b> &middot; for pick-up</p><div class="wt">${I.clock(18)}<span>The store will contact you to confirm your order.</span></div><a class="kd-btn line" href="#menu">Back to the menu</a></div></main>

${bands ? `  <footer class="kd-foot">
    <div class="b1"><div class="kd-wrap"><div><h2>${esc(name)}</h2><p>${esc(P.closing || s.tagline || "")}</p><a class="kd-btn main" href="${ask ? "#checkout" : "#menu"}">${esc(W.foot)}</a></div></div></div>
    <div class="b2"><div class="kd-wrap cols"><div><small>${esc(W.visit)}</small><span>${I.clock(16)}${esc(fact.t)}</span>${tel ? `<a href="${tel}">${I.call(16)}${esc(s.phone)}</a>` : ""}<a href="${mapUrl}" target="_blank" rel="noopener">${I.pin(16)}${esc(fullAddr)}</a></div>
    ${links.length || msgUrl || P.email ? `<div><small>Follow along</small>${msgUrl ? `<a href="${esc(msgUrl)}" target="_blank" rel="noopener">${I.msg(16)}Messenger</a>` : ""}${links.map(l => `<a href="${esc(l[0])}" target="_blank" rel="noopener">${I.arrow(16)}${l[1]}</a>`).join("")}${P.email ? `<a href="mailto:${esc(P.email)}">${I.mail(16)}${esc(P.email)}</a>` : ""}</div>` : ""}</div></div>
    <div class="b3"><div class="kd-wrap"><div class="end"><span>&copy; ${new Date().getFullYear()} ${esc(name)}</span><span>Page by <a href="index.html">${esc(site)}</a> &middot; <a href="terms.html">Terms &amp; Privacy</a></span></div></div></div></footer>` : `  <footer class="kd-foot"><div class="kd-wrap"><div class="cols">
    <div><h2>${esc(name)}</h2><p>${esc(P.closing || s.tagline || "")}</p><a class="kd-btn main" href="${ask ? "#checkout" : "#menu"}">${esc(W.foot)}</a></div>
    <div><small>${esc(W.visit)}</small><span>${I.clock(16)}${esc(fact.t)}</span>${tel ? `<a href="${tel}">${I.call(16)}${esc(s.phone)}</a>` : ""}<a href="${mapUrl}" target="_blank" rel="noopener">${I.pin(16)}${esc(fullAddr)}</a></div>
    ${links.length || msgUrl || P.email ? `<div><small>Follow along</small>${msgUrl ? `<a href="${esc(msgUrl)}" target="_blank" rel="noopener">${I.msg(16)}Messenger</a>` : ""}${links.map(l => `<a href="${esc(l[0])}" target="_blank" rel="noopener">${I.arrow(16)}${l[1]}</a>`).join("")}${P.email ? `<a href="mailto:${esc(P.email)}">${I.mail(16)}${esc(P.email)}</a>` : ""}</div>` : ""}
  </div><div class="end"><span>&copy; ${new Date().getFullYear()} ${esc(name)}</span><span>Page by <a href="index.html">${esc(site)}</a> &middot; <a href="terms.html">Terms &amp; Privacy</a></span></div></div></footer>`}

  <div class="kd-bar" id="kd-bar"><button class="kd-btn main wide" type="button">${(I[L.icon] || I.bag)(19)}<span>${esc(W.view)}</span><b ${ask ? "data-items" : "data-total"}></b></button></div>
  <div class="kd-dim" id="kd-dim"><div class="kd-sheet" role="dialog" aria-modal="true" aria-label="${esc(W.box)}"><div class="hd"><h2>${esc(W.box)}</h2><button type="button" id="kd-x" aria-label="Close">&times;</button></div><div data-tray></div></div></div>
  <div class="kd-toast" id="kd-toast" role="status"></div>
</div>`;

    document.querySelectorAll("body > *").forEach(el => { if (el.tagName === "SCRIPT" || el.id === "lb" || el.id === "loading") return; el.remove(); });
    document.body.insertAdjacentHTML("afterbegin", html);
    document.body.classList.add("kd-body");
    const root = document.getElementById("kd"), $ = id => document.getElementById(id), all = q => root.querySelectorAll(q);
    const pal = ctx.palette || { main: s.theme_color || "#C9161D" };
    root.style.setProperty("--kd-main", pal.main);
    root.style.setProperty("--kd-soft", pal.soft || `color-mix(in srgb, ${pal.main} 5%, #FAF8F4)`);
    root.style.setProperty("--kd-tint", pal.accent || `color-mix(in srgb, ${pal.main} 18%, #FFFFFF)`);
    if (bands) { root.classList.add("kd-tri"); bands.forEach((c, n) => root.style.setProperty(`--kd-b${n + 1}`, c)); }   // palettes with 3 bands: white header, the 3 colors in the footer
    if (isLight(pal.main)) root.style.setProperty("--kd-on", "#1A1A1A");

    // Date and time show only when something in the order must be ordered ahead; the times follow the store's hours
    const ymd = d => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
    const asDate = v => { const [y, m, d] = v.split("-").map(Number); return new Date(y, m - 1, d); };
    function ahead() {
      const ls = lines(), days = ls.reduce((m, l) => Math.max(m, leadOf(l.i)), 0), box = $("kd-when"), inp = $("kd-date");
      box.hidden = !days; $("kd-writebox").hidden = !ls.some(l => (l.i.extra || {}).writing); if (!days) return;
      $("kd-whenwhy").textContent = `${ls.filter(l => leadOf(l.i) === days).map(l => l.i.name).join(", ")}: ${aheadText(days).toLowerCase()}.`;
      const first = new Date(); first.setDate(first.getDate() + days); inp.min = ymd(first); if (!inp.value || inp.value < inp.min) inp.value = inp.min; times();
    }
    function times() {
      const v = $("kd-date").value, sel = $("kd-time"), old = sel.value, h = v && hours.find(r => r.day === asDate(v).getDay()), open = h && !h.is_closed && h.opens && h.closes, out = [];
      if (open) for (let m = Math.ceil(toMin(h.opens) / 60) * 60; m < toMin(h.closes); m += 60) out.push(K.fmtTime(`${String(m / 60).padStart(2, "0")}:00`));
      sel.innerHTML = (out.length ? '<option value="">Choose a time</option>' : "") + out.map(t => `<option ${t === old ? "selected" : ""}>${t}</option>`).join(""); sel.disabled = !out.length;
      $("kd-closed").hidden = !v || !!out.length; $("kd-closed").textContent = v && !out.length ? `The store is closed on ${DAY_LONG[asDate(v).getDay()]}. Please choose another day.` : "";
    }
    function refresh() {
      const n = count(), t = K.peso(total());
      all("[data-act]").forEach(el => { const i = byId.get(el.dataset.act); if (i) el.innerHTML = action(i); });
      all("[data-tray]").forEach(el => el.innerHTML = trayHtml());
      all("[data-lines]").forEach(el => el.innerHTML = ask ? askRows() : trayRows());
      all("[data-total]").forEach(el => el.innerHTML = n && !ask ? t : "");
      all("[data-items]").forEach(el => el.textContent = n ? `${n} ${ask ? (n === 1 ? "service" : "services") : n === 1 ? "item" : "items"}` : "");
      all("[data-count]").forEach(el => { el.hidden = !n; el.textContent = n; });
      root.querySelector("[data-empty]").hidden = ask || !!n; root.querySelector("[data-full]").hidden = !ask && !n;
      root.classList.toggle("has", n > 0); ahead();
      try { localStorage.setItem(KEY, JSON.stringify(tray)); } catch (e) {}
    }
    root.addEventListener("click", e => {
      const b = e.target.closest("[data-inc],[data-dec]"); if (!b) return;
      const up = "inc" in b.dataset, id = up ? b.dataset.inc : b.dataset.dec, box = b.closest("[data-act],[data-tray],[data-lines]");
      tray[id] = Math.min(99, (tray[id] || 0) + (up ? 1 : -1)); if (tray[id] <= 0) delete tray[id];
      refresh();
      const again = box && (box.querySelector(`[data-${up ? "inc" : "dec"}="${id}"]`) || box.querySelector(`[data-inc="${id}"]`)); if (again) again.focus({ preventScroll: true });   // keep the keyboard's place
    });

    // ----- The order sheet (phones and the cart button) -----
    const dim = $("kd-dim"); let from = null;
    const sheet = on => { if (on) from = document.activeElement; dim.classList.toggle("show", on); document.body.style.overflow = on ? "hidden" : ""; if (on) $("kd-x").focus(); else if (from) { from.focus({ preventScroll: true }); from = null; } };
    $("kd-open").onclick = () => sheet(true); $("kd-bar").firstElementChild.onclick = () => sheet(true); $("kd-x").onclick = () => sheet(false);
    dim.addEventListener("click", e => { if (e.target === dim) sheet(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && dim.classList.contains("show")) sheet(false); });

    // ----- Views: store page, #checkout, #thank-you -----
    let shown = "";
    function route() {
      const h = location.hash.slice(1), v = h === "checkout" || h === "thank-you" ? h : "store";
      if (dim.classList.contains("show")) sheet(false);
      all("[data-v]").forEach(m => m.hidden = m.dataset.v !== v);
      root.classList.toggle("co", v !== "store");
      if (v !== "store") scrollTo(0, 0);
      else if (shown !== v || h) { const t = h && $(h); if (t && root.contains(t)) t.scrollIntoView(); else if (shown) scrollTo(0, 0); }
      shown = v;
    }
    addEventListener("hashchange", route);
    root.addEventListener("click", e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute("href") === location.hash) { e.preventDefault(); route(); } });   // tapping the same link again

    // ----- Checkout (placeholder until online orders are connected) -----
    $("kd-form").addEventListener("submit", e => e.preventDefault());
    const way = () => root.querySelector('[name="way"]:checked').value;
    all('[name="way"]').forEach(r => r.onchange = () => { const d = way() !== ways[0][0]; $("kd-addr").hidden = !d; $("kd-fee").hidden = !d; });
    $("kd-date").addEventListener("change", () => { const i = $("kd-date"); if (!i.value || i.value < i.min) i.value = i.min; times(); });
    const when = () => !$("kd-when").hidden && $("kd-date").value && `Needed on: ${asDate($("kd-date").value).toLocaleDateString("en-PH", { weekday: "short", month: "short", day: "numeric", year: "numeric" })}${$("kd-time").value ? ", " + $("kd-time").value : ""}`;
    const val = id => $(id).value.trim() || null;
    const orderText = () => L.text ? L.text({ name, site, lines: lines(), val }) : ask ? [`Hi ${name}! I'd like to ask for a price (from your ${site} page):`, "", ...lines().map(l => `• ${l.i.name}`), lines().length && "",
      val("kd-unit") && "Unit: " + val("kd-unit"), val("kd-notes") && "Problem: " + val("kd-notes"), way(), way() !== ways[0][0] && val("kd-address") && "Address: " + val("kd-address"), way() !== ways[0][0] && val("kd-mark") && "Landmark: " + val("kd-mark"),
      val("kd-name") && "Name: " + val("kd-name"), val("kd-phone") && "Mobile: " + val("kd-phone"), "", "How much will it cost? Salamat!"].filter(x => x !== false && x != null && x !== 0).join("\n") : [`Hi ${name}! I'd like to order (from your ${site} page):`, "", ...lines().map(l => `• ${l.q} × ${l.i.name}: ${peso(l.t)}`), "", `Subtotal: ${peso(total())}`, way(), when(),
      !$("kd-writebox").hidden && val("kd-write") && "Message on the cake: " + val("kd-write"),
      val("kd-name") && "Name: " + val("kd-name"), val("kd-phone") && "Mobile: " + val("kd-phone"),
      way() === "Delivery" && val("kd-address") && "Address: " + val("kd-address"), way() === "Delivery" && val("kd-mark") && "Landmark: " + val("kd-mark"),
      val("kd-notes") && "Notes: " + val("kd-notes"), "", "Is everything available? Salamat!"].filter(x => x !== false && x != null).join("\n");
    let tt; const toast = t => { $("kd-toast").textContent = t; $("kd-toast").classList.add("show"); clearTimeout(tt); tt = setTimeout(() => $("kd-toast").classList.remove("show"), 3000); };
    async function copy(t) {
      try { await navigator.clipboard.writeText(t); return true; }
      catch (e) { const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); const ok = document.execCommand("copy"); a.remove(); return ok; }
    }
    all("[data-send]").forEach(b => b.onclick = async () => {
      const text = orderText(), h = b.dataset.send;
      if (h === "sms") { location.href = `sms:${String(s.phone).replace(/[^\d+]/g, "")}?&body=${encodeURIComponent(text)}`; return; }
      if (h === "copy") { toast(await copy(text) ? `${ask ? "Request" : "Order"} copied. Paste it in your message to the store.` : "Couldn't copy. Please call the store."); return; }
      const direct = /^https?:\/\/(www\.)?m\.me\//i.test(msgUrl);
      window.open(direct ? msgUrl + (msgUrl.includes("?") ? "&" : "?") + "text=" + encodeURIComponent(text) : msgUrl, "_blank", "noopener");
      if (await copy(text) && !direct) toast(`${ask ? "Request" : "Order"} copied. Paste it in Messenger.`);
    });

    if (L.ready) L.ready(root, { ...api, tray: () => tray, add: (id, n) => { tray[id] = Math.min(99, (tray[id] || 0) + n); refresh(); }, toast: t => toast(t) });
    refresh(); route();
  };
})();

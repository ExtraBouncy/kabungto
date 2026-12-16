/* ===== Store page design: KARINDERYA (food stores, ordering first) =====
   Based on RJ's "CarinderiaExpress" design, rebuilt in our own code.
   store.html loads this file for a store whose page.template is "karinderya"
   (or whose category uses it). Everything shown comes from the owner's dashboard;
   anything left empty is hidden. Colors come only from the palettes table.
   Views: the store page, #checkout, and #thank-you.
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
    Object.keys(tray).forEach(id => { const i = byId.get(id), q = Math.floor(Number(tray[id])); if (!i || soldOut(i) || i.price == null || !(q > 0)) delete tray[id]; else tray[id] = Math.min(99, q); });
    const lines = () => items.filter(i => tray[i.id]).map(i => ({ i, q: tray[i.id], t: Number(i.price) * tray[i.id] }));
    const total = () => lines().reduce((a, l) => a + l.t, 0), count = () => lines().reduce((a, l) => a + l.q, 0);

    const thumb = i => i.photo_path ? `<img src="${K.photoUrl(i.photo_path)}" alt="" loading="lazy">` : `<span class="kd-ph">${initial(i.name)}</span>`;
    const qty = i => `<div class="kd-qty"><button type="button" data-dec="${i.id}" aria-label="One less ${esc(i.name)}">&minus;</button><b>${tray[i.id]}</b><button type="button" data-inc="${i.id}" aria-label="One more ${esc(i.name)}">+</button></div>`;
    const action = i => soldOut(i) ? `<span class="kd-sold">Sold out</span>`
      : i.price == null ? (msgUrl || tel ? `<a class="kd-add line" href="${esc(msgUrl || tel)}">Ask price</a>` : "")
      : tray[i.id] ? qty(i) : `<button class="kd-add" type="button" data-inc="${i.id}" aria-label="Add ${esc(i.name)}">Add</button>`;
    const tag = i => i.is_best ? '<span class="kd-tag">Best seller</span>' : i.is_new ? '<span class="kd-tag">New</span>' : i.stock === "low" ? '<span class="kd-tag">Few left</span>' : "";
    const dish = i => `<li class="kd-dish ${soldOut(i) ? "out" : ""}">
        ${i.photo_path ? `<button class="kd-pic" type="button" data-view="items" data-i="${withPhoto.indexOf(i)}" aria-label="View photo of ${esc(i.name)}">${thumb(i)}</button>` : `<div class="kd-pic">${thumb(i)}</div>`}
        <div class="kd-info"><div class="kd-nm"><h4>${esc(i.name)}</h4>${tag(i)}</div>${i.description ? `<p>${esc(i.description)}</p>` : ""}</div>
        <div class="kd-buy"><span class="kd-price">${i.price != null ? K.peso(i.price) + (i.unit ? `<small> ${esc(i.unit)}</small>` : "") : ""}</span><span data-act="${i.id}">${action(i)}</span></div></li>`;

    const trayRows = () => lines().map(l => `<li><span class="th">${thumb(l.i)}</span><div class="nm"><b>${esc(l.i.name)}</b>${qty(l.i)}</div><span class="tt">${K.peso(l.t)}</span></li>`).join("");
    const trayHtml = () => lines().length
      ? `<ul class="kd-tray">${trayRows()}</ul><div class="kd-sum"><span>Subtotal</span><b>${K.peso(total())}</b></div>
         <a class="kd-btn main wide" href="#checkout">Checkout &middot; ${K.peso(total())}</a>`
      : `<div class="kd-none"><span>${I.bag(22)}</span><p>Nothing here yet. Add a dish from the menu and it shows up right here.</p></div>`;

    const how = [["Pick your ulam", "Tap Add on any dish and set how many you need."],
      delivers ? ["Choose pick-up or delivery", `Pick up at the store, or ask for delivery around ${town.name}.`] : ["Pick up at the store", `Find us in ${place || town.name}.`],
      ["Pay when you get it", "Pay the store when you receive your order. No account needed."]];
    const cards = [
      [I.clock(18), "Open hours", rows.map(r => `<span class="${r.days.includes(today) ? "today" : ""}">${esc(r.name)}, ${esc(r.t)}</span>`).join("") + (P.hours_note ? `<em>${esc(P.hours_note)}</em>` : "")],
      [I.pin(18), "Find us", `<span>${esc(fullAddr)}</span>${show.map !== false ? `<a href="${mapUrl}" target="_blank" rel="noopener">Get directions</a>` : ""}`],
      [I.wallet(18), "Payment", `<span>Pay the store on pick-up${delivers ? " or delivery" : ""}</span>`]];
    const facts = [sv.includes("dine_in") && [I.plate(15), "Dine-in"], sv.includes("take_out") && [I.bag(15), "Take-out"], delivers && [I.bike(15), "Delivery available"], [I.wallet(15), "Pay when you receive it"]].filter(Boolean);
    const nav = [["#menu", "Menu"], ["#how", "How to order"], about && ["#about", "About"]].filter(Boolean);
    const headline = P.headline || s.tagline || name, lead = P.headline ? s.tagline : "";

    const html = `<div class="kd" id="kd">
  <div class="kd-strip"><div class="kd-wrap">
    <a href="index.html#/search?town=${encodeURIComponent(town.slug)}" class="bk">${I.back(14)}Back to Stores</a>
    <span class="st ${fact.open ? "on" : ""}"><i></i>${esc(fact.t)}</span>
    ${tel ? `<a class="ph" href="${tel}">${I.call(13)}${esc(s.phone)}</a>` : ""}
  </div></div>
  <header class="kd-head"><div class="kd-wrap">
    <a class="kd-brand" href="#top">${logo ? `<img src="${url(logo)}" alt="">` : ""}<b>${esc(name)}</b></a>
    <nav>${nav.map(n => `<a href="${n[0]}">${n[1]}</a>`).join("")}</nav>
    <button class="kd-cart" type="button" id="kd-open" aria-label="Open your order">${I.bag(20)}<em data-count hidden></em><span data-total></span></button>
    <a class="kd-now" href="#menu">Order now</a>
  </div></header>

  <main data-v="store">
    <section class="kd-hero ${cover ? "" : "nopic"}" id="top"><div class="kd-wrap">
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
      <aside class="kd-panel" aria-label="Your order"><div class="hd"><h2>Your order</h2><small data-items></small></div><div data-tray></div>
        <dl><div><dt>Pick-up</dt><dd>${esc(s.barangay || town.name)}</dd></div>${delivers ? `<div><dt>Delivery</dt><dd>Fee depends on your address</dd></div>` : ""}<div><dt>Payment</dt><dd>When you receive it</dd></div></dl></aside>
    </div>

    <section class="kd-how" id="how"><div class="kd-wrap"><h2>How ordering works</h2>
      <ol>${how.map((h, n) => `<li><i>${n + 1}</i><div><b>${esc(h[0])}</b><p>${esc(h[1])}</p></div></li>`).join("")}</ol>
      <div class="kd-cards">${cards.map(c => `<div>${c[0]}<div><small>${c[1]}</small>${c[2]}</div></div>`).join("")}</div>
      ${tel ? `<p class="q">Questions before ordering? Call <a href="${tel}">${esc(s.phone)}</a></p>` : ""}
    </div></section>

    ${about || gallery.length ? `<section class="kd-about" id="about"><div class="kd-wrap">
      ${about ? `<div class="tx"><h2>About ${esc(name)}</h2>${String(s.about).split(/\n\s*\n/).map(t => `<p>${esc(t.trim())}</p>`).join("")}</div>` : ""}
      ${gallery.length ? `<div class="kd-gal">${gallery.map((p, n) => `<button type="button" data-view="gallery" data-i="${n}" aria-label="View photo"><img src="${url(p)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
    </div></section>` : ""}
  </main>

  <main data-v="checkout" class="kd-wrap kd-co" hidden>
    <a class="kd-bk" href="#menu">${I.back(16)}Back to the menu</a>
    <div data-empty class="kd-blank"><span>${I.bag(26)}</span><h1>Your order is empty</h1><p>Pick a dish from the menu and it will be waiting here.</p><a class="kd-btn main" href="#menu">See the menu</a></div>
    <div data-full><h1>Almost on the table</h1>
      <form class="kd-form" id="kd-form" autocomplete="on"><div class="fl">
        <h2>How do you want to get it?</h2>
        <div class="kd-pick ${delivers ? "" : "one"}"><label><input type="radio" name="way" value="Pick-up" checked><span><b>Pick-up</b><small>${esc(place || town.name)}</small></span></label>
          ${delivers ? `<label><input type="radio" name="way" value="Delivery"><span><b>Delivery</b><small>Around ${esc(town.name)}</small></span></label>` : ""}</div>
        <h2>Your details</h2>
        <div class="two"><label>Your name<input id="kd-name" name="name" maxlength="60" autocomplete="name" placeholder="Juan Dela Cruz"></label>
          <label>Mobile number<input id="kd-phone" name="tel" type="tel" maxlength="20" autocomplete="tel" placeholder="09XX XXX XXXX"></label></div>
        <div id="kd-addr" hidden><label>Delivery address<input id="kd-address" maxlength="160" autocomplete="street-address" placeholder="House number, street, barangay"></label>
          <label>Landmark<input id="kd-mark" maxlength="120" placeholder="Near the church, blue gate"></label></div>
        <label>Notes for the kitchen (optional)<textarea id="kd-notes" rows="3" maxlength="300" placeholder="Extra rice, less spicy, no onions"></textarea></label>
      </div>
      <aside class="kd-panel"><div class="hd"><h2>Your order</h2><small data-items></small></div><ul class="kd-tray" data-lines></ul>
        <div class="kd-sum"><span>Subtotal</span><b data-total></b></div><p class="fee" id="kd-fee" hidden>The delivery fee is not included yet.</p>
        <button class="kd-btn off wide" type="button" id="kd-place" disabled>Online ordering coming soon</button>
        <p class="note">${msgUrl || tel ? "For now, send your order straight to the store:" : "For now, please order at the store."}</p>
        <div class="send">${msgUrl ? `<button class="kd-btn main" type="button" data-send="msg">${I.msg(17)}Messenger</button>` : ""}
          ${tel ? `<a class="kd-btn ${msgUrl ? "line" : "main"}" href="${tel}">${I.call(16)}Call</a><button class="kd-btn line" type="button" data-send="sms">${I.sms(16)}Text</button>` : ""}
          <button class="kd-btn line" type="button" data-send="copy">${I.copy(16)}Copy</button></div>
      </aside></form></div>
  </main>

  <main data-v="thank-you" class="kd-wrap kd-co" hidden><div class="kd-thanks">
    <div class="pv">Design preview only. No order was sent.</div><span class="ok">${I.check(32)}</span><h1>Salamat! Your order is in.</h1>
    <p>Order <b>#SAMPLE</b> &middot; for pick-up</p><div class="wt">${I.clock(18)}<span>The store will contact you to confirm your order.</span></div><a class="kd-btn line" href="#menu">Back to the menu</a></div></main>

  <footer class="kd-foot"><div class="kd-wrap"><div class="cols">
    <div><h2>${esc(name)}</h2><p>${esc(P.closing || s.tagline || "")}</p><a class="kd-btn main" href="#menu">Order now</a></div>
    <div><small>Visit and order</small><span>${I.clock(16)}${esc(fact.t)}</span>${tel ? `<a href="${tel}">${I.call(16)}${esc(s.phone)}</a>` : ""}<a href="${mapUrl}" target="_blank" rel="noopener">${I.pin(16)}${esc(fullAddr)}</a></div>
    ${links.length || msgUrl || P.email ? `<div><small>Follow along</small>${msgUrl ? `<a href="${esc(msgUrl)}" target="_blank" rel="noopener">${I.msg(16)}Messenger</a>` : ""}${links.map(l => `<a href="${esc(l[0])}" target="_blank" rel="noopener">${I.arrow(16)}${l[1]}</a>`).join("")}${P.email ? `<a href="mailto:${esc(P.email)}">${I.mail(16)}${esc(P.email)}</a>` : ""}</div>` : ""}
  </div><div class="end"><span>&copy; ${new Date().getFullYear()} ${esc(name)}</span><span>Page by <a href="index.html">${esc(site)}</a> &middot; <a href="terms.html">Terms &amp; Privacy</a></span></div></div></footer>

  <div class="kd-bar" id="kd-bar"><button class="kd-btn main wide" type="button">${I.bag(19)}<span>View order</span><b data-total></b></button></div>
  <div class="kd-dim" id="kd-dim"><div class="kd-sheet" role="dialog" aria-modal="true" aria-label="Your order"><div class="hd"><h2>Your order</h2><button type="button" id="kd-x" aria-label="Close">&times;</button></div><div data-tray></div></div></div>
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
    if (isLight(pal.main)) root.style.setProperty("--kd-on", "#1A1A1A");

    function refresh() {
      const n = count(), t = K.peso(total());
      all("[data-act]").forEach(el => { const i = byId.get(el.dataset.act); if (i) el.innerHTML = action(i); });
      all("[data-tray]").forEach(el => el.innerHTML = trayHtml());
      all("[data-lines]").forEach(el => el.innerHTML = trayRows());
      all("[data-total]").forEach(el => el.innerHTML = n ? t : "");
      all("[data-items]").forEach(el => el.textContent = n ? `${n} ${n === 1 ? "item" : "items"}` : "");
      all("[data-count]").forEach(el => { el.hidden = !n; el.textContent = n; });
      root.querySelector("[data-empty]").hidden = !!n; root.querySelector("[data-full]").hidden = !n;
      root.classList.toggle("has", n > 0);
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
    all('[name="way"]').forEach(r => r.onchange = () => { const d = way() === "Delivery"; $("kd-addr").hidden = !d; $("kd-fee").hidden = !d; });
    const val = id => $(id).value.trim() || null;
    const orderText = () => [`Hi ${name}! I'd like to order (from your ${site} page):`, "", ...lines().map(l => `• ${l.q} × ${l.i.name}: ${peso(l.t)}`), "", `Subtotal: ${peso(total())}`, way(),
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
      if (h === "copy") { toast(await copy(text) ? "Order copied. Paste it in your message to the store." : "Couldn't copy. Please call the store."); return; }
      const direct = /^https?:\/\/(www\.)?m\.me\//i.test(msgUrl);
      window.open(direct ? msgUrl + (msgUrl.includes("?") ? "&" : "?") + "text=" + encodeURIComponent(text) : msgUrl, "_blank", "noopener");
      if (await copy(text) && !direct) toast("Order copied. Paste it in Messenger.");
    });

    refresh(); route();
  };
})();

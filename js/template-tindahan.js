/* ===== Kabungto store page template: TINDAHAN (sari-sari stores, groceries) =====
   store.html loads this file only for stores whose category uses the "tindahan" template,
   then calls KabungtoTemplates.tindahan(ctx).
   v0.19.0 redesign: a simple "website inside the website" with Home, About, Products and Contact
   (bottom menu on phones and tablets, top menu on computers), a product grid with
   Add to cart, categories (the store's shelves) and search, and a cart the customer sends to the
   store by Messenger, text or copy.
   Item fields used: name, price, unit, photo_path, group_id (shelf), stock ("in" | "low" | "out"),
   is_new, is_best, description. Older items without "stock" use is_available. */
(function () {
  const T = window.KabungtoTemplates = window.KabungtoTemplates || {};
  const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const ORDER = [1, 2, 3, 4, 5, 6, 0];
  const svg = (d, w = 22) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const ICON = {
    home: svg("M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"),
    about: svg("M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 7.5v.5"),
    bag: svg("M6 8h12l-1 12H7zM9 8V6a3 3 0 0 1 6 0v2"),
    chat: svg("M5 5h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-4 3V6a1 1 0 0 1 1-1z"),
    cart: svg("M3 4h2l2.4 11h10.2L20 8H6.2M10 20a1 1 0 1 0 0-.01M17 20a1 1 0 1 0 0-.01"),
    search: svg("M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4", 20),
    call: svg("M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z", 19),
    msg: '<svg width="19" height="19" viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.5 5.5 3.8 7.2V22l3.5-1.9c.9.3 1.8.4 2.7.4 5.5 0 10-4.1 10-9.2S17.5 2 12 2zm1 12.4l-2.6-2.7-4.9 2.7 5.4-5.7 2.6 2.7 4.9-2.7-5.4 5.7z" fill="currentColor"/></svg>',
    pin: svg("M12 21s-7-6.3-7-11.5a7 7 0 0 1 14 0C19 14.7 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", 19),
    sms: svg("M4 4h16v12H8l-4 4z", 19),
    copy: svg("M8 8h12v12H8zM16 8V4H4v12h4", 19),
    clock: svg("M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2", 19),
    down: svg("M6 9l6 6 6-6", 20),
    back: svg("M15 6l-6 6 6 6", 20),
    fb: '<svg width="19" height="19" viewBox="0 0 24 24"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z" fill="currentColor"/></svg>',
    ig: svg("M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5v.01", 19),
    tt: '<svg width="19" height="19" viewBox="0 0 24 24"><path d="M16.6 3c.3 2 1.6 3.4 3.4 3.6v3a6.6 6.6 0 0 1-3.4-1.1v6.1A5.6 5.6 0 1 1 11 9v3.1a2.6 2.6 0 1 0 2.6 2.6V3z" fill="currentColor"/></svg>',
    mail: svg("M4 6h16v12H4zM4 7l8 6 8-6", 19)
  };
  const PAGES = [["home", "Home", ICON.home], ["about", "About", ICON.about], ["products", "Products", ICON.bag], ["contact", "Contact", ICON.chat]];

  function isLight(hex) {
    const n = parseInt(String(hex || "").replace("#", ""), 16);
    if (isNaN(n)) return false;
    const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] > 0.45;
  }
  const toMin = t => { const [a, b] = t.split(":").map(Number); return a * 60 + b; };
  function hourRows(hours) {
    const label = d => { const h = hours.find(r => r.day === d); return !h || h.is_closed || !h.opens ? "Closed" : `${K.fmtTime(h.opens)} – ${K.fmtTime(h.closes)}`; };
    const rows = [];
    ORDER.forEach(d => { const t = label(d), last = rows[rows.length - 1]; if (last && last.t === t) last.days.push(d); else rows.push({ t, days: [d] }); });
    return rows.map(r => ({ ...r, name: r.days.length === 1 ? DAY_NAMES[r.days[0]] : `${DAY_NAMES[r.days[0]]} – ${DAY_NAMES[r.days[r.days.length - 1]]}` }));
  }
  function openFact(hours, tempClosed) {
    if (tempClosed) return { cls: "closed", b: "Closed today", s: "Temporarily closed" };
    const now = new Date(), day = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
    const h = hours.find(r => r.day === day);
    if (h && !h.is_closed && h.opens && h.closes) {
      if (mins >= toMin(h.opens) && mins < toMin(h.closes)) return { cls: "open", b: "Open now", s: `until ${K.fmtTime(h.closes)}` };
      if (mins < toMin(h.opens)) return { cls: "closed", b: "Closed", s: `opens ${K.fmtTime(h.opens)}` };
    }
    for (let i = 1; i <= 7; i++) {
      const d = (day + i) % 7, n = hours.find(r => r.day === d);
      if (n && !n.is_closed && n.opens) return { cls: "closed", b: "Closed", s: `opens ${i === 1 ? "tomorrow" : DAY_NAMES[d]} ${K.fmtTime(n.opens)}` };
    }
    return { cls: "closed", b: "Closed", s: "" };
  }
  const stockOf = i => i.stock || (i.is_available === false ? "out" : "in");
  function initials(name) {
    const w = String(name).replace(/[^A-Za-z0-9ÑñÁÉÍÓÚáéíóú ]/g, " ").trim().split(/\s+/).filter(Boolean);
    return ((w[0] || "?")[0] + (w[1] ? w[1][0] : (w[0] || "")[1] || "")).toUpperCase();
  }
  function hash(s) { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h); }

  T.tindahan = function (ctx) {
    const { s, town, cat, hours, groups, items, photos } = ctx;
    const esc = K.esc, P = s.page || {}, show = s.show_sections || {};
    const ph = k => photos.filter(p => p.kind === k);
    const cover = ph("cover")[0], logo = ph("logo")[0];
    const url = p => K.photoUrl(p.path);
    const name = s.name || "";
    const place = s.barangay && s.barangay.toLowerCase().includes(town.name.toLowerCase()) ? s.barangay : [s.barangay, town.name].filter(Boolean).join(", ");
    const msgUrl = s.messenger_url, tel = s.phone ? K.telHref(s.phone) : null;
    const mapUrl = K.mapHref(s.address ? `${s.address}, ${town.name}, ${town.province}` : `${s.barangay || ""} ${town.name} ${town.province}`);
    const fact = openFact(hours, s.temp_closed);
    const site = (K.siteName && K.siteName()) || "Kabungto.ph";
    const services = Array.isArray(P.services) ? P.services : [];
    // Contact links the owner added in the dashboard (Facebook, Instagram, TikTok, email)
    const links = [
      P.facebook && { href: P.facebook, icon: ICON.fb, label: "Facebook" },
      P.instagram && { href: P.instagram, icon: ICON.ig, label: "Instagram" },
      P.tiktok && { href: P.tiktok, icon: ICON.tt, label: "TikTok" },
      P.email && { href: "mailto:" + P.email, icon: ICON.mail, label: P.email, mail: true }
    ].filter(Boolean);
    const ext = l => l.mail ? `href="${esc(l.href)}"` : `href="${esc(l.href)}" target="_blank" rel="noopener"`;
    const pt = v => K.peso(v).replace(/&#8369;/g, "₱");   // peso as plain text (for messages and counters)
    const per = u => String(u || "").replace(/^\/|^per\s+/i, "");   // "per pack" -> "pack" (shown as ₱15 /pack)

    // Categories (the store's shelves) in the dashboard's order; in stock first, out of stock last
    const rank = { in: 0, low: 1, out: 2 };
    const sortList = list => list.slice().sort((a, b) => rank[stockOf(a)] - rank[stockOf(b)] || (a.sort || 0) - (b.sort || 0));
    const cats = groups.filter(g => items.some(i => i.group_id === g.id)).map(g => ({ id: String(g.id), name: g.name, list: sortList(items.filter(i => i.group_id === g.id)) }));
    const loose = items.filter(i => !i.group_id || !groups.some(g => g.id === i.group_id));
    if (loose.length) cats.push({ id: "other", name: cats.length ? "Others" : "Products", list: sortList(loose) });
    const catOf = i => (i.group_id && groups.some(g => g.id === i.group_id)) ? String(i.group_id) : "other";
    const byId = new Map(items.map(i => [String(i.id), i]));
    const avail = items.filter(i => stockOf(i) !== "out").length;
    const fresh = items.filter(i => i.is_new && stockOf(i) !== "out");
    const best = items.filter(i => i.is_best && stockOf(i) !== "out");

    // ----- Cart (kept on this phone, per store) -----
    const CART_KEY = "kabungto_order_" + s.id;
    let cart = {};
    try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch (e) {}
    Object.keys(cart).forEach(id => { const it = byId.get(id); if (!it || stockOf(it) === "out" || it.price == null) delete cart[id]; });
    const saveCart = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} };
    const canOrder = !!(msgUrl || tel);

    const pic = i => {
      if (i.photo_path) return `<img src="${K.photoUrl(i.photo_path)}" alt="" loading="lazy">`;
      return `<span class="tile">${esc(initials(i.name))}</span>`;
    };
    const action = i => {
      const st = stockOf(i), q = cart[i.id] || 0;
      if (st === "out") return `<button class="tn-add" type="button" disabled>Out of stock</button>`;
      if (!canOrder || i.price == null) return `<a class="tn-add line" href="${msgUrl ? esc(msgUrl) : tel || "#contact"}" ${msgUrl ? 'target="_blank" rel="noopener"' : ""}>Ask the store</a>`;
      if (q) return `<div class="tn-qty"><button type="button" data-dec="${i.id}" aria-label="One less">&minus;</button><b>${q} in cart</b><button type="button" data-inc="${i.id}" aria-label="One more">+</button></div>`;
      return `<button class="tn-add" type="button" data-inc="${i.id}">Add to cart</button>`;
    };
    const badge = i => {
      const st = stockOf(i);
      if (st === "out") return '<span class="tn-badge out">Out of stock</span>';
      if (st === "low") return '<span class="tn-badge low">Few left</span>';
      if (i.is_best) return '<span class="tn-badge best">Best seller</span>';
      if (i.is_new) return '<span class="tn-badge new">New</span>';
      return "";
    };
    const card = i => `<article class="tn-card ${stockOf(i)}">
        <div class="pic">${pic(i)}${badge(i)}</div>
        <div class="bd"><h4 title="${esc(i.name)}">${esc(i.name)}</h4>
          <div class="pr">${i.price != null ? `${K.peso(i.price)}${i.unit ? `<small>/${esc(per(i.unit))}</small>` : ""}` : `<small>Ask for price</small>`}</div>
          <div class="tn-act" data-act="${i.id}">${action(i)}</div></div>
      </article>`;
    const navLinks = cls => PAGES.map(p => `<a class="${cls}" href="#${p[0]}" data-page="${p[0]}">${cls === "tn-tab" ? p[2] : ""}<span>${p[1]}</span></a>`).join("");
    const catOptions = `<option value="">All categories</option>${cats.map(c => `<option value="${c.id}">${esc(c.name)} (${c.list.length})</option>`).join("")}`;
    const finder = id => `<form class="tn-finder" data-finder="${id}" role="search">
        <label class="sel"><select data-cat aria-label="Category">${catOptions}</select>${ICON.down}</label>
        <label class="q">${ICON.search}<input type="search" data-q placeholder="Search products…" aria-label="Search products" autocomplete="off"></label>
      </form>`;
    const hoursBlock = () => `<div class="tn-hours">
        ${hourRows(hours).map(r => `<div class="tn-hrow ${r.days.includes(new Date().getDay()) ? "today" : ""} ${r.t === "Closed" ? "closed" : ""}"><span>${esc(r.name)}</span><b>${esc(r.t)}</b></div>`).join("")}
        ${P.hours_note ? `<p class="tn-note">${esc(P.hours_note)}</p>` : ""}
      </div>`;
    const contactBtns = big => `${msgUrl ? `<a class="tn-btn main ${big}" href="${esc(msgUrl)}" target="_blank" rel="noopener">${ICON.msg}Message on Messenger</a>` : ""}
        ${tel ? `<a class="tn-btn ${msgUrl ? "line" : "main"} ${big}" href="${tel}">${ICON.call}Call ${esc(s.phone)}</a>` : ""}
        ${show.map !== false ? `<a class="tn-btn line ${big}" href="${mapUrl}" target="_blank" rel="noopener">${ICON.pin}Get directions</a>` : ""}`;
    const pickStrip = (title, sub, list) => list.length ? `<section class="tn-sec"><div class="tn-shead"><div><h2 class="tn-h">${title}</h2>${sub ? `<small>${sub}</small>` : ""}</div><a class="tn-more" href="#products">See all</a></div>
        <div class="tn-grid">${list.slice(0, 8).map(card).join("")}</div></section>` : "";

    const html = `<div class="tn" id="tn">
  <header class="tn-top"><div class="tn-wrap">
    <a class="tn-back" href="index.html#/search?town=${encodeURIComponent(town.slug)}" aria-label="Back to Stores">${ICON.back}<span>Stores</span></a>
    <a class="tn-brand" href="#home" data-page="home">${logo ? `<img src="${url(logo)}" alt="">` : `<span class="mono">${esc(initials(name))}</span>`}<b>${esc(name)}</b></a>
    <nav class="tn-nav">${navLinks("tn-link")}</nav>
    <button class="tn-cartbtn" type="button" data-opencart aria-label="Open cart">${ICON.cart}<span>Cart</span><em class="tn-count" hidden>0</em></button>
  </div></header>

  <!-- HOME -->
  <main class="tn-page" data-pagebody="home">
    <section class="tn-hero ${cover ? "" : "plain"}">
      ${cover ? `<img class="bg" src="${url(cover)}" alt="">` : ""}
      <div class="tn-wrap in">
        <span class="tn-chip ${fact.cls}"><i></i>${esc(fact.b)}${fact.s ? ` · ${esc(fact.s)}` : ""}</span>
        <h1 class="tn-h">${esc(P.headline || name)}</h1>
        <p class="lead">${esc(s.tagline || [cat && cat.name, place].filter(Boolean).join(" · "))}</p>
        ${finder("home")}
      </div>
    </section>
    <div class="tn-wrap">
      <div class="tn-facts">
        <span>${ICON.bag}<b>${avail}</b> products available</span>
        ${services.includes("delivery") ? `<span>${svg("M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01", 19)}Delivery available</span>` : ""}
        ${place ? `<span>${ICON.pin}${esc(place)}</span>` : ""}
      </div>
      ${pickStrip("Best sellers", `What ${esc(town.name)} buys most`, best)}
      ${pickStrip("Bagong dating", "New arrivals", fresh)}
      ${cats.length > 1 ? `<section class="tn-sec"><div class="tn-shead"><div><h2 class="tn-h">Shop by category</h2></div></div>
        <div class="tn-cats">${cats.map(c => `<a href="#products" data-gocat="${c.id}"><b>${esc(c.name)}</b><small>${c.list.length} ${c.list.length === 1 ? "product" : "products"}</small></a>`).join("")}</div></section>` : ""}
      ${!best.length && !fresh.length ? pickStrip("Products", "", sortList(items)) : ""}
    </div>
  </main>

  <!-- PRODUCTS -->
  <main class="tn-page" data-pagebody="products" hidden>
    <section class="tn-band"><div class="tn-wrap">
      <h1 class="tn-h">Products</h1>
      <p class="lead">${items.length} products${cats.length > 1 ? ` in ${cats.length} categories` : ""}. Stock and prices are updated by the store.</p>
      ${finder("products")}
    </div></section>
    <div class="tn-wrap" id="tn-list"></div>
  </main>

  <!-- ABOUT -->
  <main class="tn-page" data-pagebody="about" hidden>
    <section class="tn-band"><div class="tn-wrap"><h1 class="tn-h">About ${esc(name)}</h1>${P.since ? `<p class="lead">Serving ${esc(town.name)} since ${esc(P.since)}</p>` : ""}</div></section>
    <div class="tn-wrap tn-two">
      <div class="tn-panel">
        ${cover ? `<img class="tn-aboutpic" src="${url(cover)}" alt="">` : ""}
        ${s.about && show.about !== false ? `<p class="tn-text">${esc(s.about)}</p>` : `<p class="tn-text">${esc(s.tagline || `A neighborhood store in ${place || town.name}.`)}</p>`}
        ${services.length ? `<div class="tn-tags">${services.map(x => `<span>${esc({ dinein: "Dine-in", takeout: "Take-out", delivery: "Delivery", pickup: "Pick-up" }[x] || x)}</span>`).join("")}</div>` : ""}
      </div>
      <div class="tn-panel"><h3 class="tn-h">${ICON.clock}Store hours</h3>${s.temp_closed ? `<div class="tn-alert">Closed today. Please check back soon.</div>` : ""}${hoursBlock()}
        <h3 class="tn-h" style="margin-top:20px">${ICON.pin}Address</h3><p class="tn-text">${s.address ? esc(s.address) + "<br>" : ""}${esc(place)}${place ? ", " : ""}${esc(town.province)}</p></div>
    </div>
  </main>

  <!-- CONTACT -->
  <main class="tn-page" data-pagebody="contact" hidden>
    <section class="tn-band"><div class="tn-wrap"><h1 class="tn-h">Contact</h1><p class="lead">Message or call ${esc(name)} to ask about products, prices and orders.</p></div></section>
    <div class="tn-wrap tn-two">
      <div class="tn-panel tn-contact">${contactBtns("big")}
        ${links.length ? `<div class="tn-links">${links.map(l => `<a ${ext(l)}>${l.icon}<span>${esc(l.label)}</span></a>`).join("")}</div>` : ""}
        <p class="tn-note">You can also add products to your cart and send the list to the store.</p></div>
      <div class="tn-panel"><h3 class="tn-h">${ICON.pin}Visit us</h3><p class="tn-text">${s.address ? esc(s.address) + "<br>" : ""}${esc(place)}${place ? ", " : ""}${esc(town.province)}</p>
        <h3 class="tn-h" style="margin-top:18px">${ICON.clock}Hours</h3>${hoursBlock()}</div>
    </div>
  </main>

  <footer class="tn-foot">
    <div class="tn-wrap tn-fgrid">
      <div class="tn-fabout">
        ${cat ? `<span class="tn-kick"><i></i>${esc(cat.name)} &middot; ${esc(town.name)}</span>` : ""}
        <h2 class="tn-h">${esc(P.closing || s.tagline || name)}</h2>
        ${s.about && show.about !== false ? `<p>${esc(s.about)}</p>` : ""}
        <div class="tn-social">
          ${msgUrl ? `<a href="${esc(msgUrl)}" target="_blank" rel="noopener" aria-label="Messenger">${ICON.msg}</a>` : ""}
          ${tel ? `<a href="${tel}" aria-label="Call">${ICON.call}</a>` : ""}
          ${links.map(l => `<a ${ext(l)} aria-label="${esc(l.mail ? "Email" : l.label)}">${l.icon}</a>`).join("")}
          ${show.map !== false ? `<a href="${mapUrl}" target="_blank" rel="noopener" aria-label="Directions">${ICON.pin}</a>` : ""}
        </div>
      </div>
      <div class="tn-fcol"><h3>Explore</h3>${PAGES.map(p => `<a href="#${p[0]}" data-page="${p[0]}">${p[1]}</a>`).join("")}</div>
      <div class="tn-fcol"><h3>Get in touch</h3>
        ${tel ? `<a class="ic" href="${tel}">${ICON.call}<span>${esc(s.phone)}</span></a>` : ""}
        ${msgUrl ? `<a class="ic" href="${esc(msgUrl)}" target="_blank" rel="noopener">${ICON.msg}<span>Message on Messenger</span></a>` : ""}
        ${links.filter(l => l.mail).map(l => `<a class="ic" ${ext(l)}>${l.icon}<span>${esc(l.label)}</span></a>`).join("")}
        <a class="ic" href="${mapUrl}" target="_blank" rel="noopener">${ICON.pin}<span>${s.address ? esc(s.address) + ", " : ""}${esc(place)}${place ? ", " : ""}${esc(town.province)}</span></a>
        <span class="ic">${ICON.clock}<span>${esc(fact.b)}${fact.s ? " · " + esc(fact.s) : ""}</span></span>
      </div>
    </div>
    <div class="tn-fbrand"><div class="tn-wrap">
      <div class="box"><span class="tn-kick light">${esc([cat && cat.name, place].filter(Boolean).join(" · "))}</span>
        <a class="go" href="#home" data-page="home" aria-label="Back to top">${svg("M7 17L17 7M9 7h8v8", 20)}</a>
        <div class="word">${esc(name)}</div></div>
      <div class="copy">&copy; ${new Date().getFullYear()} ${esc(name)} &middot; Page by <a href="index.html">${esc(site)}</a> <span class="sep">|</span> <a href="terms.html">Terms &amp; Privacy</a></div>
    </div></div>
  </footer>

  <div class="tn-cartbar" id="tn-cartbar"><div class="sum"><b id="tn-csum"></b><small>in your cart</small></div><button class="tn-btn main" type="button" data-opencart>View cart</button></div>
  <nav class="tn-tabs">${navLinks("tn-tab")}</nav>

  <div class="tn-sheetbg" id="tn-sheet"><div class="tn-sheet" role="dialog" aria-label="Your cart">
    <div class="hd"><h3 class="tn-h">Your cart</h3><button type="button" id="tn-cclose" aria-label="Close">&times;</button></div>
    <div class="ls" id="tn-clist"></div>
    <div class="ft">
      <div class="tn-total"><span>Estimated total</span><b id="tn-ctotal"></b></div>
      <div class="tn-form">
        <label>Your name<input id="tn-cname" autocomplete="name" maxlength="60"></label>
        <label>How<select id="tn-chow"><option>Pick-up</option>${services.includes("delivery") ? "<option>Delivery</option>" : ""}</select></label>
      </div>
      <div class="acts">
        ${msgUrl ? `<button class="tn-btn main" type="button" data-send="msg">${ICON.msg}Messenger</button>` : ""}
        ${tel ? `<button class="tn-btn ${msgUrl ? "line" : "main"}" type="button" data-send="sms">${ICON.sms}Text (SMS)</button>` : ""}
        <button class="tn-btn line" type="button" data-send="copy">${ICON.copy}Copy</button>
      </div>
      <p class="tn-small">The store confirms your order and the final price. Prices may change.</p>
    </div>
  </div></div>
  <div class="tn-toast" id="tn-toast"></div>
</div>`;

    document.querySelectorAll("body > *").forEach(el => { if (el.tagName === "SCRIPT" || el.id === "lb" || el.id === "loading") return; el.remove(); });
    document.body.insertAdjacentHTML("afterbegin", html);
    document.body.classList.add("tn-body");
    const root = document.getElementById("tn"), $ = id => document.getElementById(id);
    // Color palette: 3 colors chosen by the owner (main for buttons and prices, soft page background, light accent).
    // Stores without a palette get soft colors made from their page color.
    const pal = ctx.palette || { main: s.theme_color || "#3F7D58" };
    root.style.setProperty("--tn-accent", pal.main);
    root.style.setProperty("--tn-soft", pal.soft || `color-mix(in srgb, ${pal.main} 7%, #FAFAF7)`);
    root.style.setProperty("--tn-tint", pal.accent || `color-mix(in srgb, ${pal.main} 22%, #FFFFFF)`);
    if (isLight(pal.main)) root.style.setProperty("--tn-on-accent", "#1F2421");

    // ----- Pages: #home, #about, #products, #contact -----
    let page = "home";
    function showPage(p, keepScroll) {
      if (!PAGES.some(x => x[0] === p)) p = "home";
      page = p;
      root.querySelectorAll("[data-pagebody]").forEach(m => m.hidden = m.dataset.pagebody !== p);
      root.querySelectorAll("[data-page]").forEach(a => a.classList.toggle("on", a.dataset.page === p));
      if (!keepScroll) scrollTo(0, 0);
      if (p === "products") renderList();
    }
    root.addEventListener("click", e => {
      const a = e.target.closest("[data-page]");
      if (a) { e.preventDefault(); history.replaceState(null, "", "#" + a.dataset.page); showPage(a.dataset.page); return; }
      const g = e.target.closest("[data-gocat]");
      if (g) { e.preventDefault(); setFilter(g.dataset.gocat, ""); history.replaceState(null, "", "#products"); showPage("products"); return; }
      const m = e.target.closest(".tn-more");
      if (m) { e.preventDefault(); setFilter("", ""); history.replaceState(null, "", "#products"); showPage("products"); }
    });
    addEventListener("hashchange", () => showPage(location.hash.slice(1)));

    // ----- Products: category + search (both finders stay in step) -----
    let catSel = "", q = "";
    function setFilter(c, text) {
      catSel = c; q = text;
      root.querySelectorAll("[data-cat]").forEach(x => x.value = c);
      root.querySelectorAll("[data-q]").forEach(x => { if (x !== document.activeElement) x.value = text; });
      if (page === "products") renderList();
    }
    function renderList() {
      const words = q.toLowerCase().split(/\s+/).filter(Boolean);
      const match = i => words.every(w => (i.name + " " + (i.unit || "") + " " + (i.description || "")).toLowerCase().includes(w));
      let out;
      if (words.length) {
        const found = sortList(items.filter(match).filter(i => !catSel || catOf(i) === catSel));
        out = `<section class="tn-sec"><div class="tn-shead"><div><h2 class="tn-h">Results</h2><small>${found.length} for "${esc(q)}"</small></div></div>
          ${found.length ? `<div class="tn-grid">${found.map(card).join("")}</div>` : `<div class="tn-empty">No product found for "${esc(q)}". Try another word, or message the store to ask.</div>`}</section>`;
      } else {
        out = cats.filter(c => !catSel || c.id === catSel).map(c => `<section class="tn-sec"><div class="tn-shead"><div><h2 class="tn-h">${esc(c.name)}</h2><small>${c.list.length} ${c.list.length === 1 ? "product" : "products"}</small></div></div>
          <div class="tn-grid">${c.list.map(card).join("")}</div></section>`).join("") || `<div class="tn-empty">Products are coming soon. Message the store to ask what's available.</div>`;
      }
      $("tn-list").innerHTML = out;
    }
    let timer;
    root.querySelectorAll("[data-finder]").forEach(f => {
      const home = f.dataset.finder === "home";
      f.addEventListener("submit", e => { e.preventDefault(); if (home) { history.replaceState(null, "", "#products"); showPage("products"); } });
      f.querySelector("[data-cat]").addEventListener("change", e => { setFilter(e.target.value, q); if (home) { history.replaceState(null, "", "#products"); showPage("products"); } });
      f.querySelector("[data-q]").addEventListener("input", e => {
        clearTimeout(timer); const v = e.target.value;
        timer = setTimeout(() => { setFilter(catSel, v.trim()); if (home && v.trim().length > 1) { history.replaceState(null, "", "#products"); showPage("products", false); const qi = root.querySelector('[data-finder="products"] [data-q]'); qi.value = v; qi.focus(); } }, home ? 450 : 150);
      });
    });

    // ----- Cart -----
    const lines = () => Object.keys(cart).map(id => ({ it: byId.get(id), q: cart[id] })).filter(x => x.it);
    const total = () => lines().reduce((t, x) => t + Number(x.it.price) * x.q, 0);
    function refreshCart() {
      root.querySelectorAll("[data-act]").forEach(el => { const it = byId.get(el.dataset.act); if (it) el.innerHTML = action(it); });
      const n = lines().reduce((t, x) => t + x.q, 0);
      $("tn-csum").textContent = `${n} ${n === 1 ? "item" : "items"} · ${pt(total())}`;
      $("tn-cartbar").classList.toggle("show", n > 0);
      root.classList.toggle("has-cart", n > 0);
      root.querySelectorAll(".tn-count").forEach(c => { c.hidden = !n; c.textContent = n; });
      if ($("tn-sheet").classList.contains("show")) renderSheet();
      saveCart();
    }
    function renderSheet() {
      const ls = lines();
      $("tn-clist").innerHTML = ls.length ? ls.map(x => `<div class="tn-li"><div class="th">${pic(x.it)}</div><div class="nm"><b>${esc(x.it.name)}</b><small>${K.peso(x.it.price)}${x.it.unit ? " / " + esc(per(x.it.unit)) : ""}</small></div>
        <div class="tn-qty sm"><button type="button" data-dec="${x.it.id}" aria-label="One less">&minus;</button><b>${x.q}</b><button type="button" data-inc="${x.it.id}" aria-label="One more">+</button></div>
        <span class="tot">${K.peso(Number(x.it.price) * x.q)}</span></div>`).join("") : `<div class="tn-empty">Your cart is empty. Tap <b>Add to cart</b> on a product.</div>`;
      $("tn-ctotal").textContent = pt(total());
      root.querySelectorAll("[data-send]").forEach(b => b.disabled = !ls.length);
    }
    function openSheet() { renderSheet(); $("tn-sheet").classList.add("show"); document.body.style.overflow = "hidden"; }
    function closeSheet() { $("tn-sheet").classList.remove("show"); document.body.style.overflow = ""; }
    root.addEventListener("click", e => {
      if (e.target.closest("[data-opencart]")) return openSheet();
      const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
      if (inc) { const id = inc.dataset.inc; cart[id] = Math.min(99, (cart[id] || 0) + 1); refreshCart(); }
      else if (dec) { const id = dec.dataset.dec; cart[id] = (cart[id] || 0) - 1; if (cart[id] <= 0) delete cart[id]; refreshCart(); }
    });
    $("tn-cclose").onclick = closeSheet;
    $("tn-sheet").addEventListener("click", e => { if (e.target.id === "tn-sheet") closeSheet(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });
    try { $("tn-cname").value = localStorage.getItem("kabungto_my_name") || ""; } catch (e) {}

    function orderText() {
      const who = $("tn-cname").value.trim();
      try { localStorage.setItem("kabungto_my_name", who); } catch (e) {}
      return [`Hi ${name}! I'd like to order (from your ${site} page):`, ""]
        .concat(lines().map(x => `• ${x.q} × ${x.it.name}${x.it.unit ? " (" + x.it.unit + ")" : ""} — ${pt(Number(x.it.price) * x.q)}`))
        .concat(["", `Estimated total: ${pt(total())}`, `${$("tn-chow").value}${who ? " · Name: " + who : ""}`, "", "Is everything available? Salamat!"]).join("\n");
    }
    let toastT;
    function toast(t) { const el = $("tn-toast"); el.textContent = t; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 2600); }
    async function copyText(t) {
      try { await navigator.clipboard.writeText(t); return true; }
      catch (e) { const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); const ok = document.execCommand("copy"); a.remove(); return ok; }
    }
    root.querySelectorAll("[data-send]").forEach(b => b.onclick = async () => {
      if (!lines().length) return;
      const text = orderText(), how = b.dataset.send;
      if (how === "copy") { if (await copyText(text)) toast("Order copied. Paste it in your message to the store."); return; }
      if (how === "sms") { location.href = `sms:${String(s.phone).replace(/[^\d+]/g, "")}?&body=${encodeURIComponent(text)}`; return; }
      // Messenger: m.me links can carry the message; other Facebook links get the order copied first
      await copyText(text);
      let link = msgUrl;
      if (/^https?:\/\/(www\.)?m\.me\//i.test(link)) link += (link.includes("?") ? "&" : "?") + "text=" + encodeURIComponent(text);
      else toast("Order copied. Paste it in Messenger.");
      window.open(link, "_blank", "noopener");
    });

    refreshCart();
    showPage(location.hash.slice(1) || "home", true);
  };
})();

/* ===== Kabungto store page template: TINDAHAN (sari-sari stores, groceries) =====
   store.html loads this file only for stores whose category uses the "tindahan" template,
   then calls KabungtoTemplates.tindahan(ctx).
   Made for stores with many products (50–300): shelves, search, stock badges
   (Available / Few left / Out of stock), "Bagong dating" and "Best sellers",
   and an order list the customer sends to the store by Messenger or text.
   Item fields used: name, price, unit, photo_path, group_id (shelf), stock ("in" | "low" | "out"),
   is_new, is_best. Older items without "stock" use is_available. */
(function () {
  const T = window.KabungtoTemplates = window.KabungtoTemplates || {};
  const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const ORDER = [1, 2, 3, 4, 5, 6, 0];
  const ICON = {
    msg: '<svg width="17" height="17" viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.5 5.5 3.8 7.2V22l3.5-1.9c.9.3 1.8.4 2.7.4 5.5 0 10-4.1 10-9.2S17.5 2 12 2zm1 12.4l-2.6-2.7-4.9 2.7 5.4-5.7 2.6 2.7 4.9-2.7-5.4 5.7z" fill="currentColor"/></svg>',
    call: '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" fill="currentColor"/></svg>',
    pin: '<svg width="14" height="16" viewBox="0 0 12 14"><path d="M6 0a5 5 0 0 0-5 5c0 3.7 5 9 5 9s5-5.3 5-9a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" fill="currentColor"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 20 20"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="2" fill="none"/><path d="M14 14l4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    sms: '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M4 4h16v12H8l-4 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    copy: '<svg width="16" height="16" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
  };
  // Soft colors for products without a photo (picked from the shelf name, so a shelf looks tidy)
  const TILES = [["#FDE8D7", "#B3541E"], ["#E3F1E6", "#22703F"], ["#E4EDFB", "#2F5FA8"], ["#FBE3EA", "#A23458"], ["#FFF3C9", "#8A6400"], ["#EDE6F8", "#5B3FA0"], ["#DDF2F1", "#187070"]];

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
    const { s, town, cat, type, hours, groups, items, photos } = ctx;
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
    const pt = v => K.peso(v).replace(/&#8369;/g, "₱");   // peso as plain text (for messages and counters)

    // Shelves in the dashboard's order; products in stock first, out of stock last
    const rank = { in: 0, low: 1, out: 2 };
    const sortShelf = list => list.slice().sort((a, b) => rank[stockOf(a)] - rank[stockOf(b)] || (a.sort || 0) - (b.sort || 0));
    const shelves = groups.filter(g => items.some(i => i.group_id === g.id)).map(g => ({ id: g.id, name: g.name, list: sortShelf(items.filter(i => i.group_id === g.id)) }));
    const loose = items.filter(i => !i.group_id || !groups.some(g => g.id === i.group_id));
    if (loose.length) shelves.push({ id: "other", name: shelves.length ? "Others" : "Products", list: sortShelf(loose) });
    const byId = new Map(items.map(i => [String(i.id), i]));
    const avail = items.filter(i => stockOf(i) !== "out").length;
    const fresh = items.filter(i => i.is_new && stockOf(i) !== "out");
    const best = items.filter(i => i.is_best && stockOf(i) !== "out");

    // ----- Order list (kept on this phone, per store) -----
    const CART_KEY = "kabungto_order_" + s.id;
    let cart = {};
    try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch (e) {}
    Object.keys(cart).forEach(id => { const it = byId.get(id); if (!it || stockOf(it) === "out" || it.price == null) delete cart[id]; });
    const saveCart = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} };
    const canOrder = !!(msgUrl || tel);

    const tile = i => {
      if (i.photo_path) return `<img src="${K.photoUrl(i.photo_path)}" alt="" loading="lazy">`;
      const c = TILES[hash(i.group_id || "x") % TILES.length];
      return `<span class="tile" style="background:${c[0]};color:${c[1]}">${esc(initials(i.name))}</span>`;
    };
    const action = i => {
      const st = stockOf(i), q = cart[i.id] || 0;
      if (!canOrder || i.price == null) return "";
      if (q) return `<div class="tn-qty"><button type="button" data-dec="${i.id}" aria-label="One less">&minus;</button><b>${q}</b><button type="button" data-inc="${i.id}" aria-label="One more">+</button></div>`;
      return `<button class="tn-add" type="button" data-inc="${i.id}" ${st === "out" ? "disabled" : ""} aria-label="Add ${esc(i.name)} to order list">+</button>`;
    };
    const card = i => {
      const st = stockOf(i);
      return `<article class="tn-card ${st}" data-id="${i.id}">
        <div class="pic">${tile(i)}</div>
        ${st === "low" ? '<span class="tn-badge low">Few left</span>' : st === "out" ? '<span class="tn-badge out">Out of stock</span>' : ""}
        ${i.is_new && st !== "out" ? '<span class="tn-badge new">New</span>' : ""}
        <div class="bd"><h4>${esc(i.name)}</h4>${i.unit ? `<span class="unit">${esc(i.unit)}</span>` : ""}
          <div class="row">${i.price != null ? `<span class="pr">${K.peso(i.price)}</span>` : `<span class="unit">Ask for price</span>`}<span class="tn-act" data-act="${i.id}">${action(i)}</span></div></div>
      </article>`;
    };

    const html = `<div class="tn" id="tn">
  <header class="tn-head"><div class="tn-wrap">
    <a class="tn-back" href="directory.html" aria-label="Back to Stores">&larr;<span> Stores</span></a>
    <a class="tn-brand" href="#tn-top">${logo ? `<img src="${url(logo)}" alt="">` : ""}<b class="tn-f">${esc(name)}</b></a>
    ${tel ? `<a class="tn-pill" href="${tel}">${ICON.call}<span>${esc(s.phone)}</span></a>` : msgUrl ? `<a class="tn-pill" href="${esc(msgUrl)}" target="_blank" rel="noopener">${ICON.msg}<span>Message</span></a>` : ""}
  </div></header>
  <div class="tn-awning" aria-hidden="true"></div>

  <section class="tn-hero" id="tn-top"><div class="tn-wrap">
    <div>
      <div class="tn-kick">${esc([cat && cat.name, place].filter(Boolean).join(" · "))}</div>
      <div class="tn-title">${cover ? `<img class="tn-thumb" src="${url(cover)}" alt="">` : ""}<h1 class="tn-f">${esc(P.headline || name)}</h1></div>
      ${s.tagline ? `<p class="tn-lead">${esc(s.tagline)}</p>` : ""}
      <div class="tn-facts">
        <span class="tn-fact ${fact.cls}"><i></i>${esc(fact.b)} <small>${esc(fact.s)}</small></span>
        <span class="tn-fact">${avail} products available</span>
        ${Array.isArray(P.services) && P.services.includes("delivery") ? `<span class="tn-fact">Delivery available</span>` : ""}
      </div>
      <div class="tn-ctas">
        <a class="tn-btn main tn-browse" href="#tn-products">${ICON.search}Browse products</a>
        ${msgUrl ? `<a class="tn-btn line" href="${esc(msgUrl)}" target="_blank" rel="noopener">${ICON.msg}Message</a>` : ""}
        ${tel ? `<a class="tn-btn line" href="${tel}">${ICON.call}Call</a>` : ""}
      </div>
    </div>
    ${cover ? `<div class="tn-photo"><img src="${url(cover)}" alt="${esc(name)}"></div>` : ""}
  </div></section>

  <div class="tn-tools" id="tn-products"><div class="tn-wrap">
    <label class="tn-search">${ICON.search}<input id="tn-q" type="search" placeholder="Search ${items.length} products…" aria-label="Search products" autocomplete="off"><button class="clr" type="button" id="tn-clr" hidden aria-label="Clear">&times;</button></label>
    <div class="tn-chips" id="tn-chips">
      <button class="tn-chip on" type="button" data-shelf="">All<small>${items.length}</small></button>
      ${shelves.map(x => `<button class="tn-chip" type="button" data-shelf="${x.id}">${esc(x.name)}<small>${x.list.length}</small></button>`).join("")}
    </div>
  </div></div>

  <div id="tn-picks">
    ${fresh.length ? `<div class="tn-band"><div class="tn-wrap tn-sec"><div class="tn-shead"><span class="tag">Bagong dating</span><h2 class="tn-f">New arrivals</h2></div><div class="tn-strip">${fresh.map(card).join("")}</div></div></div>` : ""}
    ${best.length ? `<div class="tn-wrap tn-sec"><div class="tn-shead"><h2 class="tn-f">Best sellers</h2><small>What ${esc(town.name)} buys most</small></div><div class="tn-strip">${best.map(card).join("")}</div></div>` : ""}
  </div>

  <div class="tn-wrap" id="tn-list"></div>

  <section class="tn-visit" id="tn-visit"><div class="tn-wrap">
    <div>
      <h2 class="tn-f">Visit the store</h2>
      <div class="tn-addr">${s.address ? esc(s.address) + "<br>" : ""}${esc(place)}${place ? ", " : ""}${esc(town.province)}</div>
      <div class="tn-ctas">${show.map !== false ? `<a class="tn-btn line" href="${mapUrl}" target="_blank" rel="noopener">${ICON.pin}Directions</a>` : ""}${tel ? `<a class="tn-btn line" href="${tel}">${ICON.call}${esc(s.phone)}</a>` : ""}</div>
      ${show.about !== false && s.about ? `<p class="tn-note" style="font-size:14.5px;color:#444C47;margin-top:16px">${esc(s.about)}</p>` : ""}
    </div>
    <div class="tn-hours">
      ${s.temp_closed ? `<div class="tn-alert">Closed today. Please check back soon.</div>` : ""}
      <h3 class="tn-f">Store hours</h3>
      ${hourRows(hours).map(r => `<div class="tn-hrow ${r.days.includes(new Date().getDay()) ? "today" : ""} ${r.t === "Closed" ? "closed" : ""}"><span>${esc(r.name)}</span><b>${esc(r.t)}</b></div>`).join("")}
      ${P.hours_note ? `<p class="tn-note">${esc(P.hours_note)}</p>` : ""}
      <p class="tn-note">Stock and prices are updated by the store. Message them to be sure.</p>
    </div>
  </div></section>

  <footer class="tn-foot"><div class="tn-wrap">
    <div class="tn-f big">${esc(name)}</div>
    <div class="copy">&copy; ${new Date().getFullYear()} ${esc(name)} &middot; Page by <a href="directory.html">${esc(site)}</a></div>
  </div></footer>

  <div class="tn-obar" id="tn-obar"><div class="sum"><b id="tn-osum"></b>Your order list</div><button class="tn-btn" type="button" id="tn-oopen">View &amp; send</button></div>
  <div class="tn-sheetbg" id="tn-sheet"><div class="tn-sheet" role="dialog" aria-label="Your order list">
    <div class="hd"><h3 class="tn-f">Your order list</h3><button type="button" id="tn-oclose" aria-label="Close">&times;</button></div>
    <div class="ls" id="tn-olist"></div>
    <div class="ft">
      <div class="tn-total"><span>Estimated total</span><b id="tn-ototal"></b></div>
      <div class="tn-two">
        <label>Your name<input id="tn-oname" autocomplete="name" maxlength="60"></label>
        <label>How<select id="tn-ohow"><option>Pick-up</option>${Array.isArray(P.services) && P.services.includes("delivery") ? "<option>Delivery</option>" : ""}</select></label>
      </div>
      <div class="acts">
        ${msgUrl ? `<button class="tn-btn main" type="button" data-send="msg">${ICON.msg}Send on Messenger</button>` : ""}
        ${tel ? `<button class="tn-btn ${msgUrl ? "line" : "main"}" type="button" data-send="sms">${ICON.sms}Send by text (SMS)</button>` : ""}
        <button class="tn-btn line" type="button" data-send="copy">${ICON.copy}Copy order</button>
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
    if (isLight(s.theme_color)) root.style.setProperty("--tn-on-accent", "#1F2421");

    // ----- Product list: all shelves, one shelf, or search results -----
    let shelf = "", q = "";
    function renderList() {
      const words = q.toLowerCase().split(/\s+/).filter(Boolean);
      const match = i => words.every(w => (i.name + " " + (i.unit || "") + " " + (i.description || "")).toLowerCase().includes(w));
      let html;
      if (words.length) {
        const found = sortShelf(items.filter(match).filter(i => !shelf || (i.group_id || "other") === shelf));
        html = `<section class="tn-sec"><div class="tn-shead"><h2 class="tn-f">Results</h2><small>${found.length} for "${esc(q)}"</small></div>
          ${found.length ? `<div class="tn-grid">${found.map(card).join("")}</div>` : `<div class="tn-empty">No product found for "${esc(q)}". Try another word, or message the store to ask.</div>`}</section>`;
      } else {
        html = shelves.filter(x => !shelf || x.id === shelf).map(x => `<section class="tn-sec"><div class="tn-shead"><h3 class="tn-f">${esc(x.name)}</h3><small>${x.list.length} ${x.list.length === 1 ? "product" : "products"}</small></div>
          <div class="tn-grid">${x.list.map(card).join("")}</div></section>`).join("") || `<div class="tn-empty" style="margin-top:20px">Products are coming soon. Message the store to ask what's available.</div>`;
      }
      $("tn-list").innerHTML = html;
      $("tn-picks").hidden = !!(words.length || shelf);
    }
    renderList();
    let timer;
    $("tn-q").addEventListener("input", e => { $("tn-clr").hidden = !e.target.value; clearTimeout(timer); timer = setTimeout(() => { q = e.target.value.trim(); renderList(); }, 150); });
    $("tn-clr").onclick = () => { $("tn-q").value = ""; $("tn-clr").hidden = true; q = ""; renderList(); $("tn-q").focus(); };
    $("tn-chips").addEventListener("click", e => {
      const b = e.target.closest("[data-shelf]"); if (!b) return;
      shelf = b.dataset.shelf;
      root.querySelectorAll("[data-shelf]").forEach(x => x.classList.toggle("on", x === b));
      renderList();
      const top = $("tn-products").getBoundingClientRect().top + scrollY - 54;
      if (scrollY > top) scrollTo({ top, behavior: "smooth" });
    });

    // ----- Order list -----
    const lines = () => Object.keys(cart).map(id => ({ it: byId.get(id), q: cart[id] })).filter(x => x.it);
    const total = () => lines().reduce((t, x) => t + Number(x.it.price) * x.q, 0);
    function refreshCart() {
      root.querySelectorAll("[data-act]").forEach(el => { const it = byId.get(el.dataset.act); if (it) el.innerHTML = action(it); });
      const n = lines().reduce((t, x) => t + x.q, 0);
      $("tn-osum").textContent = `${n} ${n === 1 ? "item" : "items"} · ${pt(total())}`;
      $("tn-obar").classList.toggle("show", n > 0);
      if ($("tn-sheet").classList.contains("show")) renderSheet();
      saveCart();
    }
    function renderSheet() {
      const ls = lines();
      if (!ls.length) { closeSheet(); return; }
      $("tn-olist").innerHTML = ls.map(x => `<div class="tn-li"><div class="nm"><b>${esc(x.it.name)}</b><small>${K.peso(x.it.price)}${x.it.unit ? " · " + esc(x.it.unit) : ""}</small></div>
        <div class="tn-qty"><button type="button" data-dec="${x.it.id}" aria-label="One less">&minus;</button><b>${x.q}</b><button type="button" data-inc="${x.it.id}" aria-label="One more">+</button></div>
        <span class="tot">${K.peso(Number(x.it.price) * x.q)}</span></div>`).join("");
      $("tn-ototal").textContent = pt(total());
    }
    function openSheet() { renderSheet(); $("tn-sheet").classList.add("show"); document.body.style.overflow = "hidden"; }
    function closeSheet() { $("tn-sheet").classList.remove("show"); document.body.style.overflow = ""; }
    root.addEventListener("click", e => {
      const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
      if (inc) { const id = inc.dataset.inc; cart[id] = Math.min(99, (cart[id] || 0) + 1); refreshCart(); }
      else if (dec) { const id = dec.dataset.dec; cart[id] = (cart[id] || 0) - 1; if (cart[id] <= 0) delete cart[id]; refreshCart(); }
    });
    $("tn-oopen").onclick = openSheet;
    $("tn-oclose").onclick = closeSheet;
    $("tn-sheet").addEventListener("click", e => { if (e.target.id === "tn-sheet") closeSheet(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });
    try { $("tn-oname").value = localStorage.getItem("kabungto_my_name") || ""; } catch (e) {}

    function orderText() {
      const who = $("tn-oname").value.trim();
      try { localStorage.setItem("kabungto_my_name", who); } catch (e) {}
      return [`Hi ${name}! I'd like to order (from your ${site} page):`, ""]
        .concat(lines().map(x => `• ${x.q} × ${x.it.name}${x.it.unit ? " (" + x.it.unit + ")" : ""} — ${pt(Number(x.it.price) * x.q)}`))
        .concat(["", `Estimated total: ${pt(total())}`, `${$("tn-ohow").value}${who ? " · Name: " + who : ""}`, "", "Is everything available? Salamat!"]).join("\n");
    }
    let toastT;
    function toast(t) { const el = $("tn-toast"); el.textContent = t; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 2600); }
    async function copyText(t) {
      try { await navigator.clipboard.writeText(t); return true; }
      catch (e) { const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); const ok = document.execCommand("copy"); a.remove(); return ok; }
    }
    root.querySelectorAll("[data-send]").forEach(b => b.onclick = async () => {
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
  };
})();

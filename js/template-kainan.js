/* ===== Kabungto store page template: KAINAN (carinderias, restaurants, bakeries) =====
   store.html loads this file only for stores whose category uses the "kainan" template,
   then calls KabungtoTemplates.kainan(ctx). The page has no Kabungto bar, so it feels like the store's own
   website; a small "Back to Stores" link sits at the left of the store's header. Everything shown comes from the owner's dashboard;
   any section the owner leaves empty is hidden. Labels are in English for now. */
(function () {
  const T = window.KabungtoTemplates = window.KabungtoTemplates || {};
  const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const ORDER = [1, 2, 3, 4, 5, 6, 0];
  const ICON = {
    msg: '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.5 5.5 3.8 7.2V22l3.5-1.9c.9.3 1.8.4 2.7.4 5.5 0 10-4.1 10-9.2S17.5 2 12 2zm1 12.4l-2.6-2.7-4.9 2.7 5.4-5.7 2.6 2.7 4.9-2.7-5.4 5.7z" fill="currentColor"/></svg>',
    call: '<svg width="15" height="15" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" fill="currentColor"/></svg>',
    pin: '<svg width="13" height="15" viewBox="0 0 12 14"><path d="M6 0a5 5 0 0 0-5 5c0 3.7 5 9 5 9s5-5.3 5-9a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" fill="currentColor"/></svg>'
  };

  // Is this color light? (then text on it should be dark)
  function isLight(hex) {
    const n = parseInt(String(hex || "").replace("#", ""), 16);
    if (isNaN(n)) return false;
    const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] > 0.45;
  }
  const toMin = t => { const [a, b] = t.split(":").map(Number); return a * 60 + b; };

  // Group days with the same hours: "Monday – Saturday  6:30 AM – 9:00 PM"
  function hourRows(hours) {
    const label = d => {
      const h = hours.find(r => r.day === d);
      return !h || h.is_closed || !h.opens ? "Closed" : `${K.fmtTime(h.opens)} – ${K.fmtTime(h.closes)}`;
    };
    const rows = [];
    ORDER.forEach(d => {
      const t = label(d), last = rows[rows.length - 1];
      if (last && last.t === t) last.days.push(d); else rows.push({ t, days: [d] });
    });
    return rows.map(r => ({ ...r, name: r.days.length === 1 ? DAY_NAMES[r.days[0]] : `${DAY_NAMES[r.days[0]]} – ${DAY_NAMES[r.days[r.days.length - 1]]}` }));
  }

  // "Open now / until 9:00 PM", "Opens 6:30 AM", "Closed today"...
  function openFact(hours, tempClosed) {
    if (tempClosed) return { cls: "kn-closed", b: "Closed today", s: "Temporarily closed" };
    const now = new Date(), day = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
    const h = hours.find(r => r.day === day);
    if (h && !h.is_closed && h.opens && h.closes) {
      if (mins >= toMin(h.opens) && mins < toMin(h.closes)) return { cls: "kn-open", b: "Open now", s: `Until ${K.fmtTime(h.closes)}` };
      if (mins < toMin(h.opens)) return { cls: "kn-closed", b: `Opens ${K.fmtTime(h.opens)}`, s: "Later today" };
    }
    for (let i = 1; i <= 7; i++) {
      const d = (day + i) % 7, n = hours.find(r => r.day === d);
      if (n && !n.is_closed && n.opens) return { cls: "kn-closed", b: "Closed now", s: `Opens ${i === 1 ? "tomorrow" : DAY_NAMES[d]} ${K.fmtTime(n.opens)}` };
    }
    return { cls: "kn-closed", b: "Closed now", s: "" };
  }

  T.kainan = function (ctx) {
    const { s, town, cat, type, hours, groups, items, photos, view } = ctx;
    const esc = K.esc, P = s.page || {}, show = s.show_sections || {};
    const ph = k => photos.filter(p => p.kind === k);
    const cover = ph("cover")[0], logo = ph("logo")[0], gallery = ph("gallery"), boards = ph("menu_board");
    const name = s.name || "";
    const url = p => K.photoUrl(p.path);

    // Text pieces
    const place = s.barangay && s.barangay.toLowerCase().includes(town.name.toLowerCase()) ? s.barangay : [s.barangay, town.name].filter(Boolean).join(", ");
    const kicker = [cat && cat.name, place].filter(Boolean).join(" · ");
    const headline = (P.headline || s.tagline || name).trim();
    const lead = P.headline ? (s.tagline || "") : "";
    const hClass = headline.length > 34 ? "xlong" : headline.length > 18 ? "long" : "";
    const dot = /[.!?]$/.test(headline) ? "" : '<span class="kn-dot">.</span>';
    const msgUrl = s.messenger_url, tel = s.phone ? K.telHref(s.phone) : null;
    const mapUrl = K.mapHref(s.address ? `${s.address}, ${town.name}, ${town.province}` : `${s.barangay || ""} ${town.name} ${town.province}`);
    const orderLabel = (type && type.main_button) || "Order via Messenger";

    // Quick facts under the headline
    const facts = [openFact(hours, s.temp_closed)];
    const prices = items.map(i => i.price).filter(v => v != null).map(Number);
    if (prices.length) {
      const lo = Math.min(...prices), hi = Math.max(...prices);
      facts.push({ b: lo === hi ? K.peso(lo) : `${K.peso(lo)} – ${K.peso(hi)}`, s: "Menu prices", raw: true });
    }
    const sv = Array.isArray(P.services) ? P.services : [];
    const svName = { dine_in: "Dine-in", take_out: "Take-out", delivery: "Delivery" };
    if (sv.length) {
      const main = sv.filter(x => x !== "delivery").map(x => svName[x]);
      facts.push(main.length
        ? { b: main.join(" & "), s: sv.includes("delivery") ? "Delivery available" : "Come and eat with us" }
        : { b: "Delivery", s: "We bring it to you" });
    }

    // Menu sections (same order as the dashboard)
    const used = groups.filter(g => items.some(i => i.group_id === g.id));
    const loose = items.filter(i => !i.group_id || !groups.some(g => g.id === i.group_id));
    const sections = used.map(g => ({ name: g.name, list: items.filter(i => i.group_id === g.id) }));
    if (loose.length) sections.push({ name: used.length ? "Others" : "", list: loose });
    const withPhoto = sections.flatMap(x => x.list).filter(i => i.photo_path);
    view.items = withPhoto.map(i => ({ src: K.photoUrl(i.photo_path), alt: i.name,
      cap: `<b>${esc(i.name)}</b>${i.price != null ? " &middot; " + K.peso(i.price) : ""}${i.is_available ? "" : " &middot; Sold out"}` }));
    const card = i => {
      const pic = i.photo_path
        ? `<button class="pic" type="button" data-view="items" data-i="${withPhoto.indexOf(i)}" aria-label="View photo of ${esc(i.name)}"><img src="${K.photoUrl(i.photo_path)}" alt="" loading="lazy"></button>` : "";
      return `<article class="kn-card kn-rv ${i.photo_path ? "" : "nophoto"} ${i.is_available ? "" : "out"}">${pic}
        ${i.is_available ? "" : '<span class="sold">Sold out</span>'}
        <div class="bd"><div class="row"><h4 class="kn-d nm">${esc(i.name)}</h4>${i.price != null ? `<span class="kn-d pr">${K.peso(i.price)}</span>` : ""}</div>
        ${i.description ? `<p>${esc(i.description)}</p>` : ""}</div></article>`;
    };
    const allPhotos = items.length && withPhoto.length === items.length;
    const itemsLabel = (type && type.items_label) || "Menu";
    const menuHtml = items.length
      ? sections.map(x => `<div class="kn-group">${x.name ? `<div class="kn-ghead"><h3 class="kn-d">${esc(x.name)}</h3><small class="kn-h">${x.list.length} ${x.list.length === 1 ? "item" : "items"}</small></div>` : ""}
          ${x.list.some(i => i.photo_path) ? `<div class="kn-grid">${x.list.filter(i => i.photo_path).map(card).join("")}</div>` : ""}
          ${x.list.some(i => !i.photo_path) ? `<div class="kn-grid compact">${x.list.filter(i => !i.photo_path).map(card).join("")}</div>` : ""}</div>`).join("")
      : `<p class="kn-empty">Our ${esc(itemsLabel.toLowerCase())} is coming soon. Message us to ask what's cooking today.</p>`;

    const showBoards = show.menu_boards !== false && boards.length;
    if (showBoards) view.boards = boards.map((p, n) => ({ src: url(p), alt: "Menu board", cap: "Menu" + (boards.length > 1 ? ` (${n + 1} of ${boards.length})` : "") }));
    const showGallery = show.gallery !== false && gallery.length;
    if (showGallery) view.gallery = gallery.map(p => ({ src: url(p), alt: name, cap: esc(name) }));
    const showAbout = show.about !== false && s.about;
    const aboutPic = (showGallery && gallery[0]) || cover;
    if (showAbout && aboutPic && !showGallery) view.about = [{ src: url(aboutPic), alt: name, cap: esc(name) }];

    // Ribbon: available dish names, repeated so the strip is always full
    const ribbonNames = items.filter(i => i.is_available).map(i => i.name);
    let ribbon = "";
    if (ribbonNames.length >= 2) {
      const list = []; while (list.length < 12) list.push(...ribbonNames);
      const one = list.map(n => `<span class="kn-d">${esc(n)}</span>`).join("");
      ribbon = `<div class="kn-ribbon" aria-hidden="true"><div class="kn-ribbon-in" style="--kn-speed:${Math.max(25, list.length * 3.2)}s">${one}${one}</div></div>`;
    }

    const rows = hourRows(hours), today = new Date().getDay();
    const nav = [["#kn-menu", itemsLabel], showAbout ? ["#kn-about", "About"] : null, ["#kn-visit", "Visit"]].filter(Boolean);
    const ctas = (big) => [
      msgUrl ? `<a class="kn-btn yellow" href="${esc(msgUrl)}" target="_blank" rel="noopener">${ICON.msg}${esc(orderLabel)}</a>` : "",
      tel ? `<a class="kn-btn ${msgUrl ? "line" : "yellow"}" href="${tel}">${ICON.call}${big ? "Call " + esc(s.phone) : "Call"}</a>` : ""
    ].join("");

    const html = `<div class="kn" id="kn">
  <header class="kn-head"><div class="kn-wrap">
    <a class="kn-back" href="index.html#/search?town=${encodeURIComponent(town.slug)}" aria-label="Back to Stores">&larr;<span> Back to Stores</span></a>
    <a class="kn-brand" href="#kn-top">${logo ? `<img src="${url(logo)}" alt="">` : ""}<b class="kn-d">${esc(name)}</b>${cat ? `<small class="kn-h">${esc(cat.name)}</small>` : ""}</a>
    <nav class="kn-nav">${nav.map(n => `<a href="${n[0]}">${esc(n[1])}</a>`).join("")}</nav>
    ${tel ? `<a class="kn-pill" href="${tel}">${esc(s.phone)}</a>` : msgUrl ? `<a class="kn-pill" href="${esc(msgUrl)}" target="_blank" rel="noopener">Message us</a>` : ""}
  </div></header>

  <section class="kn-hero" id="kn-top">
    <div class="kn-hero-txt">
      ${kicker ? `<div class="kn-kick kn-h">${esc(kicker)}</div>` : ""}
      <h1 class="kn-d ${hClass}">${esc(headline)}${dot}</h1>
      ${lead ? `<p class="kn-lead">${esc(lead)}</p>` : ""}
      <div class="kn-ctas"><a class="kn-btn yellow" href="#kn-menu">See the ${esc(itemsLabel.toLowerCase())}</a>${msgUrl ? `<a class="kn-btn line" href="${esc(msgUrl)}" target="_blank" rel="noopener">${ICON.msg}${esc(orderLabel)}</a>` : tel ? `<a class="kn-btn line" href="${tel}">${ICON.call}Call ${esc(s.phone)}</a>` : ""}</div>
      <div class="kn-facts ${facts.length === 2 ? "n2" : ""}">${facts.map(f => `<div class="${f.cls || ""}"><b class="kn-d">${f.raw ? f.b : esc(f.b)}</b><span>${esc(f.s)}</span></div>`).join("")}</div>
    </div>
    <div class="kn-photo">
      ${cover ? `<img src="${url(cover)}" alt="${esc(name)}" fetchpriority="high">` : `<div class="ph">${logo ? `<img src="${url(logo)}" alt="">` : `<span class="kn-d">${esc(name.replace(/[^A-Za-z0-9]/g, "").slice(0, 1) || "K")}</span>`}</div>`}
      ${P.since ? `<span class="kn-since kn-h">since ${esc(P.since)}</span>` : ""}
    </div>
  </section>
  ${ribbon}

  <section class="kn-sec" id="kn-menu"><div class="kn-wrap">
    <div class="kn-kick kn-h kn-rv">${allPhotos ? "Every dish with a photo and a price." : "Fresh every day."}</div>
    <h2 class="kn-d kn-title kn-rv">Our ${esc(itemsLabel)}</h2>
    ${menuHtml}
    ${showBoards ? `<div class="kn-group"><div class="kn-ghead"><h3 class="kn-d">Menu board</h3><small class="kn-h">Tap to zoom</small></div>
      <div class="kn-boards">${boards.map((p, n) => `<button class="kn-tile kn-rv" type="button" data-view="boards" data-i="${n}" aria-label="View menu photo"><img src="${url(p)}" alt="Menu board" loading="lazy"></button>`).join("")}</div></div>` : ""}
  </div></section>

  ${showAbout ? `<section class="kn-sec kn-about" id="kn-about"><div class="kn-wrap ${aboutPic ? "" : "solo"}">
    ${aboutPic ? `<button class="pic kn-rv" type="button" data-view="${showGallery ? "gallery" : "about"}" data-i="0" aria-label="View photo"><img src="${url(aboutPic)}" alt="" loading="lazy"></button>` : ""}
    <div class="kn-rv"><div class="kn-kick kn-h accent">Our story</div>
      <h2 class="kn-d">${P.since ? `Serving ${esc(town.name)} since ${esc(P.since)}.` : `About ${esc(name)}.`}</h2>
      ${String(s.about).split(/\n\s*\n/).map(t => `<p>${esc(t.trim())}</p>`).join("")}</div>
  </div></section>` : ""}

  ${showGallery ? `<section class="kn-sec" id="kn-photos"><div class="kn-wrap">
    <div class="kn-ghead kn-rv"><h3 class="kn-d" style="font-size:clamp(40px,5vw,60px)">Photos</h3><small class="kn-h">${gallery.length} ${gallery.length === 1 ? "photo" : "photos"}</small></div>
    <div class="kn-gallery">${gallery.map((p, n) => `<button class="kn-tile kn-rv" type="button" data-view="gallery" data-i="${n}" aria-label="View photo"><img src="${url(p)}" alt="" loading="lazy"></button>`).join("")}</div>
  </div></section>` : ""}

  <section class="kn-sec kn-visit" id="kn-visit" style="${showGallery ? "border-top:1px solid var(--kn-line)" : ""}"><div class="kn-wrap">
    <div class="kn-rv">
      <div class="kn-kick kn-h">Visit us</div>
      <h2 class="kn-d">Come eat with us.</h2>
      <div class="kn-addr">${s.address ? esc(s.address) + "<br>" : ""}${esc(place)}${place ? ", " : ""}${esc(town.province)}</div>
      ${s.phone ? `<a class="kn-tel" href="${tel}">${esc(s.phone)}</a>` : ""}
      <div class="kn-ctas">${ctas(false)}${show.map !== false ? `<a class="kn-btn line" href="${mapUrl}" target="_blank" rel="noopener">${ICON.pin}Directions</a>` : ""}</div>
    </div>
    <div class="kn-hours kn-rv">
      ${s.temp_closed ? `<div class="kn-alert">Closed today. Please check back soon.</div>` : ""}
      <h3 class="kn-d">Hours</h3>
      ${rows.map(r => `<div class="kn-hrow ${r.days.includes(today) ? "today" : ""} ${r.t === "Closed" ? "closed" : ""}"><span>${esc(r.name)}</span><b class="kn-d">${esc(r.t)}</b></div>`).join("")}
      ${P.hours_note ? `<p class="kn-hnote">${esc(P.hours_note)}</p>` : ""}
    </div>
  </div></section>

  <footer class="kn-foot"><div class="kn-wrap">
    <div class="kn-d big">${esc(name)}</div>
    <div class="bar">
      <nav>${nav.map(n => `<a href="${n[0]}">${esc(n[1])}</a>`).join("")}${s.phone ? `<a href="${tel}">${esc(s.phone)}</a>` : ""}</nav>
      <span class="kn-h close">${esc(P.closing || "Hungry? Order now.")}</span>
    </div>
    <div class="copy">&copy; ${new Date().getFullYear()} ${esc(name)} &middot; Page by <a href="index.html">Kabungto.ph</a></div>
  </div></footer>
  ${msgUrl || tel ? `<div class="kn-bar">${ctas(false)}</div>` : ""}
</div>`;

    // Replace the simple page (keep the Kabungto bar, the photo viewer and the scripts)
    document.querySelectorAll("body > *").forEach(el => {
      if (el.tagName === "SCRIPT" || el.id === "lb" || el.id === "loading") return;
      el.remove();
    });
    document.body.insertAdjacentHTML("afterbegin", html);
    document.body.classList.add("kn-body");
    const root = document.getElementById("kn");
    root.style.setProperty("--kn-cover-ratio", ctx.coverRatio || 0.8);
    if (isLight(s.theme_color)) root.style.setProperty("--kn-on-accent", "#211812");

    // Fade sections in as they scroll into view
    const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" }) : null;
    root.querySelectorAll(".kn-rv").forEach(el => io ? io.observe(el) : el.classList.add("in"));
    requestAnimationFrame(() => root.classList.add("ready"));
    // Smooth scroll for the page's own links
    root.querySelectorAll('a[href^="#kn-"]').forEach(a => a.addEventListener("click", e => {
      const t = document.querySelector(a.getAttribute("href")); if (!t) return;
      e.preventDefault(); t.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
  };
})();

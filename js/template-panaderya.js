/* ===== Store page design: PANADERYA (bakeries and cake shops) =====
   Based on RJ's Base44 bakeshop design. The header, order list, checkout and footer come from
   template-karinderya.js (store.html loads it first); this file only draws the bakery's own store page.
   Everything shown comes from the owner: nothing like "baked daily" is claimed for them.
   Fields used: items.unit ("Serves 8-10", "Box of 6"), items.extra { lead_days, writing, allergens },
   stores.page.offers [{ title, text, price, photo }] = "We also offer" (up to 4, hidden when empty).
   stores.page.slides [{ photo, title, text, item }] = the banners at the top, made in the dashboard (up to 5).
   No banners yet: the cover photo and the best sellers are used. No photos at all: a plain colored banner.
   Items with a photo are cards; items without one are a short list, so a small bakery never looks empty. */
(function () {
  const T = window.KabungtoTemplates = window.KabungtoTemplates || {};
  const offersOf = P => (Array.isArray(P.offers) ? P.offers : []).filter(o => o && o.title).slice(0, 4);

  function main(a) {
    const { esc, I } = a, K_ = K, pics = a.items.filter(i => i.photo_path), offers = offersOf(a.P);
    const img = (src, alt, eager) => `<img src="${src}" alt="${esc(alt || "")}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
    const price = i => i.price != null ? `${K_.peso(i.price)}` : "";
    const note = i => a.leadOf(i) ? `<span class="pb-lead">${I.clock(13)}${a.aheadText(a.leadOf(i))}</span>` : "";

    const best = a.items.filter(i => i.is_best && !a.soldOut(i));
    // Banners: the owner's own, or made from the cover photo and the best sellers
    const own = (Array.isArray(a.P.slides) ? a.P.slides : []).filter(x => x && x.photo && x.title).slice(0, 5);
    const slides = own.map(x => ({ src: K_.photoUrl(x.photo), title: x.title, text: x.text, it: a.items.find(i => i.id === x.item && i.photo_path) }));
    if (!slides.length) {
      const top3 = best.filter(i => i.photo_path).slice(0, 3), g = a.gallery[0], first = a.cover ? a.url(a.cover) : g ? a.url(g) : pics[0] ? K_.photoUrl((pics.find(i => !top3.includes(i)) || pics[0]).photo_path) : "";
      if (first) slides.push({ src: first, eye: [a.cat && a.cat.name, a.P.since && "Since " + a.P.since].filter(Boolean).join(" · "), title: a.headline, text: a.lead });
      top3.forEach(i => slides.push({ src: K_.photoUrl(i.photo_path), eye: "Best seller", title: i.name, text: i.description, it: i }));
    }
    const slide = (x, n) => `<li class="pb-slide" aria-roledescription="slide" aria-label="${n + 1} of ${slides.length}"><figure>${img(x.src, "", n === 0)}</figure>
        <div class="tx">${x.eye ? `<p class="eye">${esc(x.eye)}</p>` : ""}<h2 class="${x.title.length > 24 ? "long" : ""}">${esc(x.title)}</h2>${x.text ? `<p>${esc(x.text)}</p>` : ""}
        <div class="do">${x.it ? `<button type="button" class="pb-go" data-prod="${x.it.id}"><span>${a.soldOut(x.it) ? "See it" : "Order this"}</span><i>${I.arrow(18)}</i></button>${price(x.it) ? `<b>${price(x.it)}</b>` : ""}` : `<a class="pb-go" href="#menu"><span>See the menu</span><i>${I.arrow(18)}</i></a>`}</div></div></li>`;
    const facts = `<ul class="pb-facts"><li class="${a.fact.open ? "on" : ""}">${I.clock(15)}${esc(a.fact.t)}</li>${a.facts.map(f => `<li>${f[0]}${esc(f[1])}</li>`).join("")}</ul>`;
    const wave = t => `<span aria-hidden="true">${[...t].reduce((o, c) => { if (c === " ") o.push([]); else o[o.length - 1].push(c); return o; }, [[]]).map((w, n, all) => `<span class="w">${w.map((c, k) => `<i style="--i:${all.slice(0, n).reduce((x, y) => x + y.length, 0) + k}">${esc(c)}</i>`).join("")}</span>`).join(" ")}</span>`;

    const card = i => `<li class="pb-card ${a.soldOut(i) ? "out" : ""}">
        <button type="button" class="ph" data-prod="${i.id}" aria-label="See ${esc(i.name)}">${img(K_.photoUrl(i.photo_path))}${a.tag(i)}</button>
        <div class="bd">${i.unit ? `<small>${esc(i.unit)}</small>` : ""}<h4>${esc(i.name)}</h4>${i.description ? `<p>${esc(i.description)}</p>` : ""}${note(i)}
          <div class="ft"><b>${price(i)}</b><span data-act="${i.id}">${a.action(i)}</span></div></div></li>`;
    const line = i => `<li class="pb-line ${a.soldOut(i) ? "out" : ""}"><div><h4>${esc(i.name)}</h4>${a.tag(i)}${i.description ? `<p>${esc(i.description)}</p>` : ""}${note(i)}</div>
        <span class="pr"><b>${price(i)}</b>${i.unit ? `<small>${esc(i.unit)}</small>` : ""}</span><span data-act="${i.id}">${a.action(i)}</span></li>`;
    const list = l => { const c = l.filter(i => i.photo_path), t = l.filter(i => !i.photo_path); return (c.length ? `<ul class="pb-cards">${c.map(card).join("")}</ul>` : "") + (t.length ? `<ul class="pb-lines">${t.map(line).join("")}</ul>` : ""); };

    // Best sellers get their own row only when the menu is long enough to need it
    const top = best.filter(i => i.photo_path).slice(0, 4), showTop = top.length >= 2 && a.items.length >= 8;
    const tiles = a.secs.map((x, n) => ({ ...x, n, pic: (x.list.find(i => i.photo_path && !top.includes(i)) || x.list.find(i => i.photo_path) || {}).photo_path }));
    const showTiles = a.secs.length >= 3 && tiles.filter(t => t.pic).length >= 2;

    return `
    ${slides.length ? `<section class="pb-show" id="top" aria-roledescription="carousel" aria-label="Banners"><h1 class="pb-sr">${esc(a.name)}</h1>
      <ul class="pb-track" tabindex="-1">${slides.map(slide).join("")}</ul>
      ${slides.length > 1 ? `<div class="pb-ctl"><button type="button" data-go="-1" aria-label="Previous banner">${I.back(18)}</button><span class="dots">${slides.map((x, n) => `<button type="button" data-at="${n}" aria-label="Banner ${n + 1}"></button>`).join("")}</span><button type="button" data-go="1" aria-label="Next banner" class="nx">${I.back(18)}</button><button type="button" class="hold" data-hold aria-label="Stop moving"></button></div>` : ""}
    </section><div class="pb-bar"><div class="kd-wrap">${facts}</div></div>`
    : `<section class="pb-hero" id="top"><div class="kd-wrap">
      <p class="kd-eye">${esc([a.cat && a.cat.name, a.place, a.P.since && "Since " + a.P.since].filter(Boolean).join(" · "))}</p>
      <h1 aria-label="${esc(a.headline)}" class="${a.headline.length > 34 ? "long" : ""}">${wave(a.headline)}</h1>
      ${a.lead ? `<p class="lead">${esc(a.lead)}</p>` : ""}
      <a class="pb-go" href="#menu"><span>See the menu</span><i>${I.arrow(18)}</i></a>${facts}
    </div></section>`}

    ${showTop ? `<section class="pb-sec"><div class="kd-wrap"><h2>Best sellers</h2><ul class="pb-cards four">${top.map(card).join("")}</ul></div></section>` : ""}
    ${showTiles ? `<section class="pb-sec"><div class="kd-wrap"><h2>What are you in the mood for?</h2>
      <div class="pb-tiles c${Math.min(tiles.length, 4)}">${tiles.map(t => `<a href="#g${t.n}" class="${t.pic ? "" : "plain"}">${t.pic ? img(K_.photoUrl(t.pic)) : ""}<span><b>${esc(t.name)}</b><small>${t.list.length} ${t.list.length === 1 ? "item" : "items"}</small></span></a>`).join("")}</div></div></section>` : ""}

    <div class="kd-wrap kd-main pb-main">
      <section id="menu"><div class="kd-mh"><div><h2>Our menu</h2><p>${a.items.length ? `${a.available} of ${a.items.length} available now` : "The menu is coming soon. Call or message us to ask what's available."}</p></div></div>
        ${a.secs.length > 1 && !showTiles ? `<div class="kd-chips">${a.secs.map((x, n) => `<a href="#g${n}">${esc(x.name)}</a>`).join("")}</div>` : ""}
        ${a.secs.map((x, n) => `<div class="kd-sec" id="g${n}">${x.name ? `<h3>${esc(x.name)}</h3>` : ""}${list(x.list)}</div>`).join("")}
        ${a.boards.length ? `<div class="kd-sec"><h3>Menu board</h3><div class="kd-boards">${a.boards.map((p, n) => `<button type="button" data-view="boards" data-i="${n}" aria-label="View menu board">${img(a.url(p), "Menu board")}</button>`).join("")}</div></div>` : ""}
      </section>${a.panel}</div>

    ${offers.length ? `<section class="pb-sec pb-band" id="offers"><div class="kd-wrap"><h2>We also offer</h2>
      <ul class="pb-offers c${offers.length}">${offers.map(o => `<li>${o.photo ? `<figure>${img(K_.photoUrl(o.photo))}</figure>` : ""}<div><h3>${esc(o.title)}</h3>${o.text ? `<p>${esc(o.text)}</p>` : ""}${o.price ? `<b>${esc(o.price)}</b>` : ""}</div></li>`).join("")}</ul>
      ${a.tel || a.msgUrl ? `<p class="pb-ask">Ask the store about these: ${a.tel ? `<a href="${a.tel}">${I.call(15)}${esc(a.s.phone)}</a>` : ""}${a.msgUrl ? `<a href="${esc(a.msgUrl)}" target="_blank" rel="noopener">${I.msg(15)}Messenger</a>` : ""}</p>` : ""}</div></section>` : ""}

    ${a.about ? `<section class="pb-sec pb-about" id="about"><div class="kd-wrap"><h2>About ${esc(a.name)}</h2><div>${String(a.s.about).split(/\n\s*\n/).map(t => `<p>${esc(t.trim())}</p>`).join("")}</div></div></section>` : ""}

    ${a.gallery.length ? `<section class="pb-sec" id="photos"><div class="kd-wrap"><h2>Photos</h2><div class="pb-gal">${a.gallery.map((p, n) => `<button type="button" data-view="gallery" data-i="${n}" aria-label="View photo ${n + 1}">${img(a.url(p), "")}</button>`).join("")}</div></div></section>` : ""}

    <section class="pb-sec pb-loc" id="location"><div class="kd-wrap"><h2>Location</h2><div class="in">
      <div><h3>${I.pin(20)}Address</h3><p>${esc(a.fullAddr)}</p>${a.show.map !== false ? `<a class="kd-btn line" href="${a.mapUrl}" target="_blank" rel="noopener">Get directions</a>` : ""}</div>
      <div><h3>${I.clock(20)}Open hours</h3><dl>${a.rows.map(r => `<div class="${r.days.includes(a.today) ? "today" : ""}"><dt>${esc(r.name)}</dt><dd>${esc(r.t)}</dd></div>`).join("")}</dl>${a.P.hours_note ? `<p>${esc(a.P.hours_note)}</p>` : ""}</div>
      <div><h3>${I.wallet(20)}Payment</h3><p>Pay the store on pick-up${a.delivers ? " or delivery" : ""}.</p>${a.tel ? `<a class="kd-btn line" href="${a.tel}">${I.call(16)}${esc(a.s.phone)}</a>` : ""}</div>
    </div></div></section>`;
  }

  // Banners: move by themselves every 6 seconds, with arrows, dots and swiping. After the last one comes the first again.
  function banners(root) {
    const box = root.querySelector(".pb-show"), tr = box && box.querySelector(".pb-track"); if (!tr || tr.children.length < 2) return;
    const n = tr.children.length, dots = [...box.querySelectorAll("[data-at]")], hold = box.querySelector("[data-hold]");
    const copy = tr.firstElementChild.cloneNode(true); copy.inert = true; copy.setAttribute("aria-hidden", "true"); tr.append(copy);   // a copy of the first, so the loop never runs backwards
    const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let at = 0, stop = calm, over = false, t, rest;
    const jump = k => tr.scrollTo({ left: k * tr.clientWidth, behavior: "instant" });
    const face = () => { dots.forEach((d, k) => d.setAttribute("aria-current", k === at % n)); [...tr.children].forEach((c, k) => { if (k < n) c.inert = k !== at % n; }); };
    const go = k => { tr.scrollTo({ left: k * tr.clientWidth, behavior: calm ? "instant" : "smooth" }); at = k; face(); };
    const step = d => { if (d < 0 && at === 0) jump(n); if (d > 0 && at >= n) { jump(0); at = 0; } go(d < 0 && at === 0 ? n - 1 : at + d); };
    const run = () => { clearInterval(t); t = setInterval(() => { if (!stop && !over && !document.hidden && tr.clientWidth && !document.querySelector("dialog[open]") && box.getBoundingClientRect().bottom > 80) step(1); }, 6000); };
    const sign = () => { hold.classList.toggle("off", stop); hold.setAttribute("aria-label", stop ? "Move by itself" : "Stop moving"); };
    tr.addEventListener("scroll", () => { clearTimeout(rest); rest = setTimeout(() => { if (!tr.clientWidth) return; at = Math.round(tr.scrollLeft / tr.clientWidth); if (at >= n) { at = 0; jump(0); } face(); }, 140); }, { passive: true });
    box.addEventListener("click", e => {
      const g = e.target.closest("[data-go]"), d = e.target.closest("[data-at]");
      if (g) step(Number(g.dataset.go)); else if (d) go(Number(d.dataset.at)); else if (e.target.closest("[data-hold]")) { stop = !stop; sign(); } else return;
      run();
    });
    box.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") over = true; }); box.addEventListener("pointerleave", () => over = false);
    box.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) over = true; }); box.addEventListener("focusout", () => over = false);
    tr.addEventListener("pointerdown", run); tr.addEventListener("touchend", run, { passive: true });
    new ResizeObserver(() => { if (tr.clientWidth) jump(at % n); }).observe(tr);
    face(); sign(); run();
  }

  // Tapping a photo opens the product: big photo, portion, order ahead, allergens, how many
  function ready(root, a) {
    banners(root);
    const esc = a.esc, d = document.createElement("dialog"); d.className = "pb-prod"; d.setAttribute("aria-label", "Product"); root.append(d);
    const find = id => a.items.find(i => String(i.id) === id); let n = 1, it = null;
    root.addEventListener("click", e => {
      const b = e.target.closest("[data-prod]"); if (!b) return; it = find(b.dataset.prod); if (!it) return; n = 1;
      const x = it.extra || {}, off = a.soldOut(it) || it.price == null, rows = [["Portion", it.unit], ["Order ahead", a.leadOf(it) ? `${a.leadOf(it)} ${a.leadOf(it) === 1 ? "day" : "days"} before` : ""], ["Allergens", x.allergens], ["Message on it", x.writing ? "Yes, write it at checkout" : ""]].filter(r => r[1]);
      d.innerHTML = `<button type="button" class="x" data-close aria-label="Close">&times;</button><div class="pic"><img src="${K.photoUrl(it.photo_path)}" alt="${esc(it.name)}"></div>
        <div class="tx"><h2>${esc(it.name)}</h2><p class="pr">${it.price != null ? K.peso(it.price) : "Ask for the price"}</p>${it.description ? `<p>${esc(it.description)}</p>` : ""}
        ${rows.length ? `<dl>${rows.map(r => `<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl>` : ""}
        ${off ? `<p class="kd-sold">${a.soldOut(it) ? "Sold out" : ""}</p>` : `<div class="buy"><div class="kd-qty"><button type="button" data-n="-1" aria-label="One less">&minus;</button><b aria-live="polite">1</b><button type="button" data-n="1" aria-label="One more">+</button></div><button type="button" class="kd-btn main" data-put></button></div>`}</div>`;
      face(); d.showModal(); document.body.style.overflow = "hidden";
    });
    const face = () => { const p = d.querySelector("[data-put]"); if (p) { p.innerHTML = `Add to order &middot; ${K.peso(it.price * n)}`; d.querySelector(".kd-qty b").textContent = n; } };
    d.addEventListener("click", e => {
      if (e.target === d || e.target.closest("[data-close]")) return d.close();
      const s = e.target.closest("[data-n]"); if (s) { n = Math.max(1, Math.min(99, n + Number(s.dataset.n))); return face(); }
      if (e.target.closest("[data-put]")) { a.add(String(it.id), n); d.close(); a.toast(`${it.name} added to your order`); }
    });
    d.addEventListener("close", () => document.body.style.overflow = "");
  }

  T.panaderya = ctx => T.karinderya({ ...ctx, look: {
    cls: "pb", main, ready,
    nav: ({ about, P }) => [["#menu", "Menu"], offersOf(P).length && ["#offers", "We also offer"], about && ["#about", "About"], ["#location", "Location"]].filter(Boolean),
    words: { empty: "Nothing here yet. Add something from the menu and it shows up right here.", emptyBig: "Pick something from the menu and it will be waiting here.", checkout: "Your order", notes: "Notes for the bakery (optional)", notesHint: "Allergies, gift note, slice the bread" }
  } });
})();

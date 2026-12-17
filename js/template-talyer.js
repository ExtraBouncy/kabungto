/* ===== Store page design: TALYER (repair shops: phones, laptops, appliances, motorcycles) =====
   Built on the bakery page (template-panaderya) and the shared header, request list and footer
   (template-karinderya). store.html loads both first. The customer asks for a price instead of ordering.
   Everything shown comes from the owner; anything left empty is hidden.
   Fields used: items.extra { from, time, warranty }, stores.page.promises [text] (up to 3, on the claim stub),
   stores.page.offers ("We also offer"), stores.page.services (home_service, unit_pickup, walk_in). */
(function () {
  const T = window.KabungtoTemplates = window.KabungtoTemplates || {};
  const offersOf = P => (Array.isArray(P.offers) ? P.offers : []).filter(o => o && o.title).slice(0, 4);
  const has = (P, k) => Array.isArray(P.services) && P.services.includes(k);

  function main(a) {
    const { esc, I } = a, offers = offersOf(a.P), img = (src, eager) => `<img src="${src}" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
    const promises = (Array.isArray(a.P.promises) ? a.P.promises : []).filter(Boolean).slice(0, 3);
    const meta = i => { const x = i.extra || {}, m = [x.time && I.clock(14) + esc(x.time), x.warranty && I.shield(14) + esc(x.warranty) + " warranty"].filter(Boolean); return m.length ? `<span class="ty-meta">${m.map(t => `<span>${t}</span>`).join("")}</span>` : ""; };
    const facts = [[I.clock(15), a.fact.t, a.fact.open], has(a.P, "walk_in") && [I.tool(15), "Walk-ins welcome"], has(a.P, "home_service") && [I.home(15), "Home service"], has(a.P, "unit_pickup") && [I.bike(15), "We can pick up your unit"]].filter(Boolean);

    const card = i => `<li class="pb-card"><div class="ph">${img(K.photoUrl(i.photo_path))}</div><div class="bd"><h4>${esc(i.name)}</h4>${i.description ? `<p>${esc(i.description)}</p>` : ""}${meta(i)}
        <div class="ft"><b>${a.cost(i)}</b><span data-act="${i.id}">${a.action(i)}</span></div></div></li>`;
    const line = i => `<li class="pb-line ty-line ${a.soldOut(i) ? "out" : ""}"><div><h4>${esc(i.name)}</h4>${i.description ? `<p>${esc(i.description)}</p>` : ""}${meta(i)}</div>
        <span class="pr ${i.price == null ? "ask" : ""}"><b>${a.cost(i)}</b>${i.unit ? `<small>${esc(i.unit)}</small>` : ""}</span><span data-act="${i.id}">${a.action(i)}</span></li>`;

    const top = a.items.filter(i => i.is_best && i.photo_path && !a.soldOut(i)).slice(0, 4);
    const tiles = a.secs.map((x, n) => ({ ...x, n, pic: ([...x.list].reverse().find(i => i.photo_path && !top.includes(i)) || x.list.find(i => i.photo_path) || {}).photo_path }));
    const showTiles = a.secs.length >= 3 && tiles.filter(t => t.pic).length >= 2;
    const steps = [["Tell us the problem", "Pick a service or just describe what's wrong."], ["Get a price", "The shop replies with the price before any work starts."],
      ["We fix it", has(a.P, "home_service") ? "Bring it to the shop, or ask for home service." : "Bring your unit to the shop."], ["Test it, then pay", "Check that it works before you take it home."]];

    return `
    <section class="ty-hero ${a.cover ? "" : "nopic"}" id="top"><div class="kd-wrap">
      <div class="tx"><h1 class="${a.headline.length > 34 ? "long" : ""}">${esc(a.headline)}</h1>${a.lead ? `<p>${esc(a.lead)}</p>` : ""}
        <div class="go"><a class="kd-btn main" href="#checkout">Ask for a price</a>${a.tel ? `<a class="kd-btn line" href="${a.tel}">${I.call(17)}Call the shop</a>` : ""}</div></div>
      ${a.cover || promises.length ? `<div class="pic">${a.cover ? `<figure>${img(a.url(a.cover), true)}</figure>` : ""}
        ${promises.length ? `<div class="ty-stub"><b>Our promise</b><ul>${promises.map(t => `<li>${I.check(17)}${esc(t)}</li>`).join("")}</ul></div>` : ""}</div>` : ""}
    </div></section>
    <div class="pb-bar"><div class="kd-wrap"><ul class="pb-facts">${facts.map(f => `<li class="${f[2] ? "on" : ""}">${f[0]}${esc(f[1])}</li>`).join("")}</ul></div></div>

    ${showTiles ? `<section class="pb-sec"><div class="kd-wrap"><h2>What needs fixing?</h2>
      <div class="pb-tiles c${Math.min(tiles.length, 4)}">${tiles.map(t => `<a href="#g${t.n}" class="${t.pic ? "" : "plain"}">${t.pic ? img(K.photoUrl(t.pic)) : ""}<span><b>${esc(t.name)}</b><small>${t.list.length} ${t.list.length === 1 ? "service" : "services"}</small></span></a>`).join("")}</div></div></section>` : ""}
    ${top.length >= 2 ? `<section class="pb-sec"><div class="kd-wrap"><h2>Most requested repairs</h2><ul class="pb-cards four">${top.map(card).join("")}</ul></div></section>` : ""}

    <div class="kd-wrap kd-main pb-main"><section id="menu"><div class="kd-mh"><div><h2>Services and prices</h2><p>${a.items.length ? "&ldquo;From&rdquo; prices can change after the shop checks your unit." : "The price list is coming soon. Call or message us to ask."}</p></div></div>
        ${a.secs.map((x, n) => `<div class="kd-sec" id="g${n}">${x.name ? `<h3>${esc(x.name)}</h3>` : ""}<ul class="pb-lines">${x.list.map(line).join("")}</ul></div>`).join("")}</section>${a.panel}</div>

    <section class="kd-how ty-how" id="how"><div class="kd-wrap"><h2>How it works</h2><ol>${steps.map((h, n) => `<li><i>${n + 1}</i><div><b>${esc(h[0])}</b><p>${esc(h[1])}</p></div></li>`).join("")}</ol></div></section>

    ${offers.length ? `<section class="pb-sec" id="offers"><div class="kd-wrap"><h2>We also offer</h2><ul class="pb-offers c${offers.length}">${offers.map(o => `<li>${o.photo ? `<figure>${img(K.photoUrl(o.photo))}</figure>` : ""}<div><h3>${esc(o.title)}</h3>${o.text ? `<p>${esc(o.text)}</p>` : ""}${o.price ? `<b>${esc(o.price)}</b>` : ""}</div></li>`).join("")}</ul></div></section>` : ""}
    ${a.gallery.length ? `<section class="pb-sec" id="photos"><div class="kd-wrap"><h2>Our work</h2><div class="pb-gal">${a.gallery.map((p, n) => `<button type="button" data-view="gallery" data-i="${n}" aria-label="View photo ${n + 1}">${img(a.url(p))}</button>`).join("")}</div></div></section>` : ""}
    ${a.about ? `<section class="pb-sec pb-about" id="about"><div class="kd-wrap"><h2>About ${esc(a.name)}</h2><div>${String(a.s.about).split(/\n\s*\n/).map(t => `<p>${esc(t.trim())}</p>`).join("")}</div></div></section>` : ""}

    <section class="pb-sec pb-loc" id="location"><div class="kd-wrap"><h2>Location</h2><div class="in">
      <div><h3>${I.pin(20)}Address</h3><p>${esc(a.fullAddr)}</p>${a.show.map !== false ? `<a class="kd-btn line" href="${a.mapUrl}" target="_blank" rel="noopener">Get directions</a>` : ""}</div>
      <div><h3>${I.clock(20)}Open hours</h3><dl>${a.rows.map(r => `<div class="${r.days.includes(a.today) ? "today" : ""}"><dt>${esc(r.name)}</dt><dd>${esc(r.t)}</dd></div>`).join("")}</dl>${a.P.hours_note ? `<p>${esc(a.P.hours_note)}</p>` : ""}</div>
      <div><h3>${I.call(20)}Contact</h3><p>Not sure what's wrong? Ask us first.</p>${a.tel ? `<a class="kd-btn line" href="${a.tel}">${esc(a.s.phone)}</a>` : ""}${a.msgUrl ? ` <a class="kd-btn line" href="${esc(a.msgUrl)}" target="_blank" rel="noopener">${I.msg(16)}Messenger</a>` : ""}</div>
    </div></div></section>`;
  }

  T.talyer = ctx => T.karinderya({ ...ctx, look: {
    cls: "pb ty", ask: true, icon: "tool", main,
    nav: ({ about, P }) => [["#menu", "Services"], ["#how", "How it works"], offersOf(P).length && ["#offers", "We also offer"], about && ["#about", "About"], ["#location", "Location"]].filter(Boolean),
    ways: ({ P, place, town }) => [["Bring it to the shop", place || town.name], has(P, "home_service") && ["Home service", `Around ${town.name}`], has(P, "unit_pickup") && ["Pick up my unit", "The shop gets it and returns it"]].filter(Boolean),
    words: { browse: "Ask for a price", box: "Your repair request", view: "View request", back: "Back to services", foot: "Ask for a price", visit: "Visit the shop", checkout: "Ask for a price",
      empty: "Add a service, or just describe the problem if you're not sure.", calm: "The shop confirms the price before any work starts.",
      notes: "What's the problem?", notesHint: "When did it start? Did it fall or get wet?", unitHint: "Samsung A15, Hanabishi fan" }
  } });
})();

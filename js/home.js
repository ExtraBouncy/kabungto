/* ===== MAIN FRONT PAGE =====
   Real stores, towns and products come from Supabase. Placeholders come from js/samples.js.
   Order everywhere: Featured (paid) first, then the visitor's town, then nearby towns. */
(function () {
  const $ = id => document.getElementById(id), esc = K.esc;
  const IC = {"arrow-right": "<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>", "arrow-down": "<path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/>", "arrow-up-right": "<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>", "arrow-left": "<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>", "chevron-down": "<path d=\"m6 9 6 6 6-6\"/>", "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>", "search-x": "<path d=\"m13.5 8.5-5 5\"/><path d=\"m8.5 8.5 5 5\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/>", "phone": "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"/>", "check": "<path d=\"M20 6 9 17l-5-5\"/>", "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>", "undo-2": "<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/>", "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>", "image-up": "<path d=\"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21\"/><path d=\"m14 19.5 3-3 3 3\"/><path d=\"M17 22v-5.5\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/>", "history": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>", "siren": "<path d=\"M7 18v-6a5 5 0 1 1 10 0v6\"/><path d=\"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z\"/><path d=\"M21 12h1\"/><path d=\"M18.5 4.5 18 5\"/><path d=\"M2 12h1\"/><path d=\"M12 2v1\"/><path d=\"m4.929 4.929.707.707\"/><path d=\"M12 12v6\"/>", "menu": "<path d=\"M4 6h16\"/><path d=\"M4 12h16\"/><path d=\"M4 18h16\"/>", "x": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>", "star": "<path d=\"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z\"/>", "log-in": "<path d=\"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\"/><path d=\"m10 17 5-5-5-5\"/><path d=\"M15 12H3\"/>", "pause": "<rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/><rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/>", "play": "<path d=\"m6 3 14 9-14 9V3z\"/>", "plus": "<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>", "newspaper": "<path d=\"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2\"/><path d=\"M18 14h-8\"/><path d=\"M15 18h-5\"/><path d=\"M10 6h8v4h-8V6Z\"/>", "megaphone": "<path d=\"m3 11 18-5v12L3 14v-3z\"/><path d=\"M11.6 16.8a3 3 0 1 1-5.8-1.6\"/>", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>", "palmtree": "<path d=\"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4\"/><path d=\"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3\"/><path d=\"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35\"/><path d=\"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14\"/>", "cloud-rain": "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/><path d=\"M16 14v6\"/><path d=\"M8 14v6\"/><path d=\"M12 16v6\"/>", "briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>", "trending-up": "<polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\"/><polyline points=\"16 7 22 7 22 13\"/>", "tv": "<rect width=\"20\" height=\"15\" x=\"2\" y=\"7\" rx=\"2\" ry=\"2\"/><polyline points=\"17 2 12 7 7 2\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>", "external-link": "<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3\"/>", "zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"/>", "droplet": "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\"/>", "graduation-cap": "<path d=\"M22 10v6M2 10l10-5 10 5-10 5z\"/><path d=\"M6 12v5c3 3 9 3 12 0v-5\"/>", "car": "<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\"/><circle cx=\"7\" cy=\"17\" r=\"2\"/><path d=\"M9 17h6\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/>"};
  const ic = (n, c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${c}">${IC[n]}</svg>`;
  const GROUPS = ["Stores", "Food", "Clinics", "Schools", "Offices", "Services"];
  const VERB = { Food: "Serves", Stores: "Sells" };
  const QUICK = ["Adobo", "Pandesal", "Bigas", "Dentist", "Haircut", "School"];
  const WORDS = ["Adobo", "Pandesal", "Bigas", "Dentist", "Lechon", "Barbershop", "Laboratory", "Hardware", "Preschool", "Siopao", "Phone repair", "Insurance", "Tailor", "Sari-sari"];
  let HOT = [];   // emergency numbers per town, from the Admin page
  let TOWNS = [], PLACES = [], ready = false, failed = false;
  const townOf = s => TOWNS.find(t => t.slug === s);
  const lower = s => String(s || "").toLowerCase();

  /* ---- The visitor's town is remembered on this phone or computer ---- */
  const KEY = "kabungto_my_town";
  let town = ""; try { town = localStorage.getItem(KEY) || ""; } catch (e) {}
  function setTown(t) { town = townOf(t) ? t : ""; try { localStorage.setItem(KEY, town); } catch (e) {} showTown(); }

  /* ---- Texts and photos changed in Edit mode (latest published version) ---- */
  const CKEY = "kabungto_home_content";
  const DEF = {};
  document.querySelectorAll("[data-t]").forEach(e => DEF[e.dataset.t] = e.textContent);
  document.querySelectorAll("[data-i]").forEach(e => DEF[e.dataset.i] = e.getAttribute("src"));
  const imgSrc = v => /^(https:|data:image\/)/.test(v) ? v : K.mediaUrl(v);
  /* Where a photo sits in its frame, saved beside it as "<photo>@pos": "x,y,zoom,shape".
     zoom 1 = fills the frame, below 1 = zoomed out (a blurred copy fills the empty space). x and y: 0 to 100, 50 = center
     of the part people can see. shape = width / height of the photo. No shape = the plain centered photo. */
  function readPos(v) {
    const a = v ? String(v).split(",").map(Number) : [], n = (i, d, lo, hi) => a.length > 2 && Number.isFinite(a[i]) ? Math.min(hi, Math.max(lo, a[i])) : d;
    const p = { x: n(0, 50, 0, 100), y: n(1, 50, 0, 100), z: n(2, 1, .2, 3), r: n(3, 0, .1, 10) };
    if (p.z < 1 && !p.r) p.z = 1;
    return p;
  }
  function place(img, p) {
    const f = img.parentElement; let b = f.querySelector(":scope > [data-blur]");
    if (b && !(p.r && p.z < 1)) { b.remove(); b = null; }
    if (!p.r) { const at = `${p.x}% ${p.y}%`; f.style.containerType = ""; img.style.cssText = p.x === 50 && p.y === 50 && p.z === 1 ? "" : `object-position:${at};transform-origin:${at};transform:scale(${p.z})`; return; }
    if (p.z < 1) {
      if (!b) { b = document.createElement("img"); b.alt = ""; b.draggable = false; b.dataset.blur = ""; b.className = "absolute inset-0 h-full w-full object-cover"; b.style.cssText = "filter:blur(14px) brightness(.95);transform:scale(1.15)"; f.insertBefore(b, img); }
      if (b.src !== img.src) b.src = img.src;
    }
    f.style.containerType = "size";
    const w = `max(100cqw, 100cqh * ${p.r}) * ${p.z}`;   // --cut = how much of the frame is hidden below the edge
    img.style.cssText = `position:absolute;max-width:none;width:calc(${w});height:calc(${w} / ${p.r});left:calc((100cqw - ${w}) * ${p.x / 100});top:calc((100cqh - var(--cut, 0px) - ${w} / ${p.r}) * ${p.y / 100})`;
  }
  let content = {}; try { content = JSON.parse(localStorage.getItem(CKEY)) || {}; } catch (e) {}
  function wave(el, text) {   // the soft color wave on the headline
    let i = 0;
    el.innerHTML = text.split(" ").map(w => `<span class="whitespace-nowrap">${[...w].map(c => `<span class="letter-wave" style="--i:${i++}">${esc(c)}</span>`).join("")}</span>`).join(" ");
    el.setAttribute("aria-label", text);
  }
  /* ---- Moving photos at the top. The frames keep their sizes (tall, short, tall); each photo moves one place to the left
     every few seconds and starts again at the right. Photos 4 to 6 are optional and added in Edit mode.
     It rests in Edit mode, while the mouse is over it, when nobody can see it, and for people who turned off motion. ---- */
  const MORE = ["hero.photo4", "hero.photo5", "hero.photo6"];
  const hero = (() => {
    const box = $("hero-gallery"), own = [...box.children], calm = matchMedia("(prefers-reduced-motion: reduce)"), EVERY = 4500;
    let items = [], made = [], sig = "", paused = false, over = false, seen = true, timer = 0, btn = null;
    const put = (el, n) => { el.style.setProperty("--s", n); el.classList.toggle("out", n < 0 || n > 2); el.firstElementChild.classList.toggle("lower", n === 1); el.dataset.s = n; };
    const instantly = f => { box.classList.add("still"); f(); void box.offsetWidth; box.classList.remove("still"); };
    function clear() {
      clearInterval(timer); made.forEach(e => e.remove()); made = []; if (btn) { btn.remove(); btn = null; }
      box.classList.remove("moving"); own.forEach((e, i) => { e.classList.remove("hero-item", "out"); e.style.removeProperty("--s"); delete e.dataset.s; e.firstElementChild.classList.toggle("lower", i === 1); });
    }
    function step() {
      if (paused || over || !seen || document.hidden || $("v-home").hidden || document.querySelector("dialog[open]")) return;
      instantly(() => items.forEach(e => { if (+e.dataset.s < 0) put(e, items.length - 1); }));   // the one that left waits at the right end
      items.forEach(e => put(e, e.dataset.s - 1));
    }
    function copy(k) {
      const e = own[0].cloneNode(true), img = e.querySelector("[data-i]"); e.querySelectorAll("[data-blur]").forEach(b => b.remove());
      e.setAttribute("aria-hidden", "true"); delete img.dataset.i; img.dataset.copy = k; img.removeAttribute("style"); img.removeAttribute("src"); img.removeAttribute("tabindex"); img.removeAttribute("title");
      box.append(e); made.push(e); return e;
    }
    function build(editing) {
      const more = MORE.filter(k => content[k]), now = editing || calm.matches ? "rest" : more.join() || "three"; if (now === sig) return;
      clear(); sig = now; if (now === "rest") return;
      const keys = own.map(e => e.querySelector("[data-i]").dataset.i);
      items = [...own, ...more.map(copy)]; if (items.length < 4) items.push(...keys.map(copy));   // three photos: a second set makes the loop smooth
      items.forEach(e => { e.classList.remove("rise-far"); e.classList.add("hero-item"); });
      instantly(() => { box.classList.add("moving"); items.forEach(put); });
      btn = document.createElement("button"); btn.type = "button"; btn.className = "absolute bottom-2 right-2 z-10 grid h-8 w-8 place-items-center rounded-full bg-ink/50 text-paper backdrop-blur transition-colors hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay sm:bottom-3 sm:right-3";
      const face = () => { btn.innerHTML = ic(paused ? "play" : "pause", "h-3.5 w-3.5"); btn.setAttribute("aria-label", paused ? "Move the photos" : "Stop the photos"); };
      btn.onclick = () => { paused = !paused; over = false; face(); }; face(); box.append(btn);
      timer = setInterval(step, EVERY);
    }
    box.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") over = true; }); box.addEventListener("pointerleave", () => over = false);
    if ("IntersectionObserver" in window) new IntersectionObserver(x => seen = x[0].isIntersecting).observe(box);
    calm.addEventListener("change", () => build(document.documentElement.classList.contains("editing")));
    return { build };
  })();
  function applyContent(c, editing) {
    content = c || {};
    document.querySelectorAll("[data-t]").forEach(e => {
      const v = content[e.dataset.t] ?? DEF[e.dataset.t];
      const shown = v.split("Kabungto.ph").join(K.siteName());
      if (e.hasAttribute("data-wave") && !editing) wave(e, shown); else { e.textContent = shown; e.removeAttribute("aria-label"); }
    });
    hero.build(!!editing);
    document.querySelectorAll("[data-i],[data-copy]").forEach(e => { const k = e.dataset.i || e.dataset.copy, s = imgSrc(content[k] ?? DEF[k]); if (e.getAttribute("src") !== s) e.src = s; place(e, readPos(content[k + "@pos"])); });
  }

  /* ---- Pieces ---- */
  const searchForm = (t, q) => `
    <form data-search>
      <div class="grid divide-y divide-border/70 md:grid-cols-[1fr_1.35fr_auto] md:divide-x md:divide-y-0">
        <label class="flex cursor-pointer items-center gap-3 px-5 py-4">${ic("map-pin", "h-4 w-4 shrink-0 text-clay")}<span class="sr-only">Town</span>
          <select name="town" class="w-full cursor-pointer appearance-none bg-transparent text-[15px] text-ink outline-none"><option value="">All towns</option>${TOWNS.map(x => `<option value="${esc(x.slug)}" ${x.slug === t ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select>${ic("chevron-down", "h-4 w-4 shrink-0 text-muted-foreground/70")}</label>
        <label class="flex cursor-text items-center gap-3 px-5 py-4">${ic("search", "h-4 w-4 shrink-0 text-clay")}<span class="sr-only">What are you looking for?</span>
          <input name="q" value="${esc(q || "")}" maxlength="80" autocomplete="off" placeholder="Adobo, bigas, dentist…" class="w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-muted-foreground/70"></label>
        <div class="p-2"><button type="submit" class="group flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-clay md:h-full md:py-3">Search${ic("arrow-right", "h-4 w-4 transition-transform group-hover:translate-x-0.5")}</button></div>
      </div>
    </form>
    <div class="flex flex-wrap items-center gap-2 px-3 pb-1 pt-4 sm:px-4"><span class="pr-1 text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground/70">Try</span>${quick()}</div>`;
  const quick = () => QUICK.map(w => `<button type="button" data-quick="${w}" class="rounded-full border border-border/80 px-3 py-1 text-xs text-ink/70 transition-colors hover:border-ink/30 hover:bg-secondary/60 hover:text-ink">${w}</button>`).join("");
  const photo = (src, name, cls) => src
    ? `<img src="${esc(src)}" alt="${esc(name)}" loading="lazy" class="h-full w-full object-cover ${cls || ""}">`
    : `<span class="grid h-full w-full place-items-center bg-clay/15 font-display text-5xl font-light text-clay">${esc(name.replace(/[^A-Za-z0-9 ]/g, "").split(" ").slice(0, 2).map(w => w[0] || "").join(""))}</span>`;
  const pill = (t, c) => `<span class="rounded-full px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] ${c}">${esc(t)}</span>`;
  function card(p, o) {
    const t = townOf(p.town), away = o.town && p.town !== o.town && ["Food", "Stores"].includes(p.group);
    const where = [t ? t.name : "", away ? "Pick-up only" : "", p.sample ? "Sample" : ""].filter(Boolean).join(" · ");
    return `<a href="${p.sample ? "#/sample/" + p.slug : "store.html?s=" + encodeURIComponent(p.slug)}" class="group flex flex-col overflow-hidden rounded-[1.25rem] bg-card text-left ring-1 ring-ink/5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_34px_70px_-34px_rgba(0,0,0,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay">
      <div class="relative aspect-[4/3] overflow-hidden bg-ink/10">${photo(p.photo, p.name, "transition-transform duration-500 group-hover:scale-[1.04]")}
        <span class="absolute left-3 top-3 flex">${pill(p.group, "bg-paper/95 text-ink")}</span>
        ${o.featured || (o.marked || []).includes(p) ? `<span class="absolute right-3 top-3 flex">${pill("Featured", "bg-clay text-paper")}</span>` : ""}
        ${p.hit ? `<span class="absolute bottom-3 left-3 flex">${pill((VERB[p.group] || "Offers") + " " + p.hit, "bg-clay text-paper")}</span>` : ""}</div>
      <div class="flex flex-1 flex-col p-5">
        <div class="flex items-start justify-between gap-3"><h3 class="font-display text-xl leading-tight text-ink">${esc(p.name)}</h3>${ic("arrow-up-right", "mt-1 h-4 w-4 shrink-0 text-ink/25 transition-colors group-hover:text-clay")}</div>
        <p class="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">${ic("map-pin", "h-3 w-3 shrink-0")}${esc(where)}</p>
        ${p.tagline ? `<p class="mt-3 text-sm leading-relaxed text-muted-foreground">${esc(p.tagline)}</p>` : ""}
        ${p.offers.length ? `<p class="mt-auto pt-4 text-[0.65rem] uppercase tracking-[0.16em] text-clay">${esc(p.offers.slice(0, 3).join(" · "))}</p>` : ""}
      </div></a>`;
  }
  /* Shown after the Featured places while a town still has free spots */
  const FEATURED_MAX = 6;
  /* Rows of the Featured section: title, groups in it, words on the free spot */
  const ROWS = [
    { title: "Restaurants", groups: ["Food"], spot: "Your restaurant here" },
    { title: "Services", groups: ["Services"], spot: "Your service here" },
    { title: "Clinics", groups: ["Clinics"], spot: "Your clinic here" },
    { title: "Stores, schools and more", groups: ["Stores", "Schools", "Offices"], spot: "Your place here" }
  ];
  const freeSpot = (T, dark, title) => `<a href="signup.html" class="group flex min-h-[15rem] flex-col items-center justify-center rounded-[1.25rem] border-2 border-dashed p-8 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${dark ? "border-paper/30 text-paper hover:border-paper/70" : "border-ink/20 text-ink hover:border-ink/50"}">
      <span class="font-display text-2xl leading-tight">${title || "Your store here"}</span>
      <span class="mt-2 max-w-[15rem] text-sm leading-relaxed ${dark ? "text-paper/70" : "text-muted-foreground"}">${T ? `Be one of the Featured places in ${esc(T.name)}.` : "Be one of the Featured places in your town."}${title ? "" : " Clinics, schools and offices are welcome."}</span>
      <span class="mt-5 inline-flex items-center gap-2 rounded-full bg-clay px-5 py-2.5 text-sm font-medium text-paper">Get your own page${ic("arrow-right", "h-4 w-4 transition-transform group-hover:translate-x-0.5")}</span></a>`;
  const grid = (list, o) => `<div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">${list.map(p => card(p, o)).join("")}${o.free || ""}</div>`;

  function group(list, t) {
    const T = townOf(t), feat = list.filter(p => t ? p.featuredIn.includes(t) : p.featuredIn.length).slice(0, FEATURED_MAX);
    const rest = list.filter(p => !feat.includes(p));
    return { feat, local: T ? rest.filter(p => p.town === t) : rest, near: T ? rest.filter(p => (T.near || []).includes(p.town)) : [] };
  }
  /* Featured on the front page: 6 per row. The chosen town's own places come first, then random ones nationwide.
     PLACES is shuffled on every visit, so everyone gets a turn. */
  function featuredRows(t) {
    return ROWS.map(r => {
      const all = PLACES.filter(p => p.featuredIn.length && r.groups.includes(p.group)), own = t ? all.filter(p => p.town === t || p.featuredIn.includes(t)) : [];
      return { ...r, list: [...own, ...all.filter(p => !own.includes(p))].slice(0, FEATURED_MAX) };
    }).filter(r => r.list.length);
  }
  const CELL = "flex w-[82%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] [&>a]:w-full";
  const arrowPair = dark => `<div data-arrows class="flex gap-2" hidden>${[["-1", "arrow-left", "Back"], ["1", "arrow-right", "Next"]].map(a => `<button type="button" data-slide="${a[0]}" aria-label="${a[2]}" class="grid h-10 w-10 place-items-center rounded-full border transition-colors disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${dark ? "border-paper/30 text-paper hover:bg-paper hover:text-ink" : "border-ink/20 text-ink hover:bg-ink hover:text-paper"}">${ic(a[1], "h-4 w-4")}</button>`).join("")}</div>`;
  const slideRow = (r, T) => `<section class="mt-14" aria-label="Featured: ${esc(r.title)}">
      <div class="flex items-center justify-between gap-4"><h3 class="font-display text-2xl font-light text-paper sm:text-3xl">${esc(r.title)}</h3>
        ${arrowPair(true)}</div>
      <div data-row class="slide-row mt-4 flex snap-x gap-4 overflow-x-auto pb-3 pt-2 sm:gap-5">${r.list.map(p => card(p, { featured: true })).concat(r.list.length < FEATURED_MAX ? freeSpot(T, true, r.spot) : []).map(c => `<div class="${CELL}">${c}</div>`).join("")}</div></section>`;
  /* ---- Rows on a town's page: 3 places, the rest slides sideways. "View all" opens the whole list, "View less" closes it.
     What a visitor opened stays open for this visit, also after coming back from a store. ---- */
  const FIT = 3, ROW_MAX = 12, OPEN = "proudplaza_open_rows";
  let SHELVES = {}, opened = {}; try { opened = JSON.parse(sessionStorage.getItem(OPEN)) || {}; } catch (e) {}
  function shelf(id) {
    const r = SHELVES[id], more = r.all && r.list.length > FIT, open = r.flat || (more && (opened[id] ?? r.open)), H = r.level || "h2", dark = r.dark;
    const all = cls => `<button type="button" data-shelf="${esc(id)}" aria-expanded="${open}" class="inline-flex min-h-[2.5rem] items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${dark ? "border-paper/30 text-paper hover:bg-paper hover:text-ink" : "border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-paper"} ${cls}">${open ? "View less" : `View all ${r.list.length}`}</button>`;
    const cards = (open ? r.list : r.list.slice(0, ROW_MAX)).map(p => card(p, r)).concat(r.free || []);
    if (more && !open && r.list.length > ROW_MAX) cards.push(`<button type="button" data-shelf="${esc(id)}" class="flex w-full flex-col items-center justify-center rounded-[1.25rem] border border-ink/15 bg-card p-8 text-ink transition-colors hover:border-ink/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"><span class="font-display text-2xl">View all ${r.list.length}</span><span class="mt-2 text-sm text-muted-foreground">${r.list.length - ROW_MAX} more in ${esc(r.title)}</span></button>`);
    return `<section data-shelf-box="${esc(id)}" class="scroll-mt-24 ${r.gap || "mt-12"}" aria-label="${esc(r.title)}">
      <div class="flex min-h-[2.5rem] items-center justify-between gap-4"><${H} class="min-w-0 font-display ${dark ? "text-2xl font-light text-paper sm:text-3xl" : H === "h3" ? "text-xl text-ink" : "text-2xl text-ink"}">${esc(r.title)}</${H}>
        <div class="flex shrink-0 items-center gap-2">${more ? all("") : ""}${open ? "" : arrowPair(dark)}</div></div>
      ${open ? `<div class="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">${cards.join("")}</div>${more ? `<div class="mt-6 flex justify-center">${all("")}</div>` : ""}`
        : `<div data-row class="slide-row mt-2 flex snap-x gap-4 overflow-x-auto pb-4 pt-2 sm:gap-5">${cards.map(c => `<div class="${CELL}">${c}</div>`).join("")}</div>`}</section>`;
  }
  function toggleShelf(b) {
    const id = b.dataset.shelf, box = b.closest("[data-shelf-box]"), was = b.getAttribute("aria-expanded") === "true"; if (!SHELVES[id]) return;
    opened[id] = !was; try { sessionStorage.setItem(OPEN, JSON.stringify(opened)); } catch (e) {}
    box.outerHTML = shelf(id); arrows();
    const now = [...document.querySelectorAll("[data-shelf-box]")].find(x => x.dataset.shelfBox === id); now.querySelector("[data-shelf]").focus({ preventScroll: true });
    if (now.getBoundingClientRect().top < 80) now.scrollIntoView({ block: "start", behavior: "instant" });   // closed from the bottom of a long list
  }
  function arrows() {   // shown only when a row has more than fits
    document.querySelectorAll("[data-row]").forEach(r => { const b = r.parentElement.querySelector("[data-arrows]"), max = r.scrollWidth - r.clientWidth; if (!r.clientWidth) return; b.hidden = max < 8; b.children[0].disabled = r.scrollLeft < 8; b.children[1].disabled = r.scrollLeft > max - 8; });
  }
  document.addEventListener("scroll", e => { if (e.target.matches && e.target.matches("[data-row]")) arrows(); }, { capture: true, passive: true });
  addEventListener("resize", arrows);
  function find(q, cat) {
    const terms = lower(q).split(/\s+/).filter(Boolean), all = s => terms.every(w => lower(s).includes(w));
    return PLACES.filter(p => (!cat || p.group === cat) && all([p.name, p.tagline, p.group, p.words, ...p.offers].join(" ")))
      .map(p => ({ ...p, hit: terms.length ? p.offers.find(all) : "" })).sort((a, b) => !!b.hit - !!a.hit);
  }
  const closedNote = T => T && !T.open ? `The ${esc(T.name)} town page isn't open yet, but the pages here are live.` : "";

  /* ---- "Which town are you in?" : asked until a town is chosen; Skip hides it for this visit ---- */
  const SKIP = "proudplaza_skip_town";
  let skipped = false; try { skipped = sessionStorage.getItem(SKIP) === "1"; } catch (e) {}
  function askTown() {
    const ask = ready && !failed && !townOf(town) && !skipped && TOWNS.length > 1;
    $("ask-town").hidden = !ask; if (!ask) return;
    $("ask-list").innerHTML = TOWNS.length <= 6
      ? TOWNS.map(t => `<button type="button" data-pick="${esc(t.slug)}" class="rounded-full border border-ink/20 px-5 py-2.5 text-[15px] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">${esc(t.name)}</button>`).join("")
      : `<label class="relative flex w-full items-center sm:w-72"><span class="sr-only">Your town</span><select data-pick-list class="w-full cursor-pointer appearance-none rounded-full border border-ink/20 bg-transparent py-3 pl-5 pr-11 text-[15px] text-ink outline-none focus-visible:ring-2 focus-visible:ring-clay"><option value="">Choose your town</option>${TOWNS.map(t => `<option value="${esc(t.slug)}">${esc(t.name)}, ${esc(t.province)}</option>`).join("")}</select>${ic("chevron-down", "pointer-events-none absolute right-4 h-4 w-4 text-muted-foreground")}</label>`;
  }
  function pickTown(slug) { setTown(slug); if (townOf(town)) $("f-town").focus({ preventScroll: true }); $("featured").scrollIntoView({ block: "start" }); }

  /* ---- Home ---- */
  function showTown() {
    const T = townOf(town), hot = T && T.open ? T : TOWNS.find(t => t.open);
    $("town-top").innerHTML = `<option value="">Choose town</option>` + TOWNS.map(t => `<option value="${esc(t.slug)}" ${t.slug === town ? "selected" : ""}>${esc(t.name)}</option>`).join("");
    if (hot) { document.querySelectorAll("#hot-link,[data-hot]").forEach(a => a.href = href(hot.slug)); $("hot-link").textContent = document.querySelector("[data-hot-name]").textContent = hot.name + " hotlines"; }
    const own = document.querySelector("#search [data-searchform]"), typed = own.querySelector("[name=q]");
    own.innerHTML = searchForm(town, typed ? typed.value : "");
    askTown();
    if (!ready) return;
    const rows = featuredRows(town), shown = rows.flatMap(r => r.list), rest = PLACES.filter(p => !shown.includes(p));
    const g = { local: T ? rest.filter(p => p.town === town) : rest, near: T ? rest.filter(p => (T.near || []).includes(p.town)) : [] };
    const homeRow = (title, id, list) => { const k = "home|" + town + "|" + id; if (!list.length) return ""; SHELVES[k] = { title, town, list, all: true, level: "h3", dark: true, gap: "mt-14" }; return shelf(k); };
    $("f-all").hidden = !!T; $("f-town").hidden = !T; $("f-town").textContent = T ? `${T.name} first.` : "";
    const line = h => `<p class="mt-14 border-t border-paper/15 pt-6 text-paper/75">${h}</p>`;
    $("home-list").innerHTML = (failed ? line("Stores couldn't load. Please check your internet and open the page again.") : "")
      + (rows.length ? rows.map(r => slideRow(r, T)).join("") : grid([], { free: freeSpot(T, true) }))
      + (closedNote(T) ? line(closedNote(T)) : "")
      + (T ? homeRow("More in " + T.name, "more", g.local) + homeRow("From nearby towns", "near", g.near) : "");
    arrows(); backdrop(); news();
  }
  function showTowns() {
    $("town-list").innerHTML = TOWNS.map(t => { const n = PLACES.filter(p => p.town === t.slug).length;
      return `<li class="border-b border-paper/10"><a data-town="${esc(t.slug)}" href="#/search?town=${esc(t.slug)}" class="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 sm:grid-cols-[1.2fr_1fr_auto]">
        <span class="col-start-1 row-start-1 font-display text-2xl font-light text-paper sm:text-3xl">${esc(t.name)}</span>
        <span class="col-start-1 row-start-2 text-sm text-paper/60 sm:col-start-2 sm:row-start-1">${esc(t.province)}, ${n} ${n === 1 ? "page" : "pages"}${t.sample ? " (sample)" : ""}</span>
        <span class="col-start-2 row-start-1 flex items-center gap-2 text-sm text-paper/80 sm:col-start-3">${t.open ? "Open now" : "Pages only"}${ic("arrow-up-right", "h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5")}</span></a></li>`; }).join("");
    $("foot-towns").innerHTML = TOWNS.map(t => `<li><a class="hover:text-paper" data-town="${esc(t.slug)}" href="#/search?town=${esc(t.slug)}">${esc(t.name)}</a></li>`).join("");
    $("foot-cats").innerHTML = GROUPS.filter(c => PLACES.some(p => p.group === c)).map(c => `<li><a class="hover:text-paper" href="#/search?cat=${c}">${c}</a></li>`).join("");
  }

  /* ---- Emergency hotlines of a town: between the number of places and the search box. 911 always shows ---- */
  function hotlines(T) {
    const rows = HOT.filter(h => h.town_id === T.id && T.id), checked = rows.map(h => h.last_checked).filter(Boolean).sort()[0], many = rows.length > 5;   // more than 6 with 911: smaller cards, two sliding lines on phones
    const call = (num, name, main) => `<a href="${K.telHref(num)}" title="${esc(name)}" class="flex min-w-0 shrink-0 snap-start items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${many ? "min-h-[2.75rem] gap-2 rounded-xl px-3 py-1" : "gap-3 rounded-2xl py-2.5 pl-3 pr-5 lg:gap-2.5 lg:pl-2.5 lg:pr-3"} ${main ? "bg-clay text-paper hover:bg-ink" : "border border-border bg-card text-ink hover:border-ink/40"}">
        ${many ? ic("phone", "h-3.5 w-3.5 shrink-0 " + (main ? "" : "text-clay")) : `<span class="grid h-9 w-9 shrink-0 place-items-center rounded-full lg:h-8 lg:w-8 ${main ? "bg-paper/15" : "bg-clay/10 text-clay"}">${ic("phone", "h-4 w-4")}</span>`}
        <span class="min-w-0 whitespace-nowrap"><span class="block truncate ${many ? "text-[11px] leading-tight" : "text-xs"} ${main ? "text-paper/80" : "text-muted-foreground"}">${esc(name)}</span><span class="block ${many ? "text-[13px]" : "text-[15px]"} font-semibold leading-tight">${esc(num)}</span></span></a>`;
    return `<section class="mt-7 min-w-0 lg:mt-0" aria-label="${esc(T.name)} emergency hotlines">
      <h2 class="flex items-center gap-2 text-sm font-semibold text-ink">${ic("siren", "h-4 w-4 text-clay")}${esc(T.name)} hotlines <span class="font-normal text-muted-foreground">· tap to call</span></h2>
      <div class="slide-row -mx-5 mt-3 snap-x scroll-px-5 overflow-x-auto px-5 py-1 sm:mx-0 sm:px-0 ${many ? "grid auto-cols-max grid-flow-col grid-rows-2 gap-2 sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-3 sm:grid-rows-none" : "flex gap-2.5 sm:flex-wrap lg:grid lg:grid-cols-2 xl:grid-cols-3"}">${call("911", "National emergency", true)}${rows.map(h => call(h.number, h.name)).join("")}${rows.length ? "" : `<p class="flex items-center px-2 text-sm text-muted-foreground">Local numbers coming soon.</p>`}</div>
      ${rows.length ? `<p class="mt-2 text-xs text-muted-foreground">If a number doesn't work, call 911.${checked ? ` Last checked ${new Date(checked + "T00:00").toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric" })}.` : ""}</p>` : ""}</section>`;
  }

  /* ---- Search results ---- */
  const href = (t, q, cat) => "#/search?" + new URLSearchParams(Object.entries({ town: t, q, cat }).filter(x => x[1]));
  function showSearch(P) {
    const q = (P.get("q") || "").slice(0, 80), cat = GROUPS.includes(P.get("cat")) ? P.get("cat") : "", t = townOf(P.get("town")) ? P.get("town") : "", T = townOf(t);
    const g = group(find(q, cat), t), n = g.feat.length + g.local.length + g.near.length;
    const spot = T && !q && !cat && g.feat.length < FEATURED_MAX ? freeSpot(T) : "";   // only when looking at a whole town
    /* Rows: Featured, then one row per category, then nearby towns. Words typed in the search or a chosen category start opened, so every match shows. */
    Object.keys(SHELVES).forEach(k => { if (!k.startsWith("home|")) delete SHELVES[k]; }); const key = [t, q, cat].join("|") + "|";
    const row = (title, r) => { if (!r.list.length && !r.free) return ""; SHELVES[key + r.id] = { title, town: t, open: !!(q || cat), ...r }; return shelf(key + r.id); };
    /* The town's own places, Featured ones last (they already have the top row). Each category with 3 or more gets a row; smaller ones share one. */
    const own = [...g.local, ...g.feat.filter(p => !t || p.town === t)], of = x => own.filter(p => p.group === x);
    const kinds = [...GROUPS, ...new Set(own.map(p => p.group).filter(x => !GROUPS.includes(x)))].filter(x => of(x).length);
    const big = kinds.filter(x => of(x).length >= FIT), small = kinds.filter(x => !big.includes(x)).flatMap(of), place = T ? "In " + T.name : "All towns";
    const local = q ? row(place, { id: "local", list: g.local, all: true })
      : !big.length ? row(place, { id: "small", list: small, all: true, gap: "mt-14 border-t border-border pt-10" })
      : `<div class="mt-14 border-t border-border pt-10"><h2 class="font-display text-3xl font-light text-ink">${esc(place)}</h2>${big.map((x, i) => row(x, { id: "g-" + x, list: of(x), all: true, level: "h3", gap: i ? "mt-9" : "mt-5" })).join("")}${row(T ? "More in " + T.name : "More places", { id: "small", list: small, all: true, level: "h3", gap: "mt-9" })}</div>`;
    /* One category chosen: everything in it at once, Featured first */
    const one = !cat ? "" : row(T ? `${cat} in ${T.name}` : cat, { id: "cat", list: [...own].sort((a, b) => g.feat.includes(b) - g.feat.includes(a)), marked: g.feat, flat: true, gap: "mt-10" })
      + row(T ? "From nearby towns" : "", { id: "near", list: T ? [...g.near, ...g.feat.filter(p => p.town !== t)] : [], all: true, gap: "mt-14 border-t border-border pt-10" });
    /* Category buttons: only those with places here. The number is what the button shows. */
    const every = group(find(q, ""), t), here = [...every.local, ...every.feat.filter(p => !t || p.town === t)], names = [...GROUPS, ...new Set(here.map(p => p.group).filter(x => !GROUPS.includes(x)))].filter(x => x === cat || here.some(p => p.group === x));
    const chip = (x, label, c) => `<a href="${href(t, q, x)}" data-cat="${esc(x)}" ${x === cat ? 'aria-current="true"' : ""} class="inline-flex min-h-[2.75rem] shrink-0 snap-start items-center gap-2 rounded-full border px-4 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${x === cat ? "border-ink bg-ink text-paper" : "border-border bg-card text-ink hover:border-ink/50"}">${esc(label)}${c == null ? "" : `<span class="text-xs font-normal ${x === cat ? "text-paper/70" : "text-muted-foreground"}">${c}</span>`}</a>`;
    const chips = ready && names.length > 1 ? `<nav aria-label="Categories" data-cats class="slide-row -mx-5 mt-6 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-1">${chip("", "All")}${names.map(x => chip(x, x, here.filter(p => p.group === x).length)).join("")}</nav>` : "";
    $("v-other").innerHTML = `<div class="mx-auto w-full max-w-6xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <div class="${T && !q ? "lg:grid lg:grid-cols-[1fr_1.25fr] lg:items-start lg:gap-12" : ""}"><div class="min-w-0"><p class="eyebrow text-clay">Results</p>
      <h1 tabindex="-1" class="mt-4 max-w-3xl break-words font-display text-[clamp(2rem,4.6vw,3.2rem)] font-light leading-[1.05] tracking-[-0.02em] text-ink outline-none">${q ? `“${esc(q)}”` : T ? esc(T.name) : esc(cat) || "Every place we know"}</h1>
      <p class="mt-3 flex items-center gap-2 text-sm text-muted-foreground">${ic("map-pin", "h-3.5 w-3.5 shrink-0 text-clay")}<span>${ready ? `${n} ${n === 1 ? "place" : "places"}${T ? ` in ${esc(T.name)}${g.near.length ? " and nearby" : ""}` : " across all towns"}` : "Searching…"}</span></p>
      </div>${T && !q ? hotlines(T) : ""}</div>
      <div class="mt-8 rounded-[1.5rem] border border-border/70 bg-card p-2 shadow-[0_30px_70px_-50px_rgba(27,26,23,0.6)]">${searchForm(t, q)}</div>
      ${chips}
      ${closedNote(T) ? `<p class="mt-6 text-sm text-muted-foreground">${closedNote(T)}</p>` : ""}
      ${!ready ? "" : n ? cat ? one : row("Featured", { id: "feat", list: g.feat, featured: true, free: spot }) + local + row("From nearby towns", { id: "near", list: g.near, all: true, gap: "mt-14 border-t border-border pt-10" })
        : `<div class="mt-12 rounded-[1.5rem] border border-dashed border-border bg-card/60 px-6 py-16 text-center">${ic("search-x", "mx-auto h-7 w-7 text-clay")}<h2 class="mt-5 font-display text-2xl text-ink">${failed ? "Stores couldn't load" : "Wala pa"}</h2><p class="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">${failed ? "Please check your internet and try again." : T ? `We couldn't find that in ${esc(T.name)} yet. Try another word, or search all towns.` : "Try another word or category."}</p><div class="mt-6 flex flex-wrap justify-center gap-2">${quick()}</div></div>`}
    </div>`;
  }

  function pickCat(a) {
    const nav = a.closest("[data-cats]"), x = nav.scrollLeft, top = nav.getBoundingClientRect().top, h = a.getAttribute("href");
    if (h !== location.hash) history.pushState(null, "", h);
    showSearch(new URLSearchParams(h.split("?")[1])); arrows();
    const now = document.querySelector("[data-cats]"); if (!now) return;
    now.scrollLeft = x; scrollBy({ top: now.getBoundingClientRect().top - top, behavior: "instant" });
    const on = now.querySelector("[aria-current]"); if (on) { on.focus({ preventScroll: true }); const l = on.offsetLeft - now.offsetLeft; if (l < now.scrollLeft || l + on.offsetWidth > now.scrollLeft + now.clientWidth) now.scrollLeft = l - 20; }
  }

  /* ---- Page of a placeholder store ---- */
  function showSample(slug) {
    const p = PLACES.find(x => x.sample && x.slug === slug);
    if (!p) { $("v-other").innerHTML = `<div class="mx-auto max-w-6xl px-5 py-24 sm:px-8"><h1 class="font-display text-3xl text-ink">${ready ? "This page isn't here." : "Loading…"}</h1><a class="mt-4 inline-block text-clay underline underline-offset-4" href="#/">Back to the front page</a></div>`; return; }
    const T = townOf(p.town), row = (i, l, v) => `<div class="flex items-start gap-3">${ic(i, "mt-0.5 h-4 w-4 shrink-0 text-clay")}<div><dt class="text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground/80">${l}</dt><dd class="mt-0.5 text-ink">${v}</dd></div></div>`;
    $("v-other").innerHTML = `<div class="mx-auto w-full max-w-6xl px-5 pb-24 pt-8 sm:px-8 sm:pt-12">
      <a href="${href(p.town)}" class="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-ink">${ic("arrow-left", "h-4 w-4")}All places in ${esc(T.name)}</a>
      <div class="mt-7 max-w-3xl"><div class="flex flex-wrap items-center gap-3 text-xs">${pill(p.group, "bg-ink text-paper")}${pill("Sample page", "bg-clay text-paper")}<span class="flex items-center gap-1.5 text-muted-foreground">${ic("map-pin", "h-3 w-3 text-clay")}${esc(T.name)}</span></div>
        <h1 tabindex="-1" class="mt-4 font-display text-[clamp(2.2rem,5.2vw,3.6rem)] font-light leading-[1.02] tracking-[-0.025em] text-ink outline-none">${esc(p.name)}</h1>
        <p class="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">${esc(p.tagline)}</p></div>
      <div class="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        <div class="space-y-8"><div class="aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-ink/10">${photo(p.photo, p.name)}</div>
          <div><h2 class="font-display text-2xl text-ink">${VERB[p.group] ? "Known for" : "Services"}</h2><div class="mt-4 flex flex-wrap gap-2">${p.offers.map(x => `<span class="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-ink/80">${esc(x)}</span>`).join("")}</div></div></div>
        <aside class="lg:sticky lg:top-24 lg:self-start"><div class="rounded-[1.25rem] border border-border/80 bg-card p-6"><p class="eyebrow text-muted-foreground">Visit</p><dl class="mt-5 space-y-4 text-sm">${row("clock", "Hours", esc(p.hours))}${row("map-pin", "Address", "Sample address, " + esc(T.name))}${row("phone", "Phone", "09XX XXX XXXX")}</dl></div>
          <a href="signup.html" class="group mt-4 flex items-center justify-between rounded-[1.25rem] bg-ink px-6 py-5 text-paper transition-colors hover:bg-clay"><span class="text-sm">This could be your business. Get your own page</span>${ic("arrow-up-right", "h-4 w-4 shrink-0")}</a></aside>
      </div></div>`;
  }

  /* ---- Moving between home, search and placeholder pages ---- */
  let homeY = 0, last = "";
  function route() {
    const h = location.hash, home = !/^#\/(search|sample)/.test(h);
    if (last === "home" && !home) homeY = window.scrollY;
    $("v-home").hidden = !home; $("v-other").hidden = home;
    if (home) { if (last === "other") window.scrollTo({ top: homeY, behavior: "instant" }); last = "home"; if (/^#[a-z]+$/.test(h)) jump(h.slice(1)); }
    else {
      const [path, qs] = h.slice(2).split("?");
      path === "search" ? showSearch(new URLSearchParams(qs || "")) : showSample(decodeURIComponent(path.split("/")[1] || ""));
      window.scrollTo({ top: 0, behavior: "instant" });
      if (last) { const t = $("v-other").querySelector("h1"); if (t) t.focus({ preventScroll: true }); }
      last = "other";
    }
    arrows(); backdrop();
  }
  function jump(id) {
    if ($("v-home").hidden) { homeY = 0; location.hash = "#/"; setTimeout(() => jump(id), 80); return; }
    const e = $(id); if (e) e.scrollIntoView({ block: "start" });
  }

  /* ---- The background warms, then turns dark, following the scroll ---- */
  const STOPS = [[248, 243, 234], [241, 231, 215], [222, 200, 175], [27, 26, 23]]; let frame = 0;
  function paint() {
    frame = 0; if ($("v-home").hidden) { $("ground").style.backgroundColor = ""; return; }
    const end = document.querySelector("[data-backdrop-end]").getBoundingClientRect().top + scrollY;
    const s = Math.min(1, Math.max(0, scrollY / Math.max(1, end - innerHeight * .65))) * 3, i = Math.min(2, Math.floor(s));
    $("ground").style.backgroundColor = `rgb(${STOPS[i].map((v, k) => Math.round(v + (STOPS[i + 1][k] - v) * (s - i))).join(" ")})`;
  }
  function backdrop() { if (!frame) frame = requestAnimationFrame(paint); }
  addEventListener("scroll", backdrop, { passive: true }); addEventListener("resize", backdrop);

  /* ---- Phone menu: closes after a choice, a tap outside or Escape ---- */
  function menu(open) {
    const b = $("menu-btn"); if (open === !$("menu").hidden) return;
    $("menu").hidden = !open; b.setAttribute("aria-expanded", open); b.querySelector("[data-closed]").hidden = open; b.querySelector("[data-opened]").hidden = !open;
  }
  $("menu-btn").addEventListener("click", () => menu($("menu").hidden));
  document.addEventListener("click", e => { if (!e.target.closest("#menu-btn") && (!e.target.closest("#menu") || (e.target.closest("a,button") && !document.documentElement.classList.contains("editing")))) menu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("menu").hidden) { menu(false); $("menu-btn").focus(); } });
  matchMedia("(min-width:1024px)").addEventListener("change", () => menu(false));

  /* ---- Clicks and forms ---- */
  document.addEventListener("click", e => {
    if (document.documentElement.classList.contains("editing") && e.target.closest("[data-t],[data-i]")) return;
    const tn = e.target.closest("[data-town]"); if (tn && tn.dataset.town) setTown(tn.dataset.town);   // the link itself opens that town's store pages
    const ct = e.target.closest("[data-cat]"); if (ct && ct.matches("a") && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); return pickCat(ct); }
    const sh = e.target.closest("[data-shelf]"); if (sh) return toggleShelf(sh);
    const sl = e.target.closest("[data-slide]"); if (sl) { const r = sl.closest("section").querySelector("[data-row]"); r.scrollBy({ left: sl.dataset.slide * r.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); return; }
    const pk = e.target.closest("[data-pick]"); if (pk) return pickTown(pk.dataset.pick);
    if (e.target.closest("[data-skip-town]")) { skipped = true; try { sessionStorage.setItem(SKIP, "1"); } catch (x) {} askTown(); $("featured").scrollIntoView({ block: "start" }); return; }
    const j = e.target.closest("[data-jump]"); if (j) return jump(j.dataset.jump);
    const q = e.target.closest("[data-quick]"); if (q) { const f = q.closest("#v-other,#search").querySelector("[name=town]"); location.hash = href(f ? f.value : town, q.dataset.quick); }
  });
  document.addEventListener("submit", e => {
    if (e.target.matches("[data-search]")) { e.preventDefault(); const f = e.target.elements; if (f.town.value) setTown(f.town.value); location.hash = href(f.town.value, f.q.value.trim()); }
    if (e.target.id === "own-form") { e.preventDefault(); try { sessionStorage.setItem("kabungto_new_name", $("biz").value.trim()); } catch (x) {} location.href = "signup.html"; }
  });
  $("ask-list").addEventListener("change", e => { if (e.target.matches("[data-pick-list]") && e.target.value) pickTown(e.target.value); });
  $("town-top").addEventListener("change", e => { setTown(e.target.value); if (!$("v-other").hidden && /^#\/search/.test(location.hash)) { const P = new URLSearchParams(location.hash.split("?")[1]); location.hash = href(town, P.get("q"), P.get("cat")); } });
  $("biz").addEventListener("input", e => {
    const v = e.target.value.trim(), s = lower(v).replace(/\b(store|shop|eatery)\b/g, "").normalize("NFD").replace(/[^a-z0-9]/g, "").slice(0, 30);
    $("biz-name").textContent = v || "Aling Nena's Store"; $("biz-slug").textContent = v ? s || "yourpage" : "alingnena";
  });
  addEventListener("hashchange", route);


  /* ---- News today: 4 stories per tab. Local = the visitor's town and province, Regional = their region.
     Stories come from Admin → News (only published ones that haven't expired). ---- */
  const LEVELS = [["local", "Local"], ["regional", "Regional"], ["national", "National"], ["international", "International"]];
  let NEWS = [], NCATS = [], ADV = [], newsReady = false, newsFailed = false;
  const ago = d => { if (!d) return ""; const m = Math.max(0, (Date.now() - new Date(d)) / 6e4); return m < 60 ? (m < 2 ? "Just now" : Math.floor(m) + "m ago") : m < 1440 ? Math.floor(m / 60) + "h ago" : Math.floor(m / 1440) + "d ago"; };
  const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : "";
  function newsFor(level, T) {
    return NEWS.filter(n => n.level === level && (level === "local" ? T && (n.town_id ? n.town_id === T.id : n.province === T.province)
      : level === "regional" ? !T || !T.region || n.region === T.region : true));
  }
  function newsCard(n, pre) {
    const c = NCATS.find(x => x.code === n.category_code), url = safeUrl(n.url), tag = url ? "a" : "div";
    return `<${tag} ${url ? `href="${esc(url)}" target="_blank" rel="noopener noreferrer"` : ""} class="group flex w-[80%] shrink-0 snap-start flex-col rounded-[1.25rem] bg-card p-5 text-left ring-1 ring-ink/5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-34px_rgba(27,26,23,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay sm:w-auto">
      <div class="flex items-center justify-between gap-3">
        <span class="inline-flex min-w-0 items-center gap-1.5 rounded-full bg-clay/10 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-clay">${ic(c && IC[c.icon] ? c.icon : "newspaper", "h-3 w-3 shrink-0")}<span class="truncate">${pre ? esc(pre) + " · " : ""}${esc(c ? c.name : "News")}</span></span>
        <span class="shrink-0 text-xs text-muted-foreground">${ago(n.story_date || n.published_at)}</span></div>
      <div class="flex-1"><h3 class="mt-4 font-display text-[1.15rem] leading-snug text-ink">${esc(n.title)}</h3>
      ${n.summary ? `<p class="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">${esc(n.summary)}</p>` : ""}</div>
      <div class="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4 text-xs">
        <span class="min-w-0 truncate font-medium text-ink/70">${esc(n.source_name)}</span>
        ${url ? `<span class="inline-flex shrink-0 items-center gap-1 font-medium text-clay">Read${ic("external-link", "h-3.5 w-3.5 transition-transform group-hover:-translate-y-px group-hover:translate-x-px")}</span>` : ""}</div></${tag}>`;
  }
  /* Big carousel: the newest regional (the visitor's region), national and world stories. Turns every 7 seconds,
     stops while the mouse is on it or a finger touches it. Swipe on phones, Back / Next and dots everywhere. */
  const TOP_MAX = 8, TURN = 7000;
  /* Order of closeness: the visitor's town, its province, its region, the Philippines, the world.
     A closer story goes first only while it's fresh (days below); after that it moves behind the fresh ones.
     At most 2 national and 1 world story. With no town chosen: region (all), national and world. */
  const ORDER = ["town", "province", "region", "national", "world"], FRESH = { town: 3, province: 2, region: 2, national: 1, world: 1 }, CAP = { national: 2, world: 1 };
  const when_ = n => new Date(n.story_date || n.published_at || 0);
  function levelOf(n, T) {
    if (n.level === "local") return T && n.town_id === T.id ? "town" : T && !n.town_id && n.province && n.province === T.province ? "province" : "";
    if (n.level === "regional") return !T || !T.region || n.region === T.region ? "region" : "";
    return n.level === "national" ? "national" : "world";
  }
  function ranked(T) {
    const now = Date.now(), seen = {};
    return NEWS.map(n => ({ n, l: levelOf(n, T) })).filter(x => x.l).map(x => ({ ...x, f: (now - when_(x.n)) / 864e5 <= FRESH[x.l] }))
      .sort((a, b) => (b.f - a.f) || (ORDER.indexOf(a.l) - ORDER.indexOf(b.l)) || (when_(b.n) - when_(a.n)))
      .filter(x => (seen[x.l] = (seen[x.l] || 0) + 1) <= (CAP[x.l] || 99)).slice(0, TOP_MAX);
  }
  const where = (x, T) => x.l === "town" ? T.name : x.l === "province" ? x.n.province : x.l === "region" ? (x.n.region || "Regional").replace(/\s*\(.*\)$/, "") : x.l === "national" ? "Philippines" : "World";
  function slide(x, i, all, T) {
    const n = x.n, c = NCATS.find(x => x.code === n.category_code), url = safeUrl(n.url), icon = c && IC[c.icon] ? c.icon : "newspaper";
    return `<article class="relative flex min-h-[19rem] w-full shrink-0 snap-start flex-col overflow-hidden px-6 pb-4 pt-6 sm:px-8 sm:pt-8" aria-roledescription="slide" aria-label="${i + 1} of ${all}">
      <span aria-hidden="true" class="pointer-events-none absolute -bottom-12 -right-10 text-paper/[0.07]">${ic(icon, "h-72 w-72")}</span>
      <div class="relative flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
        <span class="inline-flex items-center gap-1.5 rounded-full bg-paper/10 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-paper">${ic(icon, "h-3 w-3")}${esc(c ? c.name : "News")}</span>
        <span class="inline-flex items-center gap-1 text-paper/70">${ic(x.l === "world" ? "globe" : "map-pin", "h-3 w-3")}${esc(where(x, T))} · ${ago(n.story_date || n.published_at)}</span></div>
      <h3 class="relative mt-6 max-w-xl font-display text-[clamp(1.6rem,3vw,2.35rem)] font-light leading-[1.1] tracking-[-0.01em]">${url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="outline-none after:absolute after:inset-0 after:content-[''] hover:underline hover:decoration-paper/40 hover:underline-offset-4 focus-visible:underline">${esc(n.title)}</a>` : esc(n.title)}</h3>
      ${n.summary ? `<p class="relative mt-3 max-w-lg line-clamp-3 text-[15px] leading-relaxed text-paper/70">${esc(n.summary)}</p>` : ""}
      <p class="relative mt-auto flex items-center gap-2 pt-6 text-xs text-paper/60"><span class="truncate font-medium text-paper/80">${esc(n.source_name)}</span>${url ? `<span class="inline-flex shrink-0 items-center gap-1 text-[#e9b49b]">Read${ic("external-link", "h-3.5 w-3.5")}</span>` : ""}</p></article>`;
  }
  function carousel(list, T) {
    if (!list.length) return `<div class="flex min-h-[19rem] flex-col justify-end rounded-[1.5rem] bg-ink p-8 text-paper sm:col-span-2"><p class="font-display text-2xl font-light">No top stories yet today.</p><p class="mt-2 text-sm text-paper/60">Check back later.</p></div>`;
    const btn = (d, icon, name) => `<button type="button" data-nslide="${d}" aria-label="${name}" class="grid h-9 w-9 place-items-center rounded-full border border-paper/25 text-paper transition-colors hover:bg-paper hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper">${ic(icon, "h-4 w-4")}</button>`;
    return `<div data-ncar class="relative flex flex-col overflow-hidden rounded-[1.5rem] bg-ink text-paper shadow-[0_40px_80px_-50px_rgba(27,26,23,0.7)] sm:col-span-2" role="region" aria-roledescription="carousel" aria-label="Top stories">
      <div data-ntrack class="slide-row flex flex-1 snap-x snap-mandatory overflow-x-auto" aria-live="off">${list.map((n, i) => slide(n, i, list.length, T)).join("")}</div>
      ${list.length > 1 ? `<div class="flex items-center justify-between gap-4 px-6 pb-6 sm:px-8"><div class="flex flex-wrap gap-1.5">${list.map((n, i) => `<button type="button" data-ndot="${i}" aria-label="Story ${i + 1}" class="h-1.5 rounded-full transition-all ${i ? "w-3 bg-paper/30" : "w-7 bg-paper"}"></button>`).join("")}</div>
        <div class="flex shrink-0 gap-2">${btn(-1, "arrow-left", "Back")}${btn(1, "arrow-right", "Next")}</div></div>` : ""}</div>`;
  }
  /* Advisory card: active notices of the visitor's town (Admin → Notices). Power, water, roads and classes come first. */
  const AKIND = { power: ["Power", "zap"], water: ["Water", "droplet"], transport: ["Road", "car"], classes: ["Classes", "graduation-cap"], weather: ["Weather", "cloud-rain"], general: ["Advisory", "megaphone"] };
  const AORDER = ["power", "water", "transport", "classes", "weather", "general"];
  function span(a) {
    const d = s => new Date(s), day = s => d(s).toLocaleDateString("en-PH", { weekday: "short", month: "short", day: "numeric" }), tm = s => d(s).toLocaleTimeString("en-PH", { hour: "numeric", minute: "2-digit" });
    if (!a.ends_at) return "From " + day(a.starts_at) + ", until further notice";
    return day(a.starts_at) === day(a.ends_at) ? `${day(a.starts_at)} · ${tm(a.starts_at)} to ${tm(a.ends_at)}` : `${day(a.starts_at)}, ${tm(a.starts_at)} to ${day(a.ends_at)}, ${tm(a.ends_at)}`;
  }
  function advisoryCard(list, T) {
    list = list.slice().sort((a, b) => AORDER.indexOf(a.kind) - AORDER.indexOf(b.kind));
    const a = list[0], k = AKIND[a.kind] || AKIND.general, src = safeUrl(a.source_url), rest = list.slice(1);
    return `<div class="flex flex-col rounded-[1.25rem] bg-card p-5 ring-2 ring-clay/60 max-sm:order-first">
      <div class="flex items-center justify-between gap-3">
        <span class="inline-flex items-center gap-1.5 rounded-full bg-clay px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-paper">${ic(k[1], "h-3 w-3")}Advisory · ${k[0]}</span>
        <span class="inline-flex items-center gap-1 text-xs text-muted-foreground">${ic("map-pin", "h-3 w-3")}${esc(T.name)}</span></div>
      <div class="flex-1"><h3 class="mt-4 font-display text-[1.15rem] leading-snug text-ink">${esc(a.label)}</h3>
        <p class="mt-2 inline-flex items-start gap-1.5 text-sm font-medium text-ink">${ic("clock", "mt-0.5 h-4 w-4 shrink-0 text-clay")}<span>${esc(span(a))}</span></p>
        <p class="mt-2 line-clamp-4 text-sm leading-relaxed text-muted-foreground">${esc(a.message)}</p>
        ${rest.length ? `<p class="mt-3 text-xs font-medium text-clay">Also today: ${rest.map(r => esc((AKIND[r.kind] || AKIND.general)[0] + ": " + r.label)).join(" · ")}</p>` : ""}</div>
      <div class="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4 text-xs">
        <span class="min-w-0 truncate font-medium text-ink/70">${a.source_name ? "Source: " + esc(a.source_name) : "ProudPlaza team"}</span>
        ${src ? `<a href="${esc(src)}" target="_blank" rel="noopener noreferrer" class="inline-flex shrink-0 items-center gap-1 font-medium text-clay hover:underline">Read${ic("external-link", "h-3.5 w-3.5")}</a>` : ""}</div></div>`;
  }
  let carTimer = 0, carHold = 0;
  function carIndex(tr) { return Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth)); }
  function carGo(i, smooth) {
    const tr = document.querySelector("[data-ntrack]"); if (!tr) return; const n = tr.children.length; i = (i + n) % n;
    tr.scrollTo({ left: i * tr.clientWidth, behavior: smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant" });
  }
  function carDots() {
    const tr = document.querySelector("[data-ntrack]"); if (!tr) return; const i = carIndex(tr);
    document.querySelectorAll("[data-ndot]").forEach((d, k) => { d.className = `h-1.5 rounded-full transition-all ${k === i ? "w-7 bg-paper" : "w-3 bg-paper/30 hover:bg-paper/60"}`; d.setAttribute("aria-current", k === i); });
  }
  function carStart() {
    clearInterval(carTimer); const car = document.querySelector("[data-ncar]"); if (!car || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    carTimer = setInterval(() => {
      const tr = document.querySelector("[data-ntrack]"); if (!tr || tr.children.length < 2) return clearInterval(carTimer);
      if (document.hidden || Date.now() < carHold || car.matches(":hover") || car.querySelector(":focus-visible")) return;
      carGo(carIndex(tr) + 1, true);
    }, TURN);
    car.addEventListener("pointerdown", () => carHold = Date.now() + 15000);
    car.querySelector("[data-ntrack]").addEventListener("scroll", () => requestAnimationFrame(carDots), { passive: true });
  }
  function news() {
    if (!$("news-list") || !newsReady) return;
    const T = townOf(town), box = h => `<div class="flex flex-col items-start justify-center rounded-[1.25rem] border-2 border-dashed border-ink/15 p-8 sm:col-span-2 lg:col-span-4">${h}</div>`;
    if (newsFailed) { $("news-list").innerHTML = box(`<p class="text-sm text-muted-foreground">News couldn't load. Please check your internet and open the page again.</p>`); return; }
    const top = ranked(T), adv = T ? ADV.filter(a => a.town_id === T.id) : [];
    const tile = "flex w-[80%] shrink-0 snap-start flex-col rounded-[1.25rem] p-6 sm:w-auto";
    const local = !T ? `<div class="${tile} justify-end border-2 border-dashed border-ink/15"><p class="font-display text-2xl leading-tight text-ink">Local news</p><p class="mt-2 text-sm text-muted-foreground">Which town are you in?</p>
          <div class="mt-4 flex flex-wrap gap-2">${TOWNS.filter(t => !t.sample).map(t => `<button type="button" data-news-town="${esc(t.slug)}" class="rounded-full border border-ink/20 px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">${esc(t.name)}</button>`).join("")}</div></div>`
      : adv.length ? ""
      : `<div class="${tile} justify-end bg-card ring-1 ring-ink/5"><span class="grid h-10 w-10 place-items-center rounded-full bg-clay/10 text-clay">${ic("check", "h-5 w-5")}</span><p class="mt-4 font-display text-xl leading-tight text-ink">No advisories in ${esc(T.name)} today.</p><p class="mt-2 text-sm leading-relaxed text-muted-foreground">Power, water, road and class advisories for your town show here.</p><a href="${href(T.slug)}" class="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-clay hover:underline">${ic("siren", "h-4 w-4")}${esc(T.name)} hotlines</a></div>`;
    const more = `<a href="news.html" class="group ${tile} justify-end border-2 border-dashed border-ink/15 text-ink transition-colors hover:border-ink/50"><span class="font-display text-2xl leading-tight">More news</span><span class="mt-2 text-sm leading-relaxed text-muted-foreground">Local, regional, national and world stories, sorted by topic.</span><span class="mt-5 inline-flex items-center gap-2 text-sm font-medium text-clay">See all news${ic("arrow-right", "h-4 w-4 transition-transform group-hover:translate-x-0.5")}</span></a>`;
    /* An advisory for the visitor's town goes first: beside the carousel on computers, above it on phones */
    $("news-list").innerHTML = carousel(top, T) + (adv.length ? advisoryCard(adv, T) + `<div class="contents">${more.replace("w-[80%]", "w-full")}</div>`
      : `<div class="slide-row -mx-5 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 sm:contents">${local}${more}</div>`);
    carStart();
  }
  async function loadNews() {
    try {
      [NEWS, NCATS] = await Promise.all([
        K.get("news_items", "select=id,title,summary,url,source_name,level,town_id,province,region,category_code,story_date,published_at&order=published_at.desc&limit=120"),
        K.get("news_categories", "select=code,name,icon&is_active=eq.true&order=sort")]);
      ADV = await K.get("notices", "select=id,town_id,label,message,kind,starts_at,ends_at,source_name,source_url&order=sort,starts_at").catch(() => []);   // only active, published ones come back
    } catch (e) { console.error(e); newsFailed = true; }
    newsReady = true; news();
  }
  document.addEventListener("click", e => {
    const sl = e.target.closest("[data-nslide]"); if (sl) { carHold = Date.now() + 15000; const tr = document.querySelector("[data-ntrack]"); return carGo(carIndex(tr) + Number(sl.dataset.nslide), true); }
    const dt = e.target.closest("[data-ndot]"); if (dt) { carHold = Date.now() + 15000; return carGo(Number(dt.dataset.ndot), true); }
    const w = e.target.closest("[data-news-town]"); if (w) setTown(w.dataset.newsTown);
  });
  $("news-list").addEventListener("keydown", e => { if (/^Arrow(Left|Right)$/.test(e.key) && e.target.closest("[data-ncar]")) { const tr = document.querySelector("[data-ntrack]"); e.preventDefault(); carGo(carIndex(tr) + (e.key === "ArrowRight" ? 1 : -1), true); } });

  /* ---- Load everything ---- */
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const groupOf = c => !c ? "Stores" : /^(karinderya|panaderya)$/.test(c.template) ? "Food" : ({ health: "Clinics", school: "Schools", service: "Services", office: "Offices" })[c.type_code] || "Stores";
  async function load() {
    let samples = true;
    try {
      const [towns, cats, set] = await Promise.all([K.get("towns", "select=id,slug,name,province,region&is_active=eq.true&order=sort"), K.get("categories", "select=id,name,type_code,template"), K.get("app_settings", "select=value&key=eq.show_sample_stores")]);
      samples = !set.length || set[0].value !== false;
      TOWNS = towns.map(t => ({ ...t, open: true, near: [] }));
      HOT = await K.get("hotlines", "select=town_id,name,number,last_checked&order=sort").catch(() => []);   // 911 still shows if this fails
      const stores = (await K.get("stores_view", "select=id,slug,name,tagline,category_id,town_id,is_featured&is_live=eq.true")).filter(s => !/^sample-/.test(s.slug));
      const ids = stores.map(s => s.id).join(",");
      const [items, photos] = ids ? await Promise.all([K.get("items", `select=store_id,name,is_best&store_id=in.(${ids})&order=is_best.desc,sort,name`), K.get("store_photos", `select=store_id,kind,path&kind=in.(cover,logo)&store_id=in.(${ids})`)]) : [[], []];
      PLACES = stores.map(s => {
        const c = cats.find(x => x.id === s.category_id), t = towns.find(x => x.id === s.town_id), ph = k => (photos.find(p => p.store_id === s.id && p.kind === k) || {}).path;
        return { slug: s.slug, name: s.name, tagline: s.tagline || "", town: t ? t.slug : "", group: groupOf(c), words: c ? c.name : "", featuredIn: s.is_featured && t ? [t.slug] : [], offers: items.filter(i => i.store_id === s.id).map(i => i.name), photo: K.photoUrl(ph("cover") || ph("logo")) };
      });
    } catch (e) { console.error(e); failed = true; if (!TOWNS.length) TOWNS = [{ slug: KABUNGTO.town, name: "Dagami", province: "Leyte", open: true, near: [] }]; }
    if (samples && window.KABUNGTO_SAMPLES) {
      KABUNGTO_SAMPLES.towns.forEach(t => { if (!townOf(t.slug)) { TOWNS.push({ ...t, sample: true }); t.near.forEach(n => { const x = townOf(n); if (x && x.open && !x.near.includes(t.slug)) x.near.push(t.slug); }); } });
      PLACES = PLACES.concat(KABUNGTO_SAMPLES.places);
    }
    shuffle(PLACES); ready = true;   // everyone gets a turn at the front
    if (!townOf(town)) town = "";
    showTown(); showTowns(); if (!$("v-other").hidden) route();
    if (/^#[a-z]+$/.test(location.hash)) jump(location.hash.slice(1));
  }
  async function loadContent() {
    try { const c = await K.get("rpc/site_page", "p_page=home"); if (window.KabungtoEdit && KabungtoEdit.on) return; try { localStorage.setItem(CKEY, JSON.stringify(c || {})); } catch (e) {} if (JSON.stringify(c || {}) !== JSON.stringify(content)) applyContent(c || {}); }
    catch (e) { console.warn("Page texts not loaded", e); }
  }
  /* Site logo or first letter of the site name */
  async function showLogo() {
    await K.refreshSite();
    const rows = await K.get("app_settings", "select=value&key=eq.site_logo").catch(() => []), l = rows[0] && rows[0].value;
    document.querySelectorAll("[data-logo]").forEach(e => { if (l) { e.innerHTML = `<img src="${K.mediaUrl(l)}" alt="" class="h-full w-full object-cover">`; } else e.textContent = K.siteName().charAt(0).toUpperCase(); });
    applyContent(content, document.documentElement.classList.contains("editing"));
  }

  $("words").innerHTML = [0, 1].map(r => WORDS.map(w => `<span class="flex items-center" ${r ? 'aria-hidden="true"' : ""}><span class="px-5 text-[0.72rem] uppercase tracking-[0.22em] text-ink/70">${w}</span><span class="h-1 w-1 rounded-full bg-clay/50"></span></span>`).join("")).join("");
  document.querySelectorAll("[data-logo]").forEach(e => e.textContent = K.siteName().charAt(0).toUpperCase());
  if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .4 }); document.querySelectorAll(".reveal").forEach(e => io.observe(e)); }
  else document.querySelectorAll(".reveal").forEach(e => e.classList.add("in"));
  applyContent(content); showTown(); route(); load().then(loadNews); loadContent(); showLogo();

  /* ---- Edit mode: loads only when someone is logged in on this browser; js/edit.js then checks for an admin ---- */
  window.KabungtoHome = { DEF, MORE, readPos, place, imgSrc, apply: applyContent, get content() { return content; }, ic };
  let logged = false; try { logged = Object.keys(localStorage).some(k => /^sb-.*-auth-token$/.test(k)); } catch (e) {}
  if (logged) { const a = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.body.append(s); }); a("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2").then(() => a("js/edit.js?v=83f3c89f")).catch(e => console.warn("Edit mode not loaded", e)); }
  else if (/[?&]edit=1/.test(location.search)) location.replace("login.html");
})();

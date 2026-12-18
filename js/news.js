/* ===== NEWS PAGE (news.html) =====
   Every published story that hasn't expired, by level and category. Stories come from Admin → News.
   Local = the visitor's town and its province, Regional = the town's region. The town is the same one
   chosen on the front page (remembered on this phone or computer). */
(function () {
  const $ = id => document.getElementById(id), esc = K.esc;
  const IC = {"arrow-right": "<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>", "arrow-down": "<path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/>", "arrow-up-right": "<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>", "arrow-left": "<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>", "chevron-down": "<path d=\"m6 9 6 6 6-6\"/>", "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>", "search-x": "<path d=\"m13.5 8.5-5 5\"/><path d=\"m8.5 8.5 5 5\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/>", "phone": "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"/>", "check": "<path d=\"M20 6 9 17l-5-5\"/>", "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>", "undo-2": "<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/>", "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>", "image-up": "<path d=\"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21\"/><path d=\"m14 19.5 3-3 3 3\"/><path d=\"M17 22v-5.5\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/>", "history": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>", "siren": "<path d=\"M7 18v-6a5 5 0 1 1 10 0v6\"/><path d=\"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z\"/><path d=\"M21 12h1\"/><path d=\"M18.5 4.5 18 5\"/><path d=\"M2 12h1\"/><path d=\"M12 2v1\"/><path d=\"m4.929 4.929.707.707\"/><path d=\"M12 12v6\"/>", "menu": "<path d=\"M4 6h16\"/><path d=\"M4 12h16\"/><path d=\"M4 18h16\"/>", "x": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>", "star": "<path d=\"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z\"/>", "log-in": "<path d=\"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\"/><path d=\"m10 17 5-5-5-5\"/><path d=\"M15 12H3\"/>", "pause": "<rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/><rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/>", "play": "<path d=\"m6 3 14 9-14 9V3z\"/>", "plus": "<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>", "newspaper": "<path d=\"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2\"/><path d=\"M18 14h-8\"/><path d=\"M15 18h-5\"/><path d=\"M10 6h8v4h-8V6Z\"/>", "megaphone": "<path d=\"m3 11 18-5v12L3 14v-3z\"/><path d=\"M11.6 16.8a3 3 0 1 1-5.8-1.6\"/>", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>", "palmtree": "<path d=\"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4\"/><path d=\"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3\"/><path d=\"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35\"/><path d=\"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14\"/>", "cloud-rain": "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/><path d=\"M16 14v6\"/><path d=\"M8 14v6\"/><path d=\"M12 16v6\"/>", "briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>", "trending-up": "<polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\"/><polyline points=\"16 7 22 7 22 13\"/>", "tv": "<rect width=\"20\" height=\"15\" x=\"2\" y=\"7\" rx=\"2\" ry=\"2\"/><polyline points=\"17 2 12 7 7 2\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>", "external-link": "<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3\"/>"};
  const ic = (n, c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${c}">${IC[n]}</svg>`;
  const LEVELS = [["local", "Local"], ["regional", "Regional"], ["national", "National"], ["international", "International"]];
  const GROUPS = ["Stores", "Food", "Clinics", "Schools", "Offices", "Services"];
  const KEY = "kabungto_my_town", NTAB = "proudplaza_news_tab";
  let TOWNS = [], NEWS = [], NCATS = [], ready = false, failed = false, cat = "";
  let town = ""; try { town = localStorage.getItem(KEY) || ""; } catch (e) {}
  let ntab = new URLSearchParams(location.search).get("tab") || ""; try { ntab = ntab || sessionStorage.getItem(NTAB) || "local"; } catch (e) { ntab = ntab || "local"; }
  if (!LEVELS.some(l => l[0] === ntab)) ntab = "local";
  const townOf = s => TOWNS.find(t => t.slug === s);

  const ago = d => { if (!d) return ""; const m = Math.max(0, (Date.now() - new Date(d)) / 6e4); return m < 60 ? (m < 2 ? "Just now" : Math.floor(m) + "m ago") : m < 1440 ? Math.floor(m / 60) + "h ago" : Math.floor(m / 1440) + "d ago"; };
  const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : "";
  function newsFor(level, T) {
    return NEWS.filter(n => n.level === level && (level === "local" ? T && (n.town_id ? n.town_id === T.id : n.province === T.province)
      : level === "regional" ? !T || !T.region || n.region === T.region : true));
  }
  function scope(level, T) {
    return level === "local" ? (T ? `${esc(T.name)} and ${esc(T.province)}` : "Your town")
      : level === "regional" ? (T && T.region ? esc(T.region) : "All regions")
      : level === "national" ? "Across the Philippines" : "Hand-picked world news";
  }
  function card(n) {
    const c = NCATS.find(x => x.code === n.category_code), url = safeUrl(n.url), tag = url ? "a" : "div";
    return `<${tag} ${url ? `href="${esc(url)}" target="_blank" rel="noopener noreferrer"` : ""} class="group flex flex-col rounded-[1.25rem] bg-card p-5 text-left ring-1 ring-ink/5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-34px_rgba(27,26,23,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay sm:p-6">
      <div class="flex items-center justify-between gap-3">
        <span class="inline-flex min-w-0 items-center gap-1.5 rounded-full bg-clay/10 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-clay">${ic(c && IC[c.icon] ? c.icon : "newspaper", "h-3 w-3 shrink-0")}<span class="truncate">${esc(c ? c.name : "News")}</span></span>
        <span class="shrink-0 text-xs text-muted-foreground">${ago(n.story_date || n.published_at)}</span></div>
      <div class="flex-1"><h2 class="mt-4 font-display text-xl leading-snug text-ink">${esc(n.title)}</h2>
      ${n.summary ? `<p class="mt-2 text-sm leading-relaxed text-muted-foreground">${esc(n.summary)}</p>` : ""}</div>
      <div class="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4 text-xs">
        <span class="min-w-0 truncate font-medium text-ink/70">${esc(n.source_name)}</span>
        ${url ? `<span class="inline-flex shrink-0 items-center gap-1 font-medium text-clay">Read on their website${ic("external-link", "h-3.5 w-3.5 transition-transform group-hover:-translate-y-px group-hover:translate-x-px")}</span>` : ""}</div></${tag}>`;
  }
  const box = h => `<div class="flex flex-col items-start justify-center rounded-[1.25rem] border-2 border-dashed border-ink/15 p-8 sm:col-span-2 lg:col-span-3">${h}</div>`;

  function show() {
    const T = townOf(town);
    $("town-top").innerHTML = `<option value="">Choose town</option>` + TOWNS.map(t => `<option value="${esc(t.slug)}" ${t.slug === town ? "selected" : ""}>${esc(t.name)}</option>`).join("");
    $("news-tabs").innerHTML = LEVELS.map(([k, name]) => `<button type="button" role="tab" data-ntab="${k}" aria-selected="${k === ntab}" class="shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${k === ntab ? "bg-ink text-paper" : "border border-ink/15 text-ink hover:border-ink/50"}">${name}</button>`).join("");
    $("news-scope").innerHTML = ic(ntab === "international" ? "globe" : "map-pin", "h-4 w-4 text-clay") + `<span>${scope(ntab, T)}</span>`;
    if (!ready) return;
    if (failed) { $("news-cats").innerHTML = ""; $("news-list").innerHTML = box(`<p class="text-sm text-muted-foreground">News couldn't load. Please check your internet and open the page again.</p>`); return; }
    if (ntab === "local" && !T) {
      $("news-cats").innerHTML = "";
      $("news-list").innerHTML = box(`<p class="font-display text-2xl leading-tight text-ink">Which town are you in?</p><p class="mt-2 text-sm text-muted-foreground">Pick your town to see its local news. We'll remember it next time.</p>
        <div class="mt-5 flex flex-wrap gap-2.5">${TOWNS.map(t => `<button type="button" data-news-town="${esc(t.slug)}" class="rounded-full border border-ink/20 px-5 py-2.5 text-[15px] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">${esc(t.name)}</button>`).join("")}</div>`);
      return;
    }
    const all = newsFor(ntab, T), here = NCATS.filter(c => all.some(n => n.category_code === c.code));
    if (cat && !here.some(c => c.code === cat)) cat = "";
    const chip = (code, name, n) => `<button type="button" data-ncat="${code}" aria-pressed="${code === cat}" class="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${code === cat ? "bg-clay text-paper" : "bg-card text-ink ring-1 ring-ink/10 hover:ring-ink/40"}">${esc(name)}<span class="${code === cat ? "text-paper/75" : "text-muted-foreground"}">${n}</span></button>`;
    $("news-cats").innerHTML = here.length > 1 ? chip("", "All", all.length) + here.map(c => chip(c.code, c.name, all.filter(n => n.category_code === c.code).length)).join("") : "";
    const list = all.filter(n => !cat || n.category_code === cat);
    $("news-list").innerHTML = list.length ? list.map(card).join("")
      : box(`<p class="font-display text-xl leading-tight text-ink">No ${LEVELS.find(l => l[0] === ntab)[1].toLowerCase()} news yet today.</p><p class="mt-2 text-sm text-muted-foreground">Check back later, or look at the other tabs.</p>`);
  }
  function setTab(k) { ntab = k; cat = ""; try { sessionStorage.setItem(NTAB, k); } catch (e) {} history.replaceState(null, "", "news.html?tab=" + k); show(); }
  function setTown(t) { town = townOf(t) ? t : ""; try { localStorage.setItem(KEY, town); } catch (e) {} show(); }

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-ntab]"); if (t) { setTab(t.dataset.ntab); $("news-tabs").querySelector(`[data-ntab="${ntab}"]`).focus(); return; }
    const c = e.target.closest("[data-ncat]"); if (c) { cat = c.dataset.ncat; show(); return; }
    const w = e.target.closest("[data-news-town]"); if (w) setTown(w.dataset.newsTown);
    if (!e.target.closest("#menu-btn") && (!e.target.closest("#menu") || e.target.closest("a,button"))) menu(false);
  });
  $("news-tabs").addEventListener("keydown", e => {
    if (!/^Arrow(Left|Right)$/.test(e.key)) return; const i = LEVELS.findIndex(l => l[0] === ntab), n = (i + (e.key === "ArrowRight" ? 1 : 3)) % 4;
    e.preventDefault(); setTab(LEVELS[n][0]); $("news-tabs").querySelector(`[data-ntab="${ntab}"]`).focus();
  });
  $("town-top").addEventListener("change", e => setTown(e.target.value));

  /* ---- Phone menu ---- */
  function menu(open) {
    const b = $("menu-btn"); if (open === !$("menu").hidden) return;
    $("menu").hidden = !open; b.setAttribute("aria-expanded", open); b.querySelector("[data-closed]").hidden = open; b.querySelector("[data-opened]").hidden = !open;
  }
  $("menu-btn").addEventListener("click", () => menu($("menu").hidden));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("menu").hidden) { menu(false); $("menu-btn").focus(); } });

  /* ---- Load ---- */
  async function load() {
    try {
      const [towns, news, cats] = await Promise.all([
        K.get("towns", "select=id,slug,name,province,region&is_active=eq.true&order=sort"),
        K.get("news_items", "select=id,title,summary,url,source_name,level,town_id,province,region,category_code,story_date,published_at&order=published_at.desc&limit=300"),
        K.get("news_categories", "select=code,name,icon&is_active=eq.true&order=sort")]);
      TOWNS = towns; NEWS = news; NCATS = cats;
    } catch (e) { console.error(e); failed = true; }
    if (!townOf(town)) town = "";
    const hot = townOf(town) || TOWNS[0];
    if (hot) document.querySelectorAll("#hot-link,[data-hot]").forEach(a => a.href = "index.html#/search?town=" + encodeURIComponent(hot.slug));
    if (hot) $("hot-link").textContent = document.querySelector("[data-hot-name]").textContent = hot.name + " hotlines";
    $("foot-towns").innerHTML = TOWNS.map(t => `<li><a class="hover:text-paper" href="index.html#/search?town=${esc(t.slug)}">${esc(t.name)}</a></li>`).join("");
    $("foot-cats").innerHTML = GROUPS.map(c => `<li><a class="hover:text-paper" href="index.html#/search?cat=${c}">${c}</a></li>`).join("") + `<li><a class="hover:text-paper" href="news.html">News</a></li>`;
    ready = true; show();
  }
  async function logo() {
    await K.refreshSite();
    const rows = await K.get("app_settings", "select=value&key=eq.site_logo").catch(() => []), l = rows[0] && rows[0].value;
    document.querySelectorAll("[data-logo]").forEach(e => { if (l) e.innerHTML = `<img src="${K.mediaUrl(l)}" alt="" class="h-full w-full object-cover">`; else e.textContent = K.siteName().charAt(0).toUpperCase(); });
  }
  document.querySelectorAll("[data-logo]").forEach(e => e.textContent = K.siteName().charAt(0).toUpperCase());
  show(); load(); logo();
})();

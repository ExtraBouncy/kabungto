/* ===== EDIT MODE for the main front page (admins only) =====
   Loaded by js/home.js only when someone is logged in on this browser, and it stops unless they are an admin.
   The database also refuses a publish from anyone else (table site_pages).
   Changes stay on this device until "Publish". Every publish is kept as a version. */
(async function () {
  const H = window.KabungtoHome, sb = K.sb(), esc = K.esc, ic = H.ic, root = document.documentElement;
  if (!sb) return;
  const wants = /[?&]edit=1/.test(location.search);
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { if (wants) location.replace("login.html"); return; }
  const { data: me } = await sb.from("staff").select("role").eq("user_id", session.user.id).maybeSingle();
  if (!me || me.role !== "admin") return;

  const KEY = "kabungto_home_draft";
  const E = window.KabungtoEdit = { on: false };
  let live = {}, draft = null, undo = [], busy = false, remembered = true;
  const same = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
  const changed = () => !!draft && !same(draft, live);

  /* ---- Bar and windows ---- */
  const box = document.createElement("div");
  box.innerHTML = `<div class="pointer-events-none fixed inset-x-2 bottom-4 z-50 flex flex-col items-center gap-2 [&>*]:pointer-events-auto">
      <p id="ed-msg" role="status" class="rounded-full bg-paper px-4 py-1.5 text-center text-xs font-medium text-ink shadow-lg" hidden></p>
      <div id="ed-bar" class="flex max-w-full flex-wrap items-center justify-center rounded-[1.6rem] bg-ink p-1.5 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.6)] ring-1 ring-paper/25"></div></div>
    <dialog id="ed-dlg" class="w-[min(27rem,calc(100vw-2rem))] rounded-[1.5rem] bg-background p-6 text-ink shadow-2xl backdrop:bg-ink/60"></dialog>`;
  document.body.append(box);
  const bar = box.querySelector("#ed-bar"), dlg = box.querySelector("#ed-dlg"), msg = box.querySelector("#ed-msg");
  let mt; const say = (t, ms) => { msg.textContent = t; msg.hidden = !t; clearTimeout(mt); if (ms) mt = setTimeout(() => say(E.on ? TIP : ""), ms); };
  const TIP = "Click any outlined text to type. Click a photo to change, move or zoom it.";
  const btn = (id, icon, label, main) => `<button type="button" data-ed="${id}" class="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-medium transition-colors disabled:opacity-40 sm:gap-2 sm:px-4 sm:text-sm ${main ? "bg-clay text-paper hover:bg-paper hover:text-ink" : "text-paper hover:bg-paper/15"}">${ic(icon, "h-4 w-4")}${label}</button>`;
  let drawn = "";
  function draw() {
    const mode = (E.on ? "on" : changed() ? "more" : "off") + busy;
    if (mode !== drawn) bar.innerHTML = !E.on ? btn("start", "pencil", changed() ? "Continue editing" : "Edit page")
      : btn("undo", "undo-2", "Undo") + btn("old", "history", "Versions") + btn("exit", "arrow-left", "Exit") + btn("publish", "check", busy ? "Publishing…" : "Publish", 1);
    drawn = mode;
    const off = (id, v) => { const x = bar.querySelector(`[data-ed=${id}]`); if (x) x.disabled = v; };   // same buttons stay in place, so a click right after typing still counts
    off("undo", busy || !undo.length); off("publish", busy || !changed());
  }
  document.addEventListener("input", e => { if (E.on && !busy && e.target.matches("[data-t]")) bar.querySelectorAll("[data-ed=undo],[data-ed=publish]").forEach(b => b.disabled = false); });
  const keep = () => { remembered = true; try { changed() ? localStorage.setItem(KEY, JSON.stringify(draft)) : localStorage.removeItem(KEY); } catch (e) { remembered = false; say("This browser can't remember your changes. Publish before you close the page."); } };
  function show() { H.apply(draft, true); mark(); draw(); more(); }
  function set(k, v) { undo.push(draft); draft = { ...draft }; if (v == null) delete draft[k]; else draft[k] = v; keep(); show(); }

  /* ---- Typing on the page ---- */
  const shown = k => (draft[k] ?? H.DEF[k]).split("Kabungto.ph").join(K.siteName());
  function mark() {
    document.querySelectorAll("[data-t]").forEach(e => {
      if (E.on) { e.setAttribute("contenteditable", "plaintext-only"); if (e.contentEditable !== "plaintext-only") e.contentEditable = "true"; e.spellcheck = false; }
      else { e.removeAttribute("contenteditable"); e.removeAttribute("spellcheck"); }
    });
    document.querySelectorAll("[data-i]").forEach(e => { if (E.on) { e.tabIndex = 0; e.title = "Click to change, move or zoom this photo"; } else { e.removeAttribute("tabindex"); e.removeAttribute("title"); } });
  }
  document.addEventListener("click", e => {
    if (!E.on) return;
    const t = e.target.closest("[data-t]"), i = e.target.closest("[data-i]") || (e.target.matches("[data-blur]") && e.target.parentElement.querySelector(":scope > [data-i]"));
    if (t) { e.preventDefault(); if (document.activeElement !== t) t.focus(); }
    if (i) { e.preventDefault(); photo(i.dataset.i); }
  }, true);
  document.addEventListener("keydown", e => {
    if (!E.on) return;
    if (e.target.matches("[data-i]") && e.key === "Enter") return photo(e.target.dataset.i);
    if (!e.target.matches("[data-t]")) return;
    if (e.key === "Enter") { e.preventDefault(); e.target.blur(); }
    if (e.key === "Escape") { e.target.textContent = shown(e.target.dataset.t); e.target.blur(); }
    if (e.key === " " && e.target.closest("button")) { e.preventDefault(); document.execCommand("insertText", false, " "); }
  });
  document.addEventListener("keyup", e => { if (E.on && e.key === " " && e.target.closest("[data-t]")) e.preventDefault(); });
  document.addEventListener("focusout", e => {
    const el = e.target; if (!E.on || !el.matches || !el.matches("[data-t]")) return;
    const k = el.dataset.t, v = el.textContent.replace(/\s+/g, " ").trim();
    if (!v || v === shown(k)) { el.textContent = shown(k); draw(); return; }
    set(k, v === H.DEF[k] ? null : v.slice(0, 600));
  });

  /* ---- Photos (made smaller first; uploaded when you publish) ---- */
  async function shrink(f) {
    const b = await createImageBitmap(f), s = Math.min(1, 1800 / Math.max(b.width, b.height)), c = document.createElement("canvas");
    c.width = Math.round(b.width * s); c.height = Math.round(b.height * s);
    const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", .82);
  }
  /* Extra photos for the moving gallery (4 to 6): small boxes under the three photos, only in Edit mode */
  function more() {
    let row = document.getElementById("ed-more"); if (!E.on) { if (row) row.remove(); return; }
    if (!row) { row = document.createElement("div"); row.id = "ed-more"; row.className = "mx-auto mt-5 max-w-xl rounded-2xl border border-dashed border-ink/25 p-4 text-center"; document.getElementById("hero-gallery").after(row); row.onclick = e => { const b = e.target.closest("[data-more]"); if (b) photo(b.dataset.more); }; }
    row.innerHTML = `<p class="text-sm font-medium text-ink">More photos for the moving gallery</p><p class="mt-1 text-xs text-muted-foreground">Optional. The photos move when you exit Edit mode.</p><div class="mt-3 flex justify-center gap-3">${H.MORE.map((k, i) => `<button type="button" data-more="${k}" aria-label="${draft[k] ? "Change" : "Add"} photo ${i + 4}" class="grid h-24 w-20 place-items-center overflow-hidden rounded-xl border border-ink/20 bg-card text-xs text-muted-foreground transition-colors hover:border-clay hover:text-clay">${draft[k] ? `<img src="${esc(H.imgSrc(draft[k]))}" alt="" class="h-full w-full object-cover">` : `<span class="grid place-items-center gap-1">${ic("plus", "h-5 w-5")}Photo ${i + 4}</span>`}</button>`).join("")}</div>`;
  }

  /* Photo window: choose, drag to move, zoom. Nothing changes on the page until "Done". */
  function photo(k) {
    const extra = H.MORE.includes(k), real = document.querySelector(`[data-i="${extra ? "hero.photo1" : k}"]`), frame = real.parentElement, gal = frame.closest(".hero-gallery");
    const F = { w: frame.offsetWidth, h: frame.offsetHeight }, seen = gal ? Math.min(F.h, gal.getBoundingClientRect().bottom - frame.getBoundingClientRect().top) : F.h;   // front page photos run past the bottom edge
    let val = draft[k] ?? null, pos = H.readPos(draft[k + "@pos"]);
    dlg.innerHTML = `<h2 class="font-display text-2xl">${extra && !draft[k] ? "Add a photo" : "Change this photo"}</h2>
      <div id="ed-crop" tabindex="0" role="group" aria-label="Photo position. Drag, or use the arrow keys." class="relative mx-auto mt-4 cursor-move touch-none select-none overflow-hidden rounded-xl bg-ink/10 outline-none focus-visible:ring-2 focus-visible:ring-clay"><div class="absolute left-0 top-0 overflow-hidden"><img alt="" draggable="false" class="pointer-events-none h-full w-full max-w-none object-cover"></div></div>
      <p class="mt-3 text-center text-xs text-muted-foreground">Drag the photo to move it. Slide left to show more of it.</p>
      <label class="mt-3 flex items-center gap-3 text-sm">Zoom<input type="range" min="1" max="3" step="0.01" class="h-8 w-full cursor-pointer" style="accent-color:hsl(var(--clay))"><output class="w-11 shrink-0 text-right tabular-nums"></output></label>
      <button type="button" data-d="mid" class="mx-auto mt-1 block rounded-full border border-ink/20 px-4 py-1.5 text-xs font-medium transition-colors hover:border-ink">Center</button>
      <p role="alert" class="text-sm text-clay"></p>
      <div class="mt-3 grid grid-cols-2 gap-2 text-sm font-medium">
        <label class="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-ink/20 px-3 py-3 transition-colors focus-within:ring-2 focus-within:ring-clay hover:border-ink">${ic("image-up", "h-4 w-4 shrink-0")} New photo<input type="file" accept="image/*" class="sr-only"></label>
        <button type="button" data-d="done" class="flex items-center justify-center gap-2 rounded-xl bg-ink px-3 py-3 text-paper transition-colors hover:bg-clay">${ic("check", "h-4 w-4 shrink-0")} Done</button></div>
      <div class="mt-4 flex justify-between text-sm"><button type="button" data-d="orig" class="underline underline-offset-4 disabled:opacity-40">${extra ? "Remove this photo" : "Use the original"}</button><button type="button" data-d="close" class="font-medium">Cancel</button></div>`;
    const $ = q => dlg.querySelector(q), crop = $("#ed-crop"), inner = crop.firstElementChild, img = inner.firstElementChild, zoom = $("[type=range]"), file = $("[type=file]");
    dlg.showModal();
    const s = Math.min((dlg.clientWidth - 48) / F.w, Math.max(160, Math.min(320, innerHeight - 420)) / seen);
    crop.style.width = F.w * s + "px"; crop.style.height = seen * s + "px"; inner.style.width = F.w * s + "px"; inner.style.height = F.h * s + "px"; inner.style.setProperty("--cut", (F.h - seen) * s + "px");
    const shape = () => !img.hidden && img.naturalWidth ? Math.round(img.naturalWidth / img.naturalHeight * 1000) / 1000 : 0;
    const paint = () => {
      const r = shape(), fr = F.w / F.h; if (r) zoom.min = Math.min(1, Math.max(.2, Math.floor(Math.min(r / fr, fr / r) * 100) / 100));   // smallest zoom = the whole photo shows
      H.place(img, pos); zoom.value = pos.z; $("output").textContent = Math.round(pos.z * 100) + "%"; $("[data-d=orig]").disabled = val == null && !pos.r && pos.z === 1 && pos.x === 50 && pos.y === 50;
    };
    /* Size of the photo at a zoom, and the window people see (both in pixels of this small view) */
    const view = () => ({ w: inner.clientWidth, h: crop.clientHeight }), size = z => { const r = shape(), w = Math.max(inner.clientWidth, inner.clientHeight * r) * z; return { w, h: w / r }; };
    const spot = () => {   // top left corner of the photo now
      const V = view(), S = size(pos.z); if (pos.r) return { l: (V.w - S.w) * pos.x / 100, t: (V.h - S.h) * pos.y / 100 };
      return { l: (V.w - S.w) * pos.x / 100, t: (inner.clientHeight - S.h) * pos.y / 100 };
    };
    function put(l, t, z) {   // keep the photo against the edges, or inside them when zoomed out
      const V = view(), S = size(z), part = (a, gap) => Math.abs(gap) < 1 ? 50 : Math.min(100, Math.max(0, a / gap * 100));
      pos = { x: part(l, V.w - S.w), y: part(t, V.h - S.h), z, r: shape() }; paint();
    }
    const move = (dx, dy) => { if (!shape()) return; const c = spot(); put(c.l + dx, c.t + dy, pos.z); };
    const zoomTo = z => { if (!shape()) return; const V = view(), c = spot(), k = z / pos.z; put(V.w / 2 - (V.w / 2 - c.l) * k, V.h / 2 - (V.h / 2 - c.t) * k, z); };
    const load = () => { const v = val ?? H.DEF[k]; img.hidden = !v; if (v) img.src = H.imgSrc(v); else img.removeAttribute("src"); paint(); }; img.onload = paint;
    const center = () => { pos = { x: 50, y: 50, z: 1, r: 0 }; };
    let last = null;
    crop.ondragstart = e => e.preventDefault();
    crop.onpointerdown = e => { last = [e.clientX, e.clientY]; crop.setPointerCapture(e.pointerId); };
    crop.onpointermove = e => { if (!last) return; move(e.clientX - last[0], e.clientY - last[1]); last = [e.clientX, e.clientY]; };
    crop.onpointerup = crop.onpointercancel = () => { last = null; };
    crop.onkeydown = e => { const d = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key]; if (d) { e.preventDefault(); move(...d); } };
    zoom.oninput = () => zoomTo(+zoom.value);
    $("[data-d=mid]").onclick = () => { if (shape()) { pos = { x: 50, y: 50, z: pos.z, r: shape() }; paint(); } };
    file.onchange = async () => { const f = file.files[0]; if (!f) return; $("[role=alert]").textContent = ""; try { val = await shrink(f); center(); load(); } catch (x) { $("[role=alert]").textContent = "That file couldn't be opened as a photo. Try a JPG or PNG."; } file.value = ""; };
    $("[data-d=orig]").onclick = () => { val = null; center(); load(); };
    $("[data-d=done]").onclick = () => {
      const r = n => Math.round(n * 100) / 100, p = [pos.x, pos.y, pos.z].map(r).join(",") + (pos.r ? "," + pos.r : ""), next = { ...draft };
      if (val == null) delete next[k]; else next[k] = val;
      if (p === "50,50,1") delete next[k + "@pos"]; else next[k + "@pos"] = p;
      dlg.close(); if (same(next, draft)) return; undo.push(draft); draft = next; keep(); show();
    };
    load(); crop.focus();
  }
  dlg.addEventListener("click", e => { if (e.target.closest("[data-d=close]")) dlg.close(); });

  /* ---- Publish: upload new photos, then save a new version ---- */
  async function publish() {
    if (busy || !changed()) return;
    busy = true; draw(); say("Publishing…");
    try {
      const out = { ...draft };
      for (const [k, v] of Object.entries(out)) if (/^data:image\//.test(v)) {
        const path = `site/home-${k.replace(/[^a-z0-9]/gi, "-")}-${Date.now()}.jpg`;
        const { error } = await sb.storage.from("site-media").upload(path, await (await fetch(v)).blob(), { contentType: "image/jpeg", cacheControl: "31536000" });
        if (error) throw error; out[k] = path;
      }
      const { error } = await sb.from("site_pages").insert({ page: "home", content: out });
      if (error) throw error;
      live = out; draft = { ...out }; undo = []; try { localStorage.removeItem(KEY); localStorage.setItem("kabungto_home_content", JSON.stringify(out)); } catch (e) {}
      say("Published. Everyone can see it now.", 5000);
    } catch (e) { console.error(e); say("Not published: " + K.friendlyError(e)); }
    busy = false; show();
  }

  /* ---- Older versions ---- */
  async function versions() {
    dlg.innerHTML = `<h2 class="font-display text-2xl">Versions</h2><p class="mt-2 text-sm text-muted-foreground">Pick one to see it on the page. Visitors see it only after you publish.</p><div id="ed-list" class="mt-4 max-h-72 overflow-auto text-sm">Loading…</div><div class="mt-5 text-right text-sm"><button type="button" data-d="close" class="font-medium">Close</button></div>`;
    dlg.showModal();
    const { data, error } = await sb.from("site_pages").select("id,content,created_at").eq("page", "home").order("id", { ascending: false }).limit(30);
    const list = dlg.querySelector("#ed-list"); if (!list) return;
    if (error) { list.textContent = K.friendlyError(error); return; }
    const row = (i, t, s) => `<button type="button" data-v="${i}" class="flex w-full justify-between gap-4 border-b border-border py-3 text-left hover:text-clay"><span>${t}</span><span class="text-muted-foreground">${s}</span></button>`;
    list.innerHTML = data.map((v, i) => row(i, esc(new Date(v.created_at).toLocaleString("en-PH", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })), i ? "" : "Showing now")).join("") + row(-1, "Original page", "Before any edits");
    list.onclick = e => { const b = e.target.closest("[data-v]"); if (!b) return; undo.push(draft); draft = { ...(b.dataset.v < 0 ? {} : data[b.dataset.v].content) }; keep(); dlg.close(); show(); };
  }

  function start() {
    if (document.getElementById("v-home").hidden) location.hash = "#/";
    E.on = true; root.classList.add("editing"); show(); say(TIP);
  }
  function exit() {
    if (document.activeElement) document.activeElement.blur();
    E.on = false; root.classList.remove("editing"); H.apply(live); mark(); draw(); more();
    say(changed() ? "Your changes are kept on this device, but not published yet." : "", 6000);
  }
  bar.addEventListener("mousedown", e => { if (E.on && e.target.closest("button")) { const a = document.activeElement; if (a && a.matches("[data-t]")) a.blur(); } });
  bar.addEventListener("click", e => {
    const b = e.target.closest("[data-ed]"); if (!b) return;
    ({ start, exit, publish, old: versions, undo: () => { if (undo.length) { draft = undo.pop(); keep(); show(); } } })[b.dataset.ed]();
  });
  addEventListener("beforeunload", e => { if (busy || (changed() && !remembered)) e.preventDefault(); });

  try { live = (await K.get("rpc/site_page", "p_page=home")) || {}; } catch (e) { live = H.content; }
  try { draft = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  draft = draft || { ...live };
  draw(); if (wants) start();
})();

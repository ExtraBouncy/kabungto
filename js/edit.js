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
  const TIP = "Click any outlined text to type. Click a photo to change it.";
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
  function show() { H.apply(draft, true); mark(); draw(); }
  function set(k, v) { undo.push(draft); draft = { ...draft }; if (v == null) delete draft[k]; else draft[k] = v; keep(); show(); }

  /* ---- Typing on the page ---- */
  const shown = k => (draft[k] ?? H.DEF[k]).split("Kabungto.ph").join(K.siteName());
  function mark() {
    document.querySelectorAll("[data-t]").forEach(e => {
      if (E.on) { e.setAttribute("contenteditable", "plaintext-only"); if (e.contentEditable !== "plaintext-only") e.contentEditable = "true"; e.spellcheck = false; }
      else { e.removeAttribute("contenteditable"); e.removeAttribute("spellcheck"); }
    });
    document.querySelectorAll("[data-i]").forEach(e => { if (E.on) { e.tabIndex = 0; e.title = "Click to change this photo"; } else { e.removeAttribute("tabindex"); e.removeAttribute("title"); } });
  }
  document.addEventListener("click", e => {
    if (!E.on) return;
    const t = e.target.closest("[data-t]"), i = e.target.closest("[data-i]");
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
    const b = await createImageBitmap(f), s = Math.min(1, 1400 / Math.max(b.width, b.height)), c = document.createElement("canvas");
    c.width = Math.round(b.width * s); c.height = Math.round(b.height * s);
    const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", .82);
  }
  function photo(k) {
    dlg.innerHTML = `<h2 class="font-display text-2xl">Change this photo</h2>
      <label class="mt-5 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3.5 text-sm font-medium text-paper transition-colors focus-within:ring-2 focus-within:ring-clay hover:bg-clay">${ic("image-up", "h-4 w-4")} Choose from this device<input type="file" accept="image/*" class="sr-only"></label>
      <p role="alert" class="mt-3 text-sm text-clay"></p>
      <div class="mt-5 flex justify-between text-sm"><button type="button" data-d="orig" ${draft[k] ? "" : "disabled"} class="underline underline-offset-4 disabled:opacity-40">Use the original</button><button type="button" data-d="close" class="font-medium">Cancel</button></div>`;
    dlg.querySelector("input").onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const d = await shrink(f); dlg.close(); set(k, d); } catch (x) { dlg.querySelector("[role=alert]").textContent = "That file couldn't be opened as a photo. Try a JPG or PNG."; } };
    dlg.querySelector("[data-d=orig]").onclick = () => { dlg.close(); set(k, null); };
    dlg.showModal();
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
    E.on = false; root.classList.remove("editing"); H.apply(live); mark(); draw();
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

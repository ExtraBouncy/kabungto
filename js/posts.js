/* Kabungto posts: shared code for the town page, the post list (posts.html) and the post page (post.html).
   Posts are written in the admin page (admin.html → Posts). Visitors only ever get published posts. */
(function () {
  const P = {};
  const q = new URLSearchParams(location.search);
  P.townSlug = q.get("town") || KABUNGTO.town;
  // keep the town in links when it isn't the default town
  P.townQ = (first) => P.townSlug === KABUNGTO.town ? "" : (first ? "?" : "&") + "town=" + encodeURIComponent(P.townSlug);
  P.postHref = slug => "post.html?p=" + encodeURIComponent(slug) + P.townQ();
  P.listHref = code => code ? "posts.html?c=" + encodeURIComponent(code) + P.townQ() : "posts.html" + P.townQ(true);
  P.TAG = { permits: ["Permits", "t-gov"], guides: ["Guide", "t-tech"], news: ["News", "t-bills"], jobs: ["Job", "t-bills"], events: ["Event", "t-tech"] };
  P.fmtDate = d => new Date(d).toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric" });

  P.categories = () => K.get("post_categories", "select=code,name,description,is_active&order=sort");
  P.list = (townId, opts = {}) => {
    let f = `select=id,slug,title,summary,category,cover_path,published_at,updated_at,source_name&town_id=eq.${townId}&status=eq.published&order=published_at.desc`;
    if (opts.category) f += `&category=eq.${encodeURIComponent(opts.category)}`;
    if (opts.categories) f += `&category=in.(${opts.categories.map(encodeURIComponent).join(",")})`;
    if (opts.limit) f += `&limit=${opts.limit}`;
    if (opts.search) {
      const s = opts.search.replace(/[%*,()"\\]/g, " ").trim();
      if (s) f += `&or=(title.ilike.*${encodeURIComponent(s)}*,summary.ilike.*${encodeURIComponent(s)}*)`;
    }
    return K.get("posts", f);
  };
  P.one = (townId, slug) => K.get("posts", `select=*&town_id=eq.${townId}&slug=eq.${encodeURIComponent(slug)}&status=eq.published`).then(r => r[0] || null);

  // Small list row used on the town page panels
  P.row = p => {
    const t = P.TAG[p.category] || ["Post", "t-gov"];
    return `<a class="row" href="${P.postHref(p.slug)}"><span class="tag ${t[1]}">${t[0]}</span><div><b>${K.esc(p.title)}</b><small>${P.fmtDate(p.published_at)}${p.source_name ? " &middot; " + K.esc(p.source_name) : ""}</small></div></a>`;
  };

  // Only safe HTML is ever shown: allowed tags and links, nothing that can run code
  P.clean = html => window.DOMPurify ? DOMPurify.sanitize(html || "", {
    ALLOWED_TAGS: ["p", "br", "h2", "h3", "strong", "b", "em", "i", "u", "s", "a", "ul", "ol", "li", "blockquote", "img"],
    ALLOWED_ATTR: ["href", "src", "alt", "target", "rel", "data-list"],
    ALLOWED_URI_REGEXP: /^(?:https?:|mailto:|tel:)/i
  }) : "";
  // Make every link open safely in a new tab
  P.fixLinks = root => root.querySelectorAll("a[href]").forEach(a => { a.target = "_blank"; a.rel = "noopener nofollow"; });

  window.KP = P;
})();

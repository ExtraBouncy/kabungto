/* ===== Shared helpers for every Kabungto page ===== */
(function () {
  const C = window.KABUNGTO;

  // Read rows from a table or view: K.get("stores_view", "select=*&slug=eq.x")
  async function get(table, query) {
    const res = await fetch(`${C.url}/rest/v1/${table}?${query || "select=*"}`, {
      headers: { apikey: C.key, Accept: "application/json" }
    });
    if (!res.ok) throw new Error(`${table}: ${res.status} ${await res.text()}`);
    return res.json();
  }

  async function town(slug) {
    const rows = await get("towns", `select=id,slug,name,province&slug=eq.${encodeURIComponent(slug || C.town)}`);
    return rows[0] || null;
  }

  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // "06:00:00" -> "6:00 AM"
  function fmtTime(t) {
    if (!t) return "";
    let [h, m] = t.split(":").map(Number);
    const ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${String(m).padStart(2, "0")} ${ap}`;
  }

  // Is the store open right now? hours = rows from store_hours
  function openNow(hours, tempClosed) {
    if (tempClosed) return false;
    const now = new Date();
    const h = (hours || []).find(r => r.day === now.getDay());
    if (!h || h.is_closed || !h.opens || !h.closes) return false;
    const mins = now.getHours() * 60 + now.getMinutes();
    const toMin = t => { const [a, b] = t.split(":").map(Number); return a * 60 + b; };
    return mins >= toMin(h.opens) && mins < toMin(h.closes);
  }

  function photoUrl(path) {
    return path ? `${C.url}/storage/v1/object/public/${C.photoBucket}/${path}` : null;
  }

  function telHref(phone) { return "tel:" + String(phone || "").replace(/[^0-9+]/g, ""); }

  function mapHref(address) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address || "");
  }

  // Escape text before putting it into HTML
  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function peso(n) { return n == null ? "" : "&#8369;" + Number(n).toLocaleString("en-PH", { maximumFractionDigits: 2 }); }

  // Login client (only on pages that load supabase-js from the CDN)
  let client = null;
  function sb() {
    if (!client && window.supabase) client = window.supabase.createClient(C.url, C.key);
    return client;
  }

  // Turn a database or login error into a plain message for owners
  function friendlyError(e) {
    const m = String((e && (e.message || e.error_description)) || e || "");
    let x;
    if ((x = m.match(/LIMIT_ITEMS:(\d+)/))) return `Your plan allows ${x[1]} items. Upgrade to add more.`;
    if ((x = m.match(/LIMIT_GALLERY:(\d+)/))) return `Your plan allows ${x[1]} gallery photos. Upgrade to add more.`;
    if (/TEAM_OWN_ROLE/.test(m)) return "You can't change your own role. Ask another admin.";
    if (/TEAM_LAST_ADMIN/.test(m)) return "There must always be at least one admin.";
    if (/TEAM_REMOVE_SELF/.test(m)) return "You can't remove yourself.";
    if (/ALREADY_ON_TEAM/.test(m)) return "This email is already on the team.";
    if (/ALREADY_JOINED/.test(m)) return "This person already set their password. They can log in now.";
    if (/BAD_EMAIL/.test(m)) return "Please check the email address.";
    if (/NO_NAME/.test(m)) return "Please enter their name.";
    if (/ADMINS_ONLY/.test(m)) return "Only admins can do this.";
    if (/NOT_LOGGED_IN/.test(m)) return "Please log in again.";
    if (/Invalid login credentials/i.test(m)) return "Wrong email or password.";
    if (/Email not confirmed/i.test(m)) return "Please confirm your email first. Check your inbox (and Spam folder).";
    if (/already registered|already been registered/i.test(m)) return "This email already has an account. Please log in instead.";
    if (/Password should be at least/i.test(m)) return "Password must be at least 8 characters.";
    if (/rate limit|too many/i.test(m)) return "Too many tries. Please wait a few minutes and try again.";
    if (/Failed to fetch|NetworkError/i.test(m)) return "No internet connection. Please try again.";
    if (/Signups not allowed|signups? (are )?disabled/i.test(m)) return "Sign-ups are closed right now. Please try again later.";
    if (/Token has expired|invalid.*(otp|token)|otp.*(expired|invalid)/i.test(m)) return "That code is wrong or has expired. Check the newest email, or tap \"Send a new code\".";
    return m || "Something went wrong. Please try again.";
  }

  window.K = { get, town, DAYS, fmtTime, openNow, photoUrl, telHref, mapHref, esc, peso, sb, friendlyError };
})();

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

  window.K = { get, town, DAYS, fmtTime, openNow, photoUrl, telHref, mapHref, esc, peso };
})();

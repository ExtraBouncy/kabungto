/* ===== Deliveries: shared by the store dashboard, the dispatch page and the tracking page ===== */
(function () {
  // Steps of a delivery, in order. [code, label for the store/dispatch, label for the customer, pill color]
  const STEPS = [
    ["requested",  "Waiting for fee",     "Order sent to dispatch",      "warn"],
    ["quoted",     "Fee sent",            "Delivery fee ready",          "blue"],
    ["confirmed",  "Confirmed",           "Confirmed, finding a driver", ""],
    ["assigned",   "Driver assigned",     "Driver assigned",             ""],
    ["on_the_way", "On the way",          "On the way",                  "blue"],
    ["delivered",  "Delivered",           "Delivered",                   "done"],
    ["canceled",   "Canceled",            "Canceled",                    "red"]
  ];
  const step = code => STEPS.find(s => s[0] === code) || [code, code, code, "grey"];
  const OPEN = ["requested", "quoted", "confirmed", "assigned", "on_the_way"];
  const VEHICLES = [["tricycle", "Tricycle"], ["sikad", "Sikad"], ["motorcycle", "Motorcycle"], ["multicab", "Multicab"], ["van", "Van"], ["other", "Other"]];

  function no(n) { return "DR-" + String(n).padStart(4, "0"); }
  function label(code) { return step(code)[1]; }
  function customerLabel(code) { return step(code)[2]; }
  function pill(code) {
    const s = step(code);
    return `<span class="pill dl-${s[0]} ${s[3]}">${s[1]}</span>`;
  }
  function trackUrl(code) {
    const base = location.href.replace(/[#?].*$/, "").replace(/[^/]*$/, "");
    return base + "track.html?c=" + encodeURIComponent(code);
  }
  function ago(d) {
    if (!d) return "";
    const s = Math.max(0, (Date.now() - new Date(d)) / 1000);
    if (s < 60) return "just now";
    if (s < 3600) return Math.floor(s / 60) + " min ago";
    if (s < 86400) return Math.floor(s / 3600) + " hr ago";
    return new Date(d).toLocaleDateString("en-PH", { month: "short", day: "numeric" });
  }
  function time(d) {
    return d ? new Date(d).toLocaleString("en-PH", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "";
  }
  function monthStart(d) { const x = d ? new Date(d) : new Date(); return new Date(x.getFullYear(), x.getMonth(), 1); }

  // Plain messages for the database's delivery rules
  const ERR = {
    DELIVERY_DISPATCH_ONLY: "Only dispatch can set the fee or the driver.",
    DELIVERY_STORE_ONLY: "Only the store can change the customer's details.",
    DELIVERY_TOO_LATE: "This delivery is already further along, so this can't be changed now.",
    DELIVERY_CLOSED: "This delivery is already finished.",
    DELIVERY_REASON: "Please write the reason for canceling.",
    DELIVERY_STEP: "That step isn't possible right now. Refresh the page and try again.",
    DELIVERY_FEE: "Please enter the delivery fee.",
    DELIVERY_DRIVER: "Please choose an active driver.",
    DELIVERY_LOCKED: "This part of the delivery can't be changed.",
    DELIVERY_NO_STORE: "Store not found.",
    DELIVERY_STORE_OFFLINE: "Your store is offline, so deliveries can't be requested."
  };
  if (window.K && K.friendlyError) {
    const base = K.friendlyError;
    K.friendlyError = function (e) {
      const m = String((e && (e.message || e.error_description)) || e || "");
      const hit = Object.keys(ERR).find(k => m.includes(k));
      if (hit) return ERR[hit];
      if (/drivers_partner_no_key|duplicate key.*partner_no/.test(m)) return "Another driver already has this partner number.";
      return base(e);
    };
  }

  window.DL = { STEPS, OPEN, VEHICLES, no, label, customerLabel, pill, trackUrl, ago, time, monthStart, step };
})();

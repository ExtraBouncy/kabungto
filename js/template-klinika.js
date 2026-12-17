/* ===== Store page design: KLINIKA (clinics, dental, laboratories) =====
   The look follows RJ's Base44 "PrimeHealth Clinic Portal". Built on karinderya (header, request form, footer); store.html loads it first.
   Patients ask for an appointment; the clinic confirms it. No medical details are asked for anywhere on this page.
   Everything shown comes from the owner; anything left empty is hidden.
   Fields used (stores.page): doctors [{ name, specialty, days [0-6], from "09:00", to "12:00", photo, out "YYYY-MM-DD" = not in on that day }],
   services (walk_in, lab_on_site, philhealth, hmo, telemedicine), hmo [text], not_offered [text], prepare [text].
   Also: tele_photo (path), about_title [text]. Items are the services and fees: items.extra { from, time }. Item groups are the service types.
   There is no Add button or cart here: patients only ask for a schedule. */
(function () {
  const T = window.KabungtoTemplates = window.KabungtoTemplates || {};
  const D3 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ONE = ["S", "M", "T", "W", "T", "F", "S"], WEEK = [1, 2, 3, 4, 5, 6, 0];
  const LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const has = (P, k) => Array.isArray(P.services) && P.services.includes(k);
  const texts = (v, n) => (Array.isArray(v) ? v : []).map(x => String(x || "").trim()).filter(Boolean).slice(0, n);
  const docs = P => (Array.isArray(P.doctors) ? P.doctors : []).filter(d => d && d.name).slice(0, 12).map(d => ({ ...d, days: Array.isArray(d.days) ? d.days : [] }));
  const ymd = d => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  const mins = t => { const [a, b] = String(t).split(":").map(Number); return a * 60 + (b || 0); };
  const dayList = l => { const x = WEEK.filter(d => l.includes(d)); return x.length < 2 ? x.map(d => LONG[d] + "s").join("") : x.slice(0, -1).map(d => D3[d]).join(", ") + " and " + D3[x[x.length - 1]]; };
  const hoursOf = d => d.from && d.to ? `${K.fmtTime(d.from)} – ${K.fmtTime(d.to)}` : "";

  // Where is the doctor today? "in" (now or later today), "out" (marked not in, or finished), "" (not a clinic day)
  function state(d, closed) {
    const now = new Date(), day = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    if (!d.days.includes(day)) { for (let i = 1; i <= 7; i++) if (d.days.includes((day + i) % 7)) return { k: "", t: `Next: ${i === 1 ? "tomorrow" : LONG[(day + i) % 7]}` }; return { k: "", t: "By appointment" }; }
    if (closed || d.out === ymd(now)) return { k: "out", t: "Not in today" };
    if (d.to && m >= mins(d.to)) return { k: "out", t: "Finished for today" };
    if (d.from && m < mins(d.from)) return { k: "in", t: `In at ${K.fmtTime(d.from)}` };
    return { k: "in", t: d.to ? `In until ${K.fmtTime(d.to)}` : "In today" };
  }
  const initials = n => n.replace(/^(dr|dra)\.?\s+/i, "").split(/\s+/).filter(w => /^[A-Za-zÑñ]/.test(w)).map(w => w[0]).filter((x, i, l) => i === 0 || i === l.length - 1).join("").toUpperCase();

  function main(a) {
    const { esc, I, P } = a, L = docs(P), closed = !!a.s.temp_closed, img = (src, eager) => `<img src="${src}" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
    const st = L.map(d => state(d, closed)), board = L.map((d, n) => ({ d, s: st[n] })).filter(x => x.s.k).sort((x, y) => (x.s.k === "out") - (y.s.k === "out")).slice(0, 3);
    const todayRow = a.rows.find(r => r.days.includes(a.today)), cards = texts(P.hmo, 30), prep = texts(P.prepare, 6), none = texts(P.not_offered, 12);
    const facts = [has(P, "walk_in") && ["Walk-ins welcome", a.fact.t], has(P, "lab_on_site") && ["Laboratory on site", "Tests done in the clinic"],
      (has(P, "philhealth") || has(P, "hmo")) && [has(P, "philhealth") ? "PhilHealth accepted" : "HMO cards accepted", has(P, "philhealth") && has(P, "hmo") ? "HMO cards too" : "Bring your card"], has(P, "telemedicine") && ["Online consultation", "See the doctor from home"]].filter(Boolean);
    const names = l => l.slice(0, 3).map(i => i.name).join(", ") + (l.length > 3 ? " and more" : "");
    const fee = i => `<li><div><b>${esc(i.name)}</b>${i.description || (i.extra || {}).time ? `<small>${esc([i.description, (i.extra || {}).time && "Takes: " + i.extra.time].filter(Boolean).join(" "))}</small>` : ""}</div><i></i><span>${a.soldOut(i) ? "Not available now" : a.cost(i)}</span></li>`;
    const steps = [["Ask for a schedule", "Choose Online consultation in the form and pick a day."], ["Wait for the link", "The clinic confirms and sends you a video link."], ["Talk to the doctor", "Join from your phone, at home."]];
    const tele = P.tele_photo ? K.photoUrl(P.tele_photo) : "", side = a.gallery[0], more = a.gallery.slice(1);

    return `
    <section class="kl-hero ${a.cover ? "" : "nopic"}" id="top"><div class="kd-wrap">
      <div><p class="eye">${esc([a.cat && a.cat.name, a.place].filter(Boolean).join(" · "))}</p>
        <h1 class="${a.headline.length > 40 ? "long" : ""}">${esc(a.headline).replace(/([.!?]) (.+)$/, "$1 <span>$2</span>")}</h1>${a.lead ? `<p class="lead">${esc(a.lead)}</p>` : ""}
        <div class="go"><a class="kl-btn" href="#checkout">Ask for an appointment ${I.arrow(17)}</a><a class="kl-btn line" href="#menu">See services and fees</a></div>
        <p class="warn">${I.alert(17)}<span>For emergencies, call <a href="tel:911">911</a> or go to the nearest hospital.</span></p></div>
      ${a.cover || board.length ? `<div class="pic">${a.cover ? `<figure>${img(a.url(a.cover), true)}</figure>` : ""}
        ${board.length ? `<div class="kl-board"><p class="eye">Doctors today</p><ul>${board.map(x => `<li class="${x.s.k}"><i></i><span>${esc(x.d.name)}<small>${esc(x.s.t)}</small></span></li>`).join("")}</ul></div>` : ""}</div>` : ""}
    </div></section>
    ${facts.length ? `<section class="kl-facts"><ul class="n${facts.length}">${facts.map(f => `<li><b>${esc(f[0])}</b><small>${esc(f[1])}</small></li>`).join("")}</ul></section>` : ""}

    ${L.length ? `<section class="kl-sec" id="doctors"><div class="kd-wrap"><p class="eye">Our doctors</p><h2>Know who is in before you come.</h2>
      <ul class="kl-docs">${L.map((d, n) => `<li><span class="av">${d.photo ? img(K.photoUrl(d.photo)) : esc(initials(d.name))}</span>
        <div class="nm"><h3>${esc(d.name)}</h3>${d.specialty ? `<p>${esc(d.specialty)}</p>` : ""}</div>
        <div class="wk">${d.days.length ? `<div role="img" aria-label="Clinic days: ${esc(dayList(d.days))}">${WEEK.map(x => `<i class="${d.days.includes(x) ? "on" : ""} ${x === a.today ? "now" : ""}" aria-hidden="true">${ONE[x]}</i>`).join("")}</div><p>${esc(hoursOf(d) || dayList(d.days))}</p>` : "<p>By appointment</p>"}</div>
        <span class="st ${st[n].k}">${esc(st[n].t)}</span><a href="#checkout" data-doc="${n}" aria-label="Ask for a schedule with ${esc(d.name)}">Ask for a schedule ${I.arrow(15)}</a></li>`).join("")}</ul></div></section>` : ""}

    <section class="kl-sec" id="menu"><div class="kd-wrap"><p class="eye">Services and fees</p><h2>${a.secs.length ? "Clear fees, before you visit." : "The list is coming soon."}</h2>
      ${a.secs.length ? `<div class="kl-acc">${a.secs.map((x, n) => `<details ${n === 0 ? "open" : ""}><summary><em>${String(n + 1).padStart(2, "0")}</em><h3>${esc(x.name || "Services")}</h3><p>${esc(names(x.list))}</p></summary>
        <div class="in"><ul>${x.list.map(fee).join("")}</ul><a class="kl-btn line" href="#checkout" data-what="${esc(x.name)}">Ask for a schedule</a></div></details>`).join("")}</div>
        ${a.items.some(i => (i.extra || {}).from) ? `<p class="kl-note">&ldquo;From&rdquo; fees can change after the doctor sees you.</p>` : ""}` : `<p class="kl-note">Call or message us to ask about services and fees.</p>`}</div></section>

    ${none.length ? `<section class="kl-none"><div class="kd-wrap"><div><p class="eye">Save a trip</p><h2>What we don't have here</h2><p>For these, we can tell you where to go.</p></div><ul>${none.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div></section>` : ""}

    ${has(P, "telemedicine") ? `<section class="kl-tele" id="online"><div class="kd-wrap"><div><p class="eye">Online consultation</p><h2>See the doctor without leaving home.</h2><p class="ld">Good for follow-ups, reading lab results and questions that don't need an examination.</p>
        <a class="kl-btn" href="#checkout" data-what="Online consultation">${I.video(18)}Ask for an online schedule</a></div>
      <div>${tele ? `<figure>${img(tele)}</figure>` : ""}<ol>${steps.map((h, n) => `<li><em>${n + 1}</em><div><b>${h[0]}</b><p>${h[1]}</p></div></li>`).join("")}</ol></div></div></section>` : ""}

    ${prep.length || cards.length ? `<section class="kl-sec" id="visit"><div class="kd-wrap kl-visit">${prep.length ? `<div><p class="eye">Before you come in</p><h2>What to bring and do</h2><ul class="ck">${prep.map(t => `<li>${I.check(17)}${esc(t)}</li>`).join("")}</ul></div>` : ""}
      ${cards.length ? `<div><p class="eye">Payment</p><h2>Cards we accept</h2><ul class="cd">${cards.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}</div></section>` : ""}

    <section class="kl-sec kl-about" id="about"><div class="kd-wrap ${side ? "" : "nopic"}">${side ? `<figure>${img(a.url(side))}</figure>` : ""}
      <div><p class="eye">About the clinic</p><h2>${esc(P.about_title || a.name)}</h2>${a.about ? String(a.s.about).split(/\n\s*\n/).map(t => `<p class="ab">${esc(t.trim())}</p>`).join("") : ""}
        <div class="kl-where" id="location"><div><p class="eye">${I.clock(15)}Clinic hours</p><dl>${a.rows.map(r => `<div class="${r.days.includes(a.today) ? "today" : ""}"><dt>${esc(r.name)}</dt><dd>${esc(r.t)}</dd></div>`).join("")}</dl>${P.hours_note ? `<p>${esc(P.hours_note)}</p>` : ""}</div>
          <div><p class="eye">${I.pin(15)}Where to find us</p><p>${esc(a.fullAddr)}</p>${a.show.map !== false ? `<a href="${a.mapUrl}" target="_blank" rel="noopener">Get directions</a>` : ""}
            ${a.tel || a.msgUrl ? `<p class="eye sp">${I.call(15)}Call or message</p>${a.tel ? `<a href="${a.tel}">${esc(a.s.phone)}</a>` : ""}${a.msgUrl ? `<a href="${esc(a.msgUrl)}" target="_blank" rel="noopener">Messenger</a>` : ""}` : ""}</div></div></div></div></section>
    ${more.length ? `<section class="kl-sec kl-gal"><div class="kd-wrap n${Math.min(more.length, 3)}">${more.map((p, n) => `<button type="button" data-view="gallery" data-i="${n + 1}" aria-label="View photo ${n + 2}">${img(a.url(p))}</button>`).join("")}</div></section>` : ""}

    <section class="kl-cta"><div class="kd-wrap"><div><h2>Not sure which service you need?</h2><p>Just ask. The clinic will tell you where to start, or where to go if we can't help.</p></div>
      <div class="go">${a.tel ? `<a class="kl-btn" href="${a.tel}">${I.call(17)}Call the clinic</a>` : ""}<a class="kl-btn line" href="#checkout">Ask for an appointment</a></div></div></section>`;
  }

  // The appointment form. It never asks why the patient is coming (health details stay between the patient and the doctor).
  const form = a => { const L = docs(a.P), esc = a.esc, kinds = a.secs.map(x => x.name).filter(Boolean).concat(has(a.P, "telemedicine") ? ["Online consultation"] : []); return `
        <h2>Your visit</h2><div class="two">
          <label>What do you need?<select id="kl-what"><option value="">Not sure yet</option>${kinds.map(k => `<option>${esc(k)}</option>`).join("")}</select></label>
          ${L.length ? `<label>Doctor<select id="kl-doc"><option value="">Any doctor</option>${L.map((d, n) => `<option value="${n}">${esc(d.name)}</option>`).join("")}</select></label>` : ""}
          <label>Preferred day<input id="kl-date" type="date"></label>
          <label>Preferred time<select id="kl-time"><option value="">Any time</option><option>Morning</option><option>Afternoon</option></select></label></div>
        <fieldset id="kl-items" hidden><legend>Choose the ones you need (optional)</legend><div></div></fieldset>
        <p class="kd-warn" id="kl-warn" role="status" hidden></p>
        <p class="kl-priv">${a.I.shield(18)}<span>Please don't write symptoms or other health details. Tell the doctor during your visit.</span></p>`; };

  function ready(root, a) {
    const $ = id => document.getElementById(id), L = docs(a.P), date = $("kl-date"), doc = $("kl-doc"), warn = $("kl-warn"); date.min = ymd(new Date());
    const check = () => {
      let t = ""; if (date.value) {
        const [y, m, d] = date.value.split("-").map(Number), day = new Date(y, m - 1, d).getDay(), h = a.hours.find(r => r.day === day), dr = doc && doc.value !== "" && L[doc.value];
        if (date.value < date.min) t = "Please choose today or a later day.";
        else if (!h || h.is_closed || !h.opens) t = `The clinic is closed on ${LONG[day]}s. Please choose another day.`;
        else if (dr && dr.out === date.value) t = `${dr.name} is not in on that day. Please choose another day or doctor.`;
        else if (dr && dr.days.length && !dr.days.includes(day)) t = `${dr.name} is in on ${dayList(dr.days)}.`;
      }
      warn.hidden = !t; warn.textContent = t;
    };
    date.addEventListener("change", check); if (doc) doc.addEventListener("change", check);
    // A service type with several services (like laboratory tests) shows them as boxes to tick
    const what = $("kl-what"), box = $("kl-items"), list = () => {
      const x = a.secs.find(y => y.name === what.value), l = x ? x.list.filter(i => !a.soldOut(i)) : [];
      box.hidden = l.length < 2; box.querySelector("div").innerHTML = box.hidden ? "" : l.map(i => `<label><input type="checkbox" value="${a.esc(i.name)}"><span>${a.esc(i.name)}<small>${a.cost(i)}</small></span></label>`).join("");
    };
    what.addEventListener("change", list);
    root.addEventListener("click", e => {
      const b = e.target.closest("[data-doc],[data-what]"); if (!b) return;
      if ("doc" in b.dataset && doc) { doc.value = b.dataset.doc; check(); } else if (b.dataset.what) { what.value = b.dataset.what; list(); }
    });
  }
  const text = ({ name, site, val }) => {
    const d = val("kl-date"), dr = document.getElementById("kl-doc"), day = d && new Date(d + "T00:00").toLocaleDateString("en-PH", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
    return [`Hi ${name}! I'd like to ask for an appointment (from your ${site} page):`, "", val("kl-what") && "For: " + val("kl-what"), ...[...document.querySelectorAll("#kl-items input:checked")].map(x => "• " + x.value),
      dr && dr.value !== "" && "Doctor: " + dr.options[dr.selectedIndex].text, day && "Preferred day: " + day, val("kl-time") && "Preferred time: " + val("kl-time"),
      val("kd-name") && "Patient: " + val("kd-name"), val("kd-phone") && "Mobile: " + val("kd-phone"), "", "Is this schedule available? Salamat!"].filter(x => x !== false && x != null).join("\n");
  };

  T.klinika = ctx => T.karinderya({ ...ctx, look: {
    cls: "kl", ask: true, icon: "cal", main, form, text, ready,
    nav: ({ P }) => [docs(P).length && ["#doctors", "Doctors"], ["#menu", "Services"], has(P, "telemedicine") && ["#online", "Online"], texts(P.prepare, 6).length && ["#visit", "Before you come"], ["#location", "Contact"]].filter(Boolean),
    words: { browse: "Book a visit", box: "How it works", view: "View appointment", back: "Back to the clinic page", foot: "Ask for an appointment", visit: "Visit the clinic", checkout: "Ask for an appointment",
      empty: "Add a service, or just choose a day and a doctor.", calm: "This is a request. The clinic calls or messages you to confirm the schedule.",
      noPrice: "Ask the clinic", go: "Choose a day", goEmpty: "Choose a day", sendTo: "the clinic", nameLabel: "Patient's name" }
  } });
})();

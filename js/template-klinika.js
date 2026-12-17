/* ===== Store page design: KLINIKA (clinics, dental, laboratories) =====
   Built on the repair page (template-talyer), which is built on panaderya and karinderya. store.html loads them first.
   Patients ask for an appointment; the clinic confirms it. No medical details are asked for anywhere on this page.
   Everything shown comes from the owner; anything left empty is hidden.
   Fields used (stores.page): doctors [{ name, specialty, days [0-6], from "09:00", to "12:00", photo, out "YYYY-MM-DD" = not in on that day }],
   services (walk_in, lab_on_site, philhealth, hmo, telemedicine), hmo [text], not_offered [text], prepare [text].
   Items are the services and fees: items.extra { from, time }. Item groups are the service types. */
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
    const st = L.map(d => state(d, closed)), board = L.map((d, n) => ({ d, s: st[n] })).filter(x => x.s.k).sort((x, y) => (x.s.k === "out") - (y.s.k === "out")).slice(0, 4);
    const facts = [[I.clock(15), a.fact.t, a.fact.open], has(P, "walk_in") && [I.check(15), "Walk-ins welcome"], has(P, "lab_on_site") && [I.flask(15), "Laboratory on site"], has(P, "philhealth") && [I.shield(15), "PhilHealth"], has(P, "hmo") && [I.card(15), "HMO cards accepted"], has(P, "telemedicine") && [I.video(15), "Online consultation"]].filter(Boolean);
    const line = i => `<li class="pb-line ty-line ${a.soldOut(i) ? "out" : ""}"><div><h4>${esc(i.name)}</h4>${i.description ? `<p>${esc(i.description)}</p>` : ""}${(i.extra || {}).time ? `<span class="ty-meta"><span>${I.clock(14)}${esc(i.extra.time)}</span></span>` : ""}</div>
        <span class="pr ${i.price == null ? "ask" : ""}"><b>${a.cost(i)}</b>${i.unit ? `<small>${esc(i.unit)}</small>` : ""}</span><span data-act="${i.id}">${a.action(i)}</span></li>`;
    const prep = texts(P.prepare, 6), hmo = texts(P.hmo, 30), none = texts(P.not_offered, 12);
    const tele = [["Ask for a schedule", "Choose Online consultation in the form."], ["Wait for the link", "The clinic confirms and sends you a video link."], ["Talk to the doctor", "Join from your phone, at home."]];

    return `
    <section class="ty-hero kl-hero ${a.cover ? "" : "nopic"}" id="top"><div class="kd-wrap">
      <div class="tx"><h1 class="${a.headline.length > 34 ? "long" : ""}">${esc(a.headline)}</h1>${a.lead ? `<p>${esc(a.lead)}</p>` : ""}
        <div class="go"><a class="kd-btn main" href="#checkout">Ask for an appointment</a>${a.tel ? `<a class="kd-btn line" href="${a.tel}">${I.call(17)}Call the clinic</a>` : ""}</div></div>
      ${a.cover || board.length ? `<div class="pic">${a.cover ? `<figure>${img(a.url(a.cover), true)}</figure>` : ""}
        ${board.length ? `<div class="kl-board"><b>Doctors today</b><ul>${board.map(x => `<li class="${x.s.k}"><i>${x.s.k === "in" ? "IN" : "OUT"}</i><span>${esc(x.d.name)}<small>${esc(x.s.t)}</small></span></li>`).join("")}</ul></div>` : ""}</div>` : ""}
    </div></section>
    <div class="pb-bar"><div class="kd-wrap"><ul class="pb-facts">${facts.map(f => `<li class="${f[2] ? "on" : ""}">${f[0]}${esc(f[1])}</li>`).join("")}</ul></div></div>
    <p class="kl-911"><span>${I.alert(17)}Emergency? Call <a href="tel:911">911</a> or go to the nearest hospital.</span></p>

    ${L.length ? `<section class="pb-sec" id="doctors"><div class="kd-wrap"><h2>Our doctors</h2><ul class="kl-docs c${Math.min(L.length, 3)}">${L.map((d, n) => `<li>
        <div class="who"><span class="av">${d.photo ? img(K.photoUrl(d.photo)) : esc(initials(d.name))}</span><div><h3>${esc(d.name)}</h3>${d.specialty ? `<p>${esc(d.specialty)}</p>` : ""}</div></div>
        ${d.days.length ? `<div class="wk" role="img" aria-label="Clinic days: ${esc(dayList(d.days))}">${WEEK.map(x => `<i class="${d.days.includes(x) ? "on" : ""} ${x === a.today ? "now" : ""}" aria-hidden="true">${ONE[x]}</i>`).join("")}</div>` : ""}
        <p class="hr">${d.days.length ? `${esc(dayList(d.days))}${hoursOf(d) ? `<br>${esc(hoursOf(d))}` : ""}` : "By appointment"}</p>
        <div class="ft"><span class="${st[n].k}">${esc(st[n].t)}</span><a href="#checkout" data-doc="${n}" aria-label="Ask for an appointment with ${esc(d.name)}">Ask for a schedule</a></div></li>`).join("")}</ul></div></section>` : ""}

    <div class="kd-wrap kd-main pb-main"><section id="menu"><div class="kd-mh"><div><h2>Services and fees</h2><p>${a.items.length ? "Add what you need, or just ask for an appointment. &ldquo;From&rdquo; fees can change after the doctor sees you." : "The list is coming soon. Call or message us to ask."}</p></div></div>
        <div class="kl-acc">${a.secs.map((x, n) => `<details id="g${n}" ${n === 0 ? "open" : ""}><summary><h3>${esc(x.name || "Services")}</h3><small>${x.list.length} ${x.list.length === 1 ? "service" : "services"}</small></summary><ul class="pb-lines">${x.list.map(line).join("")}</ul></details>`).join("")}</div></section>${a.panel}</div>

    ${has(P, "telemedicine") ? `<section class="kd-how ty-how kl-tele" id="online"><div class="kd-wrap"><div><h2>See the doctor from home</h2><p>For follow-ups, lab results and questions that don't need an examination.</p></div>
      <ol>${tele.map((h, n) => `<li><i>${n + 1}</i><div><b>${h[0]}</b><p>${h[1]}</p></div></li>`).join("")}</ol></div></section>` : ""}

    ${prep.length || hmo.length || none.length ? `<section class="pb-sec" id="visit"><div class="kd-wrap"><h2>Before you visit</h2><div class="kl-prep">
      ${prep.length ? `<div><h3>What to bring and do</h3><ul class="ok">${prep.map(t => `<li>${I.check(17)}${esc(t)}</li>`).join("")}</ul></div>` : ""}
      ${hmo.length ? `<div><h3>Cards we accept</h3><ul class="ok">${hmo.map(t => `<li>${I.card(17)}${esc(t)}</li>`).join("")}</ul></div>` : ""}
      ${none.length ? `<div><h3>Not available here</h3><ul class="no">${none.map(t => `<li>${I.x(16)}${esc(t)}</li>`).join("")}</ul><p>We can tell you where to go for these.</p></div>` : ""}</div></div></section>` : ""}
    ${a.gallery.length ? `<section class="pb-sec" id="photos"><div class="kd-wrap"><h2>Our clinic</h2><div class="pb-gal">${a.gallery.map((p, n) => `<button type="button" data-view="gallery" data-i="${n}" aria-label="View photo ${n + 1}">${img(a.url(p))}</button>`).join("")}</div></div></section>` : ""}
    ${a.about ? `<section class="pb-sec pb-about" id="about"><div class="kd-wrap"><h2>About ${esc(a.name)}</h2><div>${String(a.s.about).split(/\n\s*\n/).map(t => `<p>${esc(t.trim())}</p>`).join("")}</div></div></section>` : ""}

    <section class="pb-sec pb-loc" id="location"><div class="kd-wrap"><h2>Location</h2><div class="in">
      <div><h3>${I.pin(20)}Address</h3><p>${esc(a.fullAddr)}</p>${a.show.map !== false ? `<a class="kd-btn line" href="${a.mapUrl}" target="_blank" rel="noopener">Get directions</a>` : ""}</div>
      <div><h3>${I.clock(20)}Clinic hours</h3><dl>${a.rows.map(r => `<div class="${r.days.includes(a.today) ? "today" : ""}"><dt>${esc(r.name)}</dt><dd>${esc(r.t)}</dd></div>`).join("")}</dl>${P.hours_note ? `<p>${esc(P.hours_note)}</p>` : ""}</div>
      <div><h3>${I.call(20)}Contact</h3><p>For schedules, fees and questions.</p>${a.tel ? `<a class="kd-btn line" href="${a.tel}">${esc(a.s.phone)}</a>` : ""}${a.msgUrl ? ` <a class="kd-btn line" href="${esc(a.msgUrl)}" target="_blank" rel="noopener">${I.msg(16)}Messenger</a>` : ""}</div>
    </div></div></section>`;
  }

  // The appointment form. It never asks why the patient is coming (health details stay between the patient and the doctor).
  const form = a => { const L = docs(a.P), esc = a.esc, kinds = a.secs.map(x => x.name).filter(Boolean).concat(has(a.P, "telemedicine") ? ["Online consultation"] : []); return `
        <h2>Your visit</h2><div class="two">
          <label>What do you need?<select id="kl-what"><option value="">Not sure yet</option>${kinds.map(k => `<option>${esc(k)}</option>`).join("")}</select></label>
          ${L.length ? `<label>Doctor<select id="kl-doc"><option value="">Any doctor</option>${L.map((d, n) => `<option value="${n}">${esc(d.name)}</option>`).join("")}</select></label>` : ""}
          <label>Preferred day<input id="kl-date" type="date"></label>
          <label>Preferred time<select id="kl-time"><option value="">Any time</option><option>Morning</option><option>Afternoon</option></select></label></div>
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
    root.addEventListener("click", e => { const b = e.target.closest("[data-doc]"); if (b && doc) { doc.value = b.dataset.doc; check(); } });
  }
  const text = ({ name, site, lines, val }) => {
    const d = val("kl-date"), dr = document.getElementById("kl-doc"), day = d && new Date(d + "T00:00").toLocaleDateString("en-PH", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
    return [`Hi ${name}! I'd like to ask for an appointment (from your ${site} page):`, "", val("kl-what") && "For: " + val("kl-what"), ...lines.map(l => `• ${l.i.name}`),
      dr && dr.value !== "" && "Doctor: " + dr.options[dr.selectedIndex].text, day && "Preferred day: " + day, val("kl-time") && "Preferred time: " + val("kl-time"),
      val("kd-name") && "Patient: " + val("kd-name"), val("kd-phone") && "Mobile: " + val("kd-phone"), "", "Is this schedule available? Salamat!"].filter(x => x !== false && x != null).join("\n");
  };

  T.klinika = ctx => T.karinderya({ ...ctx, look: {
    cls: "pb ty kl", ask: true, icon: "cal", main, form, text, ready,
    nav: ({ about, P }) => [docs(P).length && ["#doctors", "Doctors"], ["#menu", "Services"], (P.prepare || P.hmo || P.not_offered) && ["#visit", "Before you visit"], about && ["#about", "About"], ["#location", "Location"]].filter(Boolean),
    words: { browse: "Ask for an appointment", box: "Your appointment", view: "View appointment", back: "Back to the clinic page", foot: "Ask for an appointment", visit: "Visit the clinic", checkout: "Ask for an appointment",
      empty: "Add a service, or just choose a day and a doctor.", calm: "This is a request. The clinic calls or messages you to confirm the schedule.",
      noPrice: "Ask the clinic", go: "Choose a day", goEmpty: "Choose a day", sendTo: "the clinic", nameLabel: "Patient's name" }
  } });
})();

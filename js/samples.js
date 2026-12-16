/* ===== PLACEHOLDER STORES for the main front page =====
   Shown until real clients join. To hide them all, set app_settings → show_sample_stores = false (no code change).
   To replace one, delete its row here once the real page exists. */
(function () {
  const u = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`;
  // Towns that don't exist in the database yet
  const towns = [
    { slug: "tanauan", name: "Tanauan", province: "Leyte", near: ["dagami"] },
    { slug: "burauen", name: "Burauen", province: "Leyte", near: ["dagami"] },
    { slug: "bacolod", name: "Bacolod", province: "Negros Occidental", near: [] }
  ];
  // page name, name, group, town, towns where Featured, short line, what they offer, extra search words, hours, photo
  const rows = [
    ["sample-dental", "Dental Clinic", "Clinics", "tanauan", ["dagami", "tanauan"], "Cleaning, braces and checkups.", ["Dentist", "Teeth cleaning", "Braces"], "doctor teeth", "Mon–Sat, 9am–5pm", "1588776814546-1ffcf47267a5"],
    ["sample-coffee", "Coffee Shop", "Food", "dagami", ["dagami"], "Coffee and rice meals near the plaza.", ["Coffee", "Adobo rice", "Spanish latte"], "cafe kape breakfast", "Daily, 7am–8pm", "1554118811-1e0d58224f24"],
    ["sample-bakeshop", "Bakery", "Food", "dagami", ["dagami"], "Pandesal, fresh every morning.", ["Pandesal", "Ensaymada", "Pan de coco"], "bread cake", "Daily, 5am–7pm", "1509440159596-0249088772ff"],
    ["sample-clinic", "Family Clinic", "Clinics", "dagami", ["dagami"], "Checkups and laboratory in one place.", ["Checkup", "Laboratory", "Medical certificate"], "doctor", "Mon–Fri, 8am–5pm", "1519494026892-80bbd2d6fd0d"],
    ["sample-school", "Learning Center", "Schools", "dagami", ["dagami"], "Preschool and after-class tutorials.", ["Preschool", "Tutorial"], "school study", "Mon–Fri, 7am–5pm", "1507842217343-583bb7270b66"],
    ["sample-office", "Insurance Office", "Offices", "dagami", ["dagami"], "Life, car and travel insurance.", ["Life insurance", "Car insurance"], "office agent", "Mon–Fri, 8am–5pm", "1497366216548-37526070297c"],
    ["sample-salon", "Salon", "Services", "dagami", ["dagami"], "Haircuts, color and nails.", ["Haircut", "Hair color", "Manicure"], "barber beauty", "Mon–Sat, 9am–6pm", "1560066984-138dadb4c035"],
    ["sample-bulalo", "Bulalo House", "Food", "tanauan", ["tanauan"], "Hot bulalo, good for sharing.", ["Bulalo", "Adobo", "Kape"], "restaurant soup", "Daily, 8am–9pm", "1547592180-85f173990554"],
    ["sample-hardware", "Hardware and Garden", "Stores", "tanauan", ["tanauan"], "Tools, paint, plants and pots.", ["Tools", "Paint", "Plants"], "hardware cement", "Mon–Sat, 7am–6pm", "1416879595882-3373a0480b5b"],
    ["sample-auto", "Auto Repair", "Services", "burauen", ["burauen"], "Change oil and repairs.", ["Car repair", "Change oil"], "mechanic motor", "Mon–Sat, 8am–6pm", "1487754180451-c456f719a1fc"],
    ["sample-wellness", "Wellness Clinic", "Clinics", "bacolod", ["bacolod"], "Therapy and wellness care.", ["Massage therapy", "Consultation"], "doctor spa", "Daily, 10am–7pm", "1540555700478-4be289fbecef"]
  ];
  window.KABUNGTO_SAMPLES = {
    towns,
    places: rows.map(r => ({ sample: true, slug: r[0], name: r[1], group: r[2], town: r[3], featuredIn: r[4], tagline: r[5], offers: r[6], words: r[7], hours: r[8], photo: u(r[9]) }))
  };
})();

# Kabungto.ph — Changelog

All notable changes to the website. Newest first.
Version format: **MAJOR.MINOR.PATCH**
- MINOR goes up for new pages or features (0.6.0 → 0.7.0)
- PATCH goes up for small fixes (0.6.0 → 0.6.1)
- MAJOR becomes 1.0.0 at the public launch

The current version is also written in `js/config.js` (`version`).

---

## v0.37.0 — 2026-12-18 · News in order of closeness, and town advisories
- **Front page news follows the visitor's town:** the carousel now goes Town → Province → Region → Philippines → World. A closer story goes first only while it's fresh (3 days for the town, 2 for province and region, 1 for national and world), then moves behind the fresh ones. At most 2 national and 1 world story. Each slide shows where it's from (e.g. Dagami, Leyte, Eastern Visayas).
- **Advisory card:** an active power, water, road or class advisory for the visitor's town shows beside the carousel (above it on phones), with the time, the message, the source and "Also today" for other advisories. With none: "No advisories in <town> today" and a link to the town's hotlines.
- **Admin → Notices:** new "Waiting for review" list (Publish / Not now) for advisories found by Claude's morning check; notices get a source and a link; new type "Class suspension".
- The town page is unchanged (its advisories box is on hold).
- Database: migration 29 (notices: source_name, source_url, added_by, reviewed; type "classes").

## v0.36.1 — 2026-12-18 · News as a carousel
- **Front page news is now a big turning carousel** (like the Windows news widget): the newest Regional (the visitor's region), National and World stories take turns every 7 seconds. Back / Next buttons and dots; swipe on phones. It stops turning while the mouse is on it or after a tap, and doesn't move for visitors who turn off motion on their phone or computer.
- Dark slides with a big faint topic icon (no photos).
- Beside it: the newest **local** story of the visitor's town (or "Which town are you in?"), then **More news**. The tabs moved to the News page only.
- No database change.

## v0.36.0 — 2026-12-18 · News on the front page
- **New "News today" section right under the top of the front page**, with four tabs: Local, Regional, National, International. Local shows the visitor's town and province, Regional shows their region (Dagami = Eastern Visayas, Region 8). Each card has a topic, a short headline and summary in our own words, the source, how long ago, and opens the original story on the source's website.
- **New page `news.html`** with every story of the week, by tab and by topic. A "News" link was added to the menu.
- **"What this is" moved lower**, below the Featured places, in a light card, so returning visitors see the news first.
- **Admin page → new News tab** (editors and admins), for the whole website:
  - **Waiting for review:** drafts written by Claude's morning check (or added by the team). Publish, Not now, Edit; admins can delete.
  - **Sources:** paste a website address; choose level, area and topic; switch it on or off. Facebook links get a warning (they can't be read automatically).
  - **On the website:** published stories, with Unpublish. Stories stay a week, then drop off by themselves (setting `news_days`).
- 10 sample stories (marked "Sample", with example.com links) to show how it looks. Delete them before launch.
- Database: migration 28 (tables news_categories, news_sources, news_items; towns.region; setting news_days) and 28b (publishing again starts a fresh week).

## v0.35.0 — 2026-12-17 · A more elegant clinic page
- **Clinic page redesigned** after the PrimeHealth design: large two-color headline beside a tall clinic photo, thin lines, lots of white space, and its own fonts (Inter Tight, Inter, IBM Plex Mono).
- **No more Add buttons.** Services are numbered and open to a clean price list. Patients tap "Ask for a schedule"; in the form they can tick the tests or services they need, and the ticked ones go in the message to the clinic.
- **New dark "See the doctor without leaving home" part** with a photo and three steps, for clinics that offer online consultation.
- "Doctors today" now sits on the clinic photo. Doctors, what to bring, cards accepted, "What we don't have here", hours and location follow the new look.
- Store dashboard for clinics: the online consultation photo (Photos tab) and the title of the About section (Info tab). The menu board photos are hidden for clinics.
- No database change.

## v0.34.0 — 2026-12-17 · Clinic page (Klinika)
- **New page design for Clinic, Dental and Laboratory**, built on the repair page: "Doctors today" IN / OUT board, our doctors with clinic days and hours, services and fees that open when tapped, online consultation, what to bring, cards accepted, "Not available here", and an emergency line (911).
- **Ask for an appointment:** service, doctor, preferred day and time. Warns when the clinic is closed or the doctor isn't in. It never asks for symptoms or other health details. The online button is a placeholder until online requests are ready.
- **Two new color presets:** Klinika (white header, with yellow, green and blue bands in the footer) and Teal.
- **Store dashboard for clinics:** Doctors (name, specialty, days, hours), a "Doctors today" switch on the Home tab, and lists for what to bring, cards accepted and what isn't available.
- Database: migration 27 (template klinika; palettes klinika and teal; new column palettes.bands).

## v0.33.0 — 2026-12-17 · Repair shop page (Talyer) and the same fonts on every store page
- **New page design for "Repair & Services"** (phones, laptops, appliances, motorcycles), built on the bakery page: one fixed banner, "What needs fixing?", most requested repairs, services with time, warranty and a fixed or "from" price, How it works, We also offer, Our work, Location.
- **Ask for a price instead of an order:** customers pick services or just describe the problem, add the brand and model, and choose to bring it, ask for home service or have it picked up. Sent by Messenger, text, call or copy; the online button is a placeholder until online orders.
- **"Our promise":** up to 3 short lines the shop writes itself, on a paper stub beside the cover photo.
- **Same fonts as the front page** (Fraunces for headings, Manrope for text) on the food, bakery, repair and sari-sari pages.
- Store dashboard: repair shops get their own service choices (walk-ins, home service, pick up the unit) and the promise lines, under Info → Page details.
- Database: migration 26 (template talyer; category Repair & Services uses it).

## v0.32.2 — 2026-12-17 · The store's own name on its dashboard
- The store dashboard now shows the store's logo (or its first letter) and name at the top, instead of ours. Clicking it opens the Home tab.
- New link above it, "Back to ProudPlaza", opens the main page. On phones too.

## v0.32.1 — 2026-12-17 · Shorter price list on phones
- Bakery page on phones: the name, price and Add button of items without a photo are now on one line, so the list is much shorter.

## v0.32.0 — 2026-12-17 · Zoom out on photos in the store dashboard
- **Banner, cover and logo photos can now zoom out to 50%** (lower when a very wide or tall photo needs it), like in Edit mode. The empty space is filled with a blurred copy of the photo, or white for logos.
- Drag the photo in any direction. New buttons: **Center** and **Show whole photo**. The zoom shows as a percentage.
- **Adjust photo** in the banner editor, to move or zoom again without choosing the photo again.
- Banner photos on the bakery page now have exactly the same shape as in the editor, so nothing is cut off.

## v0.31.1 — 2026-12-17 · Bakery banner adjustments
- The banner photo has space around it and four round corners, so it no longer looks tucked under the header.
- The banner text lines up with the store name, and the photo with the "Order now" button.
- On computers, the whole banner and the open hours line fit on the screen without scrolling.

## v0.31.0 — 2026-12-17 · Bakery banners
- **Moving banners at the top of the bakery page**, instead of the three photos that looked like our own front page. Each banner has a photo, a title, one line of text and a button that opens a product (with its price) or the menu.
- They move every 6 seconds, with arrows, dots, a pause button and swiping on phones. They wait while the mouse is on them and stay still for people who turned animations off.
- **Photos → Banners in the store dashboard:** owners of bakery pages add, edit, reorder and delete up to 5 banners. Saved right away.
- No banners yet? The page uses the cover photo and the best sellers. A bakery without photos gets a plain colored banner.
- Open hours, take-out, delivery and payment are now in a slim line under the banners. Gallery photos have their own "Photos" section.
- **Fixed:** on phones, the dashboard's Menu and Photos tabs were wider than the screen.
- Database: migration 25 (cover photo size for bakeries is now 1500 × 1000, wide).

## v0.30.0 — 2026-12-17 · Bakery page design (Panaderya)
- **New page design for bakeries and cake shops**, from RJ's Base44 bakeshop design: big headline with up to three photos, best sellers, category tiles, photo cards, "We also offer", About and Location. Colors come from our preset palettes.
- **Fits small bakeries too:** items without a photo become a simple price list, and empty sections don't show.
- **Tap a photo** to see the product: portion, how many days to order ahead, allergens, and how many to add.
- **Order ahead:** when an item needs it, checkout asks for the date and time (within the store's open hours) and, for cakes, the message to write on it. Works on food pages too.
- **"We also offer"** can be used by any design later. Owners will fill it in from the dashboard when that is redesigned.
- The bakery uses the same order list and checkout as the food page, so online orders only need to be connected once.
- **Removed the old Kainan design:** `js/template-kainan.js` and `css/template-kainan.css` (still in the backups).
- Database: migration 24. New files: `js/template-panaderya.js`, `css/template-panaderya.css`, 7 drawn pictures in `img/sample`. New test store: Tiyo Ben's Bakeshop (sample).

## v0.29.0 — 2026-12-17 · Category buttons, fuller rows, shorter main page
- **Category buttons** under the search box on a town's page: All, Food, Stores, Clinics and so on, with how many places each has. Tapping one shows everything in it at once, Featured first. Only categories with places in that town get a button.
- **Categories with 1 or 2 places share one row**, "More in <town>". With 3 or more, a category gets its own row.
- A category's row and "View all" now also include its Featured places, so the number is complete.
- **Main page:** "More in <town>" and "From nearby towns" are sliding rows with View all / View less.
- No database change.

## v0.28.0 — 2026-12-17 · Town page: sliding rows and "View all"
- **Featured** on a town's page is now one row that slides sideways, like on the main page.
- **Every category has its own row** (Stores, Food, Clinics, Services and so on): 3 places, the rest slides sideways. A new category gets its row by itself.
- **"View all"** opens every place in that category, **"View less"** goes back to the row. It shows when a category has more than 3 places. A row holds up to 12 places, then a last card opens the full list.
- What a visitor opened stays open when they come back from a store.
- When searching for a word or a category, the matches show in full, with "View less" to shorten the list.
- Nearby towns are one row too. No database change.

## v0.27.1 — 2026-12-16 · "Back to Stores" opens the new store list
- **Fix:** "Back to Stores" on every store page (food, sari-sari, bakery and simple pages) opens that town's store list on the new front page, not the old green Stores page.
- "Page by ProudPlaza" at the bottom of store pages opens the front page. No database change.

## v0.27.0 — 2026-12-16 · One page design for food stores
- **Food & Carinderia now uses the Karinderya design** for every store, new and existing. Kuya Koy's moved to it. The old Kainan design stays only for Bakery until Bakery gets its own.
- Front page: food stores with the new design stay in the Restaurants row.
- Database: migration 23 (`categories`: food uses karinderya).

## v0.26.0 — 2026-12-16 · New food store page design (Karinderya)
- **New page design for food stores**, from RJ's Base44 "CarinderiaExpress": cover with headline, today's menu with Add buttons, "Your order" beside the menu (a sheet from the bottom on phones), how ordering works, and a checkout page.
- **Checkout is a placeholder.** The button says "Online ordering coming soon". Customers can call, text, copy the order, or use Messenger when the store has it. `#thank-you` shows the confirmation page, marked as a preview.
- Kept from Kainan: menu groups, open or closed now, menu board, sold out, small photos on phones.
- **One store can use its own design** (`stores.page.template`), so designs can be compared. Kuya Koy's (Kainan) and Aling Nena's (Tindahan) are unchanged.
- **New red palette "Pula".** The free "Other" color picker is gone from the store dashboard: owners choose from preset colors only.
- New test store: Tiya Luz Carinderia (sample). Its photos are in `img/sample`.
- Database: migration 22 (`templates` row karinderya, `palettes` row pula). New files: `js/template-karinderya.js`, `css/template-karinderya.css`, `img/sample/`.

## v0.25.0 — 2026-12-16 · Moving photos at the top of the front page
- The three photos now move: every few seconds each one slides to the next place, takes the size of that place (tall, short, tall), and the loop starts again.
- They rest while the mouse is over them and have a small pause button. For people who turned off motion on their device, they stay still.
- **Edit mode:** add up to 3 more photos for the loop (photos 4 to 6), with the same move and zoom. No database change.

## v0.24.2 — 2026-12-16 · Hotline cards adjust to how many there are
- Up to 6 numbers (with 911) use the normal cards. From 7, the cards get smaller so the search box stays near the top. On phones they become two lines that slide sideways.

## v0.24.1 — 2026-12-16 · Hotlines beside the town name
- On computers, a town's hotlines now sit in the space to the right of the town name, so the search box moves back up. Phones and tablets keep them under the name.

## v0.24.0 — 2026-12-16 · Phone menu, and updates show right away
- **Menu button on phones and tablets** (front page): Search, Featured, the town's hotlines, Log in and "Get your own page". It closes after a choice, a tap outside, or Escape.
- **Fix: phones kept showing an old saved copy after an update.** Links to js and css files now carry a fingerprint (`home.js?v=...`) that changes only when the file changes, on every page. After editing a js or css file, run `stamp.py` (in the design source zip).
- No database change.

## v0.23.0 — 2026-12-16 · Emergency hotlines on each town's page
- Choosing a town now shows its **emergency hotlines** between the number of places and the search box. Tap a number to call. 911 is always first.
- The numbers come from Admin page → Hotlines, with the date they were last checked. A town with no numbers shows 911 and "Local numbers coming soon".
- They don't show while searching for something ("dentist"). On a phone the numbers slide sideways.
- The "hotlines" link in the strip at the very top now opens this page instead of the old town page. No database change.

## v0.22.0 — 2026-12-16 · Featured by category
- The Featured section on the front page now has four rows: **Restaurants, Services, Clinics, and Stores, schools and more**. Up to 6 places each, with the town on every card.
- Places are random from all towns and change on every visit. When a visitor has chosen a town, that town's Featured places come first and random ones fill the rest.
- Each row slides sideways: swipe on a phone, arrows on a computer. A row with no Featured places doesn't show.
- A row with fewer than 6 ends with a free spot ("Your restaurant here", "Your clinic here" and so on).
- More placeholder stores are marked Featured so every row can be seen (`js/samples.js`). No database change.

## v0.21.2 — 2026-12-16 · Town list hidden on the front page
- The "Find your town" list and the Towns link in the top menu are hidden for now. Visitors still choose a town at the top, in the search, in the Featured section and in the footer. The list comes back in a better form when more towns are open.

## v0.21.1 — 2026-12-16 · Zoom out and drag photos in any direction
- **Edit mode, photo window:** zoom out below 100% until the whole photo shows, useful for wide photos. A soft blurred copy of the photo fills the empty space.
- **Drag up, down, left and right** at any zoom, and a new **Center** button. Zooming keeps the middle of the photo in place, and the zoom is shown in percent.
- The three front page photos now always use the same frame height, so each shows a little more of the photo.
- Positions saved in v0.21.0 still work. No database change.

## v0.21.0 — 2026-12-16 · Move and zoom photos, town question, free Featured spot
- **Edit mode:** click a photo to **move it (drag) and zoom it (slider)**, or choose a new one. Done puts it on the page, Cancel leaves it as it was, Undo works too. The position is saved with the page when you publish, and older versions still open.
- New photos are kept a little larger (up to 1800 px) so they stay sharp when zoomed.
- **"Which town are you in?"** in the Featured section. One tap shows that town's places and remembers the town. "Skip, show all towns" hides the question for that visit. With more than 6 towns it becomes a drop-down list. The texts can be changed in Edit mode.
- **"Your store here" card** after the Featured places while a town has fewer than 6, on the front page and on a town's store pages. It opens the sign-up page.
- No database change.

## v0.20.1 — 2026-12-16 · Town links open the store pages
- **Fix:** on the front page, tapping a town (Find your town, and Towns in the footer) shows that town's store pages again, as in RJ's design. It no longer opens the old town page. The chosen town is remembered.
- Removed the two text links to the old town page (under Featured and in the search results). The emergency and hotlines strip at the very top stays.

## v0.20.0 — 2026-12-16 · New main front page for all towns, with Edit mode
- **New front page (`index.html`)** in RJ's Base44 design, for all towns: search by dish, product or service, Featured places, town list and "Get your own page". The old front page is now the **Dagami town page (`town.html`)**, with everything still on it (hotlines, fares, notices, posts).
- **Order of stores:** Featured (paid) first, then the visitor's town, then nearby towns. The chosen town is remembered on the phone or computer.
- **Kuya Koy's and Aling Nena's are connected** to their real pages and products. The other stores are placeholders marked "Sample" (`js/samples.js`), with sample towns Tanauan, Burauen and Bacolod. Hide them all with the setting `show_sample_stores` = false.
- **Emergency strip** at the very top: call 911, and the town's hotlines.
- **Edit mode (admins only):** Admin page → Site settings → **Edit front page**. Click a text to type, click a photo to change it, Undo, **Publish**, and Versions to go back to an older one. Unpublished changes stay on the device.
- "Get my page" carries the typed business name to the sign-up form. Links to the town page updated on all pages.
- **Site name** changed to ProudPlaza (Admin page → Site settings).
- New files: `town.html`, `js/home.js`, `js/samples.js`, `js/edit.js`, `css/home.css`.
- **Database (migration 21):** new table `site_pages` (one row per publish; only admins can read or add, nobody can change or delete), function `site_page(page)` for visitors, setting `show_sample_stores`.

## v0.19.0 — 2026-12-15 · Tindahan redesign, 3-color palettes, contact links
- **Tindahan (sari-sari) page redesigned** as a simple store website with **Home, About, Products and Contact** (bottom menu on phones and tablets, top menu on computers):
  - **Home:** cover photo with "Open now", headline, tagline, category + search box; Best sellers, Bagong dating, Shop by category.
  - **Products:** all products by category, 2 per row on phones, 3 on tablets, 4–5 on computers. Cards with photo (or initials tile), badge (Best seller / New / Few left / Out of stock), price per unit (₱15 /pack) and **Add to cart** (turns into − 1 in cart +). Category dropdown and search.
  - **About:** photo, about text, "Serving <town> since <year>", services, store hours, address.
  - **Contact:** Messenger, Call, Get directions, plus Facebook, Instagram, TikTok and email when the owner adds them.
  - **Cart:** bar at the bottom (phones/tablets) or Cart button + side panel (computers); sends the order by Messenger, text (SMS) or copy, like before.
  - **New footer:** closing line, about text, round contact buttons, Explore and Get in touch columns, and a dark band with the store name in big letters + "Page by Kabungto.ph | Terms & Privacy".
- **3-color palettes:** 5 soft palettes (Dahon, Dagat, Lubi, Ube, Rosas): main color for buttons and prices, soft page background, light accent for headers, badges and photo-less tiles. Product cards stay white. Stores without a palette get soft shades made from their page color.
- **Store dashboard → Info:** new **Contact links** card (Facebook page, Instagram, TikTok, email; @names become full links) and **Page colors** with the 5 palettes (or one color as before). The **Page details** card (headline, since, closing line, services, hours note) now shows for every page style except Simple.
- `store.html` passes the chosen palette to the page style.
- **Database (migration 20):** new table `palettes` (code, name, main, soft, accent; everyone reads, admins edit) with the 5 palettes. The owner's choice and contact links are saved in the store's page details (`stores.page`: palette, facebook, instagram, tiktok, email).

## v0.18.0 — 2026-12-15 · Dispatch (barebone): deliveries from stores, partner drivers
- **How a delivery works:** the store sends a delivery request → dispatch replies with the **delivery fee** → the store tells the customer and taps **Customer agreed** → dispatch assigns a **partner driver** → **On the way** → **Delivered**. Either side can cancel with a reason (the store until the driver has picked up). The driver collects only the delivery fee; the customer pays for the order to the store.
- **Store dashboard → new "Deliveries" tab:** **+ Request delivery** (customer name, phone, address, barangay, what will be delivered, optional order total, notes for the driver; pick-up is the store). Live list with steps, the fee from dispatch (highlighted when the store must answer, with a red badge on the tab), driver, **Copy tracking link**, **Text link to customer** (SMS typed in), edit while waiting for the fee, cancel with a reason, **Request again**. Shows this month's delivered orders and the Kabungto fee (₱10 per delivered order).
- **New `dispatch.html` (admins and dispatchers):**
  - **Board:** counts (new requests, assign driver, on the road, waiting for customer, delivered today) and lanes in order of urgency. New requests: type the fee (or tap ₱20–₱80) plus an optional note → **Send fee to store**. Customer agreed: choose a driver (available ones first) → **Assign**. Then **Picked up → On the way** and **Delivered**. Change the fee or the driver, call the store, customer or driver, cancel with a reason. Updates live (sound + message for new requests), with a check every 20 seconds as a backup.
  - **Orders:** every delivery with filters (open / delivered / canceled), period and search.
  - **Drivers:** partner drivers with partner number (for the sticker, e.g. DAG-001), vehicle (sikad, tricycle…), body number, TODA, phone, **On duty** switch, Available / On delivery / Off duty, deliveries today and this month, Call.
  - **Stores:** delivered orders per store this month or last month, fees paid to drivers and the Kabungto fee to bill.
- **New `track.html?c=<code>`:** the customer's tracking page (no account): steps with times, delivery fee, driver, call or message the store. Updates by itself.
- **Team:** new role **Dispatcher** (dispatch page only; can't edit town info or posts). Dispatchers who log in are sent to the dispatch page. Admins see a **Dispatch** link in the admin page.
- New shared file `js/deliveries.js` (steps, labels, delivery error messages).
- **Database (migration 19):** tables `drivers` and `deliveries` (order number DR-0001, secret tracking code, store, customer, steps with times, fee, driver, cancel reason, Kabungto fee per delivery from the new setting `delivery_platform_fee` = 10). Database rules: stores see and request only their own deliveries and can't set fees or drivers; dispatch can't change customer details; every step must follow the order. `track_delivery(code)` shows one delivery to the customer. Live updates switched on for deliveries. Staff role `dispatcher`.
- **Server function `team-invite`** can now invite dispatchers (redeployed).

## v0.17.1 — 2026-12-14 · Fix: team invites ("Only admins can do this" / "permission denied")
- The `team-invite` server function now reads Supabase's **new secret and publishable keys** (with the old keys as a fallback), and checks "is this an admin?" with the admin's own log-in.
- **Database (migration 18):** the server function's key may now read, add and remove team rows and read stores (nothing else).
- No website changes besides the version number.

## v0.17.0 — 2026-12-14 · Tindahan page style for sari-sari stores
- **New store page style "Tindahan"** (`js/template-tindahan.js`, `css/template-tindahan.css`), used by the **Sari-sari** category:
  - Striped store awning in the store's color, store name, Open now / Closed, products available, Delivery available, Message and Call. On phones the store photo becomes a small square beside the name so the products start right away.
  - **Search box and shelf buttons** that stay at the top while scrolling; results as you type.
  - **"Bagong dating / New arrivals"** and **"Best sellers"** strips chosen by the owner.
  - Product cards with photo (or a colored tile with initials when there is no photo), name, unit, price and a stock badge: **Few left** or **Out of stock** (greyed out, moved to the end of the shelf).
  - **Order list:** customers tap **+** on products, see the count and total, add their name and Pick-up/Delivery, then **Send on Messenger** (message typed in for them), **Send by text (SMS)** or **Copy order**. The list is kept on the customer's phone.
- **Store dashboard (sari-sari stores):** the Menu tab becomes **Products & stock**: one-tap **Available / Few / Out** on every product, search, shelf and stock filters, counts, and **"Mark all as Available"**. "Menu groups" are called **Shelves**. The product form adds **Unit**, **Stock**, **New arrival** and **Best seller**. Checklist: "Add at least 10 products" and "Sort products into shelves". Kainan and Simple stores are unchanged.
- **Item limit per page style:** Tindahan stores can list up to **300 products** on the free trial and the Basic plan (Standard and Featured stay unlimited; free listings stay at 0).
- **Database (migration 17):** `items` gets `stock` (in / low / out), `unit`, `is_new`, `is_best` (stock and the old "sold out" switch stay in sync automatically); `templates` gets `item_limit` and the new `tindahan` row; category Sari-sari uses `tindahan`; the item limit check uses the page style's limit.

## v0.16.0 — 2026-12-14 · Posts editor (admin page step 2)
- **New "Posts" tab in the admin page** (admins and editors), per town: list with Draft / Published / Scheduled, category, date and "Last edited by"; filter by status and category.
- **Post editor (full screen, like WordPress):** title, text editor with headings, bold/italic/underline, numbered and bullet lists, quotes, links and **photos inside the text** (made smaller automatically, max 1400 px wide); category; cover photo with the crop screen (1200×630, also fits Facebook link previews); short summary; web name (filled in from the title); source name + link; publish date (empty = now, a future date schedules it).
  - **Save draft** (only the team sees it), **Publish**, **Update**, **Unpublish** (back to draft). Warning before leaving with unsaved changes.
  - Editors can write, save drafts and publish. Only admins delete (deleting also removes the post's photos).
- **Categories** live in the database (`post_categories`): Permits & requirements, Guides, News & advisories. **Jobs** and **Events** are placeholders shown as "Soon".
- **New visitor pages:** `post.html?p=<web name>` (title, category, dates, summary, cover, text, source, "Unofficial community guide" note, "More in this category") and `posts.html?c=<category>` (list with category chips and search).
- **Town page:** the search box now works (finds guides and news, hotlines and stores as you type); "Permits & Requirements" and "Guides & Tech Help" cards and menu links open the post lists; "Latest guides" shows the newest permits and guides; the bulletin shows the newest news, with Jobs and Events marked "Coming soon".
- **Safety:** post text is cleaned (DOMPurify) when saved and again when shown, so pasted text can't run code or add harmful links. Links in posts open in a new tab.
- New shared file `js/posts.js`. Text editor: Quill 2 (free, loaded from jsdelivr).
- **Database (migration 16):** tables `post_categories` and `posts` (one per town, unique web name per town). Visitors see only published posts whose date has come; team members see drafts.

## v0.15.0 — 2026-12-14 · Town page look, site name and logo, add towns
- **New "Town page" tab in the admin page** (admins and editors), for the town picked at the top:
  - **Cover photo:** upload, then drag and zoom to position it (2:1 shape, with a dashed box showing what is visible on both phones and computers). It becomes the photo behind the town name on the town page, with the green tint for readable text.
  - **Town logo:** square, keeps a clear background. Shown beside the town name. Reminder on screen: own design only, never the official municipal seal.
  - **Welcome text:** the greeting and the short line under the town name (`{town}` becomes the town name). Empty = the standard text.
  - **Town details (admins only):** town name, province, web name, and "Show this town on the site".
- **"+ Add town…"** at the end of the town picker (admins only): name, province and web name (filled in for you). New towns start hidden until switched on.
- **New "Site settings" tab (admins only):**
  - **Site name:** replaces "Kabungto.ph" in every header, footer, page title, Terms and "Page by" on store pages, all at once (for the rename to KabungtoPH later).
  - **Site logo:** replaces the dashed LOGO box on every page, including dashboards and the admin page.
- Photos are compressed on the phone before upload (JPEG for covers, WebP for logos) and old files are deleted when replaced.
- **Town page (`index.html`):** shows the cover photo, town logo and welcome text from the database. The header is a little taller when there is a cover photo.
- **Terms page** now loads the shared code, so it follows the site name and logo.
- **Database (migration 15):** `towns` gets cover, logo, greeting, short line and "last edited by"; editors can change only those (not the name, web name or visibility); `app_settings` gets `site_name` and `site_logo`; new public photo folder **`site-media`** (`towns/<town>/…` for the team, `site/…` for admins).

## v0.14.0 — 2026-12-14 · Team members: admins and editors
- **Team tab in the admin page (admins only):** add a team member with name, email and role. They get an **email with a 6-digit invite code**. Shows who is active and whose invite is still waiting, with **Send again**, change role, and **remove** (removing also deletes their log-in, unless they own a store page).
- **Two roles:**
  - **Admin:** everything, including the team (and later stores, payments, settings).
  - **Editor:** add, edit, hide and re-order notices, hotlines, fares and trips. Editors can't delete and don't see the Team tab.
  - Safety rules in the database: no one can change their own role, and there is always at least one admin.
- **"Last edited by …"** under every notice, hotline, fare and trip, with the date.
- **Log-in page:** new "Invited to the Kabungto team? **Enter your invite code**" (also opens with `login.html?invite=1`). After the code, the new member **sets their own password** (typed twice), then the admin page opens. Admins and editors go straight to the admin page after logging in.
- **Store dashboard:** a team account without a store now sees a **"Go to admin page"** button instead of only "Get your store page".
- **Database (migration 14):** `staff` table (role, invite status) replaces `admins`; `updated_by` on notices, hotlines, fares and trips; editors can write town info, only admins delete.
- **New server function `team-invite`** (on Supabase): sends invites, re-sends codes and removes members. It holds the secret key on Supabase's side; the website never sees it.

## v0.13.0 — 2026-12-14 · Admin page, step 1: notices, hotlines, fares and trips
- **New admin page (`admin.html`)**, for admins only (accounts in the `admins` table). Admins who log in now go straight to it.
  - **Town picker** at the top: everything you add belongs to the chosen town (Dagami for now), so other towns can be added later without new pages.
  - **Notices:** title, message, type, "Show from" and "Hide after" times. A notice hides by itself after its end time. Status shows Showing now / Scheduled / Ended / Hidden.
  - **Hotlines:** name, number, type, where it was confirmed, last checked date. A "Check again" reminder after about 4 months.
  - **Fares & trips:** fares from place to place, and trip schedules with departure times, days and terminal.
  - Every list: add, edit, delete, show/hide switch, move up/down to set the order. Works on phones (bottom tabs).
  - Posts and Stores tabs are shown as "Soon" (steps 2 and 3).
- **Town page (`index.html`)** now reads the database:
  - Notices bar shows only active notices, with the last update date (hidden when there are none).
  - Hotlines are tap-to-call buttons, always with **911** first and the line "Unofficial — if a number doesn't work, call 911." plus the oldest "last checked" date.
  - New **Fares** and **Trip schedules** panels: past trips greyed out, next trip and last trip of the day.
  - Hotlines / Fares links in the menu and cards jump to those sections. The page also accepts `index.html?town=<town>`.
- **Database (migration 13):** tables `notices`, `hotlines`, `fares`, `trips`, each linked to a town. Visitors only see published rows (notices only while active); only admins can add, edit or delete.

## v0.12.1 — 2026-12-11 · Store pages feel like the store's own website
- The Kabungto.ph bar is removed from store pages (both the Simple and the Kainan style), so each store page looks like its own website.
- A small **"← Back to Stores"** link replaces it: on the cover photo (Simple style) and at the left of the store's header (Kainan style; an arrow only on phones). The Kainan store header now sits at the very top.
- The footer still credits "Page by Kabungto.ph".

## v0.12.0 — 2026-12-11 · Page templates + "Kainan" style for carinderias
- **Page templates by category.** Each category picks its store page design in the database (`categories.template`). **Food & Carinderia** and **Bakery** now use the new **Kainan** style; all other categories keep the current page (**Simple**) until their own templates are designed.
- **Kainan store page** (`js/template-kainan.js`, `css/template-kainan.css`):
  - Big sign-board headline, cover photo (4:5) with a "since" tag, quick facts (open now, price range from the menu, dine-in/take-out).
  - Moving red ribbon of the store's available dishes.
  - Menu cards with big photo and price beside the name, grouped, "Sold out" shown; dishes without photos get neat text cards.
  - Menu board photos, About ("Serving Dagami since …"), Photos, Visit us with Messenger/Call/Directions, hours grouped by day with "Today", hours note, red footer with the giant store name and a closing line.
  - Phone: sticky Order via Messenger / Call bar. Photo viewer works on every photo. Uses the owner's page color. Free Google fonts (Anton, DM Sans, Kalam). Labels in English for now.
  - Stores whose trial or plan has ended still show the simple listing.
- **Dashboard:**
  - Home: "Page style" card and a "Finish your page" checklist with progress.
  - Info: new **Page details** card for Kainan (big headline, since year, services, hours note, closing line).
  - Photos: the cover crop now uses the shape of the store's page style (Kainan 1200 × 1500, Simple 1500 × 600), with a warning and "Adjust cover" when the category (and style) changes.
- **Database (migration 12):** `templates` table (name, description, cover size per template), `categories.template`, `stores.page` for the page details; `stores_view` rebuilt to include it.

## v0.11.0 — 2026-12-11 · Photo viewer on the store page
- Tapping a **menu photo, gallery photo or menu item photo** now opens a full-screen photo viewer **on the same page**. No new tab on computers, and no download on phones.
- **Phone:** pinch or double-tap to zoom, drag to move around a zoomed photo, swipe left/right for the next photo, swipe down or tap outside the photo to close. The phone's **Back** button closes the viewer and stays on the store page.
- **Computer:** click or mouse wheel to zoom, ‹ › buttons or arrow keys for the next photo, Esc or ✕ to close.
- Shows "2 / 5" when there are several photos; item photos show the item name and price.

## v0.10.0 — 2026-12-11 · Cover and logo crop, standard sizes
- **Standard sizes for every store:** cover photo **1500 × 600 (5:2)**, logo **500 × 500 (square)**. Kept in the database (`app_settings`: `cover_width`, `cover_height`, `logo_size`), so the standard can be changed without code.
- **Crop screen in the dashboard:** after choosing a cover or logo, the owner drags the photo to position it and zooms with the slider (or pinch on a phone, mouse wheel on a computer). Only what is inside the frame is saved, at the standard size.
- **"Adjust cover" / "Adjust logo"** buttons re-position the current photo without choosing a new one.
- **Store page:** the cover now keeps the same 5:2 shape on every screen (it used to stretch across wide computer screens, so the same photo was cut differently on phone and computer). On computers it lines up with the page content (880 px wide).
- **Database (migration 11):** standard photo size settings added.

## v0.9.0 — 2026-12-11 · Real store dashboard
- **Dashboard connected to the real store.** You must log in to open it (otherwise it goes to the log-in page). It loads the logged-in owner's own store. The "Sample dashboard" note and all placeholders are gone.
- **Home:** real counts (menu items, gallery photos, trial days left), a preview of your page (cover, logo, name), plan card with the plan name and trial end date, "View my page" (opens `store.html?s=<web name>`) and Log out.
- **Info:** name, tagline, category, barangay, phone, Messenger link, address, About us, page color (7 colors + "Other") and opening hours. Saved with the "Save changes" button; the page warns before leaving with unsaved changes.
- **Menu:** add, edit and delete items (name, price, group, short description, photo); sold-out switch; add, rename and delete menu groups. Saved right away. Shows "x of 7 items used" and the plan's limit message from the database.
- **Photos:** logo, cover, gallery (shows "x of 3" and a "Limit reached" tile on the Free trial) and menu board photos. Photos are resized and compressed on the phone before upload (about 300 KB, from the `max_photo_kb` setting), saved in the `store-photos` folder of the store, and the old file is deleted when a photo is replaced or removed.
- **Settings:** show/hide Gallery, Menu board photos, About us and Map; "Temporarily closed"; change password; log out.
- Screens for "no store on this account", "waiting for approval", "store taken down", and a notice when the trial is ending or has ended.
- **Store page (`store.html`):** photos now stay inside their boxes (a real item photo was covering the item name, and a menu board photo covered the Gallery title). Item descriptions are shown. Tapping a menu board or gallery photo opens it full size to zoom.
- **Database (migration 10):** owners can now see their own photo files in storage, which Supabase needs to really delete an old file.

## v0.8.0 — 2026-12-11 · Confirm with a 6-digit code
- Sign-up no longer needs a confirmation link. After signing up, the page asks for the **6-digit code** sent by email. Entering it confirms the email, logs the owner in and opens the dashboard in one step.
- Log in: if the email isn't confirmed yet, a new code is sent and a code box appears right there.
- Plain-language messages for "sign-ups closed" and wrong or expired codes.
- Supabase "Confirm signup" email template changed to show the code (done in the Supabase dashboard).

## v0.7.3 — 2026-12-11 · Footer tidy-up
- Footer on every page (home, Stores, store page, sign-up, log in, Terms) is now centered, with smaller text and the lines closer together.

## v0.7.2 — 2026-12-11 · Header and sign-up button fixes
- Sign-up, log in and Terms pages now use the same top bar as the home and Stores pages (logo, Dagami pill, menu), fixed at the top.
- Stores page: "Sign up" moved out of the top menu into the green banner ("Sign up your store"). "Get your store page" at the bottom stays.

## v0.7.1 — 2026-12-11 · Header fixes
- Sign-up, log in and Terms pages: the top bar now stays at the top while scrolling.
- Stores page (`directory.html`): new "Sign up" button in the top menu. "Get your store page" at the bottom stays.

## v0.7.0 — 2026-12-11 · Owner sign-up and log in
- New **`signup.html`**: store owners create an account (email + password) and their store in one form. The store goes live right away on the **Free trial** plan (30 days, up to 7 menu items and 3 gallery photos). A confirmation email is sent.
- New **`login.html`**: owner log in, resend confirmation email, forgot/reset password. Taken-down accounts see a message instead of the dashboard (a softer one if the email wasn't confirmed in time).
- New **`terms.html`**: Terms and Conditions and Privacy Policy (Data Privacy Act). Sign-up requires agreeing to them.
- New `css/account.css` (shared look for the account pages).
- `js/kabungto.js`: login client and plain-language error messages.
- Links: "Get your store page" now opens sign-up; footers link to sign-up, owner log in and Terms.
- Database: Free trial plan with limits, `auto_approve` and `confirm_days` settings, automatic store creation on sign-up, hourly check that takes down stores not confirmed within 3 days, takedown reason fields.

## v0.6.0 — 2026-12-11 · Stores read from the database
- Renamed `stores.html` to **`directory.html`** (the list of stores), so it no longer looks like `store.html` (one store's page). All links updated.
- `directory.html` now loads stores from Supabase: categories, barangays, open/closed from real hours, rich cards for trial/paid pages, simple cards for free listings and expired trials.
- `store.html` now shows one store from its link (`store.html?s=<store-name>`): menu, sold-out items, hours, Call, Messenger, directions. Free listings and expired trials show a short page. Unknown links show "store not found".
- New `js/config.js` (database address and public key, version) and `js/kabungto.js` (shared helpers).
- Home page Featured buttons and the dashboard's "View my page" now open a specific store.

## v0.5.1 — 2026-12-10 · Navigation fixes
- Store page: "← Back to Stores" goes to the store list; home link added to the top bar.
- Dashboard: logo links back to the Dagami home page.
- "Get your store page" opens the dashboard (for now).

## v0.5.0 — 2026-12-10 · Owner dashboard sample
- New `dashboard.html`: Home, Menu (add/edit/sold out), Info (details, color, hours), Photos, Settings. Works on screen only, nothing saved yet.

## v0.4.0 — 2026-12-10 · Stores list
- New stores list page with search, categories, filters, featured stores, paid cards and free listing cards.
- Home page links to the stores list.

## v0.3.0 — 2026-12-10 · Store page template
- New `store.html`: cover, logo, open/closed, Messenger/Call/Directions, menu, menu photos, gallery, about, hours.

## v0.2.0 — 2026-12-10 · Dagami town identity
- Hero shows "DAGAMI, LEYTE" with a landmark photo placeholder; town pill visible on phones; "Dagami" in section titles; LOGO placeholder. Town name set in one place.

## v0.1.0 — 2026-12-10 · Home page sample
- First `index.html`: header, hero with search, alert bar, quick cards, emergency hotlines, guides, featured stores, bulletin, explore, footer with disclaimer.

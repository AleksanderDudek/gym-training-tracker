# Fitatu vs GYM TRACKER — feature comparison

State as of **2 November 2026**. The Fitatu figures come from Fitatu's own pages, the App Store
listing, the Fitatu press room and third-party reviews (all listed under Sources, with the date
each was read). The GYM TRACKER figures come from this repository at `41eba6d` (v3.0.0): the README
plus counts taken from the data files.

> **Snapshot, updated 8 December 2026.** This comparison fed the "missing features" round
> (`docs/superpowers/specs/2026-11-02-brakujace-funkcje-design.md`, merged in `e23e3f7`). That round
> added to GYM TRACKER: copying a meal or a whole day, a water tracker (later with drink types and
> caffeine, `55f78cf`), fibre, sugars and salt, an eating window, notes, muscles trained this week,
> body measurements and progress photos, dark mode, CSV export and a meal reminder. The rows for
> those features below still show the 2 November state.

## TL;DR

- **These are two different products that overlap on nutrition.** Fitatu is a calorie counter
  with accounts, cloud sync, AI logging and a large crowd-sourced, dietitian-moderated food
  database. It has ~1.5 M monthly users and a 4.8 rating on both stores. Its training support is
  thin: it logs an activity and adds the burned calories to the day.
- GYM TRACKER is a **strength-training app with automatic progression first**, and a nutrition
  tab that already does more than a typical counter: meal-prep plans with shopping lists, lab
  results feeding diet targets, an "eat now" view nearby, restaurant menus and price-aware
  recipes. All of it is free, needs no account and runs on the device.
- **Fitatu wins** on reach, native apps (iOS, Android, Apple Watch), cloud sync, AI text and
  voice logging, micronutrients (39), water, fasting, habits, body measurements, 7 languages and
  breadth of integrations.
- **GYM TRACKER wins** on training (progression engine, plans, advisor, schedule, rest timer),
  price (0 zł and no ads), privacy (no account; photos and lab files never leave the phone),
  meal prep, lab-driven diet, nearby food and Polish store and price data.

## At a glance

Legend: ✅ has it · ⚠️ partial / paid / with limits · ❌ doesn't have it. For Fitatu, the cell
names the plan needed: **Free**, **Premium**, or **P+AI** (Premium+AI).

| Area | Feature | Fitatu | GYM TRACKER | Edge |
| --- | --- | --- | --- | --- |
| **Business** | Price | ⚠️ Free with ads; Premium 39.99 / 69.99 / 99.99 zł, P+AI 49.99 / 119.99 / 169.99 zł (App Store PL in-app purchases) | ✅ 0 zł, no ads, optional "buy me an espresso" donation | GYM TRACKER |
| | Account / login | ✅ Required account, cloud | ✅ None needed | depends |
| | Sync across devices | ✅ Cloud | ⚠️ Export/import one file only | Fitatu |
| | Ads | ⚠️ Yes in Free (reviews complain about length) | ✅ None | GYM TRACKER |
| | Languages | ✅ 7 (EN, PL, DE, FR, IT, ES, NL) | ⚠️ 2 (PL, EN) | Fitatu |
| **Platforms** | iOS / Android native | ✅ Both stores | ⚠️ Installable web app (PWA) + small "Zdrowie" companion (Android APK, iOS via TestFlight; store release pending) | Fitatu |
| | Works offline | ⚠️ Partly | ✅ Fully, from the first visit (service worker) | GYM TRACKER |
| | Desktop | ⚠️ Desktop menu access (Premium) | ✅ Same app in any browser | GYM TRACKER |
| | Smartwatch app | ✅ Apple Watch (goals, water, fasting; Premium) | ✅ Garmin Connect IQ app (steps, HR, stress, Body Battery) | split |
| | Home-screen widget | ✅ Remaining kcal/macros (Premium) | ❌ | Fitatu |
| **Strength training** | Exercise library | ⚠️ Activity catalogue for kcal burn | ✅ 114 exercises, 7 movement patterns, 16 muscle groups, animated mannequin, video | GYM TRACKER |
| | Ready workouts | ❌ | ✅ 38 workouts (+32 goal-profile workouts) | GYM TRACKER |
| | Training plans | ❌ | ✅ 54 classic 12-week variants, 6 goal profiles (16 plans), custom plans | GYM TRACKER |
| | Automatic progression (reps → weight) | ❌ | ✅ Calibration sets, per-equipment weight ladders, test sets | GYM TRACKER |
| | Guided session + rest timer | ❌ | ✅ Set-by-set, ACSM rest times, wake lock, survives a reload | GYM TRACKER |
| | Plan advisor (volume, balance, rhythm) | ❌ | ✅ Compares plans against ACSM guidance and research | GYM TRACKER |
| | Schedule with deadlines, catch-up window | ❌ | ✅ Calendar, 3-day grace window, "change plan from today" | GYM TRACKER |
| | Gamification | ⚠️ Active-day rewards | ✅ Points, 73 badge families, avatar XP, share cards | GYM TRACKER |
| | Exercise "snacks" | ❌ | ✅ | GYM TRACKER |
| **Activity** | Steps / cardio | ✅ Synced from devices; burned kcal can raise the daily goal | ✅ Steps, treadmill, bike (speed or watts), dance; movement does not raise the food goal (by design) | split |
| | Integrations | ✅ Apple Health and Health Connect (two-way), Garmin Connect, Fitbit, Samsung Health, Huawei Health, Strava, Polar Flow | ⚠️ Apple Health / Health Connect via companion app (reads only), Garmin watch app | Fitatu |
| **Nutrition: logging** | Barcode scanner | ✅ Free | ✅ Plus a side-by-side comparison of scanned products for your goal | tie (GYM TRACKER+) |
| | Food database | ✅ "91% of products on the market", +100k/month, dietitian-moderated (vendor claim) | ⚠️ ~42k products: 29,255 Open Food Facts + 3,208 online-shop + 9,931 Selgros | Fitatu |
| | Nutri-Score / NOVA / Eco-Score, allergens | ❌ not advertised | ✅ | GYM TRACKER |
| | Store prices | ❌ | ✅ Open Prices, online shops, Selgros; cost per 10 g protein | GYM TRACKER |
| | Restaurant menus | ✅ Chains (McDonald's, KFC…) in the database | ✅ 33 chains, 2,342 items, source + date checked | tie |
| | AI photo recognition | ⚠️ P+AI; cloud; "AI 2.0 Acai", Kantar-tested on 160 dishes (commissioned by Fitatu) | ✅ Free, on-device SigLIP 2, 947 dishes, range estimate; kcal/100 g within ±25% on ~75% of test photos (internal benchmark) | split (accuracy vs privacy/price) |
| | AI text logging | ⚠️ P+AI | ❌ | Fitatu |
| | AI voice logging | ⚠️ P+AI | ❌ | Fitatu |
| | AI label scan (add product) | ✅ | ❌ | Fitatu |
| | Custom products / sets / favourites | ✅ | ✅ | tie |
| | Copy / delete a whole day | ⚠️ Premium | ❌ | Fitatu |
| **Nutrition: goals** | Calorie and macro target | ✅ Automatic + custom, 1–6 meals | ✅ NASEM 2023 estimate, 5 diet styles, adjusted every Monday from the weight trend | GYM TRACKER (adaptive) |
| | Different goal per day | ⚠️ Premium | ❌ One target per day by design | Fitatu |
| | Micronutrients | ✅ 38–39 vitamins and minerals | ⚠️ Only as lab-driven targets, not tracked in the diary | Fitatu |
| | Water tracker | ✅ | ❌ | Fitatu |
| | Intermittent fasting timer | ⚠️ 1 scheme Free, 4 in Premium | ❌ | Fitatu |
| | Habits | ⚠️ Basic Free, 22 habits Premium | ⚠️ Weekly habits inside a lab-results plan only | Fitatu |
| | Weight trend + goal forecast | ✅ | ✅ Trend, pace, goal date | tie |
| | Body measurements (waist etc.) | ⚠️ Premium (advanced) | ❌ Weight and height only | Fitatu |
| | Carb exchanges (diabetes) | ✅ | ❌ | Fitatu |
| **Nutrition: planning** | Meal plans / menus | ⚠️ 7 menus: Balance, Vege, Less sugar, Keto, Gluten-free, High-protein (Premium) | ✅ Meal-prep planner, 5–14 days, cook-ahead blocks, one store, styles and exclusions; Excel plan import | GYM TRACKER |
| | Shopping list | ⚠️ Premium | ✅ Aisle by aisle, packs counted, online links, prices | GYM TRACKER |
| | Recipes | ⚠️ All recipes in Premium | ✅ Protein-first, all ingredients from one store, 11 no-cook sets | split |
| | "What can I cook from what I have" | ⚠️ Smart Fridge (Premium) | ⚠️ "Propozycja dnia" from home + nearby | Fitatu |
| | Nearby: where and what to eat now | ❌ | ✅ OpenStreetMap, best pick for the remaining goal, walking route | GYM TRACKER |
| | Lab results → diet | ❌ | ✅ Reads lab PDF/photo on the device (~65 markers), red flags, up to 3 diet goals, retest date | GYM TRACKER |
| **Data & privacy** | Where data lives | Fitatu cloud; App Store label: health data, email, photos and search history linked to you; usage data used for tracking | Browser only (localStorage + IndexedDB); photos and lab files never leave the phone | GYM TRACKER |
| | Export | ⚠️ XLS/CSV (Premium) | ✅ Full backup file (JSON), free | tie |
| | Bowel diary ("Toilet") | ✅ | ❌ | Fitatu |

**Count of the "Edge" column** (50 rows): GYM TRACKER 21, Fitatu 19, tie 5, split 4, depends 1.
That is a rough count, not a score: the rows don't carry equal weight.

## Scale and traction (Fitatu)

| Metric | Value | Source, date |
| --- | --- | --- |
| Monthly active users | 1.5 M+ | Fitatu press room, January 2026 |
| Daily active users (peak) | 330k+ on 7 January 2026 | same |
| Meals logged | ~16 M in the first week of January 2026 | same |
| AI photo analyses | 243k (1 Dec 2025 – 7 Jan 2026) | same |
| App Store rating | 4.8 / ~101k ratings, #4 in Health & Fitness (PL) | App Store PL, read 2 Nov 2026 |
| Google Play | 4.8 / 156k reviews, 5 M+ downloads | MacroLog, 10 Sep 2026 |
| Latest iOS version | 4.17.3 (20 Oct) | App Store PL |
| Release cadence 2026 | 4.14 AI voice search (Apr), 4.15 AI 3.0 "Goji" with text logging (Jun), 4.17 database country switch (Sep) | App Store version history |

Pricing note: the store lists three in-app purchase prices per plan without saying which period
each is for. A Pepper.pl deal from March 2026 offered Premium+AI at 135.99 zł/year against a
regular 169.99 zł, so **169.99 zł is the yearly Premium+AI price**. The other prices are most
likely shorter periods. One-time plans are sold only on fitatu.com.

## Analysis

**Positioning.** The two apps barely compete on their core. Fitatu's training feature is a
calorie line in the diary: pick an activity from a catalogue or sync it from a watch, and the
burned calories can raise the daily limit. GYM TRACKER's core, a progression engine with plans,
deadlines and an advisor, has no counterpart in Fitatu. The real overlap is food logging, and
there Fitatu is the default in Poland.

**Where Fitatu is structurally ahead (hard to close):**

1. *Native distribution and accounts.* Store presence, push notifications without a server,
   an Apple Watch app, a widget and cloud sync. A PWA can't get on the App Store charts.
2. *Database scale.* Crowd-sourced and moderated, with 100k+ new products a month (vendor
   claim). GYM TRACKER's ~42k products are curated and price-aware but far smaller.
3. *AI breadth.* Photo, text and voice logging, plus label scanning, all cloud-based.

**Where Fitatu is ahead but the gap is cheap to close:** water tracker, body measurements
(waist, hips), copy-a-day, and showing micronutrients in the diary. The data is already there,
since Open Food Facts carries fibre, sugars and salt. An intermittent-fasting timer is also cheap
technically, but it fits poorly with the one-target-per-day model.

**Where GYM TRACKER is ahead and Fitatu would struggle to follow:**

1. *Training.* Years of product work separate a calorie counter from a coaching engine.
2. *Privacy by architecture.* No account, on-device photo recognition and on-device lab
   reading. Fitatu's App Store privacy label lists health data, photos and search history as
   linked to the user.
3. *Price.* Everything Fitatu charges for (shopping list, meal plans, photo AI, export,
   recipes) is free here.
4. *Polish retail context.* Prices, Selgros, online protein shops, "eat now" nearby and plans
   bought in one store.

**Risks to GYM TRACKER's position:**

- Fitatu could add a light workout logger, which would cover casual users.
- On-device photo accuracy (~75% within ±25%) is self-measured on Wikimedia photos. Fitatu's
  claim is Kantar-tested, though commissioned by Fitatu. Neither result is independent, and
  neither has been reproduced on the same test set.
- Without sync, a lost or reset phone without a backup file loses everything.

## Caveats

- No Fitatu features were tested by hand. The Fitatu column reflects what the vendor and the
  stores publish. MacroLog (a competitor) also says it did not test the app.
- Fitatu's database size has no published item count. "91% of the market" is a vendor claim.
- Fitatu's integration list differs between its homepage and the App Store description (the
  App Store also names Google Fit and imports from Adidas Running and Zepp Life).
- The GYM TRACKER counts are from the repository at `41eba6d`, not from a deployed build.

## Sources

Fitatu (read 2 November 2026 unless noted):

- Official site, features and integrations: <https://www.fitatu.com/en>
- Free vs paid: <https://www.fitatu.com/en/help/is-the-fitatu-app-free>
- Premium vs Premium+AI: <https://www.fitatu.com/en/help/how-is-the-fitatu-premium-plan-different-from-fitatu-premium+ai>
- Subscription periods: <https://www.fitatu.com/en/help/how-does-a-fitatu-premium-or-fitatu-premium+ai-subscription-work>
- Training feature: <https://www.fitatu.com/pl/help/czym-jest-funkcja-"trening">
- Sync with devices: <https://www.fitatu.com/en/help/can-fitatu-sync-with-other-devices-and-apps>
- App Store PL listing (prices, version, privacy label): <https://apps.apple.com/pl/app/fitatu-licznik-kalorii-ai/id1011095795>
- Press room, January 2026 usage figures: <https://www.fitatu.com/pl/pressroom/blisko-16-milionow-przeanalizowanych-posilkow-w-pierwszym-tygodniu-noworocznych-postanowien-polakow.>
- AI 2.0 Acai: <https://www.fitatu.com/blog/en/fitatu-ai-2-0-acai-a-new-standard-in-calorie-estimation-from-photos/>
- Fitatu × Kantar report 2026: <https://www.fitatu.com/blog/?p=15220>
- MacroLog review (competitor, 10 Sep 2026): <https://macrolog.co/pl/recenzje/fitatu>
- Pepper.pl, Premium+AI yearly deal (March 2026): <https://www.pepper.pl/promocje/fitatu-premiumai-za-13599zl-w-subskrypcji-rocznej-1240563>

GYM TRACKER:

- `README.md` sections: Zakładki, Jedzenie, Zegarek Garmin, Zdrowie z telefonu, Atlas i sprzęt,
  Plan treningowy, Treningi plany i doradca, Punkty i odznaki, Jak działa progresja, PWA, Zapis danych
- `data/food/products.json.gz`: 29,255 products, generated 2026-10-10
- `src/food/restaurants/data/`: 33 chain menus
- `health/README.md`, `garmin/README.md`: distribution status
- Photo accuracy: `docs/superpowers/specs/2026-10-30-katalog-dan-design.md`

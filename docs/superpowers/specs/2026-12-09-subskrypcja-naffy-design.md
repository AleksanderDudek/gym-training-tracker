# Dostęp do aplikacji z subskrypcji Naffy

Data: 2026-12-09. Projekt, nic jeszcze nie zbudowane.

## Prośba

> Stworzę integrację, która co 1–3 dni sprawdza konto e-mail, na które użytkownik opłaca Naffy,
> i ono musi się zgadzać w apce — taki sam e-mail. Na bazie dat będę przyznawał dostęp lub jego
> brak (z informacją i linkiem do ponowienia płatności).

Subskrypcja (17,99 zł/mies., 125,99 zł/rok) obejmuje: kurs „od podstaw do konkretnego
rezultatu” (program 182 dni), „Żywność w służbie ludzkości”, Oddech v2, ebook z przepisami
i dostęp do aplikacji.

## Na czym to stoi

Konta z 2026-12-08 (`2026-12-08-konta-uzytkownikow-design.md`) dają już większość:

- **E-mail jest potwierdzony kodem przy rejestracji.** Nikt nie wejdzie na cudzy opłacony adres,
  bo nie dostanie kodu. To było największe ryzyko dopasowania po e-mailu i jest już rozwiązane.
- Bramka offline-first (`src/account/Gate.tsx`) pyta serwer o dostęp: przy starcie, po powrocie
  do aplikacji i co 6 h. Brak sieci nikogo nie blokuje.
- Dostęp liczy `public.app_account()` w Supabase, a administrator zarządza nim w `#/uzytkownicy`.

Ta zmiana dodaje **jedno źródło prawdy więcej**: czy adres konta ma opłaconą subskrypcję.

## Przepływ

```
Naffy ──(synchronizacja: co 24 h + na żądanie)──► private.naffy_subscriptions
                                                     │
aplikacja ─► app_account() ─► liczy dostęp:          ▼
   1. administrator zablokował             → blocked
   2. administrator                        → allowed (source: admin)
   3. dostęp darowany (gift_until > now)   → allowed (source: gift)
   4. czeka na zatwierdzenie (pending)     → pending (płatność nie omija administratora)
   5. tryb subskrypcji wyłączony           → jak dziś (allowed)
   6. subskrypcja opłacona do D, D + 5 dni > now → allowed (source: naffy, paidUntil: D)
   7. D + 5 dni > ostatnia udana pełna synchronizacja → allowed (source: naffy_stale):
      płacił, gdy ostatnio wiedzieliśmy, odnowienia od tamtej pory nie widać
   8. inaczej                              → unpaid
```

Ekran **„Subskrypcja nieaktywna”** (stan `unpaid`), na wzór „Dostęp wstrzymany”, zawiera:

- adres konta i, jeśli jest znana, datę wygaśnięcia;
- **„Odnów subskrypcję”**, czyli link do strony produktu na Naffy;
- **„Właśnie zapłaciłem, sprawdź teraz”**, który zleca synchronizację tego adresu i odpytuje
  o wynik przez około 2 minuty;
- **„Płaciłem z innego adresu”**, opisane niżej;
- „Pobierz kopię danych” (dane z telefonu należą do użytkownika) oraz „Wyloguj”.

Karta konta w Ustawieniach pokazuje: „Subskrypcja: roczna, aktywna do 12.01.2027”, a dla
dostępu darowanego „Dostęp darowany do …”.

## Decyzje

| # | Decyzja | Dlaczego |
| --- | --- | --- |
| 1 | **Dopasowanie po adresie konta** (`auth.users.email`, już potwierdzonym kodem) porównanym jako `lower(trim())`. Bez sklejania kropek i `+` w Gmailu. | Potwierdzenie przy rejestracji rozwiązuje kradzież cudzego adresu. Normalizacja Gmaila zgadywałaby za użytkownika. Jeśli adresy się różnią, służy do tego decyzja 2. |
| 2 | **„Płaciłem z innego adresu”** (jeden adres płatności — jedno konto: `admin_set_payment_email` odmawia `taken`). W wersji 1 to formularz: użytkownik wpisuje adres z płatności, a prośba trafia do panelu administratora, który ją zatwierdza. Zatwierdzenie zapisuje `app_members.payment_email`. W wersji 2 adres potwierdza się kodem wysłanym przez Edge Function. | Wysłanie kodu na drugi adres wymaga własnej funkcji pocztowej. Przy dziesiątkach subskrybentów ręczne zatwierdzanie jest tańsze i bezpieczne, bo administrator widzi, czy taki adres płaci. |
| 3 | **Okres + 5 dni zapasu.** Dostęp trwa do `paid_until + 5 dni`. Rezygnacja nie odcina dostępu od razu, tylko po upływie opłaconego okresu. | Synchronizacja co 24 h i odnowienie, które Naffy może zaksięgować później, nie mogą zablokować płacącego. |
| 4 | **Synchronizacja, która stanęła, niczego nie odbiera.** Kto płacił w chwili ostatniej udanej pełnej synchronizacji, zachowuje dostęp, póki nie przyjdzie nowsza (reguła nie czeka na „7 dni bez synchronizacji” — zapas 5 dni jest krótszy; poprawione po przeglądzie). Po 7 dniach bez udanej Panel administratora pokazuje wtedy czerwony baner „Synchronizacja z Naffy nie działa od …”. | Wygasła sesja albo zmiana API Naffy odcięłaby po cichu wszystkich płacących naraz. To najgorszy możliwy błąd tej funkcji. |
| 5 | **Tryb subskrypcji to przełącznik** (`app_settings.require_subscription`, domyślnie `false`). | Kod może wejść na `main` przed pierwszą udaną synchronizacją. Przełączasz go dopiero wtedy, gdy panel pokazuje poprawną listę subskrybentów. |
| 6 | **Dostęp darowany** (`app_members.gift_until`, z notatką) ustawia administrator: dla siebie, testerów, wspierających, recenzentów i na okres przejściowy. | Dziś każdy zarejestrowany ma dostęp. Włączenie trybu subskrypcji bez darowania odetnie obecnych użytkowników bez ostrzeżenia. |
| 7 | **Blokada administratora wygrywa ze wszystkim**, także z opłaconą subskrypcją. | Nadużycie albo zwrot pieniędzy, którego Naffy nie odnotował jako rezygnacji. |
| 8 | **Dane z Naffy trzymamy minimalne**: e-mail, plan, status, data ostatniej płatności, `paid_until`, id subskrypcji w Naffy, `last_seen_at`. Bez kwot, adresu i telefonu. Wiersza dla adresu, który zniknął z Naffy, nie kasujemy od razu, tylko oznaczamy go `missing_since`. | RODO: minimum potrzebne do celu. Adres, który zniknął z listy, to częściej błąd odczytu niż prawda, a kasowanie odebrałoby komuś dostęp. |
| 9 | **Zapis tylko przez RPC z sekretem synchronizacji**: `naffy_sync_apply(p_rows json, p_complete boolean)`, wykonywane przez rolę `service_role`, nigdy przez `anon` ani `authenticated`. `p_complete = false` (lista częściowa, np. przy synchronizacji jednego adresu) niczego nie oznacza jako `missing`. | Aplikacja jest publiczna, więc nic w niej nie może zapisać „opłacone”. Częściowa lista nie może wyglądać jak „reszta zrezygnowała”. |
| 10 | **Bez blokowania offline po dacie.** Telefon nie odcina dostępu sam, nawet gdy zna `paid_until`. Decyzję podejmuje tylko serwer przy najbliższym sprawdzeniu online. | Zgodne z decyzją 5 kont: siłownia bez zasięgu. Ktoś, kto celowo nie wchodzi do sieci przez miesiące, to pomijalny przypadek. |
| 11 | **To kontrola dostępu do oficjalnej aplikacji, nie DRM.** Kod i dane (przepisy, program) są publiczne na GitHub Pages. | Uczciwe opisanie granicy (jak w „Poza zakresem” kont). Prawdziwe zamknięcie treści wymagałoby serwowania ich z bazy, co jest osobnym projektem. |

## Źródło danych z Naffy: krok 0, do sprawdzenia przed budową

Nie wiadomo jeszcze, co Naffy udostępnia. W kolejności preferencji:

1. **Webhook** przy płatności, odnowieniu lub rezygnacji. Odbiera go Supabase Edge Function,
   a synchronizacja raz na dobę zostaje tylko jako kontrola.
2. **Klucz API / token** do GraphQL (`api.eu.naffy.io/graphql`). Synchronizacja chodzi wtedy
   jako Edge Function z `pg_cron` raz na dobę, a sekret leży w Supabase.
3. **Tylko sesja dashboardu (cookie)**, tak jak przy wgrywaniu modułów kursu. Skrypt działa na Macu
   jako LaunchAgent, tak jak job-scout. Sesja wygasa, więc skrypt przy każdym błędzie logowania
   wysyła powiadomienie i nie wysyła listy. Decyzja 4 chroni wtedy płacących.

Do ustalenia w kroku 0:
- które zapytanie GraphQL zwraca subskrybentów produktu: e-mail, plan, status, daty płatności;
- czy Naffy podaje „opłacone do”, czy trzeba to liczyć z daty płatności i planu;
- jak wygląda rezygnacja (`canceled` z datą końca czy zniknięcie z listy);
- jak wygląda płatność nieudana lub zaległa.

Bez tego `paid_until` jest zgadywane. Zapytaj też Naffy wprost o webhooki i klucz API.

### Wynik sprawdzenia (2026-12-09, GraphQL `api.eu.naffy.io`, introspekcja + odczyt)

- **Webhooków nie ma.** W schemacie nie występuje typ „webhook” ani „event subscription”. `integrations` obsługuje
  tylko księgowość (`fakturownia`, `infakt`, `ifirma`). W kodzie dashboardu nie ma Zapiera, Make ani webhooków.
- **Klucza API dla sprzedawcy nie ma.** API wpuszcza wyłącznie sesję dashboardu jako ciasteczko httpOnly.
  Zapytanie bez ciasteczka kończy się odpowiedzią `Unauthenticated`. W GraphQL nie ma też mutacji logowania,
  więc skrypt nie zaloguje się sam hasłem.
- **Dane subskrypcji są kompletne i dokładne.** Zapytanie:
  `findSubscriptions(filter: {status, product, customer, search}, paginate: {limit, offset})`
  zwraca `{ subscriptions, pagination { total } }`. Rekord `CustomerSubscription` ma pola:
  `status`, `interval` (`month`/`year`), `intervalCount`, `completedCycles`,
  **`period { start end }`**, `nextBillingAt`, `cancelAtPeriodEnd`, `cancelledAt`, `createdAt`,
  `product { id name }` i `customer { email emailVerified }`.
  - **`period.end` to dokładnie `paid_until`**, więc nie trzeba niczego liczyć z dat płatności.
  - Pole `productBundle { name }` zwraca `INTERNAL_SERVER_ERROR`, więc go nie pytać.
  - Dostępne są też `subscriptionStats` (subscribers, active, cancelled) i `customer(id)`.
- Stan na dziś: **1 subskrypcja** w całym sklepie (Tylko Luz, `active`, miesięczna, 3. cykl,
  okres do 2027-01-04). Jej `emailVerified` to `false`: Naffy nie potwierdza adresu kupującego. Adres może więc
  zawierać literówkę, i wtedy pomaga przycisk „Płaciłem z innego adresu”.
- Fakturownia jako zapasowe źródło odpada. Faktura powstaje tylko na życzenie kupującego
  (`PurchaseInvoiceStatus: requested`), a token MCP Fakturowni zwraca dziś 401.
- Wartości `status` innych niż `active` jeszcze nie widzieliśmy. Trzeba je zebrać przy pierwszej rezygnacji
  albo nieudanej płatności. Do tego czasu nieznany status = `unknown`, a decyzję podejmuje `period.end`.

**Wybór: opcja 3, czyli skrypt na Macu (LaunchAgent) z ciasteczkiem sesji dashboardu.** Ciasteczko pochodzi
z zalogowanej przeglądarki i leży w `~/.env` jako `NAFFY_SESSION_COOKIE`. Skrypt raz na dobę pobiera
`findSubscriptions` dla produktów subskrypcji, a co 5 minut obsługuje kolejkę „właśnie zapłaciłem”
(`search: email`). Wyniki wysyła do `naffy_sync_apply` z sekretem `service_role`. Odpowiedź `Unauthenticated`
oznacza: nic nie wysyłać, wysłać powiadomienie „odnów ciasteczko” i zapisać nieudany przebieg. Wtedy działa
decyzja 4: przez 7 dni nikt nie traci dostępu. Ile żyje sesja Naffy, jeszcze nie wiadomo. Zmierzy to pierwszy
tydzień działania. Mac musi być włączony; uśpiony przez dobę nikogo nie odetnie (decyzja 4).

## Baza (migracja `…_subskrypcja_naffy`)

- `private.naffy_subscriptions`:

  | Kolumna | Typ / uwagi |
  | --- | --- |
  | `email_norm` | `text`, klucz główny |
  | `naffy_id` | `text` |
  | `plan` | `month` / `year` |
  | `status` | `active` / `canceled` / `past_due` / `unknown` |
  | `last_payment_at` | |
  | `paid_until` | |
  | `last_seen_at` | |
  | `missing_since` | `timestamptz null` |
  | `updated_at` | |

- `private.naffy_sync_runs`: `id`, `started_at`, `finished_at`, `ok`, `rows`, `complete`, `error`.
  Ostatnia udana pozycja zasila decyzję 4 i baner.
- `private.naffy_sync_requests`: `email_norm`, `requested_at`, `done_at`. Tu trafia
  „Właśnie zapłaciłem”. Synchronizacja sprawdza kolejkę co 5 minut (tanio: jedno zapytanie
  o jeden adres).
- `private.app_settings` + `require_subscription boolean default false`, `grace_days int default 5`,
  `renew_url text` (link do produktu, edytowalny w panelu bez nowej wersji).
- `private.app_members` + `gift_until timestamptz null`, `payment_email text null`,
  `payment_email_requested text null`.
- RPC:
  - `app_account()` zwraca dodatkowo `source` (`naffy` / `gift` / `admin` / `open`),
    `paidUntil`, `plan` i `renewUrl`, a w `access` nową wartość `unpaid`;
  - `app_request_sync()` przyjmuje najwyżej jedno żądanie na 2 minuty na użytkownika;
  - `app_request_payment_email(p_email)` zapisuje prośbę o inny adres;
  - `naffy_sync_apply(p_rows, p_complete)` jest wyłącznie dla `service_role`;
  - administrator dostaje `admin_set_gift(p_user, p_until, p_note)`,
    `admin_set_payment_email(p_user, p_email)` i `admin_set_subscription_mode(p_on, p_grace, p_url)`;
  - `admin_users` zwraca dodatkowo stan subskrypcji, prośby o adres i stan synchronizacji.

## Kod aplikacji

- `store.ts`: stan `unpaid`, a w pamięci urządzenia `paidUntil`, `plan` i `renewUrl`.
- `AuthScreens.tsx`: ekran `Unpaid` z trzema akcjami.
- `AccountCard.tsx`: wiersz subskrypcji.
- `UsersPage.tsx`:
  - kolumna „Subskrypcja” z planem, terminem i źródłem;
  - filtr „nieopłaceni” i lista próśb o inny adres;
  - „Daruj dostęp do…”;
  - baner stanu synchronizacji;
  - przełącznik trybu z liczbą osób, które straciłyby dostęp. Liczba widnieje przed
    potwierdzeniem, żeby nikt nie wyłączył wszystkich jednym kliknięciem.
- Synchronizacja to osobny katalog: Edge Function `apps/sztab/supabase/functions/naffy-sync`
  albo `scripts/naffy-sync` jako LaunchAgent. Wybór zależy od kroku 0.
- `public/privacy.html`: sekcja o tym, że dane subskrypcji (e-mail, plan, daty) pochodzą z Naffy
  i po co.

## Wdrożenie (kolejność)

1. Krok 0: źródło danych Naffy i dokładny kształt rekordu subskrypcji.
2. Migracja i synchronizacja. Uruchom ręcznie i sprawdź w panelu, czy liczba aktywnych zgadza się
   z Naffy.
3. Daruj dostęp do daty przejścia sobie, testerom i obecnym użytkownikom, których chcesz zostawić.
   Najprościej: każdemu obecnemu na przykład 14 dni z notatką „okres przejściowy”.
4. Ogłoś zmianę obecnym użytkownikom (mail lub komunikat w aplikacji).
5. Włącz `require_subscription` w panelu.

## Testy

- **Baza**:
  - każda gałąź liczenia dostępu: blokada ponad płatnością, dar, tryb wyłączony, opłacone,
    zapas 5 dni, po zapasie, martwa synchronizacja, `payment_email` zamiast adresu konta;
  - `naffy_sync_apply` odrzuca `authenticated`;
  - lista częściowa nie oznacza `missing`;
  - limit `app_request_sync`.
- **Synchronizacja**: przekształcenie odpowiedzi Naffy w wiersze na nagranych odpowiedziach
  (miesięczna, roczna, rezygnacja, zaległa); błąd logowania niczego nie wysyła i zgłasza alarm.
- **Aplikacja**:
  - ekran `unpaid` i jego trzy akcje;
  - „Właśnie zapłaciłem” odpytuje i wpuszcza po zmianie stanu;
  - karta konta;
  - panel: dar, prośba o adres, baner, licznik przy przełączniku;
  - start offline z `unpaid` w pamięci pokazuje ekran, nie aplikację, a sieć go zdejmuje.

## Poza zakresem

- Płatność w samej aplikacji: zawsze odsyłamy do Naffy.
- Zamknięcie treści (przepisy, program) na serwerze (decyzja 11).
- Inne sklepy niż Naffy.

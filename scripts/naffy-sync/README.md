# Synchronizacja subskrypcji Naffy

Daje dostęp do aplikacji osobom, które płacą subskrypcję w Naffy. Projekt opisuje
`docs/superpowers/specs/2026-12-09-subskrypcja-naffy-design.md`.

Naffy nie ma webhooków ani klucza API. Skrypt działa więc na Twoim Macu, jako sesja zalogowanego
dashboardu. Kiedy sesja wygaśnie, skrypt pokazuje powiadomienie macOS (najwyżej raz na 6 h) i
niczego nie zmienia w bazie. Przez 7 dni nikt, kto płacił, nie traci dostępu. Panel
„Użytkownicy i dostęp” pokazuje wtedy czerwony baner.

## Pierwsze uruchomienie

1. **Ciasteczko Naffy.**
   1. Zaloguj się na dash.naffy.io w Chrome.
   2. Otwórz DevTools, zakładkę Network.
   3. Odśwież stronę i kliknij dowolne zapytanie do `api.eu.naffy.io/graphql`.
   4. W Request Headers skopiuj **całą wartość** nagłówka `Cookie`.
2. **`~/.env`** (plik nigdy nie trafia do repozytorium):
   ```
   NAFFY_SESSION_COOKIE='…cała wartość nagłówka Cookie…'
   GT_SUPABASE_URL=https://invbjchwqeugxrcbbjyj.supabase.co
   GT_SUPABASE_SERVICE_KEY=…klucz service_role z panelu Supabase (Settings → API)…
   ```
   Klucz `service_role` omija wszystkie zabezpieczenia bazy. Trzymaj go tylko w tym pliku.
3. **Sprawdzenie bez zapisu**: `npx tsx scripts/naffy-sync/sync.ts --check`.
   Skrypt wypisze produkty Naffy z liczbą subskrypcji. Zanotuj id produktu pełnej subskrypcji.
4. **Pierwsza synchronizacja**: `npx tsx scripts/naffy-sync/sync.ts`.
5. **Automat**: `sh scripts/naffy-sync/install.sh`.
   - Pełna lista synchronizuje się przy logowaniu na Macu i co 24 h.
   - Kolejka „właśnie zapłaciłem” jest sprawdzana co 5 minut.
   - Logi są w `~/Library/Logs/gymtracker-naffy-sync/`.
6. **W aplikacji**: Ustawienia → Konto → Użytkownicy i dostęp → „Subskrypcja”.
   1. Zaznacz produkt.
   2. Wpisz link do odnowienia (strona produktu na Naffy).
   3. Daj okres przejściowy obecnym użytkownikom.
   4. Na końcu włącz tryb subskrypcji. Panel pokaże przed włączeniem, ile osób straci dostęp.

## Gdy przyjdzie powiadomienie „Sesja Naffy wygasła”

Skopiuj nowe ciasteczko (krok 1) i podmień je w `~/.env`. Uruchom
`npx tsx scripts/naffy-sync/sync.ts`. Nic więcej nie trzeba: przez 7 dni zapasu nikt nie stracił dostępu.

## Test

`npx vitest run scripts/naffy-sync` sprawdza logikę na nagranym kształcie odpowiedzi Naffy.
Bazę testuje `npm run test:db -w @gymtracker/sztab` (`test/db/subscription.test.ts`).

# Konta użytkowników — rejestracja, logowanie i dostęp do aplikacji

Data: 2026-12-08. Decyzje podjęte samodzielnie na prośbę właściciela („masz wolną rękę… pick
recommended… finish on your own”).

## Prośba

> Mechanizm użytkowników aplikacji — wyłącznie do rejestracji i logowania. Chcę móc zarządzać
> dostępem tych użytkowników: użytkownik ma być zarejestrowany i mieć zgodę na używanie aplikacji.
> Domyślnie każdy zarejestrowany ją ma, potem będę tym zarządzał. Supabase.

## Stan obecny (fakty, które wiążą projekt)

- GYM TRACKER to PWA na GitHub Pages, offline od pierwszej wizyty, **bez konta**: wszystkie dane
  (treningi, dziennik, badania, zdjęcia) leżą w przeglądarce. Tak mówi kilkanaście tekstów
  w aplikacji, polityka prywatności i teksty do udostępniania.
- Projekt Supabase `invbjchwqeugxrcbbjyj` (Frankfurt, plan darmowy) już działa produkcyjnie dla
  GYM TRACKER Sztab: konta prowadzących (hasło + opcjonalne MFA wymuszane w bazie), a telefon
  rozmawia z nim przez RPC z kluczem anon (`VITE_SZTAB_URL`, `VITE_SZTAB_ANON_KEY` — zmienne
  repozytorium już ustawione). Migracje: `apps/sztab/supabase/migrations`, testy bazy:
  `npm run test:db -w @gymtracker/sztab` na lokalnym Supabase.
- Pułapka uprawnień: nowe projekty w chmurze nie dają `anon`/`authenticated` domyślnych praw do
  nowych tabel — każda migracja nadaje je jawnie.
- Wbudowana poczta Supabase wysyła tylko do członków organizacji (~2/h). Rejestracja obcych osób
  wymaga własnego SMTP.
- Aplikacja z ikony na iPhonie ma osobny magazyn od Safari: link z maila otwiera się w Safari,
  więc logowanie „linkiem” (PKCE) nie wraca do zainstalowanej aplikacji.
- Repozytorium jest publiczne.

## Przepływ

```
start aplikacji
  ├─ konta wyłączone w buildzie ───────────────────────────────► aplikacja jak dziś
  ├─ w pamięci: zalogowany + dostęp „allowed” ─► aplikacja od razu; w tle: odśwież sesję,
  │                                               zapytaj o dostęp (start, powrót, co 6 h)
  ├─ w pamięci: „blocked” / „pending” ─────────► ekran „Dostęp wstrzymany” / „Czekasz na zgodę”
  └─ brak konta na tym urządzeniu ─────────────► Witaj: Zaloguj się | Załóż konto
        Załóż konto: e-mail + hasło (≥10) ─► kod z maila (6 cyfr) ─► dostęp ─► aplikacja
        Zaloguj się: e-mail + hasło ──────► (adres niepotwierdzony → kod) ─► dostęp ─► aplikacja
        Nie pamiętasz hasła: e-mail ─► kod ─► nowe hasło ─► aplikacja

Ustawienia → Konto: e-mail, stan dostępu, Wyloguj, Zmień hasło, Usuń konto
                    [administrator] Użytkownicy i dostęp → #/uzytkownicy
#/uzytkownicy: liczby (wszyscy / z dostępem / zablokowani / czekają), szukaj po e-mailu,
               filtr stanu, przy każdym: data rejestracji, ostatnie logowanie, „prowadzący”,
               Zablokuj / Przywróć / Zatwierdź (+ notatka); przełącznik „Nowi od razu z dostępem”.
```

## Decyzje

| # | Decyzja | Dlaczego |
| --- | --- | --- |
| 1 | **Ten sam projekt Supabase co Sztab.** Konta aplikacji i prowadzących to jedna pula `auth.users`; dostęp do aplikacji to osobna tabela. Prowadzący może zalogować się do aplikacji tym samym kontem. | Telefon już zna adres i klucz tego projektu (zmienne repo), poczta/SMTP i szablony ustawia się raz, plan darmowy ma limit projektów, a darmowy projekt bez ruchu jest usypiany po tygodniu — wspólny ruch Sztabu i aplikacji temu zapobiega. |
| 2 | **E-mail + hasło**; potwierdzenie adresu i reset hasła **kodem z maila (6 cyfr) wpisywanym w aplikacji**, nie linkiem. Mail zawiera kod i (dla Sztabu) link. Kliknięty link też potwierdza adres — aplikacja mówi wtedy „Adres potwierdzony? Zaloguj się”. | Link z maila na iPhonie otwiera Safari, a aplikacja z ikony ma osobny magazyn — PKCE by nie zadziałało. Kod działa wszędzie, także offline-first. Hasło zamiast samego kodu: logowanie na nowym urządzeniu nie zależy od dostarczenia maila. |
| 3 | **Klient: samo `@supabase/auth-js`** (bez `supabase-js`), w osobnym, leniwie ładowanym kawałku; RPC zwykłym `fetch` z tokenem użytkownika, jak `src/link/rpc.ts`. | Mały pakiet; reszta aplikacji nie płaci za konto. Wersja zgodna ze Sztabem (2.118.0). |
| 4 | **Konta włącza build: `VITE_ACCOUNTS=on`** (zmienna repo `ACCOUNTS`) przy ustawionym adresie i kluczu Supabase. Bez niej aplikacja działa dokładnie jak dziś. | Kod może trafić na `main` przed migracją bazy i SMTP; właściciel włącza konta jednym przełącznikiem po wdrożeniu bazy. Testy i forki bez zmian. |
| 5 | **Offline najpierw.** Decyzja przy starcie z pamięci urządzenia (konto + ostatni znany dostęp). Z dostępem — aplikacja od razu, sprawdzenie w tle (start, powrót do karty, co 6 h). Brak sieci nigdy nie zatrzymuje treningu. Odebranie dostępu działa przy najbliższym sprawdzeniu online. | Siłownia bez zasięgu to typowy przypadek; bramka nie może zepsuć podstawowej obietnicy aplikacji. |
| 6 | **Dostęp w bazie: `private.app_members`** (użytkownik, `allowed`/`blocked`/`pending`, notatka, kiedy i kto zmienił) w schemacie niewystawionym przez API; wszystko przez funkcje RPC (`security definer`, `search_path = ''`, jawne `revoke`/`grant`). Wiersz powstaje przy pierwszym `app_account()` — stan domyślny bierze z ustawienia. | Wzór z migracji Sztabu; żadnych polityk RLS do pomylenia, żadnej pułapki domyślnych uprawnień. Bez wyzwalacza na `auth.users`: błąd w nim zablokowałby też rejestrację prowadzących. |
| 7 | **„Domyślnie każdy ma dostęp” jako ustawienie** (`private.app_settings.auto_approve`, domyślnie `true`). Administrator może przełączyć na ręczne zatwierdzanie: nowi czekają (`pending`) na ekranie „Czekasz na zgodę”. | Prośba mówi „domyślnie… potem będę tym zarządzał” — przełącznik to najtańszy sposób, by „potem” nie wymagało nowej wersji. |
| 8 | **Administratorzy: `private.app_admins`.** Pierwszego dodaje właściciel jednym poleceniem SQL z własnym e-mailem (instrukcja wdrożenia). | Repozytorium jest publiczne — żadnego e-maila w migracji. |
| 9 | **Zarządzanie w aplikacji: `#/uzytkownicy`**, widoczne tylko dla administratora (Ustawienia → Konto). Funkcje administratora wymagają `authz.mfa_ok()` jak Sztab; konto z MFA podaje kod z aplikacji uwierzytelniającej w samym panelu. Administrator nie zablokuje sam siebie. | Zarządzanie z telefonu, bez panelu Supabase. MFA: samo hasło nie może dawać więcej niż w Sztabie. |
| 10 | **Konto nie niesie danych treningowych.** Wylogowanie (tylko to urządzenie) niczego nie usuwa z telefonu; dane zostają przy urządzeniu, nie przy koncie. | „Wyłącznie do rejestracji/logowania” — synchronizacja to osobny, duży temat. |
| 11 | **Ekran „Dostęp wstrzymany”** z adresem, „Sprawdź ponownie”, „Wyloguj” i **„Pobierz kopię danych”** (zwykły eksport). „Czekasz na zgodę” tak samo. | Dane na telefonie należą do użytkownika — zablokowanie aplikacji nie może ich uwięzić. |
| 12 | **Usuń konto w aplikacji** (`app_delete_account()`): kasuje użytkownika w Supabase. Konto prowadzącego Sztabu odmawia (`coach_account`) — usuwa się je w Sztabie. Dane na telefonie zostają. | RODO i zasady sklepów: kto daje założyć konto, daje je usunąć. Kaskada usunęłaby współprace prowadzącego. |
| 13 | **Teksty „bez konta”** zmieniają się z przełącznikiem kont: z kontami mówią prawdę („konto tylko do logowania — treningi, posiłki i wyniki zostają na telefonie”). Polityka prywatności dostaje sekcję „Konto”. | Kilkanaście miejsc obiecuje „bez konta”; po włączeniu byłoby to nieprawdą, także w tekstach polecających. |
| 14 | **Hasło ≥ 10 znaków** (jak `minimum_password_length` Sztabu), menedżery haseł: `autocomplete` `email`/`current-password`/`new-password`/`one-time-code`. | Zgodnie z ustawieniem projektu; bez dodatkowych reguł złożoności (NIST). |
| 15 | **Błędy po polsku i konkretnie**: złe hasło, niepotwierdzony adres (od razu krok kodu + „Wyślij kod ponownie” z odliczaniem 60 s), zły/wygasły kod, limit maili, brak sieci, adres już zarejestrowany. | Rejestracja to pierwsze wrażenie nowych osób. |
| 16 | **Przekierowanie zachowane**: link zaproszenia „Współpracy” czy inny adres otwarty przed zalogowaniem działa po zalogowaniu. | Zaproszenie od prowadzącego to częsty pierwszy kontakt z aplikacją. |
| 17 | **Szablony maili w repozytorium** (`apps/sztab/supabase/templates/`), lokalny `config.toml` ich używa; na produkcję wkleja się je w panelu (instrukcja). Kod i link w jednym mailu. | Testy lokalne czytają ten sam szablon; jedno źródło prawdy. |
| 18 | **Bez nowych zdarzeń statystyk.** | Prywatność; statystyki to osobny katalog zdarzeń. |

## Baza (migracja `…_konta_aplikacji`)

- `private.app_settings (id boolean pk default true check (id), auto_approve boolean not null default true)` + wiersz.
- `private.app_members (user_id uuid pk → auth.users on delete cascade, access text check in ('allowed','blocked','pending'), note text ≤ 200, created_at, changed_at, changed_by uuid)`.
- `private.app_admins (user_id uuid pk → auth.users on delete cascade, created_at)`.
- `authz.app_admin()` — czy `auth.uid()` jest administratorem (nie wystawiona przez API).
- RPC (schemat `public`, `security definer`, `search_path = ''`, `revoke all … from public`, `grant execute … to authenticated`):
  - `app_account() → json {access, admin, since}` — tworzy wiersz przy pierwszym wywołaniu.
  - `app_delete_account() → void` — `coach_account`, gdy jest wiersz w `public.coaches`.
  - `admin_users(p_query text, p_access text, p_limit int, p_offset int) → json {users[], counts, autoApprove, total}`.
  - `admin_set_access(p_user uuid, p_access text, p_note text) → json` — `self`, `bad_access`, `not_found`.
  - `admin_set_auto_approve(p_on boolean) → boolean`.
  - Funkcje administratora: `forbidden` bez roli, `mfa_required` bez `aal2` przy włączonym MFA.

## Kod aplikacji

- `src/account/config.ts` — `accountsOn()`; `src/account/store.ts` — pamięć urządzenia (konto, dostęp, kiedy sprawdzone) i zdarzenie zmiany.
- `src/account/client.ts` — leniwe `AuthClient` (`storageKey` własny, `persistSession`, `autoRefreshToken`, `detectSessionInUrl: false`).
- `src/account/api.ts` — RPC z tokenem użytkownika; błędy jak `RpcError`.
- `src/account/Gate.tsx` — opakowanie `<App/>` w `main.tsx`; ekrany: `Welcome`, `SignIn`, `SignUp`, `Code`, `Forgot`, `NewPassword`, `Blocked`, `Pending`.
- `src/account/AccountCard.tsx` — karta w Ustawieniach.
- `src/account/UsersPage.tsx` — `#/uzytkownicy`.
- `src/account/account.css` — prefiks `ac-`, tylko tokeny kolorów.
- `src/account/text.ts` — teksty (`text({pl,en})`).

## Wdrożenie (dla właściciela, w tej kolejności)

1. SMTP w Supabase (Auth → SMTP), np. Resend/Brevo — bez tego obce adresy nie dostaną kodu.
2. Szablony „Confirm signup” i „Reset password” z `apps/sztab/supabase/templates/` (kod + link).
3. `supabase db push --remote` (z `apps/sztab`) — migracja `…_konta_aplikacji`.
4. Pierwszy administrator: SQL z instrukcji (własny e-mail).
5. Zmienna repozytorium `ACCOUNTS=on`, potem `git push` — Pages zbuduje wersję z kontami.

## Testy

- Baza (lokalny Supabase, `test:db`): domyślny dostęp, ręczne zatwierdzanie, blokada i przywrócenie, uprawnienia administratora, `self`, `mfa_required`, usuwanie konta i odmowa dla prowadzącego, brak dostępu `anon`, brak bezpośredniego dostępu do `private`.
- Aplikacja (Vitest, jsdom, atrapa klienta): bramka wyłączona = aplikacja bez zmian; start z pamięci bez sieci; rejestracja z kodem; logowanie; niepotwierdzony adres; reset hasła; zablokowany z eksportem; oczekujący; odebranie dostępu przy sprawdzeniu w tle; karta konta; panel administratora (lista, filtr, blokada, przełącznik, MFA); teksty bez „bez konta” przy włączonych kontach.
- Przeglądarka (Playwright) na lokalnym Supabase: rejestracja z kodem z Mailpit, blokada z panelu i ekran „Dostęp wstrzymany”.

## Poza zakresem

- Synchronizacja danych między urządzeniami i kopia w chmurze.
- Logowanie przez Google/Apple (wymaga konfiguracji u dostawców) — łatwe do dodania obok hasła.
- Bramka dla serwera przypomnień i statystyk (Worker) — dostęp egzekwuje aplikacja; kod i dane są publiczne na GitHub Pages, więc to kontrola dostępu do oficjalnej aplikacji, nie zabezpieczenie danych.

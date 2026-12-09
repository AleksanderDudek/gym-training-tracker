# Rejestracja i logowanie: użytkownik aplikacji osobno, specjalista osobno

Data: 2026-12-09. Decyzje podjęte samodzielnie na prośbę właściciela („masz wolną rękę… pick
recommended… finish on your own”).

## Prośba

> Po zarejestrowaniu się i kliknięciu potwierdzenia pyta mnie o jakiś kod, który nie przychodzi.
> Chcę, żebyś wyraźnie rozróżnił procesy rejestrowania się i logowania użytkowników. Domyślnie
> proces ma być dla zwykłego użytkownika końcowego. Rejestracja eksperta ma być na zupełnie innym
> routingu, z wyraźnym rozróżnieniem, żeby się nie mieszały. Zgodnie ze sztuką i najlepszymi
> praktykami: prosto, czytelnie i bezpiecznie.

## Diagnoza (odczyt ustawień produkcji przez Management API, nic nie zmienione)

| Ustawienie | Produkcja | Aplikacja zakłada |
| --- | --- | --- |
| Szablon „Confirm signup” | domyślny Supabase: **sam link**, bez `{{ .Token }}` | kod w mailu |
| Szablon „Reset password” | domyślny: sam link | kod w mailu |
| `mailer_otp_length` | **8** | 6 cyfr |
| Redirect URLs | tylko adres Sztabu | adres aplikacji (`?konto=…`) |
| Site URL | Sztab | — |
| SMTP | wbudowany (tylko członkowie organizacji, 2 maile/h) | własny |

Skutek: aplikacja po rejestracji czekała na kod, którego mail nie zawierał. Link z maila
(adres aplikacji nie był na liście) prowadził na Site URL — **do panelu specjalisty (Sztab)**:
użytkownik końcowy lądował na „Logowanie — dla trenerów, dietetyków…”. Stąd wrażenie, że procesy
się mieszają. Nawet z kodem w mailu 8 cyfr nie przeszłoby przez pole na 6.

Przy okazji: od dwóch pushów (17:10 i 21:20) **wdrożenie aplikacji padało na testach** — dwa testy
strony przepisów przekraczały 5 s po dodaniu 176 przepisów, a jeden czytał podsumowanie karty
nawodnienia przed odświeżeniem. Strona na Pages stoi na wersji z 17:04.

## Przepływ

```
GYM TRACKER (aplikacja, użytkownik końcowy) — domyślnie
  #/rejestracja   e-mail + hasło ─► #/rejestracja/kod  6 cyfr z maila ─► zalogowany ─► adres sprzed rejestracji
  #/logowanie     e-mail + hasło ─► aplikacja   (niepotwierdzony adres ─► nowy kod ─► #/rejestracja/kod)
  #/haslo         e-mail ─► #/haslo/kod  kod + nowe hasło ─► aplikacja
  stopka: „Jesteś trenerem, dietetykiem…? Konto specjalisty zakładasz w GYM TRACKER Sztab” ─► Sztab /rejestracja

GYM TRACKER Sztab (panel specjalisty, osobna domena)
  /rejestracja    e-mail + hasło + zgoda ─► kod z maila ─► /start (pierwsze kroki, sejf)
  /logowanie      e-mail + hasło (+ kod z aplikacji uwierzytelniającej) ─► /podopieczni
  /haslo          e-mail ─► kod ─► /haslo/nowe (+ kod MFA, jeśli włączone)
  konto z aplikacji ─► /konto-aplikacji: „Otwórz aplikację” | „Jestem specjalistą — załóż profil” | „Wyloguj”
  stopka: „Ćwiczysz z GYM TRACKERem? Konto zakładasz w aplikacji” ─► aplikacja #/rejestracja

Mail (oba): sam sześciocyfrowy kod, ważny godzinę; nagłówek „GYM TRACKER” albo „GYM TRACKER SZTAB · PANEL SPECJALISTY”
```

## Decyzje

| # | Decyzja | Dlaczego |
| --- | --- | --- |
| 1 | **Maile niosą tylko kod, bez linku — w aplikacji i w Sztabie.** Potwierdzenie adresu i zmiana hasła przez `verifyOtp` z sześcioma cyframi wpisanymi tam, gdzie ktoś zaczął. | Link na iPhonie otwiera Safari, nie aplikację z ikony (osobny magazyn); otwarty w innej przeglądarce nie ma klucza PKCE; skanery poczty firmowej (Outlook Safe Links — częste u lekarzy i w klinikach) zużywają jednorazowy link przed kliknięciem. Kod działa wszędzie tak samo i nie ma dokąd „przekierować w złe miejsce” — to usuwa przyczynę zgłoszenia. Jeden mechanizm w obu aplikacjach = jeden szablon do utrzymania. |
| 2 | **Jedna pula kont (ten sam projekt Supabase), dwa osobne procesy.** Rozdział jest w trasach, ekranach, tekstach i treści maili, nie w bazie. | Decyzja 1 specyfikacji kont (2026-12-08) zostaje: telefon zna ten projekt, plan darmowy, wspólny ruch nie usypia projektu. Drugi projekt podwoiłby SMTP, szablony i migracje bez zysku dla użytkownika. |
| 3 | **Znacznik „skąd konto” w `user_metadata.app`** (`gym-tracker` / `sztab`) przy rejestracji. Szablon maila wybiera po nim treść (`eq (printf "%v" .Data.app) "sztab"`), Sztab — ekran dla konta z aplikacji. **Nie decyduje o uprawnieniach.** | Użytkownik może zmienić własne `user_metadata`, więc znacznik służy tylko wyglądowi i podpowiedzi. `printf "%v"` nie wywraca szablonu przy braku znacznika ani przy liczbie (sprawdzone na lokalnym GoTrue: cztery warianty). |
| 4 | **Aplikacja: osobne ekrany pod własnymi adresami** — `#/rejestracja`, `#/logowanie`, `#/haslo`, `#/rejestracja/kod`, `#/haslo/kod` — z odnośnikiem „Masz już konto? Zaloguj się” / „Nie masz konta? Załóż konto”. Zamiast jednego formularza z przełącznikiem „Załóż konto / Zaloguj się”. | Dwa różne zadania, dwa ekrany z własnym tytułem i przyciskiem (wzór GOV.UK). Przycisk „wstecz” (Android, przeglądarka) prowadzi tam, skąd ktoś przyszedł, a link „Załóż konto” można komuś wysłać. |
| 5 | **Domyślny ekran:** niedokończony kod → krok kodu; urządzenie, na którym ktoś już był zalogowany → logowanie; inaczej → rejestracja. | Nowa osoba zakłada konto, wylogowany wraca do logowania, a przerwany kod nie zaczyna od zera. |
| 6 | **Krok kodu w pamięci urządzenia** (`gt-auth-pending`: adres i cel, godzina ważności jak kod). | Na telefonie ktoś przełącza się do poczty, a system zamyka aplikację z ikony; po powrocie startuje ona od strony głównej. Bez tego wracała do pustego formularza — drugi powód, dla którego „kod nie działa”. |
| 7 | **Adres sprzed logowania wraca po zalogowaniu** (`gt-auth-return`, godzina). | Zaproszenie od prowadzącego otwarte przed założeniem konta działa po rejestracji (decyzja 16 kont). Przeniesione z „nie dotykaj `#`” na jawne zapamiętanie, bo ekrany konta mają teraz własne adresy. |
| 8 | **Drogowskazy zamiast wspólnego formularza:** w aplikacji jedna linijka pod formularzem dla specjalistów (do Sztabu, nowa karta), w Sztabie jedna dla ćwiczących (do aplikacji). Bez adresu Sztabu w buildzie odnośnika nie ma. | Domyślny proces jest dla użytkownika końcowego; specjalista ma swój, na innej domenie i innych trasach. Kto trafi nie tam, ma jedno kliknięcie do właściwego miejsca. |
| 9 | **Sztab: konto z aplikacji → „To konto aplikacji GYM TRACKER”** (`/konto-aplikacji`): otwórz aplikację, świadomie załóż profil specjalisty albo wyloguj. Konta bez znacznika (sprzed zmiany) i z rejestracji w Sztabie idą jak dotąd do pierwszych kroków. | Wcześniej użytkownik aplikacji zalogowany w Sztabie od razu zakładał sejf prowadzącego i dostawał kod odzyskiwania — dokładnie „mieszanie się procesów”. Profil specjalisty na tym samym koncie zostaje możliwy, ale jako świadoma decyzja. |
| 10 | **Sztab: bez „Wyślij link logowania na maila”.** Logowanie hasłem (+ MFA), reset kodem. | Prosto: jedna metoda logowania i jedna droga odzyskania. Link logowania miał te same wady co linki potwierdzenia (decyzja 1). |
| 11 | **Sztab: jedno pole hasła z „Pokaż hasło” zamiast „Powtórz hasło”**, podpowiedź poza etykietą (opis pola, nie jego nazwa). | Tak samo jak w aplikacji; podgląd hasła zapobiega literówce lepiej niż drugie pole (NN/g, GOV.UK), a menedżery haseł wypełniają jedno. |
| 12 | **Ustawienia logowania produkcji jako kod: `npm run auth:config -w @gymtracker/sztab`** (podgląd różnic; `-- --apply` zapisuje). Źródło: `supabase/config.toml` + `supabase/templates/`, te same co lokalnie. Opcjonalnie poczta z `SMTP_*` w `~/.env`. Nigdy nie wypisuje tokenu ani hasła poczty. Test pilnuje, że długość i ważność kodu oraz minimum hasła zgadzają się z ekranami obu aplikacji, a szablony nie mają linków. | Ręczne wklejanie szablonów w panelu nie zostało zrobione — i to był błąd produkcji. Jedno polecenie z podglądem jest powtarzalne i sprawdzalne. |
| 13 | **Nie zapisałem ustawień produkcji (`--apply`) ani nie wypchnąłem.** Podgląd: 5 zmian (długość kodu 8→6, dwa tematy, dwa szablony). | To wdrożenie, jak `git push` — decyzja właściciela. Kolejność ma znaczenie (niżej). |
| 14 | **Kod: 6 cyfr, ważny godzinę** (produkcja miała 8). Pole kodu potwierdza się samo po szóstej cyfrze, przyjmuje wklejone „123 456”, `autocomplete="one-time-code"`. | 6 cyfr to standard pól kodu i podpowiedzi z poczty w iOS; ważność jak dotąd w tekstach. Próby zgadywania ogranicza Supabase (30 weryfikacji / 5 min / IP). |
| 15 | **„Ten adres ma już konto” zostaje wprost** (logowanie i reset nadal nie zdradzają, czy konto istnieje). | Supabase i tak to zdradza w odpowiedzi rejestracji (puste `identities`), więc ukrywanie na ekranie niczego nie chroni — a „czekaj na kod”, który nie przyjdzie, to dokładnie zgłoszony błąd. |
| 16 | **Usunięta obsługa powrotu z linku** (`?konto=potwierdz|haslo`, `exchangeCodeForSession`). | Maile nie mają linków; w produkcji te linki i tak prowadziły do Sztabu. Mniej kodu, mniej powierzchni ataku. |
| 17 | **Ekrany aplikacji podzielone na pliki:** `routes.ts` (trasy, pamięć kroku), `ui.tsx` (pola, rama), `AuthScreens.tsx` (ekrany przed logowaniem), `AccessScreens.tsx` (blokada, oczekiwanie, subskrypcja). Sztab: przekierowania w funkcji `redirectFor` ze `switch` zamiast zagnieżdżonego warunku. | Czytelność: plik 719 linii mieszał logowanie z ekranami dostępu i subskrypcji. |
| 18 | **Testy CI naprawione osobnym commitem** (limit 20 s dla dwóch wolnych testów strony przepisów, `findByText` dla podsumowania nawodnienia). | Bez tego żaden push nie wdroży się na Pages. |
| 19 | **Po zalogowaniu ekrany konta znikają z historii.** Każdy wpis ekranu konta niesie licznik (`history.state.gtAuth`); po wejściu aplikacja cofa się do pierwszego z nich (`history.go(-n)`) i podmienia go na adres sprzed logowania. Drugie wywołanie w trakcie cofania nic nie robi (StrictMode w dev wywołuje efekt dwa razy — bez blokady druga połowa cofała poza aplikację; złapane w Playwright). | „Wstecz” w aplikacji nie może wracać do formularza logowania ani kodu z maila — to zwykłe oczekiwanie (i wzorzec dużych aplikacji). |
| 20 | **Znacznik zmiany hasła w `localStorage`, ważny tylko z zapisaną sesją.** | Telefon zamyka PWA w tle, gdy ktoś czyta maila — `sessionStorage` znikał i ktoś z sesją z kodu resetu wchodził do aplikacji bez nowego hasła. |
| 21 | **Reset hasła na koncie z logowaniem dwuetapowym:** gdy Supabase odpowie `insufficient_aal`, ekran nowego hasła pokazuje pole kodu z aplikacji uwierzytelniającej i podnosi sesję (`mfa.challengeAndVerify`) przed zmianą hasła. | Kod z maila daje sesję pierwszego poziomu; bez tego konto z MFA nie mogło zmienić hasła i nie wiedziało dlaczego. |
| 22 | **„Wyślij kod ponownie” odnawia godzinę kroku kodu**; `auth:config` maskuje też login poczty (`smtp_user`), nie tylko hasło. | Nowy kod jest ważny godzinę od wysłania — krok kodu nie może wygasnąć wcześniej. Login SMTP bywa kluczem API (Resend), więc nie trafia do terminala. |
| 23 | **Sztab: stan `recovery` po kodzie do zmiany hasła** (znacznik `sz-recovery` w `localStorage`, przypisany do konta). Dopóki nie ma nowego hasła, każdy adres prowadzi do `/haslo/nowe`, także po zamknięciu karty; konto z MFA podaje kod z aplikacji na tym samym ekranie. „Anuluj i wyloguj” obok. Zapis hasła → dalej jak po zalogowaniu. `/haslo/nowe` bez takiej sesji → logowanie. | Sesja z kodu resetu jest pełną sesją: zamknięcie karty przed ustawieniem hasła otwierało panel ze starym hasłem (było tak też przy linkach). Aplikacja miała to już załatane (`gt-recovery`) — teraz oba panele działają tak samo. |
| 24 | **Wylogowanie zapomina niedokończony kod z maila** (`gt-auth-pending`). | Po „Anuluj zmianę hasła” następna osoba na tym urządzeniu dostawała krok kodu z cudzym adresem. |
| 25 | **Hasło zmienione, a serwer odrzuca sesję → zwykłe logowanie z powodem**, nie ekran nowego hasła bez sesji. | Ten ekran bez sesji nie mógł niczego zapisać; nowe hasło już działa, więc logowanie nim jest właściwym następnym krokiem. |
| 26 | **„Ten adres ma już konto” zostaje** (uwaga z przeglądu: zdradza istnienie konta). | Decyzja 15: Supabase i tak zdradza to w odpowiedzi rejestracji; ukrycie na ekranie nie chroni, a psuje UX. |

## Wdrożenie (dla właściciela, w tej kolejności)

1. **Własna poczta.** Bez niej kod dojdzie tylko na adresy członków organizacji Supabase (czyli do
   ciebie), najwyżej 2 maile na godzinę. Konto u dostawcy SMTP (np. Resend: 3000 maili/mies. za darmo,
   wymaga domeny; Brevo: 300/dzień), potem w `~/.env`: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`,
   `SMTP_PASS`, `SMTP_ADMIN_EMAIL`, `SMTP_SENDER_NAME`.
2. **`git push`** — wdraża aplikację (Pages) i Sztab (workflow „Sztab”). Poczekaj, aż oba będą zielone.
3. **`npm run auth:config -w @gymtracker/sztab`** — podgląd; potem **`… -- --apply`**. Od tej chwili
   maile niosą kod. (Po pushu, bo stary Sztab czekał na link w mailu; stara aplikacja i tak czekała na kod.)
4. Zarejestruj próbne konto w aplikacji i w Sztabie innym adresem.
5. Unieważnij `SUPABASE_ACCESS_TOKEN` w panelu Supabase (Account → Access Tokens), gdy nie będzie
   potrzebny — nadal działa, a daje pełny dostęp do konta.

## Testy

- Aplikacja (Vitest, atrapa klienta): rejestracja pod `#/rejestracja` z odnośnikiem do Sztabu (i bez
  niego bez adresu w buildzie); rejestracja → kod → aplikacja z adresem sprzed rejestracji; krok kodu po
  zamknięciu aplikacji; zły kod, „Zmień adres”, adres z kontem → logowanie; logowanie jako osobny ekran,
  niepotwierdzony adres → nowy kod; „wstecz” z kodu; reset kodem; po wylogowaniu — logowanie;
  przerwana zmiana hasła (także po wyczyszczeniu `sessionStorage`); ekrany konta zwinięte w historii
  po wejściu, podwójne wywołanie cofa raz; reset na koncie z MFA (zły i dobry kod TOTP); ponowne
  wysłanie kodu odnawia krok; wcześniejsze testy bramki i subskrypcji bez zmian.
- Sztab (Vitest, atrapa `sb`): rejestracja specjalisty ze znacznikiem i kodem → pierwsze kroki; krok
  kodu po przeładowaniu; logowanie bez linku mailem, niepotwierdzony → kod; reset kodem → nowe hasło →
  pierwsze kroki; kod resetu i zamknięta karta → znów nowe hasło, „Anuluj i wyloguj”; `/haslo/nowe` bez
  sesji → logowanie;
  konto z aplikacji → `/konto-aplikacji` → świadomie pierwsze kroki; konto bez znacznika → jak dotąd.
- Ustawienia produkcji (`auth-config.test.ts`): długość i ważność kodu = ekrany, szablony z kodem i bez
  linków, tematy, poczta tylko w komplecie, hasło poczty nigdy w tabeli.
- Prawdziwy GoTrue (lokalny Supabase + Mailpit): szablon dla `gym-tracker`, `sztab`, bez znacznika
  i z liczbą — każdy z kodem, bez linku; kod z maila daje sesję (`type: email` i `recovery`).
- Przeglądarka (Playwright, 360 px aplikacja / 1200 px Sztab, jasny i ciemny): pełna rejestracja
  w aplikacji z kodem z Mailpit i powrotem do `#/przepisy`, krok kodu po „zamknięciu” aplikacji,
  logowanie linkiem z ekranu rejestracji, potem „wstecz” nie wraca na ekran konta, „dalej” zostaje
  w `#/przepisy`; rejestracja specjalisty kodem → `/start`; konto z aplikacji w Sztabie →
  `/konto-aplikacji`; reset hasła w Sztabie kodem, z zamknięciem karty przed nowym hasłem (nowa karta na
  `/podopieczni` → `/haslo/nowe`), potem logowanie nowym hasłem. Bez błędów w konsoli.

## Poza zakresem

- CAPTCHA przy rejestracji (Turnstile / hCaptcha) — wymaga konta u dostawcy i zmian CSP; dobre następne
  zabezpieczenie przed botami, gdy rejestracja ruszy publicznie.
- „Leaked password protection” (HIBP) — tylko na płatnym planie Supabase.
- Logowanie przez Google/Apple w aplikacji.
- Usunięcie nicków z historii gita (osobny temat z poprzedniej zmiany).

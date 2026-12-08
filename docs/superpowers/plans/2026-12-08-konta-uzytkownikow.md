# Konta użytkowników — plan wykonania

> Wykonanie: w tej sesji, zadanie po zadaniu (właściciel nieobecny, decyzje w spec
> `docs/superpowers/specs/2026-12-08-konta-uzytkownikow-design.md`). Każde zadanie: test → kod →
> zielone → commit na `feat/konta`.

**Cel:** rejestracja i logowanie (e-mail + hasło, kody z maila), dostęp do aplikacji zarządzany
przez administratora, włączane zmienną builda `VITE_ACCOUNTS=on`.

**Architektura:** tabela dostępu w schemacie `private` projektu Supabase Sztabu, tylko przez RPC
`security definer`; w aplikacji leniwy `@supabase/auth-js`, bramka wokół `<App/>` decydująca
z pamięci urządzenia (offline najpierw), karta w Ustawieniach i strona `#/uzytkownicy`.

**Technologie:** Supabase (Postgres 17, GoTrue, CLI 3.0.0), `@supabase/auth-js` 2.118.0, React,
Vitest + jsdom, Playwright (skrypt w scratchpadzie) na lokalnym Supabase z Mailpit.

## Mapa plików

| Plik | Odpowiada za |
| --- | --- |
| `apps/sztab/supabase/migrations/<ts>_konta_aplikacji.sql` | tabele `private.app_*`, `authz.app_admin()`, RPC `app_*` / `admin_*`, granty |
| `apps/sztab/supabase/templates/{confirmation,recovery}.html` | maile z kodem i linkiem |
| `apps/sztab/supabase/config.toml` | szablony dla lokalnej bazy |
| `apps/sztab/test/db/accounts.test.ts` | reguły dostępu na prawdziwej bazie |
| `src/account/config.ts` | `accountsOn()` z builda |
| `src/account/store.ts` | pamięć urządzenia: konto, dostęp, kiedy sprawdzone, subskrypcja zmian |
| `src/account/client.ts` | leniwe `AuthClient`, mapowanie błędów na kody aplikacji |
| `src/account/api.ts` | RPC z tokenem: `account`, `deleteAccount`, `adminUsers`, `setAccess`, `setAutoApprove` |
| `src/account/session.ts` | operacje: zaloguj, załóż, kod, reset, wyloguj, sprawdź dostęp (łączy client+api+store) |
| `src/account/text.ts` | teksty pl/en |
| `src/account/Gate.tsx` + `AuthScreens.tsx` | bramka i ekrany logowania / blokady |
| `src/account/AccountCard.tsx` | karta „Konto” w Ustawieniach |
| `src/account/UsersPage.tsx` | panel administratora |
| `src/account/account.css` | style `ac-` |
| `src/backup.ts` | plik kopii (wspólny dla Ustawień i ekranu blokady) |
| `src/main.tsx`, `src/routing.ts`, `src/App.tsx`, `src/components/views.tsx` | wpięcie bramki, trasy i karty |
| teksty „bez konta” (Intro, views, Stats, Profile, Promo, share, Labs, LinkEntry), `public/privacy.html` | prawda przy włączonych kontach |
| `.github/workflows/deploy.yml`, `src/vite-env.d.ts` | `VITE_ACCOUNTS` |

## Zadania

1. **Baza.** `supabase migration new konta_aplikacji`; tabele, funkcje, granty (`revoke all` →
   jawne `grant execute … to authenticated`); szablony + `config.toml`; `test/db/accounts.test.ts`
   (domyślny dostęp, ręczne zatwierdzanie, blokada, admin, `self`, `forbidden`, `mfa_required`,
   usuwanie i `coach_account`, `anon` bez dostępu). `npm run db:start`, `db:reset`, `test:db`.
2. **Rdzeń konta.** `config`, `store`, `client`, `api`, `session` + testy jednostkowe (pamięć,
   mapowanie błędów, RPC z tokenem, sprawdzanie w tle).
3. **Bramka i ekrany.** `Gate`, `AuthScreens`, `backup.ts`, wpięcie w `main.tsx`; testy: wyłączone
   konta, start offline z pamięci, rejestracja z kodem, logowanie, niepotwierdzony adres, reset,
   blokada z eksportem, oczekiwanie, odebranie dostępu w tle, zachowany adres.
4. **Karta konta.** `AccountCard` w `SettingsView` (wyloguj, zmień hasło, usuń konto, link do panelu).
5. **Panel administratora.** Trasa `users` (`#/uzytkownicy`), `UsersPage` (lista, szukaj, filtr,
   liczby, blokada/przywrócenie/zatwierdzenie z notatką, przełącznik, krok MFA).
6. **Teksty i prywatność.** Teksty „bez konta” zależne od `accountsOn()`, sekcja „Konto”
   w `privacy.html` (pl/en).
7. **Build.** `deploy.yml` (`VITE_ACCOUNTS: ${{ vars.ACCOUNTS }}`), typy env, CSP (adres
   Supabase już w `connect-src`), skaner i18n, lint, typecheck, pełne testy.
8. **Przeglądarka.** Build z kontami na lokalny Supabase, Playwright 360 px: rejestracja z kodem
   z Mailpit, panel, blokada, ekran blokady, offline.
9. **Przegląd i scalenie.** Niezależny przegląd kodu i SQL, poprawki, merge lokalny do `main`,
   instrukcja wdrożenia w raporcie (bez `push`, bez zmian na produkcji).

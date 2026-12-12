# Porządki UX według praw projektowania

Data: 2026-12-12 · gałąź `feat/ux-porzadki` · decyzje podjęte samodzielnie na prośbę właściciela
(„masz wolną rękę… Pick recommended… finish on your own”).

## Prośba

Przejrzeć całą aplikację i zastosować tam, gdzie to ma sens, prawa projektowania interfejsów —
bliskość, podobieństwo i wspólny obszar, efekt izolacji (Von Restorff), efekt estetyki-użyteczności,
obciążenie poznawcze i stopniowe odsłanianie, prawa Hicka i Millera, rozpoznawanie zamiast
przypominania, prawo Jakoba, prawo Fittsa, efekt pozycji w szeregu, efekt Zeigarnik i regułę
szczytu i końca, dowód społeczny — nie psując żadnej funkcji.

## Jak powstał audyt

- Zrzuty 14 ekranów z osobą demo (`scripts/demo-videos/seed/full.json`, 390 px, Playwright),
  pocięte na odcinki i obejrzane po kolei.
- Pomiar w przeglądarce na każdym ekranie: wysokość strony, liczba pełnych (wypełnionych)
  przycisków `.btn` i cele dotykowe poniżej 40 px.
- Kod ekranów: Dziś (`SessionHome`), Plan, Treningi, Jedzenie (dziennik, „Co teraz?”), Przepisy,
  Osiągnięcia, Profil, Ustawienia, Kroki i cardio, podsumowanie po treningu (`finishSession`).

Aplikacja już stosuje sporo tych praw świadomie (komentarze w kodzie: pięć zakładek jak w Material 3
i HIG, „jedna rekomendacja i jedno wyjście w bok” na ekranie Dziś, ulubione na górze w „Dodaj
zjedzone”, przyciski ≥ 44–48 px, medal na scenie zamiast dwunastu gratulacji). Porządki dotyczą
miejsc, gdzie te zasady się rozjechały.

## Co znalazł audyt

| Ekran | Wysokość (390 px) | Pełne przyciski | Problem |
|---|---|---|---|
| Ustawienia | 5 500 px | 6 | 20 sekcji jedna pod drugą bez grup; polecenie znajomym na samej górze; „Jak działa progresja” to 9 akapitów zawsze rozwiniętych. |
| Profil | 10 100 px | 6 | 12 kart bez porządku (ciało, ruch, współpraca, polecenie i historia przemieszane); historia pokazuje 20 treningów naraz. |
| Przepisy | 263 000 px | 0 | Każda z ~250 kart ma rozwinięte składniki z produktami i przełącznik sklepów; wstęp ma 8 linijek. |
| Jedzenie | 4 100 px | 3 | „Co teraz?” pokazuje trzy warianty × trzy posiłki naraz (9 kart z „Zjedzone”). |
| Dziś | 2 600 px | 4 | „Dodaj zjedzone” jest tak samo pełne jak „Zacznij: …”; przekąski i cardio to 9 wierszy na całą szerokość; wiersz statystyk mówi „4.0 sesji” i „obciążenie 1.10” (kropka zamiast przecinka, liczba bez słowa). |
| Osiągnięcia | 3 200 px | 1 | „Najbliżej zdobycia” — to, co ciągnie do następnego treningu — stoi czwarte, pod liczbami i udostępnianiem. |
| Cała aplikacja | — | — | `.btn:disabled` nie ma wyglądu: wyłączony „Zapisz” wygląda jak aktywny (jedzenie i plany łatały to lokalnie, każde osobno). |
| Plan | — | — | Rozwijacz „Zmień plan od dziś” ma 25 px wysokości. |
| Po treningu | — | — | Podsumowanie ma szczyt (zmiany, XP, medal), ale nie mówi, co dalej — kiedy następny termin. |

## Zmiany

1. **Wyłączony przycisk wygląda na wyłączony** (podobieństwo, estetyka-użyteczność). Jedna reguła
   `.btn:disabled` w `styles.css` (krycie 0,45, bez „wciśnięcia”), zamiast łat w pojedynczych
   obszarach.
2. **Jeden pełny przycisk na ekranie Dziś** (Von Restorff). „Dodaj zjedzone” w karcie jedzenia na
   ekranie Dziś staje się obrysowany — pełny zostaje „Zacznij: …” (albo „Wybierz dowolny trening”
   w dzień bez terminu). Zapis wagi zostaje pełny, ale jest wyłączony, dopóki nie ma liczby
   (zmiana 1), więc nie konkuruje.
3. **Skróty przekąsek i cardio w siatce** (Hick/Miller — te same opcje w zwartej siatce,
   bliskość). Kolumny `auto-fill` od 158 px: dwie na telefonie od 360 px, jedna na najwęższych, gdzie
   długa nazwa zawinęłaby się w cztery linijki (dawny powód pełnej szerokości). „Inne ćwiczenie” na
   całą szerokość pod spodem. Każdy kafel nadal ≥ 52 px wysokości.
4. **Wiersz statystyk słowami** (rozpoznawanie zamiast przypominania, Jakob — polskie liczby).
   „4,0 treningu na tydzień · obciążenie 1,10 — w normie” zamiast „4.0 sesji na tydzień · obciążenie
   1.10”. Słowa z tych samych progów co wskaźnik w Profilu (< 0,8 niskie, > 1,5 wysokie). Liczba
   w nagłówku wskaźnika w Profilu też z przecinkiem.
5. **Postęp tygodnia na karcie planu** (Zeigarnik). Na ekranie Dziś pod nazwą treningu: „Tydzień 7
   z 9 · 2 z 4 treningów” i kropki terminów tego tygodnia (zrobione pełne, dzisiejszy zaznaczony).
   Niedokończony tydzień widać od razu, bez wchodzenia w Plan. Czysta funkcja `weekProgress`
   w `engine/schedule.ts` z testem. Zdanie w tym samym brzmieniu co nagłówek Planu („zrobione 26 z 36”).
6. **„Co dalej” na końcu podsumowania treningu** (szczyt i koniec, Zeigarnik). Po zapisie treningu
   okno kończy się zdaniem o następnym terminie z planu (Następny trening: jutro, „Nogi — przysiad
   i zawias”), o terminie do nadrobienia albo o końcu planu. Bez planu nic się nie zmienia. Logika
   w czystej funkcji `nextStep(stats, today)` (`engine/schedule.ts`) z testem; tekst w `App.tsx`.
7. **Osiągnięcia: „Najbliżej zdobycia” zaraz pod półką** (Zeigarnik, pozycja w szeregu). Najpierw
   nagroda (półka), od razu potem następny krok; liczby i udostępnianie niżej.
8. **Ustawienia w pięciu grupach ze skrótami** (Miller, wspólny obszar, pozycja w szeregu).
   - Grupy: **Konto i wygląd** (konto, język, wygląd, ikona na ekranie), **Trening** (licznik
     czasu, okrzyki, kettlebelle, kalibracja, poziomy startowe), **Powiadomienia i urządzenia**
     (przypomnienia, zegarek, telefon, współpraca z prowadzącym), **Dane** (kopia, raport Excel,
     CSV, statystyki), **Pomoc i informacje** (wprowadzenie, jak działa progresja, zdrowie, napisz do
     autora, kontakt, polecenie, o aplikacji). „Usuń wszystkie dane” zostaje ostatnie, osobno.
   - Na górze rząd skrótów „Przejdź do” (przyciski przewijające do grupy, bez zmiany adresu — trasy
     są w hashu).
   - „Poleć znajomym” schodzi z pierwszego miejsca do grupy Pomoc i informacje, tuż nad „O
     aplikacji”: pierwsze miejsce należy do tego, po co się tu przychodzi.
   - „Jak działa progresja” — pierwsze zdanie widoczne, dziewięć zasad pod rozwijaczem.
   - Pełne przyciski w Ustawieniach stają się obrysowane: ten ekran nie ma jednej głównej akcji.
9. **Profil w grupach ze skrótami, historia krócej** (Miller, wspólny obszar, stopniowe odsłanianie).
   - Kolejność: postać i liczby → **Ciało** (waga, sylwetka) → **Ruch** (obciążenie, mięśnie,
     przekąski, cardio) → **Ćwiczenia** → **Historia** → **Więcej** (współpraca, polecenie).
   - Ten sam rząd skrótów „Przejdź do” na górze.
   - Historia pokazuje 5 ostatnich treningów (było 20); reszta pod „Pokaż całą historię (N)”.
   - Pełny zostaje tylko „Zapisz wagę”; pozostałe przyciski kart (pomiar, aparat, współpraca,
     plakat) obrysowane.
10. **Jedzenie: „Co teraz?” — pierwszy wariant otwarty, kolejne zwinięte** (Hick, stopniowe
    odsłanianie). Zwinięty wariant ma w nagłówku swoją sumę („Wariant 2 · 1617 kcal z 1649 kcal ·
    149 g białka”), więc da się porównać bez rozwijania. „Inne warianty” bez zmian.
11. **Przepisy: składniki i sklepy pod rozwijaczem** (stopniowe odsłanianie, rozpoznawanie).
    - Na karcie zostaje: rodzaj, czas, nazwa, opis, makro, „Wszystko kupisz w: …”.
    - Rozwijacz ma w nagłówku same nazwy składników („Składniki: banan, baton białkowy”), więc
      wiadomo, co jest w przepisie, bez otwierania; w środku przełącznik sklepów i pełna lista
      z produktami i „Zamień”. „Jak zrobić” bez zmian.
    - Wstęp strony: zasada (pierwsze zdanie) widoczna, reszta pod „Jak dobieram przepisy”.
12. **Cele dotykowe** (Fitts). Rozwijacz „Zmień plan od dziś” ≥ 48 px; linki sklepów internetowych
    w przepisach ≥ 44 px wysokości strefy dotyku.

## Decyzje

| # | Decyzja | Dlaczego |
|---|---|---|
| 1 | **Porządki zamiast przebudowy.** Żadnej nowej nawigacji, żadnych nowych tras, pięć zakładek bez zmian. | Prawo Jakoba: dolny pasek i pasek aplikacji to już konwencja; ludzie, którzy znają aplikację, mają ją znaleźć tam, gdzie była. |
| 2 | **Skróty „Przejdź do” to przyciski, nie odnośniki `#id`.** | Trasy są w hashu (`#/ustawienia`); odnośnik do kotwicy zmieniłby trasę. `scrollIntoView` z `block: 'start'` i odstępem na przyklejony pasek. |
| 3 | **Grupy jako `section aria-labelledby` z widocznym podpisem, karty zostają `h2`.** | Czytnik ekranu dostaje obszary do skakania, a testy i scenariusze szukające nagłówków kart po nazwie dalej działają. |
| 4 | **Polecenie znajomym zostaje w Ustawieniach i Profilu, tylko niżej.** | Funkcja nietknięta; zmienia się tylko miejsce. Koniec listy też jest „mocną” pozycją (efekt świeżości). |
| 5 | **Kawa / „Rada dnia” bez zmian.** | To decyzja biznesowa właściciela, stoi już na końcu ekranów (dobre miejsce wg pozycji w szeregu). |
| 6 | **Bez dowodu społecznego.** | Aplikacja nie zbiera opinii ani ocen, a statystyki są anonimowe i opt-in. Zmyślone liczby czy opinie są wykluczone; wymyślanie „sygnałów użycia” z danych innych osób łamałoby obietnicę prywatności. Rolę zaufania pełnią już odniesienia do badań („Odniesienie z badań”) i strona „Zdrowie i bezpieczeństwo”. |
| 7 | **Kafle jedzenia (Plan posiłków, Moje plany…) zostają na górze dziennika.** | Wcześniejsza decyzja właściciela (2026-11-02). |
| 8 | **Zwijanie przez `<details>`**, nie stan Reacta. | Treść zostaje w DOM (wyszukiwanie w stronie, testy), działa bez JS, ma natywną dostępność; ten sam wzór co „Jak zrobić” i „Skąd te punkty”. |
| 9 | **„Co dalej” liczone z `snapshot(next)` już po zapisie.** | To ta sama logika, która mówi „Następny termin” w dzień odpoczynku — jedna definicja następnego treningu. |
| 10 | **Wiersz statystyk: „treningu na tydzień” zamiast „sesji”.** | W całej aplikacji to „trening”; „sesja” była jedynym takim miejscem na ekranie Dziś. |
| 11 | **Historia w Profilu: 5 zamiast 20.** | Pięć mieści się w pamięci roboczej (Miller) i daje porównanie z ostatnim tygodniem; reszta jest jednym stuknięciem dalej. |
| 12 | **Kafle skrótów w siatce także na stronie Kroki i cardio.** | Ta sama siatka (`.snack-exs`) — jedna reguła, jeden wygląd (podobieństwo). |
| 13 | **Nazwa treningu w zdaniu „co dalej” w cudzysłowie.** | Nazwy mają własny myślnik („Nogi — przysiad i zawias”); „jutro — Nogi — przysiad” czytało się jak dwa zdania (sprawdzone w przeglądarce). |
| 14 | **Wiersz statystyk zostaje z liczbą obciążenia, dochodzi słowo.** | Liczba jest dla tych, którzy znają wskaźnik (Profil ma skalę); słowo — dla reszty. |
| 15 | **Warianty „Reszty dnia” zwinięte w `<details>` wewnątrz `section` z nazwą.** | Obszar „Wariant 2” zostaje dla czytnika ekranu i dla scenariuszy filmów demo (16, 17 — dostały stuknięcie w nagłówek). |
| 16 | **Skróty „Przejdź do” w równej siatce (`auto-fill` od 98 px).** | Pięć pigułek w zawijanym rzędzie zostawiało jedną samą w drugim rzędzie; siatka daje 3 + 2. |
| 17 | **Scenariusze filmów idą za nowym ekranem.** | 06: ujęcie „Najbliżej zdobycia” przed „W liczbach” (tak stoją teraz na ekranie). 10: przed „Zamień: Krewetki” stuknięcie w rozwijacz „Składniki: …” karty (sprawdzone w przeglądarce). |
| 18 | **„To był ostatni termin planu” tylko po treningu, który plan zamknął (`closedPlan`).** | Z przeglądu kodu: trening poza planem po jego końcu dostałby to samo zdanie. Teraz wtedy podsumowanie nic o planie nie mówi. Kropki tygodnia przy zaległym treningu z poprzedniego tygodnia pokazują bieżący tydzień — zostawione, bo zdanie obok podaje liczby, a kropki są ozdobą (`aria-hidden`). |

## Poza zakresem

- Ekrany Sztabu (`apps/sztab`) — osobna aplikacja dla prowadzących, osobny przegląd.
- Treść tekstów (copywriting) poza miejscami wyżej.
- Strona „W pobliżu” i „Produkty” — pomiar nie wykazał problemów (karty produktów mają strefę dotyku
  na całą kartę).

## Wynik (pomiar tym samym skryptem, 390 px, osoba demo)

| Ekran | Wysokość przed → po | Pełne przyciski przed → po |
|---|---|---|
| Dziś | 2 575 → 2 398 px | 4 → 3 (start, wyłączony „Zapisz” wagi, kawa) |
| Jedzenie | 4 138 → 3 395 px | 3 → 3 |
| Przepisy | 263 376 → 132 907 px | 0 → 0 |
| Profil | 10 112 → 5 908 px | 6 → 2 („Zapisz wagę”, kawa) |
| Ustawienia | 5 482 → 5 166 px | 6 → 1 (kawa) |

## Testy

- `weekProgress` — test jednostkowy (tydzień w środku planu, ostatni tydzień, dzień bez terminów).
- Testy komponentów: grupy i skróty w Ustawieniach i Profilu, kolejność w Osiągnięciach, zwinięte
  warianty, zwinięte składniki, wiersz statystyk, „co dalej” po treningu.
- `npm run typecheck`, `npx vitest run`, `npm run lint`, `node scripts/i18n-scan.mjs` (0),
  `src/food/css.test.ts` i `styles.contrast.test.ts`.
- Zrzuty po zmianie tym samym skryptem (390 px) i ponowny pomiar wysokości / pełnych przycisków.
- Wynik pełnego `npx vitest run`: 4 778 z 4 783 zielone; 5 czerwonych to przekroczenia czasu przy
  obciążeniu maszyny (load ~21 od równoległych przeglądarek). Te trzy pliki osobno: 37/37 zielonych.
  Cztery najcięższe testy strony Przepisy dostały limit 15 s (jak w `NearbyPage.test.tsx`).

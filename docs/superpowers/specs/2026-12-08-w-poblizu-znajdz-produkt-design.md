# W pobliżu: „Znajdź produkt” — galeria, filtry, wybór i mapa sklepów

Data: 2026-12-08. Decyzje podjęte samodzielnie na prośbę właściciela („masz wolną rękę, pick recommended,
finish on your own”).

## Problem

Właściciel chce w „W pobliżu” znaleźć **określony rodzaj produktu** (skyr, kabanosy…) i wiedzieć, gdzie
go kupi w okolicy:

1. wyszukiwarka najpierw pokazuje wszystkie dostępne produkty danego typu (galeria),
2. galerię da się filtrować „pod różnymi kątami”,
3. zaznacza się wybrane produkty,
4. potem widać je na mapie.

Dziś „W pobliżu” ma dwa widoki: „Zjedz teraz” (lokale) i „Zakupy i przepisy” (sklepy → przepisy). Żaden
nie odpowiada na pytanie „gdzie tu kupię X”. Zakładka „Produkty” ma pełną wyszukiwarkę z filtrami, ale
nie wie, gdzie jesteś.

## Co wiemy o dostępności (dane)

- 29 255 produktów; 6 904 mają w `stores` sieć stacjonarną z listy rozpoznawanych sieci (Biedronka 2058,
  Lidl 1348, Carrefour 1106, Auchan 980, Kaufland 526, Żabka 312…). Źródło: pole „sklepy” Open Food
  Facts (wpisują je ludzie) i strony sieci z własnymi danymi (Selgros).
- To wiedza **o sieci**, nie o półce konkretnego sklepu. Mapa pokazuje sklepy sieci, które produkt
  sprzedają — ekran mówi to wprost.
- Przykłady (wszystkie / z siecią stacjonarną): skyr 178/73, twaróg 247/88, kabanosy 163/35,
  hummus 108/39, kefir 104/39, tuńczyk 150/55, „protein” 101/56.

## Przepływ

```
[Zjedz teraz] [Zakupy i przepisy] [Znajdź produkt]      ← trzeci widok, ?widok=szukaj
 promień · adres · stan wyszukiwania sklepów
 ① „Na co masz ochotę?” [ skyr________ ✕ ]
    start: podpowiedzi rodzajów z liczbą (Skyr 12 · Twaróg 20 · Kabanosy 8 …)
 ② Zakres: [W pobliżu 12] [Wszystkie 178]
    Rodzaj: Skyr 11 · Jogurty 14 · Desery mleczne 18 …
    Sieć:   Biedronka 200 m (9) · Lidl 350 m (5) …
    Cechy:  Dużo białka · Lekkie · Mało cukru · Wege · Wegańskie · Bez oleju palm.
    Marka:  Piątnica 4 · Bakoma 3 …
    Kolejność: Najbliżej · Najwięcej białka · Białko na 100 kcal · Najmniej kcal · Popularne
    Galeria kart (2 kolumny na telefonie): zdjęcie, nazwa, marka, kcal i białko, gdzie najbliżej.
    Stuknięcie w kartę = zaznacz/odznacz; ⓘ = karta produktu.
 ③ pasek u dołu: „Wybrane: 3  [Wyczyść]  [Pokaż na mapie]”
 ④ mapa (?mapa=1, wpis w historii — Wstecz wraca do galerii):
    wybrane produkty, każdy z „najbliżej: Lidl · 350 m” albo „nie ma w pobliżu — online: …”
    odpowiedź: „Wszystko w jednym sklepie: Lidl · 350 m · 5 min” [Prowadź]
       albo plan: „Żaden sklep nie ma wszystkiego — najbliżej w 2 sklepach: 1. Biedronka (skyry) 2. Żabka (kabanosy)”
    mapa: zielone — sklep sieci, która ma wszystko; złote — część; przystanki planu ponumerowane
    wybrane produkty, każdy z „najbliżej: …” i „Usuń”
    lista sieci (najbliższy sklep sieci + „i n innych”), najpierw z większą częścią wybranych
```

## Decyzje

| # | Decyzja | Dlaczego |
| --- | --- | --- |
| 1 | **Trzeci widok „Znajdź produkt” w „W pobliżu”** (`?widok=szukaj`), nie nowa zakładka ani rozbudowa „Produktów”. | Ten widok potrzebuje pozycji, promienia i sklepów z OSM — strona już je ma i wczytuje raz dla wszystkich widoków. „Produkty” to przeglądarka bazy bez miejsca; dokładanie tam mapy zdublowałoby całe „W pobliżu”. Ostatni widok zapamiętuje się jak dotąd (trzy wartości). |
| 2 | **Kroki na jednym ekranie**: szukaj → galeria z filtrami → zaznacz → „Pokaż na mapie”. Mapa to osobny krok (`mapa=1`, wpis w historii), nie stała część galerii. | Na telefonie mapa nad galerią zjadałaby pół ekranu, zanim jest co pokazać. Osobny krok z Wstecz = naturalne „wróć do wyboru”. Kolejność jest dokładnie ta, którą opisał właściciel. |
| 3 | **„Rodzaj” = tekst w nazwie, opisie, marce ORAZ w nazwach kategorii produktu.** Indeks liczony raz (~50 ms na 29 tys.), bez polskich znaków („twarog” = „twaróg”). | Same nazwy gubią produkty, które są skyrem tylko w kategorii; same kategorie są niepełne i po części angielskie. Razem łapią więcej, a filtr „Rodzaj” zawęża, gdy złapie za dużo. |
| 4 | **Podpowiedzi rodzajów na starcie**: 14 rodzajów pod siłownię (Skyr, Twaróg, Serek wiejski, Jogurt grecki, Kefir, Kabanosy, Szynka, Tuńczyk, Jaja, Hummus, Tofu, Proteinowe, Wafle ryżowe, Płatki owsiane) z liczbą w zakresie; z zerem w pobliżu się nie pokazują. Po wpisaniu tekstu filtr „Rodzaj” podpowiada kategorie z wyników (najpierw te, których nazwa zawiera wpisany tekst). | „Mam ochotę na skyra” — jedno stuknięcie zamiast pisania. Liczby od razu mówią, co jest w okolicy. Kategorie z wyników to druga „podpowiedź typu”: wpisujesz „ser”, dostajesz Twaróg / Mozzarella / Serki. |
| 5 | **Zakres „W pobliżu” (domyślny) / „Wszystkie”.** W pobliżu = produkt sprzedaje sieć, której sklep jest w promieniu (tylko tak daleko, jak lista sklepów jest już pełna). „Wszystkie” pokazuje też produkty spoza okolicy z dopiskiem („nie ma w pobliżu · Kaufland”, „tylko online · GuiltFree”, „brak danych o sklepach”). Bez ustalonej pozycji zakres „W pobliżu” jest wyłączony, a galeria pokazuje wszystko. | Pytanie brzmi „gdzie w okolicy”, więc domyślnie tylko to, co da się kupić w okolicy. Przełącznik nie chowa reszty na zawsze — „skyra tu nie ma, ale jest online” to też odpowiedź. |
| 6 | **Liczą się tylko rozpoznawane sieci stacjonarne** (`STREET_CHAINS` w `lib/stores.ts`: nazwane sieci spożywcze z listy, bez Frisco, Rossmanna i Hebe). | Wolne wpisy „sklepy” dają też klucze w rodzaju „malina” — lokalny sklep na mapie o tej samej nazwie nie sprzedaje przez to produktu. Rossmann i Hebe to drogerie (OSM `shop=chemist`), których mapa sklepów nie pyta; Frisco tylko dowozi. |
| 7 | **Filtry („różne kąty”)**: Zakres, Rodzaj (jeden), Sieć (kilka, LUB), Cechy (kilka, I): Dużo białka ≥ 10 g/100 g, Lekkie ≤ 100 kcal/100 g, Mało cukru ≤ 5 g/100 g, Wegetariańskie, Wegańskie, Bez oleju palmowego; Marka (jedna, 12 najczęstszych). Każdy żeton z liczbą liczoną „rozłącznie” (przy pozostałych filtrach, bez własnego wymiaru) jak w „Produktach”. | Te kąty pasują do aplikacji treningowej (białko, kcal), a liczby chronią przed filtrem, który daje zero. Rozłączne liczenie: zaznaczenie Lidla nie zeruje liczby przy Biedronce. Nieznana wartość nie spełnia progu (jak w „Produktach”). |
| 8 | **Kolejność**: Najbliżej (domyślna z pozycją), Najwięcej białka, Białko na 100 kcal, Najmniej kcal, Popularne (domyślna bez pozycji). Bez sortowania po cenie. | „Białko na 100 kcal” to najlepsza miara „sytego białka” dla redukcji. Ceny ma kilka procent produktów, a cena paczki różnej wielkości nie porównuje produktów — sortowanie po niej by kłamało. |
| 9 | **Karta galerii**: zdjęcie, nazwa, marka · gramatura, „kcal · białko / 100 g”, najbliższe sieci z odległością (do dwóch, „+n”). Stuknięcie w kartę zaznacza (`aria-pressed`, znaczek ✓), osobny przycisk ⓘ otwiera istniejącą kartę produktu. Najpierw 24 karty, potem „Pokaż więcej”. | Zaznaczanie to główna czynność tego ekranu, więc dostaje całą kartę. Szczegóły zostają pod ręką (skład, alergeny), ale nie zabierają stuknięcia. 24 karty to ok. 6 ekranów na telefonie; więcej na raz to długi render bez korzyści. |
| 10 | **Wybór przeżywa zmianę wyszukiwania** (do 10 produktów). Pasek wyboru przyklejony do dołu, z „Wyczyść” i „Pokaż na mapie (n)”. Na mapie wybrane są listą z przyciskiem „Usuń”. | „Skyr i kabanosy” to dwa wyszukiwania — wybór musi z nich obu złożyć jeden koszyk. Limit 10 trzyma adres krótkim i mapę czytelną. |
| 11 | **Krok mapy**, w tej kolejności: (a) **„Gdzie iść”** — jeden sklep, gdy któryś ma wszystko; inaczej **plan**: najbliższy sklep z największą częścią wybranych, potem najbliższy z największą częścią reszty, najwyżej 3 przystanki, każdy z „Kupisz: …”, adresem, godzinami i „Prowadź”; (b) mapa: sklepy sieci z co najmniej jednym wybranym — zielone, gdy sieć ma wszystkie dostępne w okolicy, złote, gdy część; przystanki planu jako ponumerowane pinezki; (c) wybrane produkty, każdy z najbliższym sklepem albo „nie ma w pobliżu” + gdzie indziej/online, z „Usuń”; (d) **lista sieci** (nie sklepów): najbliższy sklep sieci, „i n innych sklepów tej sieci”, co ma — najpierw sieci z większą częścią wybranych. | Sprawdzone na prawdziwych danych (centrum Warszawy, skyr + kabanosy): wybory zwykle należą do różnych sieci (skyr Fruvita — Biedronka, kabanosy — Żabka), więc „jeden sklep ze wszystkim” rzadko istnieje, a lista 57 sklepów powtarzała „Żabka · 1 z 3” w kółko. Plan odpowiada na prawdziwe pytanie („dokąd iść”), a lista sieci mieści się na ekranie. Plan jest zachłanny i liczy odległość od użytkownika, nie trasę między sklepami — to mówi, gdzie najbliżej, nie optymalizuje spaceru. „Wszystkie” liczy się tylko z produktów, które w ogóle są w okolicy — inaczej jeden nieosiągalny produkt gasiłby każdą zieleń. |
| 12 | **Uczciwy dopisek** pod mapą: „Wiemy, które sieci sprzedają produkt (Open Food Facts, strony sieci) — nie, czy jest dziś na półce w tym sklepie.” | Dane są na poziomie sieci i częściowo od ludzi. Obietnica „tu jest” byłaby nieprawdą. |
| 13 | **Karta produktu (wszędzie poza tym widokiem) dostaje „Gdzie kupię w pobliżu?”**, gdy produkt ma sieć stacjonarną: link `#/w-poblizu?widok=szukaj&wybrane=<kod>&mapa=1`. | Ten sam problem pojawia się w „Produktach” i przepisach; jedno stuknięcie z karty prowadzi prosto do mapy. W samym widoku link byłby pętlą, więc go tam nie ma. |
| 14 | **Adres strony**: `q`, `rodzaj`, `zakres=wszystkie`, `sieci`, `marka`, `cechy`, `kolejnosc`, `wybrane`, `mapa=1` — tylko w widoku „Znajdź produkt”. Pozycji, jak wszędzie w „W pobliżu”, w adresie nie ma. Zmiana widoku czyści stan wyszukiwania (jak otwarte miejsce i produkt). | Link do wyboru można wysłać i wrócić do niego Wstecz, nie zdradzając, gdzie się było. Wpisany tekst idzie do adresu po chwili przerwy (`useDebouncedDraft`), nie z każdym klawiszem. |
| 15 | **Nic nowego nie idzie przez sieć**: baza produktów i sklepy z OSM są te same co w pozostałych widokach. Brak nowych zdarzeń statystyk. | Prywatność bez zmian; statystyka wymagałaby katalogu zdarzeń, polityki prywatności i opisu — nie jest potrzebna, żeby funkcja działała. |
| 16 | **Kod**: logika w `src/food/nearby/find.ts` (czyste funkcje: indeks, dostępność, filtry z liczbami, kolejność, plan i sieci dla wybranych), adres w `nearby/url.ts`, ekrany w `components/nearby/Find*.tsx`, style dopisane do `components/nearby/nearby.css` (prefiks `fd-near-`). | Ten sam podział co „Zjedz teraz” (`nearby/eat.ts` + `EatNow.tsx`): logika testowana bez DOM, ekran cienki. Jeden arkusz na obszar — tak liczy `css.test.ts`. |
| 17 | Żeton sieci: „Biedronka 45 · 280 m” (nazwa, liczba produktów, odległość). | Pierwsza wersja „Biedronka 280 m 45” czytała się jak „280 m 45” — sprawdzone na zrzucie z telefonu. |
| 18 | Gdy sieci w pobliżu nie są znane (wczytywanie, błąd pobierania, żadnej w promieniu), podpowiedzi liczą całą bazę; przy błędzie pusta lista mówi „Nie udało się pobrać sklepów”, nie „nie ma nic takiego”. | Z przeglądu: liczenie „w pobliżu” dawało same zera i pusty ekran startowy dokładnie wtedy, gdy brakuje danych. |
| 19 | Filtr sieci bierze tylko sieci obecne w okolicy; sieć z linku, której tu nie ma, zostaje w adresie, ale nie działa. Limit 10 wybranych liczy tylko produkty z bazy. | Z przeglądu: niewidoczny filtr (bez chipa) opróżniał galerię, a „Wyczyść filtry” kasował stan z linku. |

## Poza zakresem / na później

- „Dodaj wybrane do listy zakupów” — lista zakupów jest w diecie (`food/shop/`); połączenie ma sens, ale to
  osobna funkcja.
- Plan liczący trasę między sklepami (dziś: kolejne przystanki najbliżej użytkownika).
- Sortowanie po cenie za kilogram — gdy cen będzie więcej.
- Drogerie (Rossmann, Hebe) na mapie — wymagałyby `shop=chemist` w danych OSM aplikacji.

## Testy

- `find.test.ts`: indeks (nazwa, marka, kategoria, bez polskich znaków), zakres, każdy filtr, liczby
  rozłączne, kolejności (nieznane na końcu), sklepy dla wybranych (wszystko / część / nic), sieci spoza
  `STREET_CHAINS` pominięte.
- `url.test` (w `nearby.test.ts` lub osobno): pełny obieg adresu, domyślne wartości nie trafiają do adresu.
- `FindProduct.test.tsx`: start z podpowiedziami → wpisanie → galeria → filtr → zaznaczenie dwóch z dwóch
  wyszukiwań → mapa (atrapa) → Wstecz do galerii; brak pozycji; „Wszystkie”; link z karty produktu.
- `*.en.test.tsx` dla angielskich tekstów, `i18n-scan` = 0, `css.test`, kontrast.
- Prawdziwa przeglądarka (Playwright, 360 px, `vite preview`, prawdziwe dane): galeria, pasek wyboru,
  mapa z pinezkami.

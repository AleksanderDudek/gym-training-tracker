# Małpie okrzyki po części i na koniec treningu

Data: 2026-12-09 · gałąź `feat/malpie-okrzyki` · decyzje podjęte samodzielnie na prośbę właściciela
(„masz wolną rękę… Pick recommended… finish on your own”).

## Prośba

„Trening jest podzielony na sekcje. Chcę, żeby po zakończeniu każdej sekcji były motywacyjne małpie
odgłosy. Tak samo na koniec po zakończeniu treningu. Wybierz tak z 10 do 20 różnych odgłosów stąd:
https://pixabay.com/sound-effects/search/monkey/ — dopasuj najlepsze!”

## Co powstało

- **Okrzyk części** (9 krótkich, 1,2–4,5 s) po każdej skończonej części treningu (blok: ćwiczenie,
  para, obwód — „Część 2 z 5” w prowadzeniu).
- **Finał** (4 dłuższe, 4,4–8,1 s, narastające do kulminacji) zamiast okrzyku części, gdy ta część
  kończy cały trening; albo przy „Zamknij trening”, jeśli trening zamknięto przed końcem planu.
- Ustawienia → „Małpie okrzyki” (włącz/wyłącz, „Posłuchaj”) i pole na ekranie „Zaczynam”.

## Dobór dźwięków

Lista Pixabay (121 wyników) przeczytana przez czytnik stron; 24 kandydatów sprawdzonych na ich
stronach (opis, czas, oznaczenie AI, licencja). Pixabay nie wpuszcza pobierania spoza przeglądarki
(Cloudflare, 403) — obchodzenie tego odpadło. Nagrania z podpisem „freesound_community” to kopie
z Freesound: oryginały tych samych plików leżą tam publicznie, z licencją **CC0**.

Ocena bez słuchania: spektrogram każdego nagrania (struktura zawołań, szum, pogłos), obwiednia
głośności co 0,25 s (narastanie, kulminacja, cisze do cięcia) i liczba przesterowanych próbek.

| Nagranie (Pixabay) | Ocena | Użycie |
|---|---|---|
| chimpanzee2 | dwie serie pohukiwań szympansa narastające do krzyku | 2 okrzyki części |
| chimpanzee | jedna długa seria do wielkiej kulminacji | finał |
| monkeys3 | stado: narastanie, dwie kulminacje, potem jeszcze jedna fala | finał + okrzyk części |
| monkey (30631) | wysokie piski i świergot, czyste | 2 okrzyki części |
| littlemonkey | małpka: rosnące zawołania | 2 okrzyki części |
| Macaco | „a-a-a” narastające do pisku; ciche, czyste | okrzyk części |
| a monkey | krótki „kreskówkowy” pisk | okrzyk części (akcent) |
| monkey scream | od pomruków do wielkiego krzyku | finał |
| Gibbon Monkey | śpiew gibona, coraz wyższe zawołania; szum tła | finał (po odszumieniu) |
| monkey2 | 3863 przesterowane próbki | odrzucone |
| Affen schreit | rozmyty krzyk z pogłosem i szumem | odrzucone |
| imitating-monkeys, gritomono | człowiek udający małpę | odrzucone |
| 8 nagrań „AI generated” | niepewne pochodzenie | odrzucone |
| ambienty dżungli, wyjce 2–4 min, „horror”, płacz | nie motywują | odrzucone |

## Decyzje

| # | Decyzja | Dlaczego |
|---|---|---|
| 1 | **„Sekcja” = część treningu (blok)**, koniec = ten sam koniec, który trafia do dziennika (`settlePart`). | Aplikacja już tak dzieli trening („Część 2 z 5”, karta „Start: …”); jeden koniec dla zegara i okrzyku — bez drugiej definicji. |
| 2 | **Wykrywanie przez porównanie stanu części przed i po zmianie** (`engine/cheerMoments.ts`, hook `useCheers`), nie wywołania w każdej akcji. | Koniec części powstaje w wielu miejscach (seria, pominięcie, zapis w liście, zamiana); porównanie łapie wszystkie, a otwarcie aplikacji w środku treningu nie krzyczy wstecz. |
| 3 | **Cofnięcie i ponowne zamknięcie tej samej części — bez drugiego okrzyku**; część pominięta w całości przed startem — bez okrzyku. | Nagroda za pracę, nie za klikanie; pusta część nie ma końca w dzienniku. |
| 4 | **Finał zastępuje okrzyk ostatniej części; „Zamknij trening” gra finał tylko, jeśli nie padł** (znacznik sesji w `localStorage`). | Jeden finał na trening, także po przeładowaniu. Trening zamknięty wcześniej też zasługuje na finał. |
| 5 | **Web Audio (kontekst z `coach.ts`) zamiast `<audio>`.** Odblokowanie: „Zaczynam”, „Zrobione”, zapis i pominięcie w liście, „Zamknij trening”. Kontekst wznawiany też ze stanu „interrupted” (iPhone po rozmowie). | iPhone gra `<audio>` tylko ze stuknięcia, a okrzyk pada po zmianie stanu; odblokowany Web Audio gra bez stuknięcia. Ten sam kanał co sygnał końca przerwy — przycisk wyciszenia ucisza oba. |
| 6 | **Worek bez powtórek** (każdy raz, zanim któryś znów; nigdy dwa razy pod rząd, też na styku worków), zapamiętany między treningami. | Różnorodność przy 9 okrzykach części na trening z 3–6 częściami. |
| 7 | **Następny okrzyk czeka zdekodowany od startu treningu; plik spóźniony ponad 1,5 s przepada.** Nowy okrzyk zatrzymuje poprzedni. | Okrzyk po kilku sekundach brzmi jak pomyłka; dwie małpy naraz to hałas. |
| 8 | **Pliki w precache service workera (0,5 MB).** | Trening bywa w piwnicy bez zasięgu; trening to główna funkcja, a nie dodatek jak OCR czy baza produktów. |
| 9 | **Jeden poziom głośności** (średnio -16 dBFS, ogranicznik -1 dBFS), mono MP3 ~80 kb/s (VBR), wyciszenie brzegów (część 0,15 s, finał 0,5 s). | Nagrania różniły się o ponad 40 dB; żaden okrzyk nie może wyskakiwać ani ginąć. MP3 dekoduje każda przeglądarka. |
| 10 | **Pliki z oryginałów na Freesound (CC0), nie z Pixabay.** Źródło każdego fragmentu (Freesound i strona Pixabay) w `src/cheerClips.ts`, cięcia odtwarzalne `npm run sounds:cheers`; skrypt sprawdza CC0. | Pixabay blokuje pobieranie spoza przeglądarki; to te same nagrania, z czystszą licencją (bez warunku „nie jako samodzielny plik”). |
| 11 | **Włączone domyślnie**, wyłącznik w Ustawieniach (z odsłuchem) i na ekranie „Zaczynam”; wibracja (Android) razem z dźwiękiem. | Prośba właściciela; na siłowni bez słuchawek ktoś może chcieć ciszy — wyłącznik tam, gdzie się o tym myśli. |
| 12 | **13 okrzyków** (9 części + 4 finały), w zakresie 10–20. | Więcej czystych nagrań na liście nie było: reszta to AI, ambient, człowiek albo słaba jakość. Fragmenty jednego nagrania się nie nakładają (test). |
| 13 | **Okrzyk czeka do 0,3 s, aż dźwięk wznowiony tym samym stuknięciem ruszy** (pierwszy zapis w liście, odsłuch w Ustawieniach, iPhone po powrocie z tła); plik wczytuje się w tym czasie. Okrzyk, który nie zagrał, zostaje w worku. | Z przeglądu: `resume()` jest asynchroniczne, a okrzyk pada w efekcie po tym samym stuknięciu — bez czekania pierwszy okrzyk w liście przepadał. |
| 14 | **Finał zapamiętany dopiero, gdy zagrał; jeden finał naraz** (`cheerFinale`). | Z przeglądu: finał oznaczony przed zagraniem, a niezagrany, nie wracał przy „Zamknij trening”. |
| 15 | **W pamięci tylko następny okrzyk każdego rodzaju;** zagrany zwalnia bufor. Pusty worek losuje się już przy wczytywaniu z wyprzedzeniem. | Zdekodowany dźwięk to ~176 KB/s — cały zestaw trzymany naraz to ~10 MB na telefonie w trakcie treningu. |

## Testy

- `engine/cheerMoments.test.ts`: okrzyk po części i finał po ostatniej, brak okrzyku przy otwarciu
  w środku treningu, po cofnięciu i ponownym zamknięciu, przy części pominiętej przed startem
  i w innej sesji.
- `cheers.test.ts`: worek (każdy raz, bez powtórki na styku), stary okrzyk znika z worka, plik
  części/finału, wibracje, zatrzymanie poprzedniego, bez dźwięku — tylko wibracja, plik 404 — cisza,
  zepsuty zapis worka, wczytanie z wyprzedzeniem (jeden na rodzaj), dźwięk wznawiany tym samym
  stuknięciem — gra, dźwięk, który nie ruszył — okrzyk zostaje w worku, finał raz na sesję, finał
  niezagrany gra przy zamknięciu, dwa finały naraz — jeden.
- `useCheers.test.tsx`: cały trening (okrzyk po każdej części, finał raz), wyłączone w ustawieniach,
  otwarcie w środku, cofnięcie, stan w trakcie wczytywania.
- `cheerClips.test.ts`: plik dla każdego okrzyku i nic ponad rejestr, 10–20 okrzyków, długości,
  rozmiar, fragmenty bez nakładania, źródła.
- Mutacje (finał zamieniony na okrzyk części, usunięta ochrona styku worków, bez czekania na
  wznowienie, finał oznaczany przed zagraniem, okrzyk wyjmowany z worka przed startem dźwięku)
  łapane przez testy.
- Przeglądarka (Playwright, zbudowana aplikacja z service workerem): cały „Trening A” w prowadzeniu —
  4 różne okrzyki po częściach 1–4, finał po 5., „Zamknij trening” bez drugiego finału; widok listy —
  okrzyk po zapisie ćwiczenia kończącego część; „Posłuchaj” w Ustawieniach; 13 plików w precache.
  Każdy okrzyk zagrał przez Web Audio w stanie `running`, bez błędów strony.

## Poza zakresem

- Głos lektora („Dobra robota!”) i napisy na ekranie przy okrzyku — dźwięk i wibracja wystarczą,
  karta przejścia i tak ogłasza następną część.
- Własny wybór okrzyków przez użytkownika.
- `navigator.audioSession` (Safari): zostaje domyślny tryb, jak dla sygnału końca przerwy.

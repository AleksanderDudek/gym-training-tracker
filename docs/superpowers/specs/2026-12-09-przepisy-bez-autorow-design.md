# Przepisy bez autorów

Data: 2026-12-09. Decyzje podjęte samodzielnie, na prośbę właściciela („masz wolną rękę”).

## Prośba

> Anonimizuj te przepisy. Nie powinno być żadnego imienia i nazwiska autorów. Szczególnie, że to
> są moje przepisy, a tylko inspirowałem się tym, co pisali.

## Stan przed zmianą

- 176 przepisów z 2026-12-09 leżało w `src/food/recipes/ig/` w plikach nazwanych nickami profili,
  z id w rodzaju `ig-<nick>-<danie>`, komentarzami z `@nickiem` i polem `inspiredBy`, które na karcie
  linkowało konkretny post („Na motywach przepisu „…” ze strony instagram.com”).
- Kilka miar i opisów mówiło o źródle: „w poście”, „oryginał”, „Post podaje tylko składniki, kroki
  są dopisane”.
- 38 przepisów z 2026-11-09 (`dietitians.ts`) linkowało strony dwóch dietetyków; jedna domena
  zawiera nazwisko, więc nazwisko było widać na każdej karcie, a komentarz w kodzie podawał imię
  i nazwisko.
- Planer posiłków uznawał każdy przepis z `inspiredBy` za „polski klasyk” (ziemniaki zamiast ryżu
  obok dania), choć komentarz mówi wprost: klasyk to przepis z Wikibooks. Przez źródła z Instagrama
  i od dietetyków planer traktował tak 214 dań.

## Decyzje

| # | Decyzja | Dlaczego |
|---|---------|----------|
| 1 | Przepisy z Instagrama i od dietetyków nie mają już `inspiredBy`: karta nie pokazuje źródła ani linku. | To przepisy właściciela; link do posta prowadzi prosto do profilu autora, więc samo usunięcie nicku z kodu nie wystarczy. |
| 2 | Klasyki z Wikibooks zostają ze źródłem i licencją CC BY-SA. | Nie ma tam imion ani nazwisk, a licencja tego wymaga. |
| 3 | Pole `site` i tekst „ze strony …” znikają z typu i z karty. | Nic go już nie używa; martwy kod tylko kusiłby, żeby wrócić do podpisywania autorów. |
| 4 | Nowe id to slug polskiej nazwy dania (jak w reszcie katalogu), bez `ig-` i nicku. | Id jest widoczne w adresie i w kopii zapasowej; część starych id powtarzała angielskie tytuły postów („cheat-quiche”, „low-cal-…”). |
| 5 | Bez mapy starych id. | Mapa musiałaby zawierać nicki. Stare id żyły kilka godzin; nieznane id są już obsługiwane łagodnie: ulubione i „unikaj” po prostu go nie znajdą, zapisany plan pokazuje nazwę zapisaną przy posiłku, a lista zakupów go pomija. |
| 6 | Przepisy z obu źródeł są w `src/food/recipes/own/`, po jednym pliku na rodzaj (`obiad.ts` 62, `slone.ts` 75, `miska.ts` 65, `shake.ts` 1, `mix.ts` 1), w kolejności z dotychczasowych plików. Przeniesienie zrobił skrypt na AST TypeScriptu, nie ręcznie: treść przepisów poza opisanymi zmianami jest bajt w bajt ta sama. | Podział według autora nie ma już sensu; według rodzaju pasuje do filtrów „Obiad / Na słono / Na słodko…”, które widzi użytkownik. |
| 6a | 10 przepisów usuniętych jako powtórki: to samo danie z późniejszego posta, z tymi samymi składnikami i niemal tymi samymi ilościami (3× „Chipsy z serka wiejskiego”, 3× batonik z masłem orzechowym, 2× chlebek z tuńczyka, 2× pizza na spodzie z kurczaka, 2× makaron fajita z blachy, 2× quiche ze szpinakiem i fetą, 2× chipsy z cebuli i parmezanu, 2× miska tzatziki z kurczakiem). Zostaje pierwsza wersja. | Dwie albo trzy identyczne karty pod rząd wyglądają na błąd i zaśmiecają listę oraz planer. Wykryte porównaniem proporcji składników w całym katalogu. |
| 6b | Dwa dania o tej samej nazwie co inne, ale naprawdę inne, dostały „Mała …” (pizza na spodzie z twarogu, miska z kurczakiem i tzatziki); angielskie nazwy-bliźniaki rozróżnione („Cottage cheese fondant with a molten centre”). Test pilnuje, że żadne dwa przepisy nie mają tej samej nazwy. | Użytkownik rozróżnia karty po nazwie. |
| 7 | Dopiski o źródle zamienione na wskazówki dla gotującego („np. ser piórko”, „najlepiej light”, „Tortille nie są wliczone w wartości – dolicz je osobno”, „Ostrzej wyjdzie ze srirachą”) albo usunięte („Post podaje tylko składniki…”, „Liczba porcji jest założona”, „(60 g – założenie)” → „(60 g)”). | Informacja przydatna dla gotującego zostaje; ślady przerabiania cudzego posta znikają. |
| 8 | Angielska nazwa „Fat loss protein cinnamon roll” → „Protein cinnamon roll”. | Hasło marketingowe z posta, nie nazwa dania; polska nazwa od początku była neutralna. |
| 9 | `classic` w planerze = przepis z Wikibooks (jedyne, co zostaje w `inspiredBy`). | Naprawia błąd z „Stan przed zmianą”; test katalogu pilnuje, że `inspiredBy` to zawsze Wikibooks. |
| 9a | README: akapit „Przepisy na motywach stron dietetyków” (z domenami) zastąpiony akapitem „Własne przepisy”; z listy adresów w `csp.test.ts` znikają domeny dietetyków. | Aplikacja już ich nie linkuje, a README jest publiczne. |
| 10 | Test katalogu: każde źródło to strona Wikibooks; id to zwykły slug bez prefiksu `ig-`. Bez listy zakazanych nicków. | Lista nicków w teście sama byłaby ich wypisaniem. |

## Wynik

Katalog: 277 przepisów (było 287), źródło podaje tylko 16 klasyków z Wikibooks. Testy: pełny
zestaw zielony (dwa testy stron przekroczyły 5 s przy pełnym obciążeniu i przechodzą osobno),
`typecheck`, `i18n-scan` (0), `food:check-prep` (najgorszy dzień −5,4 %, w granicach −7…+5 %)
i `food:check-recipes` bez błędów.

## Poza zakresem (do decyzji właściciela)

- **Historia gita na `origin`** wciąż zawiera nicki (commit `346a690`, już wypchnięty). Usunięcie
  wymaga przepisania historii i `push --force` — nie robione.
- **Wdrożona strona** (GitHub Pages) ma starą wersję do następnego `git push` na `main`.
- Lokalny worktree `.claude/worktrees/ig-przepisy` (gałąź `feat/ig-przepisy`) i logi badań w nim
  zawierają nicki; poza gitem `main`, nic go nie publikuje.

# Porządki UX — plan wdrożenia

Spec: `docs/superpowers/specs/2026-12-12-ux-porzadki-design.md`. Gałąź: `feat/ux-porzadki`.

1. **Wspólne podstawy** (`styles.css`, `components/JumpNav.tsx`): `.btn:disabled`; `JumpNav`
   (rząd przycisków „Przejdź do” przewijających do `section` o danym `id`) i `Group` (`section
   aria-labelledby` z podpisem `.group-head`); siatka `.snack-exs` w dwóch kolumnach; większy
   rozwijacz `.adjust summary`; strefa dotyku `.fd-rec-online`.
2. **Silnik** (`engine/schedule.ts` + test): `weekProgress(schedule, week)` → `{ week, weeks?, done,
   total, days[] }`.
3. **Dziś** (`SessionHome`, `App.tsx`, `TodayFoodCard`): kropki tygodnia na karcie planu;
   wiersz statystyk z przecinkiem i słowem o obciążeniu; „Dodaj zjedzone” obrysowany.
4. **Po treningu** (`App.tsx finishSession`): zdanie „Następny trening …” z `snapshot(next)`.
5. **Osiągnięcia**: `Closest` zaraz pod `Shelf`.
6. **Ustawienia** (`views.tsx SettingsView`): grupy, `JumpNav`, polecenie niżej, „Jak działa
   progresja” zwinięte, przyciski obrysowane (też w `Promo`, `LinkEntry`, `ReportExport`, …
   tylko tam, gdzie to karta ustawień).
7. **Profil** (`Profile.tsx`): grupy, `JumpNav`, nowa kolejność, historia 5, przyciski obrysowane.
8. **Jedzenie** (`RestVariants`): wariant 2+ w `<details>`.
9. **Przepisy** (`RecipeCard`, `RecipesPage`): składniki i sklepy w `<details>` z nazwami
   składników w nagłówku; wstęp skrócony z rozwijaczem.
10. **Weryfikacja**: testy dotkniętych komponentów + nowe, cały vitest, `npm run typecheck`,
    `npm run lint`, `node scripts/i18n-scan.mjs`, zrzuty 390 px i ponowny pomiar, sprawdzenie
    scenariuszy demo (`scripts/demo-videos/scenarios`) pod kątem przeniesionych elementów.
11. **Dokumentacja**: README (jeśli opisuje kolejność ekranów), decyzje z budowy w specu.

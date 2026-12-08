/**
 * Plik kopii zapasowej: trening, a gdy dziennik jedzenia ma cokolwiek — także on, pod `diet`.
 * O tym rozstrzyga zawartość bazy, nie znacznik diety: dziennik bez profilu (wpisy, plan z Excela)
 * też musi trafić do pliku. Dieta siedzi w IndexedDB, więc jej moduł ładuje się dopiero tutaj;
 * z pustym dziennikiem plik wygląda jak dawniej. Gdy bazy nie da się odczytać, trening i tak
 * idzie do pliku — a `dietLost` mówi, czego w nim brakuje.
 *
 * Wspólne dla Ustawień i ekranu „Dostęp wstrzymany” (`src/account`): dane na telefonie należą do
 * użytkownika także wtedy, gdy aplikacja jest dla niego zamknięta.
 */
export async function downloadBackup(state: object): Promise<{ dietLost: boolean }> {
  let diet: unknown = null;
  let dietLost = false;
  try {
    diet = await import('./food/backup').then((m) => m.dietBackup());
  } catch {
    dietLost = true;
  }
  const blob = new Blob([JSON.stringify(diet ? { ...state, diet } : state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `gym-tracker-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  return { dietLost };
}

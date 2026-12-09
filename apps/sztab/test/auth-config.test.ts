import { describe, expect, it } from 'vitest';
import { CODE_VALID_MS, MIN_PASSWORD, OTP_LENGTH as APP_OTP } from '../../../src/account/config';
import { describe as show, desiredFromRepo, diff, smtpFrom, tomlValue } from '../scripts/auth-config';
import { OTP_LENGTH as SZTAB_OTP } from '../src/pages/Auth';

/**
 * Ustawienia logowania z repozytorium (`npm run auth:config`): to samo, co lokalny Supabase,
 * i to samo, czego oczekują ekrany obu aplikacji — kod z maila ma tyle cyfr, ile pole kodu.
 */
describe('ustawienia logowania dla produkcji', () => {
  const want = desiredFromRepo();

  it('kod z maila: tyle cyfr i tyle ważności, ile zakładają aplikacja i Sztab', () => {
    expect(want.mailer_otp_length).toBe(APP_OTP);
    expect(want.mailer_otp_length).toBe(SZTAB_OTP);
    expect(want.mailer_otp_exp).toBe(CODE_VALID_MS / 1000);
    expect(want.password_min_length).toBe(MIN_PASSWORD);
    expect(want.mailer_autoconfirm).toBe(false);
  });

  it('maile niosą kod, nie link — w temacie kodu nie ma (podgląd powiadomień na zablokowanym ekranie)', () => {
    for (const key of ['mailer_templates_confirmation_content', 'mailer_templates_recovery_content'] as const) {
      const html = String(want[key]);
      expect(html).toContain('{{ .Token }}');
      expect(html).not.toContain('ConfirmationURL');
      expect(html).not.toContain('TokenHash');
      expect(html).not.toMatch(/href=/);
    }
    expect(want.mailer_subjects_confirmation).toBe('Kod potwierdzający — GYM TRACKER');
    expect(want.mailer_subjects_recovery).toBe('Kod do zmiany hasła — GYM TRACKER');
  });

  it('potwierdzenie mówi, czyj to kod: panel specjalisty albo aplikacja (znacznik z rejestracji)', () => {
    const html = String(want.mailer_templates_confirmation_content);
    expect(html).toContain('eq (printf "%v" .Data.app) "sztab"');
    expect(html).toContain('w panelu specjalisty');
    expect(html).toContain('w aplikacji GYM TRACKER');
  });

  it('poczta tylko w komplecie; hasło poczty nigdy w tabeli różnic', () => {
    expect(smtpFrom({ SMTP_HOST: 'smtp.example' })).toBeNull();
    const smtp = smtpFrom({
      SMTP_HOST: 'smtp.example',
      SMTP_PORT: '465',
      SMTP_USER: 'resend',
      SMTP_PASS: 'tajne',
      SMTP_ADMIN_EMAIL: 'konto@example.com',
      SMTP_SENDER_NAME: 'GYM TRACKER',
    });
    expect(smtp).toMatchObject({ smtp_host: 'smtp.example', rate_limit_email_sent: 100 });
    expect(show('smtp_pass', 'tajne')).toBe('(ustawione)');
    expect(show('smtp_user', 'resend')).toBe('(ustawione)');
    expect(show('mailer_templates_recovery_content', '<p>{{ .Token }}</p>')).toBe('19 znaków, kod: tak, link: nie');
    expect(diff({ mailer_otp_length: 8, smtp_pass: null }, { mailer_otp_length: 6, smtp_pass: 'x' })).toEqual(['mailer_otp_length', 'smtp_pass']);
    expect(diff({ mailer_otp_length: 6 }, { mailer_otp_length: 6 })).toEqual([]);
  });

  it('czytnik TOML: sekcja, cudzysłowy, liczby, komentarze', () => {
    const toml = '[auth]\nx = 1\n[auth.email]\n# otp_length = 9\notp_length = 6 # cyfry\nname = "Kod — A"\nok = true\n';
    expect(tomlValue(toml, 'auth.email', 'otp_length')).toBe(6);
    expect(tomlValue(toml, 'auth.email', 'name')).toBe('Kod — A');
    expect(tomlValue(toml, 'auth.email', 'ok')).toBe(true);
    expect(tomlValue(toml, 'auth', 'otp_length')).toBeUndefined();
  });
});

-- GYM TRACKER (aplikacja na telefon): konta użytkowników — tylko rejestracja, logowanie i dostęp.
--
-- Zasady, których ten schemat pilnuje:
--   * Konto to `auth.users` — ta sama pula co prowadzący Sztabu. Dostęp do aplikacji to osobny
--     wiersz w `private.app_members`; bycie prowadzącym niczego tu nie daje ani nie odbiera.
--   * Konto nie niesie danych treningowych: treningi, posiłki i wyniki zostają na telefonie.
--   * Tabele leżą w `private` (niewystawionym przez API); klient zna tylko funkcje niżej.
--   * Stan domyślny nowego użytkownika bierze się z ustawienia `auto_approve` (domyślnie: dostęp).
--     Wiersz powstaje przy pierwszym `app_account()` — bez wyzwalacza na `auth.users`, bo błąd
--     w nim zablokowałby też rejestrację prowadzących.
--   * Funkcje administratora wymagają roli z `private.app_admins` i zawsze sesji aal2 — administrator
--     bez aplikacji uwierzytelniającej włącza ją w panelu. Pierwszego administratora dopisuje
--     właściciel ręcznie (instrukcja w spec), bo repozytorium jest publiczne.
--   * Uprawnienia jawnie: nowe projekty w chmurze nie dają ról domyślnych praw (migracja
--     `…_jawne_uprawnienia`), a lokalny Supabase daje wszystko — tu nic nie zależy od domyślnych.

-- ── Tabele ────────────────────────────────────────────────────────────────────────────

create table private.app_settings (
  id boolean primary key default true check (id),
  auto_approve boolean not null default true,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);
insert into private.app_settings (id) values (true);

create table private.app_members (
  user_id uuid primary key references auth.users (id) on delete cascade,
  access text not null check (access in ('allowed', 'blocked', 'pending')),
  -- Notatka administratora (dlaczego zablokowany, kto to). Użytkownik jej nie widzi.
  note text check (char_length(note) <= 200),
  created_at timestamptz not null default now(),
  changed_at timestamptz,
  changed_by uuid references auth.users (id) on delete set null
);

create table private.app_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- Obrona w głąb: schemat i tak nie jest wystawiony, ale bez polityk RLS nikt spoza funkcji
-- nie przeczyta wiersza, nawet gdyby ktoś kiedyś dodał `private` do schematów API.
alter table private.app_settings enable row level security;
alter table private.app_members enable row level security;
alter table private.app_admins enable row level security;
revoke all on table private.app_settings, private.app_members, private.app_admins from public, anon, authenticated;

-- ── Pomocnicze (niewystawione) ─────────────────────────────────────────────────────────

-- Administrator aplikacji z sesją aal2 — inaczej błąd z kodem. Celowo ostrzej niż
-- `authz.mfa_ok()` (ta przepuszcza konta bez MFA): panel pokazuje adresy wszystkich
-- użytkowników, więc samo hasło albo kod z maila do zmiany hasła nie wystarczą.
-- `mfa_enroll` — administrator nie ma jeszcze aplikacji uwierzytelniającej; `mfa_required` — ma,
-- ale ta sesja nie podała kodu.
create function private.app_require_admin() returns void
language plpgsql stable security definer set search_path = '' as $$
begin
  if (select auth.uid()) is null
    or not exists (select 1 from private.app_admins a where a.user_id = (select auth.uid())) then
    raise exception 'forbidden' using errcode = 'P0001';
  end if;
  if coalesce(auth.jwt() ->> 'aal', '') <> 'aal2' then
    if exists (select 1 from auth.mfa_factors f where f.user_id = (select auth.uid()) and f.status = 'verified') then
      raise exception 'mfa_required' using errcode = 'P0001';
    end if;
    raise exception 'mfa_enroll' using errcode = 'P0001';
  end if;
end $$;

-- Stan, który dostaje nowy użytkownik, zanim administrator cokolwiek zdecyduje.
create function private.app_default_access() returns text
language sql stable security definer set search_path = '' as $$
  select case when s.auto_approve then 'allowed' else 'pending' end from private.app_settings s
$$;

revoke all on function private.app_require_admin() from public, anon, authenticated;
revoke all on function private.app_default_access() from public, anon, authenticated;

-- ── Użytkownik ─────────────────────────────────────────────────────────────────────────

-- Stan własnego konta: dostęp, czy administrator, od kiedy. Pierwsze wywołanie zapisuje
-- użytkownika ze stanem domyślnym.
create function public.app_account() returns json
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  row_ private.app_members;
begin
  if me is null then raise exception 'not_signed_in' using errcode = 'P0001'; end if;
  -- Konta anonimowe (gdyby kiedyś je włączono) to nie rejestracja.
  if coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then
    raise exception 'anonymous' using errcode = 'P0001';
  end if;
  insert into private.app_members (user_id, access) values (me, private.app_default_access())
  on conflict (user_id) do nothing;
  select * into row_ from private.app_members m where m.user_id = me;
  return json_build_object(
    'access', row_.access,
    'admin', exists (select 1 from private.app_admins a where a.user_id = me),
    'since', row_.created_at
  );
end $$;

-- Usunięcie własnego konta. Odmowy, każda z kodem:
--   mfa_required  — konto z MFA usuwa się tylko z sesji z kodem (jak `coach_delete_account`);
--   coach_account — konto prowadzącego Sztabu usuwa się w Sztabie (kaskada zabrałaby jego
--                   współprace bez pytania);
--   admin_account — administrator najpierw traci rolę (SQL właściciela), żeby nie zostać bez
--                   administratora;
--   blocked       — zablokowany nie zdejmie blokady, usuwając konto i zakładając je od nowa.
create function public.app_delete_account() returns void
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
begin
  if me is null then raise exception 'not_signed_in' using errcode = 'P0001'; end if;
  if coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then
    raise exception 'anonymous' using errcode = 'P0001';
  end if;
  if not authz.mfa_ok() then raise exception 'mfa_required' using errcode = 'P0001'; end if;
  if exists (select 1 from public.coaches c where c.id = me) then
    raise exception 'coach_account' using errcode = 'P0001';
  end if;
  if exists (select 1 from private.app_admins a where a.user_id = me) then
    raise exception 'admin_account' using errcode = 'P0001';
  end if;
  if exists (select 1 from private.app_members m where m.user_id = me and m.access = 'blocked') then
    raise exception 'blocked' using errcode = 'P0001';
  end if;
  delete from auth.users where id = me;
end $$;

-- ── Administrator ──────────────────────────────────────────────────────────────────────

-- Lista użytkowników z liczbami. Kto jeszcze nie otworzył aplikacji, ma stan, który by dostał.
create function public.admin_users(
  p_query text default null,
  p_access text default null,
  p_limit integer default 50,
  p_offset integer default 0
) returns json
language plpgsql stable security definer set search_path = '' as $$
declare
  q text := nullif(lower(btrim(coalesce(p_query, ''))), '');
  lim integer := least(greatest(coalesce(p_limit, 50), 1), 200);
  off integer := greatest(coalesce(p_offset, 0), 0);
  fallback text;
  result json;
begin
  perform private.app_require_admin();
  if p_access is not null and p_access not in ('allowed', 'blocked', 'pending') then
    raise exception 'bad_access' using errcode = 'P0001';
  end if;
  fallback := private.app_default_access();
  with everyone as (
    select
      u.id,
      u.email::text as email,
      u.created_at,
      u.last_sign_in_at,
      u.email_confirmed_at is not null as confirmed,
      coalesce(m.access, fallback) as access,
      m.user_id is not null as seen,
      m.note,
      m.changed_at,
      exists (select 1 from public.coaches c where c.id = u.id) as coach,
      exists (select 1 from private.app_admins a where a.user_id = u.id) as admin
    from auth.users u
    left join private.app_members m on m.user_id = u.id
    where not coalesce(u.is_anonymous, false)
  ),
  matching as (
    select * from everyone e
    where (q is null or position(q in lower(coalesce(e.email, ''))) > 0)
      and (p_access is null or e.access = p_access)
  ),
  page as (
    select * from matching order by created_at desc, id limit lim offset off
  )
  select json_build_object(
    'users', coalesce((
      select json_agg(json_build_object(
        'id', p.id,
        'email', p.email,
        'createdAt', p.created_at,
        'lastSignInAt', p.last_sign_in_at,
        'confirmed', p.confirmed,
        'access', p.access,
        'seen', p.seen,
        'note', p.note,
        'changedAt', p.changed_at,
        'coach', p.coach,
        'admin', p.admin
      ) order by p.created_at desc, p.id) from page p
    ), '[]'::json),
    'total', (select count(*) from matching),
    'counts', (
      select json_build_object(
        'all', count(*),
        'allowed', count(*) filter (where e.access = 'allowed'),
        'blocked', count(*) filter (where e.access = 'blocked'),
        'pending', count(*) filter (where e.access = 'pending')
      ) from everyone e
    ),
    'autoApprove', (select s.auto_approve from private.app_settings s)
  ) into result;
  return result;
end $$;

-- Dostęp jednego użytkownika. Notatka: `null` zostawia dotychczasową, pusty tekst ją czyści.
create function public.admin_set_access(p_user uuid, p_access text, p_note text default null) returns json
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  clean text := nullif(left(btrim(coalesce(p_note, '')), 200), '');
  row_ private.app_members;
begin
  perform private.app_require_admin();
  if p_access is null or p_access not in ('allowed', 'blocked', 'pending') then
    raise exception 'bad_access' using errcode = 'P0001';
  end if;
  if p_user = me then raise exception 'self' using errcode = 'P0001'; end if;
  if not exists (select 1 from auth.users u where u.id = p_user) then
    raise exception 'not_found' using errcode = 'P0001';
  end if;
  insert into private.app_members as m (user_id, access, note, changed_at, changed_by)
  values (p_user, p_access, clean, now(), me)
  on conflict (user_id) do update set
    access = excluded.access,
    note = case when p_note is null then m.note else excluded.note end,
    changed_at = excluded.changed_at,
    changed_by = excluded.changed_by
  returning * into row_;
  return json_build_object('access', row_.access, 'note', row_.note, 'changedAt', row_.changed_at);
end $$;

-- Czy nowi użytkownicy dostają dostęp od razu (domyślnie tak), czy czekają na zatwierdzenie.
create function public.admin_set_auto_approve(p_on boolean) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  perform private.app_require_admin();
  if p_on is null then raise exception 'bad_value' using errcode = 'P0001'; end if;
  -- `where id`: Supabase odrzuca UPDATE bez WHERE w zapytaniach z API (pg-safeupdate).
  update private.app_settings set auto_approve = p_on, updated_at = now(), updated_by = (select auth.uid()) where id;
  return p_on;
end $$;

-- ── Uprawnienia funkcji ───────────────────────────────────────────────────────────────
-- Supabase nadaje rolom API prawo wykonania nowych funkcji w `public` z domyślnych uprawnień,
-- więc zabieramy je wszystkim i dajemy wyłącznie zalogowanym.

revoke all on function public.app_account() from public, anon, authenticated;
revoke all on function public.app_delete_account() from public, anon, authenticated;
revoke all on function public.admin_users(text, text, integer, integer) from public, anon, authenticated;
revoke all on function public.admin_set_access(uuid, text, text) from public, anon, authenticated;
revoke all on function public.admin_set_auto_approve(boolean) from public, anon, authenticated;

grant execute on function public.app_account() to authenticated;
grant execute on function public.app_delete_account() to authenticated;
grant execute on function public.admin_users(text, text, integer, integer) to authenticated;
grant execute on function public.admin_set_access(uuid, text, text) to authenticated;
grant execute on function public.admin_set_auto_approve(boolean) to authenticated;

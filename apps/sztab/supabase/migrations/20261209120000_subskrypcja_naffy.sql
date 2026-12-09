-- GYM TRACKER (aplikacja na telefon): dostęp z subskrypcji Naffy.
--
-- Spec: docs/superpowers/specs/2026-12-09-subskrypcja-naffy-design.md. Zasady:
--   * Naffy nie ma webhooków ani klucza API. Listę subskrypcji przysyła skrypt synchronizacji
--     (`scripts/naffy-sync`) przez `naffy_sync_apply` z kluczem `service_role`. Aplikacja nie
--     zapisze tu niczego, co daje dostęp.
--   * Dopasowanie po adresie konta (potwierdzonym kodem przy rejestracji) albo po adresie płatności
--     zatwierdzonym przez administratora (`app_members.payment_email`), porównywanym jako
--     `lower(btrim())`.
--   * Kolejność decyzji (`private.app_access_of`): blokada administratora > administrator > dostęp
--     darowany > czeka na zatwierdzenie > [tryb subskrypcji wyłączony: jak dotąd] > subskrypcja
--     opłacona do `period_end` + `grace_days` > opłacona w chwili ostatniej udanej pełnej
--     synchronizacji > `unpaid`.
--   * Synchronizacja, która stanęła, nie odbiera dostępu nikomu, kto płacił w chwili ostatniej
--     udanej — wygasła sesja Naffy nie może odciąć płacących, którzy odnowili w międzyczasie.
--   * Tryb subskrypcji włącza administrator; funkcja odmawia bez produktów i bez udanej synchronizacji.

-- ── Tabele i kolumny ──────────────────────────────────────────────────────────────────

alter table private.app_settings
  add column require_subscription boolean not null default false,
  add column grace_days integer not null default 5 check (grace_days between 0 and 30),
  -- Link „Odnów subskrypcję” na ekranie nieopłaconego konta.
  add column renew_url text check (renew_url is null or (renew_url ~ '^https://' and char_length(renew_url) <= 500)),
  -- Produkty Naffy (id), których subskrypcja daje dostęp do aplikacji.
  add column naffy_products text[] not null default '{}';

alter table private.app_members
  -- Dostęp darowany do tej chwili (dla testerów, wspierających, okresu przejściowego).
  add column gift_until timestamptz,
  add column gift_note text check (char_length(gift_note) <= 200),
  -- Adres, z którego użytkownik płaci w Naffy, jeśli inny niż adres konta. Ustawia administrator.
  add column payment_email text check (char_length(payment_email) <= 320),
  -- Prośba użytkownika o powiązanie innego adresu płatności, czeka na administratora.
  add column payment_email_requested text check (char_length(payment_email_requested) <= 320),
  add column payment_email_requested_at timestamptz;

create table private.naffy_subscriptions (
  naffy_id text primary key,
  email_norm text not null,
  product_id text,
  product_name text,
  status text,
  plan text,
  period_end timestamptz,
  cancel_at_period_end boolean,
  cancelled_at timestamptz,
  started_at timestamptz,
  last_seen_at timestamptz not null default now(),
  -- Pełna lista przestała ją zawierać. Nie kasujemy: opłacony okres i tak trwa do `period_end`.
  missing_since timestamptz,
  updated_at timestamptz not null default now()
);
create index naffy_subscriptions_email on private.naffy_subscriptions (email_norm);

create table private.naffy_sync_runs (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  ok boolean not null,
  complete boolean not null,
  rows_ integer not null default 0,
  error text check (char_length(error) <= 500)
);
create index naffy_sync_runs_at on private.naffy_sync_runs (at desc);

-- „Właśnie zapłaciłem”: adresy do sprawdzenia od ręki (skrypt pyta co kilka minut).
create table private.naffy_sync_requests (
  email_norm text primary key,
  requested_at timestamptz not null default now(),
  done_at timestamptz
);

alter table private.naffy_subscriptions enable row level security;
alter table private.naffy_sync_runs enable row level security;
alter table private.naffy_sync_requests enable row level security;
revoke all on table private.naffy_subscriptions, private.naffy_sync_runs, private.naffy_sync_requests
  from public, anon, authenticated;

-- ── Pomocnicze (niewystawione) ─────────────────────────────────────────────────────────

create function private.norm_email(p text) returns text
language sql immutable set search_path = '' as $$
  select nullif(lower(btrim(coalesce(p, ''))), '')
$$;

-- Synchronizacja żyje: ostatnia udana PEŁNA nie starsza niż 7 dni.
create function private.naffy_sync_alive() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from private.naffy_sync_runs r where r.ok and r.complete and r.at > now() - interval '7 days'
  )
$$;

-- Najlepsza (najdalej opłacona) subskrypcja danego użytkownika spośród produktów dających dostęp.
create function private.app_subscription_of(p_user uuid) returns private.naffy_subscriptions
language sql stable security definer set search_path = '' as $$
  select s.*
  from auth.users u
  left join private.app_members m on m.user_id = u.id
  cross join private.app_settings cfg
  join private.naffy_subscriptions s
    on s.email_norm in (private.norm_email(u.email::text), private.norm_email(m.payment_email))
   and s.product_id = any (cfg.naffy_products)
  where u.id = p_user
  order by s.period_end desc nulls last
  limit 1
$$;

-- Dostęp użytkownika z uzasadnieniem. `source`: admin | gift | naffy | naffy_stale | open | none.
create function private.app_access_of(p_user uuid) returns json
language plpgsql stable security definer set search_path = '' as $$
declare
  cfg private.app_settings;
  m private.app_members;
  s private.naffy_subscriptions;
  base text;
  acc text;
  src text;
begin
  select * into cfg from private.app_settings;
  select * into m from private.app_members where user_id = p_user;
  s := private.app_subscription_of(p_user);
  base := coalesce(m.access, private.app_default_access());

  if base = 'blocked' then
    acc := 'blocked'; src := 'none';
  elsif exists (select 1 from private.app_admins a where a.user_id = p_user) then
    acc := 'allowed'; src := 'admin';
  elsif m.gift_until is not null and m.gift_until > now() then
    acc := 'allowed'; src := 'gift';
  elsif base = 'pending' then
    -- Ręczne zatwierdzanie: płatność nie omija decyzji administratora (dar — tak, to jego decyzja).
    acc := 'pending'; src := 'none';
  elsif not cfg.require_subscription then
    acc := base; src := 'open';
  elsif s.period_end is not null and s.period_end + make_interval(days => cfg.grace_days) > now() then
    acc := 'allowed'; src := 'naffy';
  elsif s.period_end is not null
    and s.period_end + make_interval(days => cfg.grace_days) > coalesce(
      (select max(r.at) from private.naffy_sync_runs r where r.ok and r.complete), '-infinity'::timestamptz) then
    -- Płacił przy ostatniej udanej pełnej synchronizacji: odnowienia od tamtej chwili jeszcze nie
    -- widzimy, więc nie odbieramy. Przy zdrowej synchronizacji to najwyżej doba ponad zapas; przy
    -- martwej chroni każdego, kto wtedy płacił, niezależnie od tego, czy „żywa” jeszcze 7 dni.
    acc := 'allowed'; src := 'naffy_stale';
  else
    acc := 'unpaid'; src := 'none';
  end if;

  return json_build_object(
    'access', acc,
    'source', src,
    'paidUntil', s.period_end,
    'plan', s.plan,
    'productName', s.product_name,
    'cancelAtPeriodEnd', s.cancel_at_period_end,
    'giftUntil', case when m.gift_until > now() then m.gift_until end,
    'giftNote', m.gift_note,
    'paymentEmail', m.payment_email,
    'paymentEmailRequested', m.payment_email_requested
  );
end $$;

revoke all on function private.norm_email(text) from public, anon, authenticated;
revoke all on function private.naffy_sync_alive() from public, anon, authenticated;
revoke all on function private.app_subscription_of(uuid) from public, anon, authenticated;
revoke all on function private.app_access_of(uuid) from public, anon, authenticated;

-- ── Użytkownik ─────────────────────────────────────────────────────────────────────────

-- Jak dotąd, plus: dostęp policzony z subskrypcji (`unpaid`), jej termin i link do odnowienia.
create or replace function public.app_account() returns json
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  row_ private.app_members;
  info json;
begin
  if me is null then raise exception 'not_signed_in' using errcode = 'P0001'; end if;
  if coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then
    raise exception 'anonymous' using errcode = 'P0001';
  end if;
  insert into private.app_members (user_id, access) values (me, private.app_default_access())
  on conflict (user_id) do nothing;
  select * into row_ from private.app_members m where m.user_id = me;
  info := private.app_access_of(me);
  return json_build_object(
    'access', info ->> 'access',
    'admin', exists (select 1 from private.app_admins a where a.user_id = me),
    'since', row_.created_at,
    'source', info ->> 'source',
    'paidUntil', info -> 'paidUntil',
    'plan', info -> 'plan',
    'cancelAtPeriodEnd', info -> 'cancelAtPeriodEnd',
    'giftUntil', info -> 'giftUntil',
    'renewUrl', (select s.renew_url from private.app_settings s),
    'paymentEmailRequested', info -> 'paymentEmailRequested'
  );
end $$;

-- „Właśnie zapłaciłem”: kolejka sprawdzenia adresu konta (i adresu płatności, jeśli jest).
-- Najwyżej raz na 2 minuty — `too_soon` z liczbą sekund do odczekania w komunikacie.
create function public.app_request_sync() returns json
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  emails text[];
  last timestamptz;
begin
  if me is null then raise exception 'not_signed_in' using errcode = 'P0001'; end if;
  select array_remove(array[private.norm_email(u.email::text), private.norm_email(m.payment_email)], null)
    into emails
    from auth.users u left join private.app_members m on m.user_id = u.id
   where u.id = me;
  select max(r.requested_at) into last from private.naffy_sync_requests r where r.email_norm = any (emails);
  if last is not null and last > now() - interval '2 minutes' then
    raise exception 'too_soon' using errcode = 'P0001';
  end if;
  insert into private.naffy_sync_requests as r (email_norm, requested_at, done_at)
  select e, now(), null from unnest(emails) e
  on conflict (email_norm) do update set requested_at = excluded.requested_at, done_at = null;
  return json_build_object('queued', coalesce(array_length(emails, 1), 0), 'syncAlive', private.naffy_sync_alive());
end $$;

-- „Płaciłem z innego adresu”: prośba do administratora. Pusty tekst wycofuje prośbę.
create function public.app_request_payment_email(p_email text) returns json
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  clean text := private.norm_email(p_email);
begin
  if me is null then raise exception 'not_signed_in' using errcode = 'P0001'; end if;
  if clean is not null and (char_length(clean) > 320 or clean !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$') then
    raise exception 'bad_email' using errcode = 'P0001';
  end if;
  if clean is not null and clean = (select private.norm_email(u.email::text) from auth.users u where u.id = me) then
    raise exception 'same_email' using errcode = 'P0001';
  end if;
  insert into private.app_members (user_id, access) values (me, private.app_default_access())
  on conflict (user_id) do nothing;
  update private.app_members
     set payment_email_requested = clean,
         payment_email_requested_at = case when clean is null then null else now() end
   where user_id = me;
  return json_build_object('requested', clean);
end $$;

-- ── Synchronizacja (tylko service_role) ────────────────────────────────────────────────

-- Adresy czekające na sprawdzenie od ręki (najstarsze najpierw).
create function public.naffy_sync_pending(p_limit integer default 20) returns json
language sql stable security definer set search_path = '' as $$
  select coalesce(json_agg(r.email_norm order by r.requested_at), '[]'::json)
  from (
    select q.email_norm, q.requested_at from private.naffy_sync_requests q
     where q.done_at is null and q.requested_at > now() - interval '1 day'
     order by q.requested_at
     limit least(greatest(coalesce(p_limit, 20), 1), 100)
  ) r
$$;

-- Zapis wyniku synchronizacji.
--   p_rows     — subskrypcje z Naffy: [{naffyId, email, productId, productName, status, plan,
--                periodEnd, cancelAtPeriodEnd, cancelledAt, startedAt}].
--   p_complete — pełna lista sklepu: wtedy subskrypcje spoza niej dostają `missing_since`.
--                Lista częściowa (sprawdzenie jednego adresu) niczego tak nie oznacza.
--   p_checked  — adresy sprawdzone od ręki: ich prośby są załatwione, także bez wyniku.
--   p_error    — synchronizacja się nie udała (np. wygasła sesja Naffy): zapis przebiegu, zero zmian.
create function public.naffy_sync_apply(
  p_rows json default '[]'::json,
  p_complete boolean default false,
  p_checked text[] default '{}',
  p_error text default null
) returns json
language plpgsql security definer set search_path = '' as $$
declare
  n integer := 0;
  missing integer := 0;
begin
  if p_error is not null then
    insert into private.naffy_sync_runs (ok, complete, rows_, error)
    values (false, coalesce(p_complete, false), 0, left(p_error, 500));
    return json_build_object('ok', false);
  end if;
  if p_rows is null or json_typeof(p_rows) <> 'array' then
    raise exception 'bad_rows' using errcode = 'P0001';
  end if;

  with incoming as (
    select
      nullif(btrim(r ->> 'naffyId'), '') as naffy_id,
      private.norm_email(r ->> 'email') as email_norm,
      nullif(r ->> 'productId', '') as product_id,
      left(nullif(r ->> 'productName', ''), 200) as product_name,
      left(nullif(r ->> 'status', ''), 40) as status,
      left(nullif(r ->> 'plan', ''), 20) as plan,
      (r ->> 'periodEnd')::timestamptz as period_end,
      (r ->> 'cancelAtPeriodEnd')::boolean as cancel_at_period_end,
      (r ->> 'cancelledAt')::timestamptz as cancelled_at,
      (r ->> 'startedAt')::timestamptz as started_at
    from json_array_elements(p_rows) r
  ),
  -- Ta sama subskrypcja dwa razy (stronicowanie po offsecie, gdy lista się przesunęła) — ostatnia wygrywa.
  unique_ as (
    select distinct on (naffy_id) * from (select row_number() over () as ord, i.* from incoming i) x
     where naffy_id is not null and email_norm is not null
     order by naffy_id, ord desc
  ),
  up as (
    insert into private.naffy_subscriptions as s (
      naffy_id, email_norm, product_id, product_name, status, plan, period_end,
      cancel_at_period_end, cancelled_at, started_at, last_seen_at, missing_since, updated_at)
    select naffy_id, email_norm, product_id, product_name, status, plan, period_end,
           cancel_at_period_end, cancelled_at, started_at, now(), null, now()
      from unique_
    on conflict (naffy_id) do update set
      email_norm = excluded.email_norm,
      product_id = excluded.product_id,
      product_name = excluded.product_name,
      status = excluded.status,
      plan = excluded.plan,
      period_end = excluded.period_end,
      cancel_at_period_end = excluded.cancel_at_period_end,
      cancelled_at = excluded.cancelled_at,
      started_at = excluded.started_at,
      last_seen_at = now(),
      missing_since = null,
      updated_at = now()
    returning s.naffy_id
  )
  select count(*) into n from up;

  if p_complete then
    update private.naffy_subscriptions s
       set missing_since = coalesce(s.missing_since, now())
     where s.last_seen_at < now()
       and s.missing_since is null;
    get diagnostics missing = row_count;
  end if;

  update private.naffy_sync_requests q
     set done_at = now()
   where q.done_at is null
     and q.email_norm in (select private.norm_email(e) from unnest(coalesce(p_checked, '{}')) e);

  insert into private.naffy_sync_runs (ok, complete, rows_) values (true, coalesce(p_complete, false), n);
  return json_build_object('ok', true, 'rows', n, 'missing', missing);
end $$;

-- ── Administrator ──────────────────────────────────────────────────────────────────────

-- Lista użytkowników: jak dotąd, plus dostęp policzony z subskrypcji, darowany dostęp, adresy
-- płatności i stan synchronizacji. Filtr `p_access` przyjmuje też `unpaid` i `requests`
-- (prośby o inny adres płatności).
create or replace function public.admin_users(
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
  result json;
begin
  perform private.app_require_admin();
  if p_access is not null and p_access not in ('allowed', 'blocked', 'pending', 'unpaid', 'requests') then
    raise exception 'bad_access' using errcode = 'P0001';
  end if;
  with base as (
    select
      u.id,
      u.email::text as email,
      u.created_at,
      u.last_sign_in_at,
      u.email_confirmed_at is not null as confirmed,
      m.user_id is not null as seen,
      m.note,
      m.changed_at,
      m.payment_email_requested,
      exists (select 1 from public.coaches c where c.id = u.id) as coach,
      exists (select 1 from private.app_admins a where a.user_id = u.id) as admin,
      private.app_access_of(u.id) as info
    from auth.users u
    left join private.app_members m on m.user_id = u.id
    where not coalesce(u.is_anonymous, false)
  ),
  everyone as (
    select b.*, b.info ->> 'access' as access from base b
  ),
  matching as (
    select * from everyone e
    where (q is null or position(q in lower(coalesce(e.email, ''))) > 0
                     or position(q in lower(coalesce(e.info ->> 'paymentEmail', ''))) > 0)
      and (p_access is null
           or (p_access = 'requests' and e.payment_email_requested is not null)
           or e.access = p_access)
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
        'admin', p.admin,
        'source', p.info ->> 'source',
        'paidUntil', p.info -> 'paidUntil',
        'plan', p.info -> 'plan',
        'productName', p.info -> 'productName',
        'cancelAtPeriodEnd', p.info -> 'cancelAtPeriodEnd',
        'giftUntil', p.info -> 'giftUntil',
        'giftNote', p.info -> 'giftNote',
        'paymentEmail', p.info -> 'paymentEmail',
        'paymentEmailRequested', p.info -> 'paymentEmailRequested'
      ) order by p.created_at desc, p.id) from page p
    ), '[]'::json),
    'total', (select count(*) from matching),
    'counts', (
      select json_build_object(
        'all', count(*),
        'allowed', count(*) filter (where e.access = 'allowed'),
        'blocked', count(*) filter (where e.access = 'blocked'),
        'pending', count(*) filter (where e.access = 'pending'),
        'unpaid', count(*) filter (where e.access = 'unpaid'),
        'requests', count(*) filter (where e.payment_email_requested is not null),
        'paying', count(*) filter (where e.info ->> 'source' in ('naffy', 'naffy_stale'))
      ) from everyone e
    ),
    'autoApprove', (select s.auto_approve from private.app_settings s),
    'subscription', (
      select json_build_object(
        'required', s.require_subscription,
        'graceDays', s.grace_days,
        'renewUrl', s.renew_url,
        'products', to_json(s.naffy_products)
      ) from private.app_settings s
    ),
    'sync', json_build_object(
      'alive', private.naffy_sync_alive(),
      'lastAt', (select r.at from private.naffy_sync_runs r order by r.at desc limit 1),
      'lastOk', (select r.ok from private.naffy_sync_runs r order by r.at desc limit 1),
      'lastError', (select r.error from private.naffy_sync_runs r order by r.at desc limit 1),
      'lastCompleteAt', (select r.at from private.naffy_sync_runs r where r.ok and r.complete order by r.at desc limit 1),
      'subscriptions', (select count(*) from private.naffy_subscriptions),
      'products', coalesce((
        select json_agg(json_build_object('id', x.product_id, 'name', x.product_name, 'count', x.n) order by x.n desc)
          from (
            select s.product_id, max(s.product_name) as product_name, count(*) as n
              from private.naffy_subscriptions s where s.product_id is not null group by s.product_id
          ) x
      ), '[]'::json)
    )
  ) into result;
  return result;
end $$;

-- Darowany dostęp do `p_until` (null — odbiera dar). Notatka: null zostawia, pusty tekst czyści.
create function public.admin_set_gift(p_user uuid, p_until timestamptz, p_note text default null) returns json
language plpgsql security definer set search_path = '' as $$
declare
  clean text := nullif(left(btrim(coalesce(p_note, '')), 200), '');
  row_ private.app_members;
begin
  perform private.app_require_admin();
  if not exists (select 1 from auth.users u where u.id = p_user) then
    raise exception 'not_found' using errcode = 'P0001';
  end if;
  if p_until is not null and p_until > now() + interval '5 years' then
    raise exception 'bad_value' using errcode = 'P0001';
  end if;
  insert into private.app_members as m (user_id, access, gift_until, gift_note, changed_at, changed_by)
  values (p_user, private.app_default_access(), p_until, clean, now(), (select auth.uid()))
  on conflict (user_id) do update set
    gift_until = excluded.gift_until,
    gift_note = case when p_note is null then m.gift_note else excluded.gift_note end,
    changed_at = excluded.changed_at,
    changed_by = excluded.changed_by
  returning * into row_;
  return json_build_object('giftUntil', row_.gift_until, 'giftNote', row_.gift_note);
end $$;

-- Okres przejściowy: dar do `p_until` dla każdego, kto dziś ma dostęp, nie płaci i nie ma dłuższego daru.
-- Liczone zawsze tak, jakby tryb subskrypcji był włączony.
create function public.admin_gift_current(p_until timestamptz, p_note text default null) returns integer
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  clean text := nullif(left(btrim(coalesce(p_note, '')), 200), '');
  n integer;
begin
  perform private.app_require_admin();
  if p_until is null or p_until <= now() or p_until > now() + interval '1 year' then
    raise exception 'bad_value' using errcode = 'P0001';
  end if;
  with who as (
    select u.id
      from auth.users u
      left join private.app_members m on m.user_id = u.id
      cross join private.app_settings cfg
     where not coalesce(u.is_anonymous, false)
       and coalesce(m.access, private.app_default_access()) = 'allowed'
       and not exists (select 1 from private.app_admins a where a.user_id = u.id)
       and (m.gift_until is null or m.gift_until < p_until)
       and not exists (
         select 1 from private.naffy_subscriptions s
          where s.email_norm in (private.norm_email(u.email::text), private.norm_email(m.payment_email))
            and s.product_id = any (cfg.naffy_products)
            and s.period_end + make_interval(days => cfg.grace_days) > now())
  ),
  up as (
    insert into private.app_members as m (user_id, access, gift_until, gift_note, changed_at, changed_by)
    select w.id, 'allowed', p_until, clean, now(), me from who w
    on conflict (user_id) do update set
      gift_until = excluded.gift_until,
      gift_note = coalesce(excluded.gift_note, m.gift_note),
      changed_at = excluded.changed_at,
      changed_by = excluded.changed_by
    returning 1
  )
  select count(*) into n from up;
  return n;
end $$;

-- Adres płatności użytkownika (zatwierdzenie prośby albo wpis ręczny). Null — usuwa powiązanie.
-- Zawsze czyści prośbę (zatwierdzoną albo odrzuconą).
create function public.admin_set_payment_email(p_user uuid, p_email text) returns json
language plpgsql security definer set search_path = '' as $$
declare
  clean text := private.norm_email(p_email);
  row_ private.app_members;
begin
  perform private.app_require_admin();
  if not exists (select 1 from auth.users u where u.id = p_user) then
    raise exception 'not_found' using errcode = 'P0001';
  end if;
  if clean is not null and (char_length(clean) > 320 or clean !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$') then
    raise exception 'bad_email' using errcode = 'P0001';
  end if;
  -- Jeden adres płatności — jedno konto: inaczej jedna subskrypcja otwierałaby dwa konta.
  if clean is not null and (
       exists (select 1 from auth.users u where u.id <> p_user and private.norm_email(u.email::text) = clean)
    or exists (select 1 from private.app_members o where o.user_id <> p_user and o.payment_email = clean)) then
    raise exception 'taken' using errcode = 'P0001';
  end if;
  insert into private.app_members as m (user_id, access, payment_email)
  values (p_user, private.app_default_access(), clean)
  on conflict (user_id) do update set
    payment_email = excluded.payment_email,
    payment_email_requested = null,
    payment_email_requested_at = null
  returning * into row_;
  return json_build_object('paymentEmail', row_.payment_email);
end $$;

-- Ustawienia subskrypcji. Null zostawia wartość. Włączenie trybu wymaga produktów i udanej pełnej
-- synchronizacji w ostatnich 7 dniach — inaczej każdy płacący zobaczyłby „nieopłacone”.
create function public.admin_set_subscription(
  p_required boolean default null,
  p_grace_days integer default null,
  p_renew_url text default null,
  p_products text[] default null
) returns json
language plpgsql security definer set search_path = '' as $$
declare
  cfg private.app_settings;
  url text := nullif(btrim(coalesce(p_renew_url, '')), '');
  products text[];
begin
  perform private.app_require_admin();
  select * into cfg from private.app_settings;
  if p_grace_days is not null and (p_grace_days < 0 or p_grace_days > 30) then
    raise exception 'bad_value' using errcode = 'P0001';
  end if;
  if p_renew_url is not null and url is not null and (url !~ '^https://' or char_length(url) > 500) then
    raise exception 'bad_url' using errcode = 'P0001';
  end if;
  if p_products is not null then
    select coalesce(array_agg(distinct x), '{}') into products
      from unnest(p_products) x where nullif(btrim(x), '') is not null;
  else
    products := cfg.naffy_products;
  end if;
  if coalesce(p_required, cfg.require_subscription) then
    if cardinality(products) = 0 then raise exception 'no_products' using errcode = 'P0001'; end if;
    if not private.naffy_sync_alive() then raise exception 'no_sync' using errcode = 'P0001'; end if;
  end if;
  update private.app_settings set
    require_subscription = coalesce(p_required, require_subscription),
    grace_days = coalesce(p_grace_days, grace_days),
    renew_url = case when p_renew_url is null then renew_url else url end,
    naffy_products = products,
    updated_at = now(),
    updated_by = (select auth.uid())
  where id;
  return json_build_object(
    'required', coalesce(p_required, cfg.require_subscription),
    'graceDays', coalesce(p_grace_days, cfg.grace_days),
    'renewUrl', case when p_renew_url is null then cfg.renew_url else url end,
    'products', to_json(products)
  );
end $$;

-- Ilu użytkowników straciłoby dostęp po włączeniu trybu z tymi produktami — przed potwierdzeniem.
create function public.admin_subscription_impact(p_products text[] default null) returns json
language plpgsql stable security definer set search_path = '' as $$
declare
  cfg private.app_settings;
  products text[];
  lose integer;
begin
  perform private.app_require_admin();
  select * into cfg from private.app_settings;
  products := coalesce(p_products, cfg.naffy_products);
  select count(*) into lose
    from auth.users u
    left join private.app_members m on m.user_id = u.id
   where not coalesce(u.is_anonymous, false)
     and coalesce(m.access, private.app_default_access()) = 'allowed'
     and not exists (select 1 from private.app_admins a where a.user_id = u.id)
     and not (m.gift_until is not null and m.gift_until > now())
     and not exists (
       select 1 from private.naffy_subscriptions s
        where s.email_norm in (private.norm_email(u.email::text), private.norm_email(m.payment_email))
          and s.product_id = any (products)
          and s.period_end + make_interval(days => cfg.grace_days) > now());
  return json_build_object('wouldLose', lose);
end $$;

-- ── Uprawnienia funkcji ───────────────────────────────────────────────────────────────

revoke all on function public.app_request_sync() from public, anon, authenticated;
revoke all on function public.app_request_payment_email(text) from public, anon, authenticated;
revoke all on function public.naffy_sync_pending(integer) from public, anon, authenticated;
revoke all on function public.naffy_sync_apply(json, boolean, text[], text) from public, anon, authenticated;
revoke all on function public.admin_set_gift(uuid, timestamptz, text) from public, anon, authenticated;
revoke all on function public.admin_gift_current(timestamptz, text) from public, anon, authenticated;
revoke all on function public.admin_set_payment_email(uuid, text) from public, anon, authenticated;
revoke all on function public.admin_set_subscription(boolean, integer, text, text[]) from public, anon, authenticated;
revoke all on function public.admin_subscription_impact(text[]) from public, anon, authenticated;

grant execute on function public.app_request_sync() to authenticated;
grant execute on function public.app_request_payment_email(text) to authenticated;
grant execute on function public.naffy_sync_pending(integer) to service_role;
grant execute on function public.naffy_sync_apply(json, boolean, text[], text) to service_role;
grant execute on function public.admin_set_gift(uuid, timestamptz, text) to authenticated;
grant execute on function public.admin_gift_current(timestamptz, text) to authenticated;
grant execute on function public.admin_set_payment_email(uuid, text) to authenticated;
grant execute on function public.admin_set_subscription(boolean, integer, text, text[]) to authenticated;
grant execute on function public.admin_subscription_impact(text[]) to authenticated;

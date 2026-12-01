begin;

create table if not exists public.family_invites (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  code text not null unique,
  expires_at timestamptz not null
);

create table if not exists public.family_links (
  id uuid primary key default gen_random_uuid(),
  first_user uuid not null references auth.users(id) on delete cascade,
  second_user uuid not null references auth.users(id) on delete cascade,
  check (first_user < second_user),
  unique (first_user, second_user)
);
create index if not exists family_links_second_idx on public.family_links(second_user);

create table if not exists public.family_deliveries (
  id uuid primary key,
  sender_id uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 60),
  due_at timestamptz not null,
  level smallint not null check (level between 1 and 3),
  created_at timestamptz not null default now(),
  seen_at timestamptz,
  check (sender_id <> recipient_id)
);
create index if not exists family_deliveries_pending_idx
  on public.family_deliveries(recipient_id, created_at, id) where seen_at is null;

alter table public.family_invites enable row level security;
alter table public.family_links enable row level security;
alter table public.family_deliveries enable row level security;
revoke all on public.family_invites, public.family_links, public.family_deliveries from public, anon, authenticated;

create or replace function public.family_create_invite()
returns text
language plpgsql security definer set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  new_code text := replace(gen_random_uuid()::text, '-', '');
begin
  if caller is null then raise exception 'family_login_required'; end if;
  insert into public.family_invites(owner_id, code, expires_at)
    values(caller, new_code, now() + interval '24 hours')
    on conflict(owner_id) do update set code = excluded.code, expires_at = excluded.expires_at;
  return new_code;
end;
$$;

create or replace function public.family_accept_invite(p_code text)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  owner uuid;
begin
  if caller is null then raise exception 'family_login_required'; end if;
  if length(p_code) is distinct from 32 then raise exception 'family_invalid_code'; end if;
  select owner_id into owner from public.family_invites
    where code = lower(p_code) and expires_at > now() for update;
  if owner is null then raise exception 'family_invalid_code'; end if;
  if owner = caller then raise exception 'family_own_code'; end if;
  insert into public.family_links(first_user, second_user)
    values(least(caller,owner), greatest(caller,owner)) on conflict do nothing;
  delete from public.family_invites where owner_id = owner;
end;
$$;

create or replace function public.family_list()
returns table(link_id uuid, display_name text)
language sql stable security definer set search_path = ''
as $$
  select l.id, coalesce(nullif(left(btrim(u.raw_user_meta_data->>'xiaobu_nickname'), 24), ''), '小步家人')
  from public.family_links l
  join auth.users u on u.id = case when l.first_user = auth.uid() then l.second_user else l.first_user end
  where auth.uid() in (l.first_user, l.second_user)
  order by l.id
$$;

create or replace function public.family_unlink(p_link uuid)
returns void
language sql security definer set search_path = ''
as $$
  delete from public.family_links l where l.id = p_link and auth.uid() in (l.first_user, l.second_user);
$$;

create or replace function public.family_assign(p_link uuid, p_id uuid, p_title text, p_due_at timestamptz, p_level smallint)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  recipient uuid;
  trimmed_title text := btrim(p_title);
begin
  if caller is null then raise exception 'family_login_required'; end if;
  select case when first_user = caller then second_user else first_user end
    into recipient from public.family_links
    where id = p_link and caller in (first_user, second_user) for key share;
  if recipient is null then raise exception 'family_link_unavailable'; end if;
  if exists (select 1 from public.family_deliveries where id = p_id and sender_id = caller and recipient_id = recipient) then
    return;
  end if;
  if p_id is null or trimmed_title is null or char_length(trimmed_title) not between 1 and 60
     or p_due_at is null or p_due_at <= now() or p_due_at > now() + interval '199 years'
     or p_level is null or p_level not between 1 and 3 then
    raise exception 'family_invalid_task';
  end if;
  insert into public.family_deliveries(id, sender_id, recipient_id, title, due_at, level)
    values(p_id, caller, recipient, trimmed_title, p_due_at, p_level) on conflict do nothing;
end;
$$;

create or replace function public.family_pending()
returns table(delivery_id uuid, title text, due_at timestamptz, level smallint, created_at timestamptz, sender_name text)
language sql stable security definer set search_path = ''
as $$
  select d.id, d.title, d.due_at, d.level, d.created_at,
    coalesce(nullif(left(btrim(u.raw_user_meta_data->>'xiaobu_nickname'), 24), ''), '小步家人')
  from public.family_deliveries d
  join auth.users u on u.id = d.sender_id
  where d.recipient_id = auth.uid() and d.seen_at is null
  order by d.created_at, d.id limit 50
$$;

create or replace function public.family_seen(p_ids uuid[])
returns void
language sql security definer set search_path = ''
as $$
  update public.family_deliveries set seen_at = now()
  where recipient_id = auth.uid() and seen_at is null and id = any(p_ids);
$$;

revoke execute on function public.family_create_invite(), public.family_accept_invite(text),
  public.family_list(), public.family_unlink(uuid), public.family_assign(uuid, uuid, text, timestamptz, smallint),
  public.family_pending(), public.family_seen(uuid[]) from public, anon, authenticated;
grant execute on function public.family_create_invite(), public.family_accept_invite(text),
  public.family_list(), public.family_unlink(uuid), public.family_assign(uuid, uuid, text, timestamptz, smallint),
  public.family_pending(), public.family_seen(uuid[]) to authenticated;

notify pgrst, 'reload schema';
commit;

begin;

alter table public.family_deliveries
  add column if not exists edited_at timestamptz,
  add column if not exists deleted_at timestamptz;
alter table public.family_group_events add column if not exists task_title text;
alter table public.family_group_events drop constraint if exists family_group_events_kind_check;
alter table public.family_group_events add constraint family_group_events_kind_check
  check (kind in ('added','completed','reopened','edited','deleted'));
update public.family_group_events e set task_title=d.title from public.family_deliveries d
  where d.id=e.delivery_id and e.task_title is null;

create or replace function public.family_hub_list()
returns jsonb language sql stable security definer set search_path = ''
as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'id',g.id,'name',g.name,'owner',g.owner_id=auth.uid(),
    'members',(select coalesce(jsonb_agg(public.family_hub_profile(a.member_id)),'[]') from (
      select k.member_id from public.family_group_members k where k.group_id=g.id
      order by (k.member_id=auth.uid()), k.joined_at,k.member_id limit 4
    ) a),
    'member_count',(select count(*) from public.family_group_members k where k.group_id=g.id),
    'open_count',(select count(*) from public.family_deliveries d where d.group_id=g.id and d.completed_at is null and d.deleted_at is null and (d.created_at>=m.joined_at or auth.uid() in (d.sender_id,d.recipient_id)))
  ) order by g.created_at,g.id),'[]')
  from public.family_group_members m join public.family_groups g on g.id=m.group_id where m.member_id=auth.uid()
$$;

create or replace function public.family_hub_detail(p_group uuid)
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.family_hub_member(p_group,auth.uid()) then raise exception 'family_group_unavailable'; end if;
  return jsonb_build_object(
    'members',(select coalesce(jsonb_agg(public.family_hub_profile(m.member_id)||jsonb_build_object('owner',m.member_id=g.owner_id,'self',m.member_id=auth.uid()) order by m.joined_at,m.member_id),'[]')
       from public.family_group_members m join public.family_groups g on g.id=m.group_id where m.group_id=p_group),
    'tasks',(select coalesce(jsonb_agg(jsonb_build_object(
      'id',d.id,'title',d.title,'due_at',d.due_at,'completed_at',d.completed_at,'level',d.level,'self',d.recipient_id=auth.uid(),
      'editable',d.sender_id=auth.uid() and public.family_hub_member(d.group_id,d.recipient_id),
      'sender',public.family_hub_profile(d.sender_id)->>'name','recipient',public.family_hub_profile(d.recipient_id)->>'name'
    ) order by (d.completed_at is not null),d.due_at,d.id),'[]')
    from (select item.* from public.family_deliveries item
      join public.family_group_members viewer on viewer.group_id=p_group and viewer.member_id=auth.uid()
      where item.group_id=p_group and item.deleted_at is null and (item.created_at>=viewer.joined_at or auth.uid() in (item.sender_id,item.recipient_id))
      order by (completed_at is not null),due_at,id limit 200) d)
  );
end;
$$;

create or replace function public.family_hub_history(p_group uuid,p_before bigint default null)
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.family_hub_member(p_group,auth.uid()) then raise exception 'family_group_unavailable'; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object(
    'id',e.id,'kind',e.kind,'at',e.occurred_at,'title',coalesce(e.task_title,d.title),
    'actor',public.family_hub_profile(e.actor_id)->>'name',
    'recipient',public.family_hub_profile(d.recipient_id)->>'name'
  ) order by e.id desc),'[]')
  from (select entry.* from public.family_group_events entry
    join public.family_deliveries item on item.id=entry.delivery_id
    join public.family_group_members viewer on viewer.group_id=p_group and viewer.member_id=auth.uid()
    where entry.group_id=p_group and (p_before is null or entry.id<p_before)
      and (item.created_at>=viewer.joined_at or auth.uid() in (item.sender_id,item.recipient_id))
    order by entry.id desc limit 40) e
  join public.family_deliveries d on d.id=e.delivery_id);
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
  where d.recipient_id = auth.uid() and d.seen_at is null and d.deleted_at is null
  order by d.created_at, d.id limit 50
$$;

create or replace function public.family_hub_status(p_ids uuid[])
returns table(delivery_id uuid, completed_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select d.id,d.completed_at from public.family_deliveries d
  where d.recipient_id=auth.uid() and d.group_id is not null and d.deleted_at is null and cardinality(p_ids) between 1 and 100
    and d.id=any(p_ids) and public.family_hub_member(d.group_id,auth.uid())
$$;

create or replace function public.family_hub_set_done(p_delivery uuid,p_done boolean)
returns void language plpgsql security definer set search_path = ''
as $$
declare caller uuid:=auth.uid(); entry uuid;
begin
  if p_done is null or caller is null then raise exception 'family_login_required'; end if;
  update public.family_deliveries
    set completed_at=case when p_done then now() else null end
    where id=p_delivery and recipient_id=caller and group_id is not null and deleted_at is null
      and public.family_hub_member(group_id,caller)
      and (completed_at is not null) is distinct from p_done returning group_id into entry;
  if entry is null then
    if exists(select 1 from public.family_deliveries where id=p_delivery and recipient_id=caller and group_id is not null and deleted_at is null and public.family_hub_member(group_id,caller)) then return; end if;
    raise exception 'family_group_unavailable';
  end if;
  insert into public.family_group_events(group_id,delivery_id,actor_id,kind,task_title)
    select entry,p_delivery,caller,case when p_done then 'completed' else 'reopened' end,title from public.family_deliveries where id=p_delivery;
end;
$$;

create or replace function public.family_hub_log_delivery()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if new.group_id is not null then
    insert into public.family_group_events(group_id,delivery_id,actor_id,kind,occurred_at,task_title)
      values(new.group_id,new.id,new.sender_id,'added',new.created_at,new.title) on conflict do nothing;
  end if;
  return new;
end;
$$;

create or replace function public.family_hub_edit(p_delivery uuid,p_title text,p_due_at timestamptz,p_level smallint)
returns void language plpgsql security definer set search_path = ''
as $$
declare before public.family_deliveries%rowtype;
begin
  select * into before from public.family_deliveries d
    where d.id=p_delivery and d.sender_id=auth.uid() and d.deleted_at is null
      and public.family_hub_member(d.group_id,d.sender_id) and public.family_hub_member(d.group_id,d.recipient_id)
    for update;
  if not found then raise exception 'family_sender_required'; end if;
  if p_title is null or char_length(btrim(p_title)) not between 1 and 60 or p_due_at is null
    or (p_due_at<>before.due_at and (p_due_at<=now() or p_due_at>now()+interval '199 years'))
    or p_level is null or p_level not between 1 and 3 then raise exception 'family_invalid_task'; end if;
  if (before.title,before.due_at,before.level)=(btrim(p_title),p_due_at,p_level) then return; end if;
  update public.family_deliveries set title=btrim(p_title),due_at=p_due_at,level=p_level,edited_at=clock_timestamp()
    where id=p_delivery;
  insert into public.family_group_events(group_id,delivery_id,actor_id,kind,task_title)
    values(before.group_id,before.id,before.sender_id,'edited',btrim(p_title));
end;
$$;

create or replace function public.family_hub_delete(p_delivery uuid)
returns void language plpgsql security definer set search_path = ''
as $$
declare removed public.family_deliveries%rowtype;
begin
  update public.family_deliveries d set deleted_at=clock_timestamp()
    where d.id=p_delivery and d.sender_id=auth.uid() and d.deleted_at is null
      and public.family_hub_member(d.group_id,d.sender_id) and public.family_hub_member(d.group_id,d.recipient_id)
    returning d.* into removed;
  if not found then
    if exists(select 1 from public.family_deliveries d where d.id=p_delivery and d.sender_id=auth.uid() and d.deleted_at is not null) then return; end if;
    raise exception 'family_sender_required';
  end if;
  insert into public.family_group_events(group_id,delivery_id,actor_id,kind,task_title)
    values(removed.group_id,removed.id,removed.sender_id,'deleted',removed.title);
end;
$$;

create or replace function public.family_hub_sync(p_ids uuid[])
returns table(delivery_id uuid,title text,due_at timestamptz,level smallint,completed_at timestamptz,edited_at timestamptz,deleted_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select d.id,d.title,d.due_at,d.level,d.completed_at,d.edited_at,d.deleted_at from public.family_deliveries d
  where d.recipient_id=auth.uid() and d.group_id is not null and cardinality(p_ids) between 1 and 100
    and d.id=any(p_ids)
$$;

revoke execute on function public.family_hub_edit(uuid,text,timestamptz,smallint),public.family_hub_delete(uuid),public.family_hub_sync(uuid[])
from public,anon,authenticated;
grant execute on function public.family_hub_edit(uuid,text,timestamptz,smallint),public.family_hub_delete(uuid),public.family_hub_sync(uuid[])
to authenticated;

notify pgrst,'reload schema';
commit;

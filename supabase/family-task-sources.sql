begin;

create or replace function public.family_delivery_sources(p_ids uuid[])
returns table(delivery_id uuid, sender_name text)
language sql stable security definer set search_path = ''
as $$
  select d.id, coalesce(nullif(left(btrim(u.raw_user_meta_data->>'xiaobu_nickname'), 24), ''), '小步家人')
  from public.family_deliveries d
  join auth.users u on u.id = d.sender_id
  where d.recipient_id = auth.uid() and cardinality(p_ids) between 1 and 100
    and d.id = any(p_ids)
$$;

revoke execute on function public.family_delivery_sources(uuid[]) from public, anon, authenticated;
grant execute on function public.family_delivery_sources(uuid[]) to authenticated;
notify pgrst, 'reload schema';

commit;

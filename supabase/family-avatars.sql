begin;

create or replace function public.family_list_with_avatars()
returns table(link_id uuid, display_name text, avatar text)
language sql stable security definer set search_path = ''
as $$
  select member.link_id, member.display_name,
    case when char_length(profile.avatar) <= 3072
      and profile.avatar ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+={0,2}$'
      then profile.avatar end
  from public.family_list() member
  join public.family_links l on l.id = member.link_id
  join auth.users u on u.id = case when l.first_user = auth.uid() then l.second_user else l.first_user end
  cross join lateral (select u.raw_user_meta_data->>'xiaobu_avatar' as avatar) profile
  order by member.link_id
$$;

revoke execute on function public.family_list_with_avatars() from public, anon, authenticated;
grant execute on function public.family_list_with_avatars() to authenticated;
notify pgrst, 'reload schema';

commit;

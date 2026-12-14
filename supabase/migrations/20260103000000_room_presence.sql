-- Only RPCs can access these rows. The public response exposes totals, not identities.
create table public.room_presence (
  user_id uuid primary key references auth.users (id) on delete cascade,
  room_id text not null check (room_id ~ '^[ACD][0-9]{1,3}(-[0-9]|-regie)?$' or room_id = 'DCurium'),
  paris_day date not null
);

alter table public.room_presence enable row level security;
revoke all on public.room_presence from public, anon, authenticated;

create function public.room_presence_snapshot()
returns jsonb
language sql stable security definer set search_path = ''
as $$
  with active as (
    select user_id, room_id from public.room_presence
    where paris_day = (pg_catalog.statement_timestamp() at time zone 'Europe/Paris')::date
  ), totals as (
    select room_id, count(*) as total from active group by room_id
  )
  select jsonb_build_object(
    'counts', coalesce((select jsonb_object_agg(room_id, total) from totals), '{}'::jsonb),
    'mine', (select room_id from active where user_id = auth.uid())
  );
$$;

create function public.set_room_presence(target_room text)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  today date := (pg_catalog.statement_timestamp() at time zone 'Europe/Paris')::date;
begin
  if caller is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if target_room is null then
    delete from public.room_presence where user_id = caller;
  else
    -- Expired rows never appear in counts, even when there have been no writes since midnight.
    delete from public.room_presence where paris_day < today;
    insert into public.room_presence (user_id, room_id, paris_day) values (caller, target_room, today)
    on conflict (user_id) do update set room_id = excluded.room_id, paris_day = excluded.paris_day;
  end if;
end;
$$;

revoke all on function public.room_presence_snapshot() from public, anon, authenticated;
revoke all on function public.set_room_presence(text) from public, anon, authenticated;
grant execute on function public.room_presence_snapshot() to anon, authenticated;
grant execute on function public.set_room_presence(text) to authenticated;

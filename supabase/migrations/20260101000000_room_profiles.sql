create table public.room_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  work_mode text not null default 'any' check (work_mode in ('any', 'solo', 'group')),
  needs_workstation boolean not null default false
);

alter table public.room_profiles enable row level security;
revoke all on public.room_profiles from public, anon, authenticated;
grant select, insert, update, delete on public.room_profiles to authenticated;

create policy "Account manages only its own preferences"
  on public.room_profiles for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

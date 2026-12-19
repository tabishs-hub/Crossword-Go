alter table public.profiles
  add column if not exists bio text not null default ''
  check (char_length(bio) <= 160);

create table if not exists public.player_game_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  save_data jsonb not null default '{}'::jsonb
    check (jsonb_typeof(save_data) = 'object'),
  updated_at timestamptz not null default now()
);

alter table public.player_game_saves enable row level security;

drop policy if exists "Players can read their own game save" on public.player_game_saves;
create policy "Players can read their own game save"
  on public.player_game_saves for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Players can insert their own game save" on public.player_game_saves;
create policy "Players can insert their own game save"
  on public.player_game_saves for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Players can update their own game save" on public.player_game_saves;
create policy "Players can update their own game save"
  on public.player_game_saves for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update on public.player_game_saves to authenticated;

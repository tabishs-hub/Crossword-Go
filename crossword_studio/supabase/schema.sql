-- Crossword Go! Phase C schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique check (char_length(username) between 3 and 18),
  display_name text not null default 'Puzzle Explorer',
  avatar text default '🧩',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  xp bigint not null default 0 check (xp >= 0),
  coins bigint not null default 0 check (coins >= 0),
  rank_points bigint not null default 0 check (rank_points >= 0),
  streak integer not null default 0 check (streak >= 0),
  current_season text not null default to_char(now(),'YYYY-MM'),
  updated_at timestamptz not null default now()
);
create table if not exists public.puzzles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null default 'general',
  difficulty text not null default 'medium' check (difficulty in ('easy','medium','hard','expert')),
  grid jsonb not null,
  answer_hash text not null,
  published boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);
create table if not exists public.puzzle_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  puzzle_id uuid not null references public.puzzles(id),
  elapsed_seconds integer not null check (elapsed_seconds between 1 and 86400),
  hints_used integer not null default 0 check (hints_used between 0 and 100),
  score integer not null default 0,
  verified boolean not null default false,
  created_at timestamptz not null default now(),
  unique(user_id,puzzle_id,created_at)
);
create table if not exists public.daily_puzzles (
  puzzle_date date primary key,
  puzzle_id uuid not null references public.puzzles(id),
  created_at timestamptz not null default now()
);
create table if not exists public.daily_scores (
  user_id uuid not null references auth.users(id) on delete cascade,
  puzzle_date date not null,
  score integer not null default 0,
  elapsed_seconds integer not null,
  created_at timestamptz not null default now(),
  primary key(user_id,puzzle_date)
);
create table if not exists public.quests (
  id uuid primary key default gen_random_uuid(),
  quest_date date not null,
  code text not null,
  title text not null,
  target integer not null check(target > 0),
  reward_coins integer not null default 0,
  reward_xp integer not null default 0,
  unique(quest_date,code)
);
create table if not exists public.inventory (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_code text not null,
  quantity integer not null default 0 check(quantity >= 0),
  acquired_at timestamptz not null default now(),
  primary key(user_id,item_code)
);
create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null,
  provider_reference text unique not null,
  product_code text not null,
  status text not null default 'pending' check(status in ('pending','verified','refunded','failed')),
  created_at timestamptz not null default now()
);
create table if not exists public.friends (
  user_id uuid not null references auth.users(id) on delete cascade,
  friend_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check(status in ('pending','accepted','blocked')),
  created_at timestamptz not null default now(),
  primary key(user_id,friend_id),
  check(user_id <> friend_id)
);
create table if not exists public.events (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  event_name text not null,
  properties jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create table if not exists public.leaderboard_views (
  id bigint generated always as identity primary key,
  viewer_id uuid references auth.users(id) on delete set null,
  board_type text not null check(board_type in ('daily','weekly','all_time','friends')),
  viewed_at timestamptz not null default now()
);
create table if not exists public.currency_transactions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  currency text not null check(currency in ('coins','xp','rank_points')),
  amount bigint not null,
  reason text not null,
  idempotency_key text not null,
  created_at timestamptz not null default now(),
  unique(user_id,idempotency_key)
);

alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.puzzles enable row level security;
alter table public.puzzle_attempts enable row level security;
alter table public.daily_puzzles enable row level security;
alter table public.daily_scores enable row level security;
alter table public.quests enable row level security;
alter table public.inventory enable row level security;
alter table public.purchases enable row level security;
alter table public.friends enable row level security;
alter table public.events enable row level security;
alter table public.leaderboard_views enable row level security;
alter table public.currency_transactions enable row level security;

create policy "profiles public read" on public.profiles for select using (true);
create policy "profile owner insert" on public.profiles for insert with check (auth.uid() = id);
create policy "profile owner update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "progress owner read" on public.progress for select using (auth.uid() = user_id);
create policy "puzzles published read" on public.puzzles for select using (published = true);
create policy "attempt owner read" on public.puzzle_attempts for select using (auth.uid() = user_id);
create policy "daily puzzle read" on public.daily_puzzles for select using (true);
create policy "daily scores read" on public.daily_scores for select using (true);
create policy "daily score owner read" on public.daily_scores for select using (auth.uid() = user_id);
create policy "quests read" on public.quests for select using (true);
create policy "inventory owner read" on public.inventory for select using (auth.uid() = user_id);
create policy "purchases owner read" on public.purchases for select using (auth.uid() = user_id);
create policy "friends participant read" on public.friends for select using (auth.uid() = user_id or auth.uid() = friend_id);
create policy "events owner insert" on public.events for insert with check (auth.uid() = user_id);
create policy "events owner read" on public.events for select using (auth.uid() = user_id);
create policy "leaderboard view insert" on public.leaderboard_views for insert with check (viewer_id is null or auth.uid() = viewer_id);
create policy "transactions owner read" on public.currency_transactions for select using (auth.uid() = user_id);

-- Intentionally no client INSERT/UPDATE policies for progress, attempts, inventory, purchases,
-- currency transactions or leaderboard scores. Awarding must happen in trusted Edge Functions.
create or replace view public.global_leaderboard as
 select p.id, p.username, p.display_name, pr.rank_points, pr.xp,
 dense_rank() over(order by pr.rank_points desc, pr.xp desc) as position
 from public.profiles p join public.progress pr on pr.user_id=p.id;


-- Create a private profile/progress row automatically on signup; no client INSERT policy needed.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, display_name) values (new.id, coalesce(new.raw_user_meta_data->>'name','Puzzle Explorer'))
    on conflict (id) do nothing;
  insert into public.progress(user_id) values (new.id) on conflict (user_id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();


-- Phase 12: account-owned player profile metadata and AI crossword history.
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
create policy "Players can read their own game save" on public.player_game_saves for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Players can insert their own game save" on public.player_game_saves;
create policy "Players can insert their own game save" on public.player_game_saves for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Players can update their own game save" on public.player_game_saves;
create policy "Players can update their own game save" on public.player_game_saves for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
grant select, insert, update on public.player_game_saves to authenticated;

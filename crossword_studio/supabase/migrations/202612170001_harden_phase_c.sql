-- Crossword Go! Phase C hardening migration. Apply after supabase/schema.sql.
create extension if not exists pgcrypto;

alter table public.puzzle_attempts add column if not exists idempotency_key text;
create unique index if not exists puzzle_attempts_user_idempotency_uq
  on public.puzzle_attempts(user_id,idempotency_key) where idempotency_key is not null;
create index if not exists puzzle_attempts_user_created_idx on public.puzzle_attempts(user_id,created_at desc);
create index if not exists currency_transactions_user_created_idx on public.currency_transactions(user_id,created_at desc);
create index if not exists daily_scores_date_score_idx on public.daily_scores(puzzle_date,score desc,elapsed_seconds asc);

-- Remove unsafe/overbroad policies from the initial starter and recreate least-privilege policies.
drop policy if exists "profiles public read" on public.profiles;
drop policy if exists "profile owner insert" on public.profiles;
drop policy if exists "profile owner update" on public.profiles;
create policy profiles_public_minimal_read on public.profiles for select to anon, authenticated using (true);
create policy profiles_owner_insert on public.profiles for insert to authenticated with check ((select auth.uid()) = id);
create policy profiles_owner_update on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists "daily scores read" on public.daily_scores;
drop policy if exists "daily score owner read" on public.daily_scores;
create policy daily_scores_public_read on public.daily_scores for select to anon, authenticated using (true);

drop policy if exists "leaderboard view insert" on public.leaderboard_views;
create policy leaderboard_views_owner_insert on public.leaderboard_views for insert to authenticated with check ((select auth.uid()) = viewer_id);

-- Never expose raw event properties or financial details to other users.
drop policy if exists "events owner insert" on public.events;
drop policy if exists "events owner read" on public.events;
create policy events_owner_insert on public.events for insert to authenticated with check ((select auth.uid()) = user_id);
create policy events_owner_read on public.events for select to authenticated using ((select auth.uid()) = user_id);

-- View must respect underlying RLS. Recreate explicitly as security_invoker.
drop view if exists public.global_leaderboard;
create view public.global_leaderboard with (security_invoker = true) as
 select p.id, p.username, p.display_name, pr.rank_points, pr.xp,
 dense_rank() over(order by pr.rank_points desc, pr.xp desc) as position
 from public.profiles p join public.progress pr on pr.user_id=p.id;
grant select on public.global_leaderboard to anon, authenticated;

-- Safe public leaderboard projection: exposes only public identity and aggregate scores.
create or replace function public.get_global_leaderboard(p_limit integer default 50)
returns table(position bigint, user_id uuid, username text, display_name text, rank_points bigint, xp bigint)
language sql
stable
security definer
set search_path = ''
as $$
  select dense_rank() over(order by pr.rank_points desc, pr.xp desc),
         p.id, p.username, p.display_name, pr.rank_points, pr.xp
  from public.profiles p
  join public.progress pr on pr.user_id = p.id
  order by pr.rank_points desc, pr.xp desc
  limit least(greatest(coalesce(p_limit,50),1),100);
$$;
revoke all on function public.get_global_leaderboard(integer) from public;
grant execute on function public.get_global_leaderboard(integer) to anon, authenticated;

-- Atomic reward transaction: row lock, idempotency, attempt insert, balance update and ledger insert.
create or replace function public.award_verified_puzzle(
  p_user_id uuid,
  p_puzzle_id uuid,
  p_elapsed_seconds integer,
  p_hints_used integer,
  p_score integer,
  p_idempotency_key text
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_progress public.progress%rowtype;
  v_existing public.puzzle_attempts%rowtype;
  v_xp integer := 50;
  v_coins integer := 75;
  v_rank integer := 10;
begin
  if p_user_id is null or p_puzzle_id is null
     or p_elapsed_seconds not between 1 and 86400
     or p_hints_used not between 0 and 100
     or p_score not between 0 and 100000
     or p_idempotency_key !~ '^[A-Za-z0-9_-]{12,100}$' then
    raise exception 'invalid_reward_request' using errcode = '22023';
  end if;

  select * into v_existing from public.puzzle_attempts
   where user_id = p_user_id and idempotency_key = p_idempotency_key;
  if found then
    return jsonb_build_object('ok',true,'duplicate',true,'attempt_id',v_existing.id);
  end if;

  select * into v_progress from public.progress where user_id = p_user_id for update;
  if not found then
    insert into public.progress(user_id) values (p_user_id) returning * into v_progress;
  end if;

  insert into public.puzzle_attempts(user_id,puzzle_id,elapsed_seconds,hints_used,score,verified,idempotency_key)
  values (p_user_id,p_puzzle_id,p_elapsed_seconds,p_hints_used,p_score,true,p_idempotency_key)
  returning * into v_existing;

  update public.progress set xp = xp + v_xp, coins = coins + v_coins,
    rank_points = rank_points + v_rank, updated_at = now()
   where user_id = p_user_id returning * into v_progress;

  insert into public.currency_transactions(user_id,currency,amount,reason,idempotency_key)
  values (p_user_id,'xp',v_xp,'verified_puzzle',p_idempotency_key || '_xp'),
         (p_user_id,'coins',v_coins,'verified_puzzle',p_idempotency_key || '_coins'),
         (p_user_id,'rank_points',v_rank,'verified_puzzle',p_idempotency_key || '_rp');

  return jsonb_build_object('ok',true,'duplicate',false,'attempt_id',v_existing.id,
    'score',p_score,'rewards',jsonb_build_object('xp',v_xp,'coins',v_coins,'rank_points',v_rank),
    'progress',jsonb_build_object('xp',v_progress.xp,'coins',v_progress.coins,'rank_points',v_progress.rank_points));
exception when unique_violation then
  -- A concurrent duplicate is safe: the first transaction owns the idempotency key.
  return jsonb_build_object('ok',true,'duplicate',true);
end;
$$;
revoke all on function public.award_verified_puzzle(uuid,uuid,integer,integer,integer,text) from public, anon, authenticated;
grant execute on function public.award_verified_puzzle(uuid,uuid,integer,integer,integer,text) to service_role;

-- Explicit table grants: RLS still determines which rows a user can see.
grant select on public.profiles, public.puzzles, public.daily_puzzles, public.daily_scores, public.quests, public.global_leaderboard to anon, authenticated;
grant insert, update on public.profiles to authenticated;
grant select on public.progress, public.puzzle_attempts, public.inventory, public.purchases, public.friends, public.events, public.currency_transactions to authenticated;
grant insert on public.events, public.leaderboard_views to authenticated;
revoke all on public.progress, public.puzzle_attempts, public.inventory, public.purchases, public.currency_transactions from anon, authenticated;

-- Trigger function is intentionally non-exposed and only provisions rows for a newly-created auth user.
revoke all on function public.handle_new_user() from public, anon, authenticated;

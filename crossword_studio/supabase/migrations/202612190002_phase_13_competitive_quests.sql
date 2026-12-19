-- Phase 13: secure daily quest claims and stable public leaderboard contract.
create table if not exists public.daily_quest_claims (
  user_id uuid not null references auth.users(id) on delete cascade,
  quest_date date not null,
  quest_code text not null check (quest_code in ('solve_one','solve_two','no_hints')),
  claimed_at timestamptz not null default now(),
  primary key (user_id, quest_date, quest_code)
);
alter table public.daily_quest_claims enable row level security;
revoke all on public.daily_quest_claims from anon, authenticated;
grant select, insert on public.daily_quest_claims to service_role;

create or replace function public.get_public_leaderboard(p_limit integer default 50)
returns table(rank_position bigint, user_id uuid, username text, display_name text, rank_points bigint, xp bigint)
language sql stable security definer set search_path = ''
as $$
  select dense_rank() over(order by pr.rank_points desc, pr.xp desc),
         p.id, p.username, p.display_name, pr.rank_points, pr.xp
  from public.profiles p join public.progress pr on pr.user_id = p.id
  order by pr.rank_points desc, pr.xp desc
  limit least(greatest(coalesce(p_limit,50),1),100);
$$;
revoke all on function public.get_public_leaderboard(integer) from public;
grant execute on function public.get_public_leaderboard(integer) to anon, authenticated;

create or replace function public.claim_daily_quest_reward(
  p_user_id uuid, p_quest_date date, p_quest_code text
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_coins integer;
  v_xp integer;
  v_rp integer;
  v_key text;
begin
  if p_user_id is null or p_quest_date <> (now() at time zone 'utc')::date then
    raise exception 'invalid_quest_claim' using errcode = '22023';
  end if;
  case p_quest_code
    when 'solve_one' then v_coins := 50; v_xp := 25; v_rp := 5;
    when 'solve_two' then v_coins := 100; v_xp := 50; v_rp := 10;
    when 'no_hints' then v_coins := 75; v_xp := 35; v_rp := 8;
    else raise exception 'unknown_quest' using errcode = '22023';
  end case;
  v_key := 'daily_' || p_quest_date::text || '_' || p_quest_code;
  insert into public.daily_quest_claims(user_id,quest_date,quest_code)
  values (p_user_id,p_quest_date,p_quest_code)
  on conflict do nothing;
  if not found then
    return jsonb_build_object('ok',true,'duplicate',true);
  end if;
  insert into public.progress(user_id) values (p_user_id) on conflict (user_id) do nothing;
  update public.progress set coins=coins+v_coins, xp=xp+v_xp,
    rank_points=rank_points+v_rp, updated_at=now()
  where user_id=p_user_id;
  insert into public.currency_transactions(user_id,currency,amount,reason,idempotency_key)
  values (p_user_id,'coins',v_coins,'daily_quest_'||p_quest_code,v_key||'_coins'),
         (p_user_id,'xp',v_xp,'daily_quest_'||p_quest_code,v_key||'_xp'),
         (p_user_id,'rank_points',v_rp,'daily_quest_'||p_quest_code,v_key||'_rp');
  return jsonb_build_object('ok',true,'duplicate',false,
    'rewards',jsonb_build_object('coins',v_coins,'xp',v_xp,'rank_points',v_rp));
end;
$$;
revoke all on function public.claim_daily_quest_reward(uuid,date,text) from public, anon, authenticated;
grant execute on function public.claim_daily_quest_reward(uuid,date,text) to service_role;

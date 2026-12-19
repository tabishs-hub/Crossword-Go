-- Phase 16: increase companion chat allowance for longer play sessions.
-- Keeps per-user daily accounting but raises the cap from 20 to 120 requests.
create or replace function public.consume_companion_chat_quota(p_user_id uuid)
returns integer
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_count integer;
begin
  if p_user_id is null then
    raise exception 'invalid_user';
  end if;

  insert into public.companion_chat_usage(user_id, usage_date, request_count, updated_at)
  values (p_user_id, (now() at time zone 'utc')::date, 1, now())
  on conflict(user_id, usage_date)
  do update set
    request_count = public.companion_chat_usage.request_count + 1,
    updated_at = now()
  where public.companion_chat_usage.request_count < 120
  returning request_count into v_count;

  return v_count;
end;
$function$;

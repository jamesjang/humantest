create table public.ht_players (
 user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
 nickname text not null check(nickname ~ '^[A-Za-z0-9_]{3,20}$')
);
create unique index ht_name on public.ht_players(lower(nickname));
alter table public.ht_players enable row level security;
revoke all on public.ht_players from public,anon,authenticated;
grant select,insert,delete on public.ht_players to authenticated;
create policy own_membership on public.ht_players for all to authenticated
 using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);

create schema ht_private;
revoke all on schema ht_private from public;
grant usage on schema ht_private to anon,authenticated;
-- Only opted-in nicknames, ranks and best scores cross the private schema boundary.
create function ht_private.ranks(board text) returns jsonb
language sql stable security definer set search_path='' as $$
with parts as (
 select p.nickname,p.user_id,string_to_array(s.snapshot,'.') a
 from public.ht_players p cross join lateral (
  select snapshot from public.humantest_scores where user_id=p.user_id
  and snapshot not like 'v1.sensitivity.%' order by played_at desc,attempt_id limit 500
 ) s
), parsed as (
 select nickname,user_id,a[2] game,a[3]::int points,nullif(a[4],'n')::int v,a[5] extra from parts
 where a[2]=board or board='overall'
), valid as (
 select *,case when game='reaction' then -v else 0 end tie
 from parsed where points=case
 when game='color' and v between 0 and 15 and extra='-' then round(v*100.0/15)
 when game='memory' and v between 0 and 10 and extra='-' then v*10
 when game='reaction' and v between 1 and 999999 and extra='-' then greatest(0,least(100,round(100-(v-150)/5.0)))
 when game='time' and v between 0 and 100 and extra='-' then v
 when game='peripheral' and v between 0 and 42 and extra ~ '^[0-9]{1,2}$' then
  case when extra::int+v<=42 then greatest(0,round((v-extra::int)*100.0/42)) end
 when game='hearing' and extra in ('both','left','right') then
  case when v is null then 0 else round(array_position(array[1000,4000,6000,8000,10000,12000,13000,14000,15000,16000,17000,18000,19000,20000],v)*100.0/14) end
 end
), best as (
 select distinct on (user_id,game) * from valid order by user_id,game,points desc,tie desc
), scores as (
 select user_id,nickname,round(avg(points)) score,max(case when board='reaction' then tie else 0 end) tie
 from best group by user_id,nickname having count(*)=case when board='overall' then 6 else 1 end
), ranked as (
 select nickname,score,rank() over(order by score desc,tie desc) place,
 row_number() over(order by score desc,tie desc,nickname) pos,
 case when board='reaction' then -tie end ms,coalesce(user_id=auth.uid(),false) mine from scores
)
select jsonb_build_object('total',count(*),'entries',coalesce(jsonb_agg(to_jsonb(r)-'pos' order by pos) filter(where pos<=50 or mine),'[]'::jsonb)) from ranked r
$$;
revoke all on function ht_private.ranks(text) from public;
grant execute on function ht_private.ranks(text) to anon,authenticated;
create function public.ht_leaderboard(board text) returns jsonb
language sql stable security invoker set search_path='' as $$select ht_private.ranks(board)$$;
revoke all on function public.ht_leaderboard(text) from public;
grant execute on function public.ht_leaderboard(text) to anon,authenticated;

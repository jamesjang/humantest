begin;
create table public.humantest_scores (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 attempt_id uuid not null,
 played_at timestamptz not null check (isfinite(played_at)),
 snapshot text not null check (length(snapshot) <= 100 and snapshot ~ '^v1[.](color|hearing|sensitivity|reaction|memory|time|peripheral)[.][0-9]{1,3}[.](n|-?[0-9]{1,6})[.](-|both|left|right|[0-9]{1,2})$'),
 primary key(user_id,attempt_id)
);
create index humantest_recent on public.humantest_scores(user_id,played_at desc);
alter table public.humantest_scores enable row level security;
revoke all on public.humantest_scores from public,anon,authenticated;
grant select, insert, delete on public.humantest_scores to authenticated;
create policy read_own on public.humantest_scores for select to authenticated using ((select auth.uid()) = user_id);
create policy add_own on public.humantest_scores for insert to authenticated with check ((select auth.uid()) = user_id);
create policy delete_own on public.humantest_scores for delete to authenticated using ((select auth.uid()) = user_id);
commit;

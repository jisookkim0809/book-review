-- 이미 schema.sql(로그인 없는 버전)을 실행한 경우에 한 번만 실행한다.
drop policy if exists "public crud" on public.reviews;
drop policy if exists "public read" on public.reviews;
drop policy if exists "login crud" on public.reviews;

create policy "public read" on public.reviews
  for select to anon using (true);
create policy "login crud" on public.reviews
  for all to authenticated using (true) with check (true);

revoke insert, update, delete on public.reviews from anon;
grant select on public.reviews to anon;
grant select, insert, update, delete on public.reviews to authenticated;

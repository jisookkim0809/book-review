create table public.reviews (
  id bigint generated always as identity primary key,
  title text not null,
  author text not null,
  rating int not null check (rating between 1 and 5),
  content text not null,
  created_at timestamptz not null default now()
);

-- 누구나 읽을 수 있고, 로그인한 사용자만 쓰고 고치고 지울 수 있다.
alter table public.reviews enable row level security;
create policy "public read" on public.reviews
  for select to anon using (true);
create policy "login crud" on public.reviews
  for all to authenticated using (true) with check (true);

-- 새 Supabase 프로젝트는 이 GRANT가 없으면 "permission denied"가 난다.
grant select on public.reviews to anon;
grant select, insert, update, delete on public.reviews to authenticated;

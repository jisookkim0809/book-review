create table public.reviews (
  id bigint generated always as identity primary key,
  title text not null,
  author text not null,
  rating int not null check (rating between 1 and 5),
  content text not null,
  created_at timestamptz not null default now()
);

-- 로그인 없는 학습용: 누구나 읽고 쓸 수 있다. 개인정보는 넣지 말 것.
alter table public.reviews enable row level security;
create policy "public crud" on public.reviews
  for all to anon using (true) with check (true);

-- 새 Supabase 프로젝트는 이 GRANT가 없으면 "permission denied"가 난다.
grant select, insert, update, delete on public.reviews to anon;

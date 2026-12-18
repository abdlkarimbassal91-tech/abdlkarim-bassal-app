-- Abdlkarim Bassal app: Supabase setup
-- Run this whole script in Supabase -> SQL Editor -> New query.
-- Admin email configured for this project: abdlkarim.bassal.91@gmail.com
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 120),
  description text not null default '' check (char_length(description) <= 1000),
  url text not null default '',
  content_type text not null default 'video' check (content_type in ('video','reminder','post')),
  created_at timestamptz not null default now()
);

alter table public.posts enable row level security;

drop policy if exists "Posts are public to read" on public.posts;
create policy "Posts are public to read"
on public.posts for select
to anon, authenticated
using (true);

drop policy if exists "Only the site owner can insert posts" on public.posts;
create policy "Only the site owner can insert posts"
on public.posts for insert
to authenticated
with check ((auth.jwt() ->> 'email') = 'abdlkarim.bassal.91@gmail.com');

drop policy if exists "Only the site owner can update posts" on public.posts;
create policy "Only the site owner can update posts"
on public.posts for update
to authenticated
using ((auth.jwt() ->> 'email') = 'abdlkarim.bassal.91@gmail.com')
with check ((auth.jwt() ->> 'email') = 'abdlkarim.bassal.91@gmail.com');

drop policy if exists "Only the site owner can delete posts" on public.posts;
create policy "Only the site owner can delete posts"
on public.posts for delete
to authenticated
using ((auth.jwt() ->> 'email') = 'abdlkarim.bassal.91@gmail.com');

-- Create your admin user in Supabase Dashboard -> Authentication -> Users -> Add user.
-- Use the SAME email you placed in the three policies above.
-- Never put the Supabase service_role key in this website.

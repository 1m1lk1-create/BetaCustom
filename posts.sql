-- Посты (выполнить один раз в Supabase → SQL Editor → Run)
create table if not exists public.posts (
  id        uuid primary key default gen_random_uuid(),
  author_id uuid references auth.users(id) on delete set null default auth.uid(),
  author    text not null default '',
  body      text not null default '',
  images    jsonb not null default '[]'::jsonb,
  created   timestamptz not null default now()
);

alter table public.posts enable row level security;

drop policy if exists posts_read   on public.posts;
drop policy if exists posts_insert on public.posts;
drop policy if exists posts_delete on public.posts;

-- читать могут все (и гости)
create policy posts_read on public.posts for select using (true);
-- писать — любой вошедший пользователь (не забаненный), только от своего имени
create policy posts_insert on public.posts for insert to authenticated
  with check (author_id = auth.uid()
              and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.banned));
-- удалять — автор свой пост, админы и главный админ — любой
create policy posts_delete on public.posts for delete to authenticated
  using (author_id = auth.uid() or public.is_admin());

grant select on public.posts to anon, authenticated;
grant insert, delete on public.posts to authenticated;

-- живое обновление ленты
do $$
begin
  begin alter publication supabase_realtime add table public.posts; exception when others then null; end;
end $$;

-- Enable cryptographic helpers for UUID generation
create extension if not exists "pgcrypto";

-- Blog posts table
create table if not exists public.blog_posts (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    title text not null,
    summary text not null,
    tags text[] not null default '{}',
    cover text,
    content jsonb not null,
    published_at date not null,
    reading_time_minutes integer not null,
    created_at timestamptz not null default timezone('utc', now()),
    updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists blog_posts_slug_idx on public.blog_posts (slug);
create index if not exists blog_posts_published_at_idx on public.blog_posts (published_at desc);
create index if not exists blog_posts_tags_idx on public.blog_posts using gin (tags);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
    new.updated_at = timezone('utc', now());
    return new;
end;
$$;

drop trigger if exists blog_posts_set_updated_at on public.blog_posts;
create trigger blog_posts_set_updated_at
before update on public.blog_posts
for each row
execute function public.set_updated_at();

alter table public.blog_posts enable row level security;

drop policy if exists "Allow read access to blog posts" on public.blog_posts;
create policy "Allow read access to blog posts"
on public.blog_posts
for select
using (true);

drop policy if exists "Service role manage blog posts" on public.blog_posts;
create policy "Service role manage blog posts"
on public.blog_posts
for all
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');

-- Storage policies
-- (Create the 'blog-images' bucket in the Storage dashboard first.)

-- Storage policies
-- (Create the 'blog-images' bucket in the Storage dashboard first.)

drop policy if exists ""Public read for blog images"" on storage.objects;
create policy ""Public read for blog images""
on storage.objects
for select
using (bucket_id = 'blog-images');

drop policy if exists ""Service role manage blog images"" on storage.objects;
create policy ""Service role manage blog images""
on storage.objects
for all
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');

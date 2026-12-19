create table posts (
  id bigint generated always as identity primary key,
  author_id uuid not null default auth.uid() references auth.users on delete cascade,
  author_name text not null,
  is_anonymous boolean not null default false,
  body text not null check (char_length(trim(body)) between 1 and 1500),
  image_url text,
  age text not null,
  topic text not null,
  created_at timestamptz not null default now()
);

create table comments (
  id bigint generated always as identity primary key,
  post_id bigint not null references posts on delete cascade,
  author_id uuid not null default auth.uid() references auth.users on delete cascade,
  author_name text not null,
  is_anonymous boolean not null default false,
  body text not null check (char_length(trim(body)) between 1 and 500),
  created_at timestamptz not null default now()
);

create table post_likes (
  post_id bigint not null references posts on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  primary key (post_id, user_id)
);

create table saved_posts (
  post_id bigint not null references posts on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  primary key (post_id, user_id)
);

alter table posts enable row level security;
alter table comments enable row level security;
alter table post_likes enable row level security;
alter table saved_posts enable row level security;

create policy "Svoje objave" on posts
  for all to authenticated
  using (author_id = auth.uid())
  with check (author_id = auth.uid());

create policy "Svoji komentari" on comments
  for all to authenticated
  using (author_id = auth.uid())
  with check (author_id = auth.uid());

create policy "Svoji lajkovi" on post_likes
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "Svoje sačuvane objave" on saved_posts
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create view post_feed as
select
  p.id,
  case when p.is_anonymous then null else p.author_name end as author_name,
  p.is_anonymous,
  p.body,
  p.image_url,
  p.age,
  p.topic,
  p.created_at,
  (p.author_id = auth.uid()) as is_mine,
  (select count(*) from post_likes l where l.post_id = p.id) as like_count,
  (select count(*) from comments c where c.post_id = p.id) as comment_count,
  exists (select 1 from post_likes l where l.post_id = p.id and l.user_id = auth.uid()) as liked_by_me,
  exists (select 1 from saved_posts s where s.post_id = p.id and s.user_id = auth.uid()) as saved_by_me
from posts p;

create view comment_feed as
select
  c.id,
  c.post_id,
  case when c.is_anonymous then null else c.author_name end as author_name,
  c.is_anonymous,
  c.body,
  c.created_at,
  (c.author_id = auth.uid()) as is_mine,
  (c.author_id = p.author_id and c.is_anonymous = p.is_anonymous) as is_post_author
from comments c
join posts p on p.id = c.post_id;

grant select on post_feed to anon, authenticated;
grant select on comment_feed to anon, authenticated;

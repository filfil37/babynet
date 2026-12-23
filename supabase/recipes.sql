-- Recipes shared by parents. Run this once in the Supabase SQL editor.
-- Same idea as community.sql: everyone can READ through the recipe_feed view,
-- but a logged-in user can only add, change or delete their OWN recipes.

create table recipes (
  id bigint generated always as identity primary key,
  author_id uuid not null default auth.uid() references auth.users on delete cascade,
  author_name text not null,
  title text not null check (char_length(trim(title)) between 3 and 80),
  description text not null default '' check (char_length(description) <= 300),
  from_age text not null,
  meal text not null,
  minutes int not null check (minutes between 1 and 600),
  servings text not null default '' check (char_length(servings) <= 40),
  ingredients text[] not null check (cardinality(ingredients) between 1 and 30),
  steps text[] not null check (cardinality(steps) between 1 and 30),
  tips text[] not null default '{}',
  allergens text[] not null default '{}',
  image_url text,
  created_at timestamptz not null default now()
);

alter table recipes enable row level security;

create policy "Svoji recepti" on recipes
  for all to authenticated
  using (author_id = auth.uid())
  with check (author_id = auth.uid());

create view recipe_feed as
select
  r.id,
  r.author_name,
  r.title,
  r.description,
  r.from_age,
  r.meal,
  r.minutes,
  r.servings,
  r.ingredients,
  r.steps,
  r.tips,
  r.allergens,
  r.image_url,
  r.created_at,
  (r.author_id = auth.uid()) as is_mine
from recipes r;

grant select on recipe_feed to anon, authenticated;

-- Photos for recipes (same rules as post-images in storage.sql).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('recipe-images', 'recipe-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']);

create policy "Dodaj svoje slike recepata" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'recipe-images' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Obriši svoje slike recepata" on storage.objects
  for delete to authenticated
  using (bucket_id = 'recipe-images' and (storage.foldername(name))[1] = auth.uid()::text);

-- Run this once in the Supabase dashboard (SQL editor), the same way as community.sql.

create table consultations (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  doctor_id text not null,
  doctor_name text not null,
  calendly_event_uri text not null unique,
  starts_at timestamptz not null,
  status text not null default 'scheduled' check (status in ('scheduled', 'canceled')),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'paid')),
  created_at timestamptz not null default now()
);

alter table consultations enable row level security;

-- Each parent sees and manages only their own consultations.
-- The Edge Function writes with the service role, which bypasses RLS,
-- so no one can insert rows from the browser.
create policy "Svoje konsultacije" on consultations
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

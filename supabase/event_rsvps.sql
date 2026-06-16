-- Run in Supabase SQL Editor if you already applied schema.sql before event RSVPs were added

create table if not exists public.event_rsvps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  event_id text not null,
  event_title text not null,
  event_date text not null,
  guests integer not null default 1 check (guests >= 1 and guests <= 10),
  status text not null default 'confirmed' check (status in ('confirmed', 'cancelled')),
  notes text,
  created_at timestamptz not null default now(),
  unique (user_id, event_id)
);

alter table public.event_rsvps enable row level security;

create policy "Users can read own event rsvps"
  on public.event_rsvps for select
  using (auth.uid() = user_id);

create policy "Users can create own event rsvps"
  on public.event_rsvps for insert
  with check (auth.uid() = user_id);

create policy "Users can update own event rsvps"
  on public.event_rsvps for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Admins can read all event rsvps"
  on public.event_rsvps for select
  using (public.is_admin());

create policy "Admins can update event rsvps"
  on public.event_rsvps for update
  using (public.is_admin());

create policy "Admins can delete event rsvps"
  on public.event_rsvps for delete
  using (public.is_admin());

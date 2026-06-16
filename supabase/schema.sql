-- Run this in Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)

-- Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  name text,
  role text not null default 'client' check (role in ('admin', 'client')),
  created_at timestamptz not null default now()
);

-- Bookings
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  service_type text not null,
  appointment_date date not null,
  appointment_time text not null,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled', 'completed')),
  notes text,
  created_at timestamptz not null default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, email, name, role)
  values (
    new.id,
    new.email,
    coalesce(
      new.raw_user_meta_data ->> 'name',
      new.raw_user_meta_data ->> 'full_name',
      split_part(new.email, '@', 1)
    ),
    'client'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Admin check helper
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- RLS
alter table public.profiles enable row level security;
alter table public.bookings enable row level security;

-- Profiles policies
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Admins can read all profiles"
  on public.profiles for select
  using (public.is_admin());

create policy "Admins can update profiles"
  on public.profiles for update
  using (public.is_admin());

create policy "Users can update own profile name"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Bookings policies
create policy "Users can read own bookings"
  on public.bookings for select
  using (auth.uid() = user_id);

create policy "Users can create own bookings"
  on public.bookings for insert
  with check (auth.uid() = user_id);

create policy "Admins can read all bookings"
  on public.bookings for select
  using (public.is_admin());

create policy "Admins can update bookings"
  on public.bookings for update
  using (public.is_admin());

create policy "Admins can delete bookings"
  on public.bookings for delete
  using (public.is_admin());

-- Event RSVPs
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

-- Style DNA profiles (one per user)
create table if not exists public.style_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade unique,
  archetype text not null,
  archetype_name text not null,
  scores jsonb not null default '{}',
  answers jsonb not null default '{}',
  capsule_ids text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Look Studio saved compositions
create table if not exists public.saved_looks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  occasion text not null,
  item_ids text[] not null,
  harmony_score integer not null check (harmony_score >= 0 and harmony_score <= 100),
  created_at timestamptz not null default now()
);

alter table public.style_profiles enable row level security;
alter table public.saved_looks enable row level security;

create policy "Users can read own style profile"
  on public.style_profiles for select using (auth.uid() = user_id);
create policy "Users can upsert own style profile"
  on public.style_profiles for insert with check (auth.uid() = user_id);
create policy "Users can update own style profile"
  on public.style_profiles for update using (auth.uid() = user_id);
create policy "Admins can read all style profiles"
  on public.style_profiles for select using (public.is_admin());

create policy "Users can read own saved looks"
  on public.saved_looks for select using (auth.uid() = user_id);
create policy "Users can create own saved looks"
  on public.saved_looks for insert with check (auth.uid() = user_id);
create policy "Users can delete own saved looks"
  on public.saved_looks for delete using (auth.uid() = user_id);
create policy "Admins can read all saved looks"
  on public.saved_looks for select using (public.is_admin());
create policy "Admins can delete saved looks"
  on public.saved_looks for delete using (public.is_admin());

-- Promote your account to admin (replace with your email):
-- update public.profiles set role = 'admin' where email = 'you@example.com';

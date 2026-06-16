-- Style DNA + Look Studio tables (run if not in main schema yet)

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

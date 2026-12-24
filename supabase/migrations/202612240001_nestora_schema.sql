-- Nestora smart-home schema. Run only in the intended Supabase project.
create extension if not exists pgcrypto;

create table if not exists public.devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  room text not null,
  device_type text not null,
  icon text not null default 'lightbulb',
  is_on boolean not null default false,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.sensor_readings (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  sensor_type text not null check (sensor_type in ('temperature','humidity','air_quality','motion')),
  value numeric not null,
  unit text not null,
  room text,
  recorded_at timestamptz not null default now()
);

create table if not exists public.scenes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  trigger_description text not null default '',
  actions jsonb not null default '[]'::jsonb,
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.energy_readings (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  device_id uuid references public.devices(id) on delete set null,
  energy_kwh numeric(10,3) not null check (energy_kwh >= 0),
  recorded_at timestamptz not null default now()
);

alter table public.devices enable row level security;
alter table public.sensor_readings enable row level security;
alter table public.scenes enable row level security;
alter table public.energy_readings enable row level security;

drop policy if exists "Users manage own devices" on public.devices;
create policy "Users manage own devices" on public.devices for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users read own sensors" on public.sensor_readings;
create policy "Users read own sensors" on public.sensor_readings for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users manage own scenes" on public.scenes;
create policy "Users manage own scenes" on public.scenes for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users read own energy" on public.energy_readings;
create policy "Users read own energy" on public.energy_readings for select to authenticated using (auth.uid() = user_id);

create index if not exists sensor_readings_user_time_idx on public.sensor_readings(user_id, recorded_at desc);
create index if not exists energy_readings_user_time_idx on public.energy_readings(user_id, recorded_at desc);

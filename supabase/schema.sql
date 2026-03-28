-- Visual AI Database Schema
-- Run this in your Supabase SQL editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  role text default 'professional',
  theme text default 'light' check (theme in ('light','dark','system')),
  default_template text default 'gradient' check (default_template in ('minimal','corporate','gradient','glass')),
  default_duration integer default 5,
  onboarding_complete boolean default false,
  created_at timestamptz default now()
);

-- Presentations table
create table public.presentations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  topic text not null,
  template text default 'gradient' check (template in ('minimal','corporate','gradient','glass')),
  duration integer default 5,
  status text default 'draft' check (status in ('draft','generating','complete','published','error')),
  slides jsonb default '[]'::jsonb,
  slide_count integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- RLS Policies
alter table public.profiles enable row level security;
alter table public.presentations enable row level security;

create policy "Users can read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

create policy "Users can CRUD own presentations" on public.presentations
  for all using (auth.uid() = user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Updated_at trigger
create or replace function public.update_updated_at()
returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;

create trigger presentations_updated_at
  before update on public.presentations
  for each row execute procedure public.update_updated_at();

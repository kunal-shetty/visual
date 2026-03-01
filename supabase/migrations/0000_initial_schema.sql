-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create Presentations Table
create table if not exists public.presentations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  prompt text,
  topic text,
  html text,
  token_count integer default 0,
  audience text,
  tone text,
  theme text,
  slide_count integer default 0,
  status text default 'draft',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  generated_at timestamp with time zone
);

-- Note: user_id has RLS applied
alter table public.presentations enable row level security;

-- Create Policies for presentations
create policy "Users can view their own presentations" 
  on public.presentations for select 
  using (auth.uid() = user_id);

create policy "Users can insert their own presentations" 
  on public.presentations for insert 
  with check (auth.uid() = user_id);

create policy "Users can update their own presentations" 
  on public.presentations for update 
  using (auth.uid() = user_id);

create policy "Users can delete their own presentations" 
  on public.presentations for delete 
  using (auth.uid() = user_id);

-- Create Token Usage Table
create table if not exists public.token_usage (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  presentation_id uuid references public.presentations(id) on delete cascade,
  tokens integer not null,
  cost numeric not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on token_usage
alter table public.token_usage enable row level security;

create policy "Users can view their own token usage" 
  on public.token_usage for select 
  using (auth.uid() = user_id);

create policy "Users can insert their own token usage" 
  on public.token_usage for insert 
  with check (auth.uid() = user_id);

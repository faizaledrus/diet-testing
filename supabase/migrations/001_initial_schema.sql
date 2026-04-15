-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- Profiles table (extends auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'user' check (role in ('admin', 'user')),
  avatar_url text,
  created_at timestamptz not null default now()
);

-- Goals table
create table public.goals (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  target_weight_kg decimal not null,
  daily_calorie_target integer not null default 2000,
  daily_protein_target integer not null default 50,
  daily_carbs_target integer not null default 250,
  daily_fat_target integer not null default 65,
  deadline date,
  status text not null default 'active' check (status in ('active', 'achieved', 'abandoned')),
  created_at timestamptz not null default now()
);

-- Body logs table
create table public.body_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  weight_kg decimal not null,
  height_cm decimal not null,
  logged_at timestamptz not null default now()
);

-- Meals table
create table public.meals (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  image_url text,
  meal_type text not null check (meal_type in ('breakfast', 'lunch', 'dinner', 'snack')),
  description text not null default '',
  calories integer not null default 0,
  protein decimal not null default 0,
  carbs decimal not null default 0,
  fat decimal not null default 0,
  ai_response jsonb,
  logged_at timestamptz not null default now()
);

-- Exercises table
create table public.exercises (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  activity_name text not null,
  duration_minutes integer not null,
  calories_burned integer not null default 0,
  logged_at timestamptz not null default now()
);

-- Daily logs table
create table public.daily_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  date date not null,
  notes text not null default '',
  mood text check (mood in ('happy', 'neutral', 'sad', 'tired')),
  water_ml integer,
  logged_at timestamptz not null default now(),
  unique(user_id, date)
);

-- Indexes for common queries
create index idx_body_logs_user_date on public.body_logs(user_id, logged_at desc);
create index idx_meals_user_date on public.meals(user_id, logged_at desc);
create index idx_exercises_user_date on public.exercises(user_id, logged_at desc);
create index idx_daily_logs_user_date on public.daily_logs(user_id, date desc);
create index idx_goals_user_status on public.goals(user_id, status);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Row Level Security

-- Profiles
alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Admins can view all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Goals
alter table public.goals enable row level security;

create policy "Users can manage own goals"
  on public.goals for all
  using (auth.uid() = user_id);

create policy "Admins can view all goals"
  on public.goals for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Body logs
alter table public.body_logs enable row level security;

create policy "Users can manage own body_logs"
  on public.body_logs for all
  using (auth.uid() = user_id);

create policy "Admins can view all body_logs"
  on public.body_logs for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Meals
alter table public.meals enable row level security;

create policy "Users can manage own meals"
  on public.meals for all
  using (auth.uid() = user_id);

create policy "Admins can view all meals"
  on public.meals for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Exercises
alter table public.exercises enable row level security;

create policy "Users can manage own exercises"
  on public.exercises for all
  using (auth.uid() = user_id);

create policy "Admins can view all exercises"
  on public.exercises for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Daily logs
alter table public.daily_logs enable row level security;

create policy "Users can manage own daily_logs"
  on public.daily_logs for all
  using (auth.uid() = user_id);

create policy "Admins can view all daily_logs"
  on public.daily_logs for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Storage bucket for meal images
insert into storage.buckets (id, name, public)
values ('meal-images', 'meal-images', true)
on conflict do nothing;

create policy "Authenticated users can upload meal images"
  on storage.objects for insert
  with check (bucket_id = 'meal-images' and auth.role() = 'authenticated');

create policy "Anyone can view meal images"
  on storage.objects for select
  using (bucket_id = 'meal-images');

create policy "Users can delete own meal images"
  on storage.objects for delete
  using (bucket_id = 'meal-images' and auth.uid()::text = (storage.foldername(name))[1]);

-- Health Tracker Database Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (extends auth.users)
create table public.profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  role text check (role in ('doctor', 'patient')) not null,
  name text not null,
  avatar_url text,
  created_at timestamptz default now() not null
);

-- Doctor-Patient relationships
create table public.doctor_patients (
  id uuid primary key default uuid_generate_v4(),
  doctor_id uuid references public.profiles(id) on delete cascade not null,
  patient_id uuid references public.profiles(id) on delete cascade not null,
  invite_code text unique not null,
  status text check (status in ('pending', 'active', 'inactive')) default 'pending',
  created_at timestamptz default now() not null,
  unique(doctor_id, patient_id)
);

-- Symptom types (default + custom)
create table public.symptom_types (
  id uuid primary key default uuid_generate_v4(),
  doctor_id uuid references public.profiles(id) on delete cascade,
  name text not null,
  icon text not null,
  is_default boolean default false,
  created_at timestamptz default now() not null
);

-- Symptom logs (daily records)
create table public.symptom_logs (
  id uuid primary key default uuid_generate_v4(),
  patient_id uuid references public.profiles(id) on delete cascade not null,
  symptom_type_id uuid references public.symptom_types(id) on delete cascade not null,
  severity smallint check (severity >= 0 and severity <= 3) not null,
  logged_at date default current_date not null,
  created_at timestamptz default now() not null,
  unique(patient_id, symptom_type_id, logged_at)
);

-- Interventions (medications)
create table public.interventions (
  id uuid primary key default uuid_generate_v4(),
  patient_id uuid references public.profiles(id) on delete cascade not null,
  doctor_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  dosage text not null,
  frequency text not null,
  start_date date default current_date not null,
  end_date date,
  is_active boolean default true,
  created_at timestamptz default now() not null
);

-- Medication logs
create table public.medication_logs (
  id uuid primary key default uuid_generate_v4(),
  intervention_id uuid references public.interventions(id) on delete cascade not null,
  taken_at timestamptz default now() not null,
  skipped boolean default false,
  note text,
  created_at timestamptz default now() not null
);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.doctor_patients enable row level security;
alter table public.symptom_types enable row level security;
alter table public.symptom_logs enable row level security;
alter table public.interventions enable row level security;
alter table public.medication_logs enable row level security;

-- RLS Policies for profiles
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = user_id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = user_id);

-- RLS for symptom_types
create policy "Anyone can view default symptoms"
  on public.symptom_types for select
  using (is_default = true);

-- RLS for symptom_logs
create policy "Patients can manage own logs"
  on public.symptom_logs for all
  using (patient_id in (
    select id from public.profiles where user_id = auth.uid()
  ));

-- Insert default symptom types
insert into public.symptom_types (name, icon, is_default) values
  ('Headache', '🤕', true),
  ('Fatigue', '😴', true),
  ('Anxiety', '😟', true),
  ('Sleep Quality', '💤', true);

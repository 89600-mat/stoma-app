create extension if not exists "pgcrypto";

create table users (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  password_hash text not null,
  role text not null,
  created_at timestamptz default now()
);

create table patients (
  id uuid primary key default gen_random_uuid(),
  first_name text,
  last_name text,
  birthdate date,
  phone text,
  email text,
  address text,
  allergies text,
  medications text,
  notes text,
  created_at timestamptz default now()
);

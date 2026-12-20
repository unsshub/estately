-- Estately Lead Magnet Storage Schema (Supabase / PostgreSQL)
-- Run this migration in your Supabase SQL Editor or via `supabase db push`.

create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  first_name text not null default '',
  marketing_opt_in boolean not null default false,
  client_id text not null,
  lead_magnet text not null,
  lead_magnet_title text not null,
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  attempt_count integer not null default 1,
  email_delivery_status text not null default 'pending'
    check (email_delivery_status in ('pending', 'sent', 'failed')),
  resend_message_id text,
  last_error text,
  constraint leads_client_magnet_email_unique unique (client_id, lead_magnet, email)
);

create index if not exists idx_leads_client_submitted
  on public.leads (client_id, submitted_at desc);

create index if not exists idx_leads_delivery_status
  on public.leads (email_delivery_status);

-- Lock down table with Row Level Security: only server-side service-role operations are permitted.
alter table public.leads enable row level security;

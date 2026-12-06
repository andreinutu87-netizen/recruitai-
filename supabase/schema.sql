begin;

create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  contact_email text,
  logo_url text,
  accent_color text not null default '#35d0e6',
  retention_days integer not null default 180,
  created_at timestamptz not null default now(),
  constraint companies_retention_days_check check (retention_days between 1 and 3650)
);

create table if not exists public.recruiter_users (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique not null references auth.users(id) on delete cascade,
  company_id uuid not null references public.companies(id) on delete cascade,
  email text not null,
  role text not null default 'recruiter',
  created_at timestamptz not null default now(),
  constraint recruiter_users_role_check check (role in ('recruiter','admin','owner'))
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  title text not null,
  slug text not null,
  location text,
  description text,
  requirements jsonb not null default '{}'::jsonb,
  assessment_key text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  unique(company_id,slug)
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  job_id uuid references public.jobs(id) on delete set null,
  name text not null,
  email text not null,
  phone text,
  city text,
  origin_city text,
  county text,
  cv jsonb not null default '{}'::jsonb,
  administrative jsonb not null default '{}'::jsonb,
  privacy jsonb not null default '{}'::jsonb,
  assessment jsonb not null default '{}'::jsonb,
  internal_notes text not null default '',
  status text not null default 'APPLICATION_COMPLETE',
  created_at timestamptz not null default now(),
  constraint applications_status_check check (status in ('APPLICATION_COMPLETE','NEEDS_HUMAN_REVIEW','INTERVIEW_ELIGIBLE','INTERVIEW_BOOKED','INTERVIEW_COMPLETED','WITHDRAWN','REJECTED_BY_HUMAN','HIRED'))
);

create table if not exists public.interviews (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  application_id uuid not null references public.applications(id) on delete cascade,
  start_at timestamptz,
  slot_label text,
  location text,
  status text not null default 'BOOKED',
  external_event_id text,
  reminder_sent_at timestamptz,
  created_at timestamptz not null default now(),
  constraint interviews_status_check check (status in ('BOOKED','COMPLETED','CANCELLED','NO_SHOW'))
);

create table if not exists public.privacy_requests (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  email text not null,
  request_type text not null,
  details text,
  verified boolean not null default false,
  status text not null default 'OPEN',
  created_at timestamptz not null default now(),
  constraint privacy_requests_type_check check (request_type in ('access','correction','deletion')),
  constraint privacy_requests_status_check check (status in ('OPEN','IDENTITY_VERIFIED','COMPLETED','REJECTED'))
);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  application_id uuid references public.applications(id) on delete cascade,
  role text not null,
  content text not null,
  created_at timestamptz not null default now(),
  constraint conversations_role_check check (role in ('candidate','assistant','system','recruiter'))
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  actor_id uuid,
  event_type text not null,
  entity_type text,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists recruiter_users_company_idx on public.recruiter_users(company_id);
create index if not exists jobs_company_active_created_idx on public.jobs(company_id,active,created_at desc);
create index if not exists applications_company_job_status_idx on public.applications(company_id,job_id,status);
create index if not exists applications_company_created_idx on public.applications(company_id,created_at desc);
create index if not exists applications_job_idx on public.applications(job_id) where job_id is not null;
create index if not exists interviews_company_created_idx on public.interviews(company_id,created_at desc);
create index if not exists interviews_application_idx on public.interviews(application_id);
create index if not exists interviews_reminder_idx on public.interviews(start_at) where status='BOOKED' and reminder_sent_at is null and start_at is not null;
create index if not exists privacy_requests_company_email_created_idx on public.privacy_requests(company_id,email,created_at desc);
create index if not exists conversations_company_idx on public.conversations(company_id);
create index if not exists conversations_application_created_idx on public.conversations(application_id,created_at) where application_id is not null;
create index if not exists audit_company_created_idx on public.audit_logs(company_id,created_at desc);

alter table public.companies enable row level security;
alter table public.recruiter_users enable row level security;
alter table public.jobs enable row level security;
alter table public.applications enable row level security;
alter table public.interviews enable row level security;
alter table public.privacy_requests enable row level security;
alter table public.conversations enable row level security;
alter table public.audit_logs enable row level security;

revoke all on table public.companies, public.recruiter_users, public.jobs, public.applications, public.interviews, public.privacy_requests, public.conversations, public.audit_logs from public, anon, authenticated;
grant usage on schema public to service_role;
grant select,insert,update,delete on table public.companies, public.recruiter_users, public.jobs, public.applications, public.interviews, public.privacy_requests, public.conversations, public.audit_logs to service_role;

-- Supabase may install this event-trigger function in public. Keep the event
-- trigger active, but prevent direct Data API execution of SECURITY DEFINER code.
do $$
begin
  if to_regprocedure('public.rls_auto_enable()') is not null then
    execute 'revoke execute on function public.rls_auto_enable() from public, anon, authenticated';
  end if;
end
$$;

commit;

-- ============================================================================
-- Gulf Opportunities — Phase 2–13 Full Platform Upgrade Migration
-- Adds Candidate Accounts, Applications, Saved Jobs, Job Alerts,
-- Employer Verification Workflow, Job Reference/Verification Metadata,
-- Categories & Certifications Catalog, Job Ingestion Runs, Audit Logs,
-- and Strict Row-Level Security (RLS) + Storage Policies.
-- ============================================================================

-- 1. Enhance public.jobs with verification, benefits, deadline & ingestion metadata
alter table public.jobs
  add column if not exists reference_code text,
  add column if not exists company_id uuid references public.companies(id) on delete set null,
  add column if not exists posted_by uuid references public.profiles(id) on delete set null,
  add column if not exists is_verified_employer boolean not null default false,
  add column if not exists last_verified_at timestamptz,
  add column if not exists source_last_checked_at timestamptz,
  add column if not exists visa_sponsorship_confirmed boolean,
  add column if not exists accommodation_provided boolean,
  add column if not exists transport_provided boolean,
  add column if not exists responsibilities text[] not null default '{}',
  add column if not exists requirements text[] not null default '{}',
  add column if not exists benefits text[] not null default '{}';

create index if not exists idx_jobs_company_id on public.jobs (company_id);
create index if not exists idx_jobs_posted_by on public.jobs (posted_by);
create index if not exists idx_jobs_category_country_status on public.jobs (category, country, status);
create index if not exists idx_jobs_expires_at on public.jobs (expires_at);

-- 2. Enhance public.companies with employer profile & verification workflow fields
alter table public.companies
  add column if not exists description text,
  add column if not exists city text,
  add column if not exists industry text,
  add column if not exists company_size text,
  add column if not exists verification_status text not null default 'unverified'
    check (verification_status in ('unverified', 'pending', 'verified', 'rejected')),
  add column if not exists verified_at timestamptz,
  add column if not exists verified_by uuid references public.profiles(id) on delete set null,
  add column if not exists trade_license_ref text,
  add column if not exists corporate_email text,
  add column if not exists updated_at timestamptz not null default now();

-- 3. Candidate Profiles
create table if not exists public.candidate_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  headline text,
  summary text,
  phone text,
  country text check (country in ('UAE', 'Saudi Arabia', 'Qatar', 'Oman', 'Kuwait', 'Bahrain')),
  city text,
  nationality text,
  visa_status text,
  experience_years integer not null default 0 check (experience_years >= 0 and experience_years <= 60),
  avatar_url text,
  cv_storage_path text,
  cv_filename text,
  cv_mime_type text,
  cv_size_bytes integer,
  cv_uploaded_at timestamptz,
  skills text[] not null default '{}',
  certifications jsonb not null default '[]'::jsonb,
  work_experience jsonb not null default '[]'::jsonb,
  education jsonb not null default '[]'::jsonb,
  open_to_work boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Candidate Saved Jobs
create table if not exists public.candidate_saved_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  job_slug text not null,
  job_title text not null,
  company_name text not null,
  location text,
  created_at timestamptz not null default now(),
  unique (user_id, job_slug)
);

create index if not exists idx_saved_jobs_user on public.candidate_saved_jobs (user_id, created_at desc);

-- 5. Job Applications (Candidate <-> Employer workflow)
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.jobs(id) on delete set null,
  job_slug text not null,
  job_title text not null,
  company_id uuid references public.companies(id) on delete set null,
  company_name text not null,
  candidate_id uuid not null references public.profiles(id) on delete cascade,
  candidate_name text not null,
  candidate_email text not null,
  cover_note text,
  cv_storage_path text,
  cv_filename text,
  status text not null default 'submitted'
    check (status in ('submitted', 'under_review', 'shortlisted', 'interview', 'offered', 'rejected', 'withdrawn')),
  employer_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (candidate_id, job_slug)
);

create index if not exists idx_applications_candidate on public.applications (candidate_id, created_at desc);
create index if not exists idx_applications_company on public.applications (company_id, created_at desc);
create index if not exists idx_applications_job on public.applications (job_id, status);

-- 6. Candidate Job Alerts
create table if not exists public.job_alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  keyword text,
  country text check (country is null or country in ('UAE', 'Saudi Arabia', 'Qatar', 'Oman', 'Kuwait', 'Bahrain')),
  category text,
  min_salary_usd integer not null default 0,
  frequency text not null default 'weekly' check (frequency in ('daily', 'weekly')),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_job_alerts_user on public.job_alerts (user_id);

-- 7. Employer Verification Requests
create table if not exists public.employer_verification_requests (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  submitted_by uuid not null references public.profiles(id) on delete cascade,
  trade_license_ref text not null,
  corporate_email text not null,
  website_url text,
  notes text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  reviewed_by uuid references public.profiles(id) on delete set null,
  reviewed_at timestamptz,
  review_notes text,
  created_at timestamptz not null default now()
);

-- 8. Managed Categories & Certifications Catalog
create table if not exists public.job_categories (
  slug text primary key,
  label text not null,
  subtitle text not null,
  sort_order integer not null default 100,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.certifications_catalog (
  slug text primary key,
  code text not null,
  title text not null,
  awarding_body text not null,
  official_url text not null,
  summary text not null,
  is_published boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 9. Job Ingestion Runs & Audit Logs
create table if not exists public.job_ingestion_runs (
  id uuid primary key default gen_random_uuid(),
  source_name text not null,
  source_type text not null default 'permitted_feed',
  fetched_count integer not null default 0,
  inserted_count integer not null default 0,
  skipped_duplicates integer not null default 0,
  expired_count integer not null default 0,
  status text not null default 'completed' check (status in ('completed', 'partial', 'failed')),
  error_message text,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  actor_email text,
  actor_role text not null,
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_audit_logs_created on public.audit_logs (created_at desc);

-- 10. Automatic Expiry Helper Function (callable by scheduled cron or ingestion job)
create or replace function public.expire_outdated_jobs()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  affected integer;
begin
  update public.jobs
  set status = 'expired', updated_at = now()
  where status = 'approved' and expires_at <= now();
  get diagnostics affected = row_count;
  return affected;
end;
$$;

-- ============================================================================
-- ROW-LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

alter table public.candidate_profiles enable row level security;
alter table public.candidate_saved_jobs enable row level security;
alter table public.applications enable row level security;
alter table public.job_alerts enable row level security;
alter table public.employer_verification_requests enable row level security;
alter table public.job_categories enable row level security;
alter table public.certifications_catalog enable row level security;
alter table public.job_ingestion_runs enable row level security;
alter table public.audit_logs enable row level security;

-- Candidate Profiles: candidates read/write only their own; admins read all;
-- employers can read candidate profiles ONLY if the candidate applied to one of their companies' jobs
create policy "Candidates manage own profile" on public.candidate_profiles
  for all using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

create policy "Employers view applicant profiles for own jobs" on public.candidate_profiles
  for select using (
    exists (
      select 1
      from public.applications a
      join public.companies c on c.id = a.company_id
      where a.candidate_id = candidate_profiles.user_id
        and c.owner_id = auth.uid()
    )
  );

-- Saved Jobs: candidate owns their own saved list
create policy "Candidates manage own saved jobs" on public.candidate_saved_jobs
  for all using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

-- Applications: candidates manage own; employers view/update status for their own companies' jobs
create policy "Candidates read and create own applications" on public.applications
  for select using (candidate_id = auth.uid() or public.is_admin());

create policy "Candidates insert own applications" on public.applications
  for insert with check (candidate_id = auth.uid());

create policy "Candidates withdraw own applications" on public.applications
  for update using (candidate_id = auth.uid())
  with check (candidate_id = auth.uid());

create policy "Employers view applications for own company" on public.applications
  for select using (
    exists (
      select 1 from public.companies c
      where c.id = applications.company_id and c.owner_id = auth.uid()
    )
  );

create policy "Employers update application status for own company" on public.applications
  for update using (
    exists (
      select 1 from public.companies c
      where c.id = applications.company_id and c.owner_id = auth.uid()
    )
  );

create policy "Admins manage all applications" on public.applications
  for all using (public.is_admin());

-- Job Alerts: candidate owns their alerts
create policy "Candidates manage own job alerts" on public.job_alerts
  for all using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

-- Employer Verification Requests: company owner submits & reads own; admins manage all
create policy "Employers submit own verification requests" on public.employer_verification_requests
  for insert with check (
    submitted_by = auth.uid() and exists (
      select 1 from public.companies c
      where c.id = company_id and c.owner_id = auth.uid()
    )
  );

create policy "Employers read own verification requests" on public.employer_verification_requests
  for select using (submitted_by = auth.uid() or public.is_admin());

create policy "Admins manage verification requests" on public.employer_verification_requests
  for all using (public.is_admin());

-- Categories & Certifications Catalog: public read, admin manage
create policy "Public reads active categories" on public.job_categories
  for select using (is_active = true or public.is_admin());
create policy "Admins manage categories" on public.job_categories
  for all using (public.is_admin());

create policy "Public reads published certifications" on public.certifications_catalog
  for select using (is_published = true or public.is_admin());
create policy "Admins manage certifications" on public.certifications_catalog
  for all using (public.is_admin());

-- Ingestion Runs & Audit Logs: admin-only
create policy "Admins read ingestion runs" on public.job_ingestion_runs
  for all using (public.is_admin());

create policy "Admins read audit logs" on public.audit_logs
  for select using (public.is_admin());
create policy "Admins insert audit logs" on public.audit_logs
  for insert with check (public.is_admin());

-- ============================================================================
-- STORAGE BUCKETS (Run in Supabase Dashboard SQL Editor if storage schema enabled)
-- ============================================================================
-- insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
-- values
--   ('candidate-cvs', 'candidate-cvs', false, 5242880, array['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']),
--   ('profile-media', 'profile-media', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
-- on conflict (id) do nothing;

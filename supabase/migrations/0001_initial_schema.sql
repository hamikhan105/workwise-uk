-- ============================================================================
-- Gulf Opportunities — Supabase PostgreSQL Schema & Row-Level Security (RLS)
-- Covers Phase 1 (Jobs, Blog, Affiliates, Ad Slots, Analytics, Admin, Legal)
-- + Phase 2 (Write for Us) + Phase 3 (Quizzes & Completion Certificates)
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Profiles & Role Management
-- Roles: 'job_seeker' | 'employer' | 'admin' (unauthenticated = visitor)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  role text not null default 'job_seeker' check (role in ('job_seeker', 'employer', 'admin')),
  country text check (country in ('UAE', 'Saudi Arabia', 'Qatar', 'Oman', 'Kuwait', 'Bahrain')),
  company_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- 2. Verified Companies
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete set null,
  name text not null,
  slug text not null unique,
  website text,
  country text check (country in ('UAE', 'Saudi Arabia', 'Qatar', 'Oman', 'Kuwait', 'Bahrain')),
  logo_url text,
  is_verified boolean not null default false,
  is_sample boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Jobs (Strict source attribution, duplicate hash, expiry, sample flag)
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  company_id uuid references public.companies(id) on delete set null,
  company_name text not null,
  posted_by uuid references public.profiles(id) on delete set null,
  title text not null,
  country text not null check (country in ('UAE', 'Saudi Arabia', 'Qatar', 'Oman', 'Kuwait', 'Bahrain')),
  city text not null,
  category text not null check (category in (
    'health-safety', 'engineering', 'medical-healthcare', 'construction',
    'plumbing-technical', 'oil-gas', 'it-computer', 'driving-transport',
    'hotel-hospitality', 'security', 'office-administration', 'sales-marketing'
  )),
  experience_level text not null,
  qualification text not null default 'Diploma / Trade Certificate',
  job_type text not null default 'Full-time' check (job_type in ('Full-time', 'Part-time', 'Contract', 'Rotation')),
  certificates text[] not null default '{}',
  salary_min integer,
  salary_max integer,
  salary_currency text not null default 'AED',
  salary_usd_monthly integer,
  description text not null,
  requirements text,
  source_type text not null check (source_type in ('employer', 'admin', 'permitted_feed')),
  source_name text not null,
  apply_url text not null check (apply_url ~ '^https?://'),
  dedupe_hash text not null unique,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'expired')),
  is_featured boolean not null default false,
  is_sample boolean not null default false,
  expires_at timestamptz not null,
  views_count integer not null default 0,
  apply_clicks integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_jobs_active_lookup
  on public.jobs (status, expires_at desc, country, category);

-- 4. Scam & Listing Reports
create table if not exists public.job_reports (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.jobs(id) on delete cascade,
  job_slug text not null,
  reason text not null check (reason in ('scam_fee', 'expired', 'duplicate', 'misleading', 'other')),
  details text,
  reporter_email text,
  status text not null default 'open' check (status in ('open', 'reviewed', 'resolved')),
  created_at timestamptz not null default now()
);

-- 5. Editorial Blog & Certification Guides
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  content_md text not null,
  category text not null,
  author_id uuid references public.profiles(id) on delete set null,
  author_name text not null,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  is_sponsored boolean not null default false,
  sponsor_name text,
  is_sample boolean not null default false,
  faq_json jsonb not null default '[]'::jsonb,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Accredited Course Affiliate Links (rel="sponsored")
create table if not exists public.affiliate_links (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  provider_name text not null,
  accreditation_info text not null,
  category text not null,
  target_url text not null check (target_url ~ '^https://'),
  is_active boolean not null default true,
  is_sample boolean not null default false,
  clicks_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- 7. Managed Ad Slots (Never cover content or buttons)
create table if not exists public.ad_slots (
  id uuid primary key default gen_random_uuid(),
  slot_key text not null unique,
  label text not null,
  placement text not null,
  enabled boolean not null default false,
  provider text not null default 'adsense',
  slot_code text,
  updated_at timestamptz not null default now()
);

-- 8. Privacy-Friendly Analytics Events (visits, apply clicks, tool use, affiliate clicks)
create table if not exists public.analytics_events (
  id bigserial primary key,
  event_type text not null check (event_type in ('page_view', 'apply_click', 'tool_use', 'affiliate_click')),
  entity_type text,
  entity_id text,
  path text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_analytics_event_type_time
  on public.analytics_events (event_type, created_at desc);

-- 9. Double Opt-In Newsletter Subscribers
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  confirm_token_hash text,
  unsubscribe_token uuid not null default gen_random_uuid() unique,
  status text not null default 'pending' check (status in ('pending', 'active', 'unsubscribed')),
  subscribed_at timestamptz not null default now(),
  unsubscribed_at timestamptz
);

-- 10. Contact, Write for Us & Service Messages
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  type text not null default 'contact' check (type in ('contact', 'write_for_us', 'service_inquiry', 'data_deletion')),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'unread' check (status in ('unread', 'replied', 'archived')),
  created_at timestamptz not null default now()
);

-- 11. Phase 3 Quizzes & Non-Accredited Completion Certificates
create table if not exists public.quizzes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  pass_score_pct integer not null default 70,
  questions_json jsonb not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  verification_code text not null unique,
  user_id uuid references public.profiles(id) on delete set null,
  quiz_id uuid references public.quizzes(id) on delete set null,
  recipient_name text not null,
  course_title text not null,
  score_pct integer not null,
  disclaimer_text text not null default 'Certificate of Completion only. NOT an OSHA, IOSH, or NEBOSH qualification.',
  status text not null default 'valid' check (status in ('valid', 'revoked')),
  issued_at timestamptz not null default now()
);

-- ============================================================================
-- Automatic updated_at Trigger
-- ============================================================================
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists trg_jobs_updated_at on public.jobs;
create trigger trg_jobs_updated_at before update on public.jobs
  for each row execute function public.set_updated_at();

drop trigger if exists trg_posts_updated_at on public.posts;
create trigger trg_posts_updated_at before update on public.posts
  for each row execute function public.set_updated_at();

-- ============================================================================
-- Enable Row-Level Security (RLS) on Every Table
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.companies enable row level security;
alter table public.jobs enable row level security;
alter table public.job_reports enable row level security;
alter table public.posts enable row level security;
alter table public.affiliate_links enable row level security;
alter table public.ad_slots enable row level security;
alter table public.analytics_events enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.contact_messages enable row level security;
alter table public.quizzes enable row level security;
alter table public.certificates enable row level security;

-- Profiles RLS
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
create policy "Users can update own non-role fields" on public.profiles
  for update using (auth.uid() = id)
  with check (auth.uid() = id and role = (select p.role from public.profiles p where p.id = auth.uid()));
create policy "Admins manage all profiles" on public.profiles
  for all using (public.is_admin());

-- Companies RLS
create policy "Public reads verified companies" on public.companies
  for select using (is_verified = true or owner_id = auth.uid() or public.is_admin());
create policy "Employers manage own companies" on public.companies
  for all using (owner_id = auth.uid() or public.is_admin());

-- Jobs RLS
create policy "Public reads active approved jobs" on public.jobs
  for select using (
    (status = 'approved' and expires_at > now())
    or posted_by = auth.uid()
    or public.is_admin()
  );
create policy "Employers submit pending jobs" on public.jobs
  for insert with check (
    status = 'pending' and is_featured = false and source_type = 'employer'
  );
create policy "Admins manage all jobs" on public.jobs
  for all using (public.is_admin());

-- Job Reports RLS
create policy "Anyone can submit a scam or expiry report" on public.job_reports
  for insert with check (true);
create policy "Only admins read or manage reports" on public.job_reports
  for all using (public.is_admin());

-- Posts RLS
create policy "Public reads published posts" on public.posts
  for select using (status = 'published' or public.is_admin());
create policy "Admins manage posts" on public.posts
  for all using (public.is_admin());

-- Affiliate Links RLS
create policy "Public reads active affiliate links" on public.affiliate_links
  for select using (is_active = true or public.is_admin());
create policy "Admins manage affiliate links" on public.affiliate_links
  for all using (public.is_admin());

-- Ad Slots RLS
create policy "Public reads enabled ad slots" on public.ad_slots
  for select using (enabled = true or public.is_admin());
create policy "Admins manage ad slots" on public.ad_slots
  for all using (public.is_admin());

-- Analytics RLS
create policy "Public inserts analytics events" on public.analytics_events
  for insert with check (true);
create policy "Admins read analytics" on public.analytics_events
  for select using (public.is_admin());

-- Newsletter & Contact RLS
create policy "Public subscribes to newsletter" on public.newsletter_subscribers
  for insert with check (true);
create policy "Admins manage newsletter" on public.newsletter_subscribers
  for all using (public.is_admin());

create policy "Public submits contact messages" on public.contact_messages
  for insert with check (true);
create policy "Admins manage contact messages" on public.contact_messages
  for all using (public.is_admin());

-- Quizzes & Certificates RLS
create policy "Public reads published quizzes" on public.quizzes
  for select using (is_published = true or public.is_admin());
create policy "Admins manage quizzes" on public.quizzes
  for all using (public.is_admin());

create policy "Public verifies valid certificates" on public.certificates
  for select using (status = 'valid' or user_id = auth.uid() or public.is_admin());
create policy "Admins manage certificates" on public.certificates
  for all using (public.is_admin());

-- Helper command to remove all sample data before going live:
-- delete from public.jobs where is_sample = true;
-- delete from public.posts where is_sample = true;
-- delete from public.affiliate_links where is_sample = true;
-- delete from public.companies where is_sample = true;

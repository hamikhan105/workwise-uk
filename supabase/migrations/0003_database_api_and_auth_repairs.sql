-- ============================================================================
-- Gulf Opportunities — Database/API repair migration (0003)
-- Apply AFTER 0001_initial_schema.sql and 0002_full_platform_upgrade.sql.
-- Safe to re-run: guarded type conversion, upserts, and replaceable trigger.
-- ============================================================================

-- 1. Repair the requirements type mismatch:
-- 0001 created jobs.requirements as text; 0002's IF NOT EXISTS declaration
-- does not convert that existing column to text[].
do $migration$
declare
  v_udt_name text;
begin
  select udt_name
    into v_udt_name
  from information_schema.columns
  where table_schema = 'public'
    and table_name = 'jobs'
    and column_name = 'requirements';

  if v_udt_name is null then
    raise exception 'public.jobs.requirements is missing; apply migrations 0001 and 0002 first.';
  elsif v_udt_name = 'text' then
    alter table public.jobs alter column requirements drop default;
    alter table public.jobs
      alter column requirements type text[]
      using case
        when requirements is null or btrim(requirements) = '' then '{}'::text[]
        else array[requirements]
      end;
  elsif v_udt_name <> '_text' then
    raise exception 'Unsupported public.jobs.requirements type: %', v_udt_name;
  end if;
end
$migration$;

update public.jobs
set requirements = '{}'::text[]
where requirements is null;

alter table public.jobs
  alter column requirements set default '{}'::text[],
  alter column requirements set not null;

-- 2. Create public application profiles automatically for new Supabase Auth
-- users. Never trust self-supplied metadata to create an admin account.
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $function$
declare
  v_role text;
  v_full_name text;
  v_company_name text;
  v_slug text;
begin
  v_role := case
    when new.raw_user_meta_data ->> 'role' = 'employer' then 'employer'
    else 'job_seeker'
  end;
  v_full_name := nullif(btrim(new.raw_user_meta_data ->> 'full_name'), '');
  v_company_name := nullif(btrim(new.raw_user_meta_data ->> 'company_name'), '');

  insert into public.profiles (id, email, full_name, role, company_name)
  values (new.id, coalesce(new.email, ''), v_full_name, v_role, v_company_name)
  on conflict (id) do nothing;

  if v_role = 'job_seeker' then
    insert into public.candidate_profiles (user_id)
    values (new.id)
    on conflict (user_id) do nothing;
  elsif v_role = 'employer' and v_company_name is not null then
    v_slug := trim(both '-' from regexp_replace(lower(v_company_name), '[^a-z0-9]+', '-', 'g'));
    if v_slug = '' then
      v_slug := 'company';
    end if;

    insert into public.companies (
      owner_id, name, slug, corporate_email, is_verified, verification_status
    )
    values (
      new.id,
      v_company_name,
      left(v_slug, 50) || '-' || left(new.id::text, 8),
      coalesce(new.email, ''),
      false,
      'unverified'
    )
    on conflict (slug) do nothing;
  end if;

  return new;
end;
$function$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

-- 3. Backfill profiles/candidate profiles for Auth users created before the
-- trigger existed. Existing admin roles are never overwritten.
insert into public.profiles (id, email, full_name, role, company_name)
select
  u.id,
  coalesce(u.email, ''),
  nullif(btrim(u.raw_user_meta_data ->> 'full_name'), ''),
  case when u.raw_user_meta_data ->> 'role' = 'employer'
    then 'employer' else 'job_seeker' end,
  nullif(btrim(u.raw_user_meta_data ->> 'company_name'), '')
from auth.users u
on conflict (id) do nothing;

insert into public.candidate_profiles (user_id)
select p.id
from public.profiles p
where p.role = 'job_seeker'
on conflict (user_id) do nothing;

insert into public.companies (
  owner_id, name, slug, corporate_email, is_verified, verification_status
)
select
  p.id,
  p.company_name,
  left(
    trim(both '-' from regexp_replace(lower(p.company_name), '[^a-z0-9]+', '-', 'g')),
    50
  ) || '-' || left(p.id::text, 8),
  p.email,
  false,
  'unverified'
from public.profiles p
where p.role = 'employer'
  and p.company_name is not null
  and btrim(p.company_name) <> ''
  and not exists (
    select 1 from public.companies c where c.owner_id = p.id
  )
on conflict (slug) do nothing;

-- 4. Explicit Data API grants. These grants do not disable or bypass RLS.
grant select on
  public.jobs,
  public.companies,
  public.posts,
  public.affiliate_links,
  public.ad_slots,
  public.quizzes,
  public.certificates,
  public.job_categories,
  public.certifications_catalog
to anon;

grant insert on
  public.job_reports,
  public.analytics_events,
  public.newsletter_subscribers,
  public.contact_messages
to anon;

grant select, insert, update, delete
on all tables in schema public
to authenticated;

grant all privileges
on all tables in schema public
to service_role;

grant usage, select
on all sequences in schema public
to anon, authenticated;

grant all privileges
on all sequences in schema public
to service_role;

-- Policies call is_admin(); grant the API roles permission to execute it.
grant execute on function public.is_admin()
to anon, authenticated, service_role;

grant execute on function public.expire_outdated_jobs()
to service_role;

-- 5. Required Storage buckets: candidate CVs stay private.
insert into storage.buckets (
  id, name, public, file_size_limit, allowed_mime_types
)
values
  (
    'candidate-cvs',
    'candidate-cvs',
    false,
    5242880,
    array[
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ]
  ),
  (
    'profile-media',
    'profile-media',
    true,
    2097152,
    array['image/jpeg', 'image/png', 'image/webp']
  )
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- 6. Tell PostgREST to reload its schema and privilege cache.
notify pgrst, 'reload schema';

-- Gulf Opportunities — security function hardening (0004)
-- Keep trigger-only and maintenance SECURITY DEFINER functions off the public RPC API.
-- is_admin() remains executable by anon/authenticated because RLS policies call it.

alter function public.set_updated_at()
  set search_path = pg_catalog;

revoke execute on function public.handle_new_auth_user()
  from public, anon, authenticated;

revoke execute on function public.expire_outdated_jobs()
  from public, anon, authenticated;

grant execute on function public.expire_outdated_jobs()
  to service_role;

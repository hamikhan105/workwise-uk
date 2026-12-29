-- Gulf Opportunities — authenticated user-scoped Storage permissions (0005)
-- CV/profile uploads use the caller's Supabase Auth JWT and never need a service-role key.
-- Every user's objects are confined to a first-level folder matching auth.uid().

drop policy if exists "Gulf candidates upload own CVs" on storage.objects;
create policy "Gulf candidates upload own CVs"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'candidate-cvs'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);

drop policy if exists "Gulf candidates read own CVs" on storage.objects;
create policy "Gulf candidates read own CVs"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'candidate-cvs'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);

drop policy if exists "Gulf candidates delete own CVs" on storage.objects;
create policy "Gulf candidates delete own CVs"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'candidate-cvs'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);

drop policy if exists "Gulf users upload own profile media" on storage.objects;
create policy "Gulf users upload own profile media"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'profile-media'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);

drop policy if exists "Gulf users delete own profile media" on storage.objects;
create policy "Gulf users delete own profile media"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'profile-media'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);

notify pgrst, 'reload schema';

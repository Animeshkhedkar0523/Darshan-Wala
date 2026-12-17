-- Create Storage Buckets: public-media (public), traveller-docs (private), invoices (private)
insert into storage.buckets (id, name, public)
values
  ('public-media', 'public-media', true),
  ('traveller-docs', 'traveller-docs', false),
  ('invoices', 'invoices', false)
on conflict (id) do nothing;

-- public-media policies: anyone can read; admin & staff can upload/update
create policy "Public read public-media" on storage.objects
for select to public using (bucket_id = 'public-media');

create policy "Admin/staff insert public-media" on storage.objects
for insert to authenticated with check (
  bucket_id = 'public-media' and public.current_user_role() in ('admin', 'staff')
);

create policy "Admin delete public-media" on storage.objects
for delete to authenticated using (
  bucket_id = 'public-media' and public.current_user_role() = 'admin'
);

-- traveller-docs policies: customers access only their own {user_id}/ folder; admin/staff via signed URLs
create policy "Customers upload own traveller docs" on storage.objects
for insert to authenticated with check (
  bucket_id = 'traveller-docs' and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Customers read own traveller docs" on storage.objects
for select to authenticated using (
  bucket_id = 'traveller-docs' and (
    (storage.foldername(name))[1] = auth.uid()::text
    or public.current_user_role() in ('admin', 'staff')
  )
);

-- invoices policies: customers read only their own booking invoices; admin manages
create policy "Admin manage invoices bucket" on storage.objects
for all to authenticated using (
  bucket_id = 'invoices' and public.current_user_role() = 'admin'
) with check (
  bucket_id = 'invoices' and public.current_user_role() = 'admin'
);

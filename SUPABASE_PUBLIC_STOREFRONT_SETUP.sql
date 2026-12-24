-- eYuMie CUSTOMER-FACING BACKEND ONLY
-- This script deliberately creates no staff, warehouse, barcode, employee,
-- inventory-operation, supplier, or internal business-management objects.
-- Run in the Supabase SQL Editor after reviewing for your project.

create table if not exists public.customer_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.customer_profiles enable row level security;
revoke all on public.customer_profiles from anon;
grant select, update on public.customer_profiles to authenticated;
drop policy if exists "Customers read own profile" on public.customer_profiles;
create policy "Customers read own profile" on public.customer_profiles
  for select to authenticated using (auth.uid() = id);
drop policy if exists "Customers update own profile" on public.customer_profiles;
create policy "Customers update own profile" on public.customer_profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create or replace function public.handle_new_customer_profile()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.customer_profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'phone')
  on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created_customer_profile on auth.users;
create trigger on_auth_user_created_customer_profile
  after insert on auth.users
  for each row execute procedure public.handle_new_customer_profile();

-- This is the public catalogue contract. Put only customer-safe fields here.
-- Never add internal cost, supplier, bin/shelf, stock movement, barcode,
-- employee, warehouse, or admin-only columns to this public table/view.
create table if not exists public.storefront_products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  tag text not null default 'Recommended',
  price_label text not null default 'Price to be confirmed',
  image_url text,
  availability text not null default 'Available',
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.storefront_products enable row level security;
revoke all on public.storefront_products from anon, authenticated;
grant select on public.storefront_products to anon, authenticated;
drop policy if exists "Public can read published storefront products" on public.storefront_products;
create policy "Public can read published storefront products" on public.storefront_products
  for select to anon, authenticated using (is_published = true);
-- Manage catalogue records through a trusted server/admin workflow only.

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (char_length(email) <= 320),
  subscribed_at timestamptz not null default now()
);
alter table public.newsletter_subscribers enable row level security;
revoke all on public.newsletter_subscribers from anon, authenticated;
grant insert on public.newsletter_subscribers to anon, authenticated;
drop policy if exists "Visitors may subscribe with an email" on public.newsletter_subscribers;
create policy "Visitors may subscribe with an email" on public.newsletter_subscribers
  for insert to anon, authenticated
  with check (email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+[.][A-Z]{2,}$');

-- Important: do not create public policies for internal operational tables.
-- Keep payment secrets and privileged service-role keys on a trusted server only.

-- IITian's Chinmay Academy: enquiries, video course store, payments and access.
-- Row level security is on for every table. The browser (publishable key) can only
-- read published course listings and a student's own records. Everything sensitive
-- is written by the Next.js server using the secret key.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  phone text,
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now()
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  source text not null check (source in ('contact', 'demo')),
  name text not null,
  phone text not null,
  email text,
  student_class text,
  details jsonb not null default '{}'::jsonb,
  status text not null default 'new',
  created_at timestamptz not null default now()
);
create index leads_created_at_idx on public.leads (created_at desc);

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null default '',
  description text not null default '',
  price_paise integer not null check (price_paise >= 100),
  thumbnail text not null default '/media/photos/classroom-board.webp',
  category text not null default 'General',
  highlights text[] not null default '{}',
  access_days integer check (access_days > 0), -- null = no expiry
  is_sample boolean not null default false,
  published boolean not null default false,
  sort integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  slug text not null,
  title text not null,
  module text not null default 'Lessons',
  is_preview boolean not null default false,
  position integer not null default 0,
  unique (course_id, slug)
);

-- Kept apart from `lessons` so video ids are never exposed through the public API.
create table public.lesson_videos (
  lesson_id uuid primary key references public.lessons (id) on delete cascade,
  provider text not null check (provider in ('youtube', 'bunny', 'vdocipher', 'supabase')),
  asset_id text not null
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete restrict,
  course_id uuid not null references public.courses (id) on delete restrict,
  amount_paise integer not null,
  razorpay_order_id text not null unique,
  razorpay_payment_id text,
  status text not null default 'created' check (status in ('created', 'paid', 'refunded')),
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
create index orders_user_idx on public.orders (user_id);
create index orders_course_idx on public.orders (course_id);

create table public.enrollments (
  user_id uuid not null references auth.users (id) on delete cascade,
  course_id uuid not null references public.courses (id) on delete cascade,
  order_id uuid references public.orders (id),
  created_at timestamptz not null default now(),
  expires_at timestamptz,
  primary key (user_id, course_id)
);
create index enrollments_course_idx on public.enrollments (course_id);
create index enrollments_order_idx on public.enrollments (order_id);

alter table public.profiles enable row level security;
alter table public.leads enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_videos enable row level security;
alter table public.orders enable row level security;
alter table public.enrollments enable row level security;

create policy "read own profile" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "update own profile" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
-- Students may edit their name and phone, never their role.
revoke update on public.profiles from anon, authenticated;
grant update (full_name, phone) on public.profiles to authenticated;

create policy "read published courses" on public.courses
  for select to anon, authenticated using (published);
create policy "read lessons of published courses" on public.lessons
  for select to anon, authenticated
  using (exists (select 1 from public.courses c where c.id = course_id and c.published));
create policy "read own orders" on public.orders
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "read own enrollments" on public.enrollments
  for select to authenticated using ((select auth.uid()) = user_id);
-- No policies on leads or lesson_videos: only the server (secret key) can reach them.

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users for each row execute function public.handle_new_user();

-- Marks an order paid and grants access in one transaction. Safe to call twice
-- (the browser callback and the Razorpay webhook can both arrive).
create function public.fulfill_order(p_razorpay_order_id text, p_payment_id text) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_order public.orders%rowtype;
  v_days integer;
begin
  select * into v_order from public.orders where razorpay_order_id = p_razorpay_order_id for update;
  if not found then raise exception 'unknown order'; end if;
  if v_order.status <> 'created' then return; end if;

  update public.orders
     set status = 'paid', razorpay_payment_id = p_payment_id, paid_at = now()
   where id = v_order.id;

  select access_days into v_days from public.courses where id = v_order.course_id;
  insert into public.enrollments (user_id, course_id, order_id, expires_at)
  values (v_order.user_id, v_order.course_id, v_order.id,
          case when v_days is null then null else now() + make_interval(days => v_days) end)
  on conflict (user_id, course_id) do update
    set order_id = excluded.order_id, expires_at = excluded.expires_at;
end;
$$;
revoke execute on function public.fulfill_order(text, text) from public, anon, authenticated;
grant execute on function public.fulfill_order(text, text) to service_role;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- Private bucket, only used if videos are hosted on Supabase Storage.
insert into storage.buckets (id, name, public)
values ('course-videos', 'course-videos', false)
on conflict (id) do nothing;

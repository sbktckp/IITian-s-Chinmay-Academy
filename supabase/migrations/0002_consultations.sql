-- Paid academic consultancy (₹1,499). The student pays first, then sends a
-- preferred date and time; the team replies within 12 hours.
-- Written only by the Next.js server with the secret key: no policies, so the
-- browser can never read or change these rows.

create table public.consultations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  student_class text,
  goal text,
  amount_paise integer not null check (amount_paise >= 100),
  razorpay_order_id text not null unique,
  razorpay_payment_id text,
  -- Random secret returned to the buyer's browser: proves they may send the slot.
  access_token text not null,
  status text not null default 'created' check (status in ('created', 'paid', 'refunded')),
  preferred_date date,
  preferred_time text,
  preferred_mode text,
  notes text,
  created_at timestamptz not null default now(),
  paid_at timestamptz,
  slot_submitted_at timestamptz
);
create index consultations_created_at_idx on public.consultations (created_at desc);
alter table public.consultations enable row level security;

-- A paid booking with its chosen slot is also filed as a lead, so it shows up
-- wherever the team already reads enquiries.
alter table public.leads drop constraint leads_source_check;
alter table public.leads add constraint leads_source_check check (source in ('contact', 'demo', 'consultation'));

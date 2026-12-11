-- Work board: the academy raises tech and non-tech requests from the admin
-- panel, the developer plans them with a status and a target date, and every
-- change is kept as a timeline. Finished work moves to history.
-- Written only by the Next.js server after it checks the admin role: no
-- policies, so the browser can never read or change these rows.

create table public.work_items (
  id uuid primary key default gen_random_uuid(),
  track text not null check (track in ('tech', 'non_tech')),
  title text not null check (char_length(title) between 1 and 200),
  details text not null default '' check (char_length(details) <= 5000),
  tags text[] not null default '{}' check (cardinality(tags) <= 12),
  priority text not null default 'normal' check (priority in ('low', 'normal', 'high', 'urgent')),
  status text not null default 'requested'
    check (status in ('requested', 'planned', 'in_progress', 'needs_input', 'in_review', 'testing', 'done', 'wont_do')),
  -- When the person asking needs it by, and when the developer expects to finish.
  needed_by date,
  due_date date,
  created_by uuid references auth.users (id) on delete set null,
  created_by_name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz
);
create index work_items_open_idx on public.work_items (status, updated_at desc);
alter table public.work_items enable row level security;

create table public.work_updates (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.work_items (id) on delete cascade,
  author_id uuid references auth.users (id) on delete set null,
  author_name text not null default '',
  kind text not null check (kind in ('created', 'comment', 'status', 'due', 'edit')),
  -- For a status change: the new status; for a date change: the new date or ''.
  value text,
  body text not null default '' check (char_length(body) <= 2000),
  created_at timestamptz not null default now()
);
create index work_updates_item_idx on public.work_updates (item_id, created_at);
alter table public.work_updates enable row level security;

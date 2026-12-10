-- Lets the team track bookings and enquiries from the admin panel.
-- Admins are profiles with role = 'admin'; the panel reads and writes these
-- tables only from the server, after checking that role.

alter table public.consultations
  add column team_status text not null default 'new'
    check (team_status in ('new', 'contacted', 'confirmed', 'completed', 'cancelled', 'refunded')),
  add column team_note text;

update public.leads set status = 'new' where status not in ('new', 'contacted', 'converted', 'closed');
alter table public.leads
  add constraint leads_status_check check (status in ('new', 'contacted', 'converted', 'closed')),
  add column team_note text;

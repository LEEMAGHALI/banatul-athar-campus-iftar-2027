-- BANĀTUL ATHAR Campus Iftar Project 2027
-- This table is a manually maintained public fundraising summary.
-- A simple Paystack Payment Page link does NOT automatically verify payments or update this row.

create table if not exists public.campaign_stats (
  id integer primary key default 1 check (id = 1),
  amount_raised numeric(12,2) not null default 0 check (amount_raised >= 0),
  target_amount numeric(12,2) not null default 50000 check (target_amount > 0),
  beneficiary_schools integer not null default 5 check (beneficiary_schools >= 0),
  updated_at timestamptz not null default now()
);

insert into public.campaign_stats (id, amount_raised, target_amount, beneficiary_schools)
values (1, 0, 50000, 5)
on conflict (id) do nothing;

alter table public.campaign_stats enable row level security;

drop policy if exists "Public can read campaign stats" on public.campaign_stats;
create policy "Public can read campaign stats"
on public.campaign_stats for select
to anon, authenticated
using (true);

-- No public insert/update/delete policy is created.
-- Update the fundraising total manually from the Supabase SQL Editor after reconciling donations.
-- Example:
-- update public.campaign_stats
-- set amount_raised = 1250, updated_at = now()
-- where id = 1;

create table contacts (
  id uuid primary key default gen_random_uuid(),
  nome text,
  email text unique,
  telefone text,
  utm_source text,
  utm_campaign text,
  utm_content text,
  utm_medium text,
  utm_term text,
  fbclid text,
  gclid text,
  status text default 'lead_frio',
  created_at timestamptz default now()
);

create table events (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid references contacts(id) on delete set null,
  type text not null,
  source text,
  event_id text,
  metadata jsonb,
  created_at timestamptz default now()
);
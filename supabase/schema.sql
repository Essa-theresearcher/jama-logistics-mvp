create extension if not exists pgcrypto;

create table if not exists trucks (
  id uuid primary key default gen_random_uuid(),
  plate_number text not null,
  make_model text,
  status text default 'available' check (status in ('available', 'on_route', 'maintenance')),
  created_at timestamptz default now()
);

create table if not exists drivers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  license_number text,
  phone text,
  status text default 'available' check (status in ('available', 'on_route', 'standby')),
  created_at timestamptz default now()
);

create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_name text,
  phone text,
  country text default 'Zambia',
  created_at timestamptz default now()
);

create table if not exists loads (
  id uuid primary key default gen_random_uuid(),
  load_ref text unique,
  client_id uuid references clients(id),
  driver_id uuid references drivers(id),
  truck_id uuid references trucks(id),
  origin text not null,
  destination text not null,
  cargo_type text,
  amount_zmw numeric default 0,
  status text default 'pending' check (status in ('pending', 'in_transit', 'delivered', 'cancelled')),
  departure_date date,
  delivery_date date,
  notes text,
  created_at timestamptz default now()
);

create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('income', 'expense')),
  category text,
  description text not null,
  amount_zmw numeric not null,
  payment_method text check (payment_method in ('mobile_money', 'cash', 'bank_transfer')),
  load_id uuid references loads(id),
  transaction_date date default current_date,
  created_at timestamptz default now()
);

alter table trucks enable row level security;
alter table drivers enable row level security;
alter table clients enable row level security;
alter table loads enable row level security;
alter table transactions enable row level security;

create policy "auth users full access trucks" on trucks for all to authenticated using (true) with check (true);
create policy "auth users full access drivers" on drivers for all to authenticated using (true) with check (true);
create policy "auth users full access clients" on clients for all to authenticated using (true) with check (true);
create policy "auth users full access loads" on loads for all to authenticated using (true) with check (true);
create policy "auth users full access tx" on transactions for all to authenticated using (true) with check (true);

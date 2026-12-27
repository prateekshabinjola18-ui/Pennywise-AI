create type public.entry_type as enum ('income', 'expense');

-- 1. CURRENCIES
create table public.currencies (
  code text primary key check (code ~ '^[A-Z]{3}$'),
  name text not null,
  symbol text not null,
  decimal_digits smallint not null check (decimal_digits between 0 and 3)
);

-- 2. PROFILES
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text check (char_length(full_name) between 1 and 100),
  preferred_currency text references public.currencies (code),
  created_at timestamptz not null default now(),
  unique (id, preferred_currency)
);

-- 3. CATEGORIES (user_id is null = shared default)
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 50),
  type public.entry_type not null,
  icon text check (char_length(icon) between 1 and 50),
  user_id uuid references auth.users (id) on delete cascade,
  unique (id, type)
);
create index categories_user_id_idx on public.categories (user_id);

-- 4. TRANSACTIONS
create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  category_id uuid not null,
  amount numeric not null check (amount > 0 and amount < 1000000000000),
  currency text not null references public.currencies (code),
  type public.entry_type not null,
  description text check (char_length(btrim(description)) between 1 and 200),
  merchant text check (char_length(merchant) between 1 and 100),
  payment_method text check (char_length(payment_method) between 1 and 50),
  transaction_date date not null
    check (transaction_date between '2000-01-01' and '2100-12-31'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- The entry must use the user's own currency, which also locks it.
  foreign key (user_id, currency)
    references public.profiles (id, preferred_currency),
  -- An expense can't use an income category, or the reverse.
  foreign key (category_id, type) references public.categories (id, type)
);
create index transactions_user_date_idx
  on public.transactions (user_id, transaction_date desc);
create index transactions_user_category_idx
  on public.transactions (user_id, category_id);

-- 5. BUDGETS (category_id is null = whole month)
create table public.budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  category_id uuid,
  -- Always 'expense'. It exists so the foreign key below can check the type.
  category_type public.entry_type not null
    generated always as ('expense'::public.entry_type) stored,
  amount numeric not null check (amount > 0 and amount < 1000000000000),
  currency text not null references public.currencies (code),
  month smallint not null check (month between 1 and 12),
  year smallint not null check (year between 2000 and 2100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (user_id, currency)
    references public.profiles (id, preferred_currency),
  foreign key (category_id, category_type)
    references public.categories (id, type),
  unique nulls not distinct (user_id, category_id, month, year)
);

-- Turn on RLS straight away: with no policies yet, nobody gets in.
alter table public.currencies enable row level security;
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.transactions enable row level security;
alter table public.budgets enable row level security;

-- TRIGGER A: reject amounts with too many decimals for the currency.
create function public.check_amount_decimals()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  digits smallint;
begin
  select c.decimal_digits into digits
  from public.currencies c
  where c.code = new.currency;

  if digits is null then
    raise exception 'Unknown currency' using errcode = 'foreign_key_violation';
  end if;

  if new.amount <> round(new.amount, digits) then
    raise exception 'Amount has too many decimals: % allows %', new.currency, digits
      using errcode = 'check_violation';
  end if;

  -- Same value, tidy form: 450.5 becomes 450.50. Nothing is lost here.
  new.amount := round(new.amount, digits);
  return new;
end;
$$;

create trigger transactions_check_amount
  before insert or update on public.transactions
  for each row execute function public.check_amount_decimals();
create trigger budgets_check_amount
  before insert or update on public.budgets
  for each row execute function public.check_amount_decimals();

-- TRIGGER B: refresh updated_at on every edit.
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger transactions_set_updated_at
  before update on public.transactions
  for each row execute function public.set_updated_at();
create trigger budgets_set_updated_at
  before update on public.budgets
  for each row execute function public.set_updated_at();

-- TRIGGER C: create a profile when someone signs up.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    nullif(left(btrim(new.raw_user_meta_data ->> 'full_name'), 100), '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Give a profile to anyone who already has an account.
insert into public.profiles (id)
select id from auth.users
on conflict (id) do nothing;

-- Triggers still run, but nobody can call these functions directly.
revoke execute on function
  public.check_amount_decimals(), public.set_updated_at(), public.handle_new_user()
  from public, anon, authenticated;

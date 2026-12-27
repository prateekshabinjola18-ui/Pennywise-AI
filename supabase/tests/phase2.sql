-- Phase 2 security and data rule tests.
-- Everything runs in one transaction that is rolled back at the end, so the
-- two test users and all their rows never stay in the database.
begin;

create temp table results (
  id int generated always as identity, test text, passed boolean, got text
);

-- Runs one statement as a signed-in user (or anon when who is null).
-- Returns 'ok <rows>' or the Postgres error code.
create function pg_temp.attempt(who uuid, statement text)
returns text language plpgsql as $$
declare
  me text := current_user;
  role_name text := case when who is null then 'anon' else 'authenticated' end;
  n bigint;
begin
  perform set_config('request.jwt.claim.sub', coalesce(who::text, ''), true);
  perform set_config('request.jwt.claims',
    json_build_object('sub', who, 'role', role_name)::text, true);
  begin
    execute format('set local role %I', role_name);
    execute statement;
    get diagnostics n = row_count;
    execute format('set local role %I', me);
    return 'ok ' || n;
  exception when others then
    return sqlstate;
  end;
end;
$$;

create function pg_temp.expect(test text, want text, got text)
returns void language sql as $$
  insert into results (test, passed, got) values (test, want = got, got);
$$;

do $$
declare
  a uuid := gen_random_uuid();
  b uuid := gen_random_uuid();
  food uuid; salary uuid; b_private uuid; a_private uuid;
  tx text := 'insert into public.transactions (user_id, category_id, amount, currency, type, transaction_date) values (%L, %L, %s, %L, %L, ''2026-12-01'')';
  bg text := 'insert into public.budgets (user_id, category_id, amount, currency, month, year) values (%L, %L, %s, %L, %s, 2026)';
  -- Error codes
  denied text := '42501'; bad_value text := '23514';
  bad_link text := '23503'; duplicate text := '23505';
  t text;
begin
  select id into food from public.categories where name = 'Groceries' and user_id is null;
  select id into salary from public.categories where name = 'Salary' and user_id is null;

  insert into auth.users (id, raw_user_meta_data)
  values (a, '{"full_name": "Test A"}'), (b, '{}');
  perform pg_temp.expect('new users automatically get a profile', '2',
    (select count(*)::text from public.profiles where id in (a, b)));

  -- Setup
  perform pg_temp.expect('entry refused before a currency is chosen', bad_link,
    pg_temp.attempt(a, format(tx, a, food, '5', 'INR', 'expense')));
  perform pg_temp.expect('A chooses INR', 'ok 1', pg_temp.attempt(a,
    format('update public.profiles set preferred_currency = ''INR'' where id = %L', a)));
  perform pg_temp.expect('B chooses JPY', 'ok 1', pg_temp.attempt(b,
    format('update public.profiles set preferred_currency = ''JPY'' where id = %L', b)));
  perform pg_temp.expect('A creates a private category', 'ok 1', pg_temp.attempt(a,
    format('insert into public.categories (user_id, name, type) values (%L, ''A private'', ''expense'')', a)));
  perform pg_temp.expect('B creates a private category', 'ok 1', pg_temp.attempt(b,
    format('insert into public.categories (user_id, name, type) values (%L, ''B private'', ''expense'')', b)));
  select id into a_private from public.categories where user_id = a;
  select id into b_private from public.categories where user_id = b;
  perform pg_temp.expect('A saves an entry without a description', 'ok 1',
    pg_temp.attempt(a, format(tx, a, food, '450.5', 'INR', 'expense')));
  perform pg_temp.expect('it is stored exactly as 450.50', '450.50',
    (select amount::text from public.transactions where user_id = a));
  perform pg_temp.expect('A uses their own category', 'ok 1',
    pg_temp.attempt(a, format(tx, a, a_private, '10', 'INR', 'expense')));
  perform pg_temp.expect('B saves an entry', 'ok 1',
    pg_temp.attempt(b, format(tx, b, b_private, '500', 'JPY', 'expense')));
  perform pg_temp.expect('A creates a category budget', 'ok 1',
    pg_temp.attempt(a, format(bg, a, food, '5000', 'INR', 1)));
  perform pg_temp.expect('A creates a budget for their own category', 'ok 1',
    pg_temp.attempt(a, format(bg, a, a_private, '5000', 'INR', 1)));
  perform pg_temp.expect('A creates a whole-month budget', 'ok 1',
    pg_temp.attempt(a, format(bg, a, null, '9000', 'INR', 1)));
  perform pg_temp.expect('B creates a budget', 'ok 1',
    pg_temp.attempt(b, format(bg, b, null, '9000', 'JPY', 1)));

  -- A against B's rows
  foreach t in array array['transactions', 'budgets', 'categories'] loop
    perform pg_temp.expect('A can''t read B''s ' || t, 'ok 0', pg_temp.attempt(a,
      format('select 1 from public.%I where user_id = %L', t, b)));
    perform pg_temp.expect('A can''t edit B''s ' || t, 'ok 0', pg_temp.attempt(a,
      format('update public.%I set %s where user_id = %L', t,
        case when t = 'categories' then 'name = ''hacked''' else 'amount = 1' end, b)));
    perform pg_temp.expect('A can''t delete B''s ' || t, 'ok 0', pg_temp.attempt(a,
      format('delete from public.%I where user_id = %L', t, b)));
  end loop;
  perform pg_temp.expect('A can''t read B''s profile', 'ok 0', pg_temp.attempt(a,
    format('select 1 from public.profiles where id = %L', b)));
  perform pg_temp.expect('A can''t edit B''s profile', 'ok 0', pg_temp.attempt(a,
    format('update public.profiles set full_name = ''x'' where id = %L', b)));
  perform pg_temp.expect('A can''t use B''s category in an entry', denied,
    pg_temp.attempt(a, format(tx, a, b_private, '5', 'INR', 'expense')));
  perform pg_temp.expect('A can''t use B''s category in a budget', denied,
    pg_temp.attempt(a, format(bg, a, b_private, '5', 'INR', 2)));
  perform pg_temp.expect('A can''t switch an entry to B''s category', denied,
    pg_temp.attempt(a, format('update public.transactions set category_id = %L', b_private)));
  perform pg_temp.expect('A can''t switch a budget to B''s category', denied,
    pg_temp.attempt(a, format('update public.budgets set category_id = %L where category_id is null', b_private)));
  perform pg_temp.expect('A can''t create an entry as B', denied,
    pg_temp.attempt(a, format(tx, b, food, '5', 'JPY', 'expense')));
  perform pg_temp.expect('A can''t create a budget as B', denied,
    pg_temp.attempt(a, format(bg, b, food, '5', 'JPY', 2)));
  perform pg_temp.expect('A can''t create a category as B', denied, pg_temp.attempt(a,
    format('insert into public.categories (user_id, name, type) values (%L, ''x'', ''expense'')', b)));

  -- anon, defaults and functions
  foreach t in array array['currencies', 'profiles', 'categories', 'transactions', 'budgets'] loop
    perform pg_temp.expect('anon can''t read ' || t, denied,
      pg_temp.attempt(null, format('select 1 from public.%I', t)));
  end loop;
  perform pg_temp.expect('A can read currencies', 'ok 57',
    pg_temp.attempt(a, 'select 1 from public.currencies'));
  perform pg_temp.expect('A can''t edit currencies', denied,
    pg_temp.attempt(a, 'update public.currencies set symbol = ''x'''));
  perform pg_temp.expect('A can''t delete currencies', denied,
    pg_temp.attempt(a, 'delete from public.currencies'));
  perform pg_temp.expect('A can''t edit default categories', 'ok 0',
    pg_temp.attempt(a, 'update public.categories set name = ''x'' where user_id is null'));
  perform pg_temp.expect('A can''t delete default categories', 'ok 0',
    pg_temp.attempt(a, 'delete from public.categories where user_id is null'));
  perform pg_temp.expect('A can''t create default categories', denied, pg_temp.attempt(a,
    'insert into public.categories (user_id, name, type) values (null, ''x'', ''expense'')'));
  perform pg_temp.expect('A can''t call the signup function', denied,
    pg_temp.attempt(a, 'select public.handle_new_user()'));

  -- Money and data rules
  foreach t in array array['-5', '0', '10.999', '10.9996', '1000000000000', '''NaN'''] loop
    perform pg_temp.expect(t || ' INR is rejected', bad_value,
      pg_temp.attempt(a, format(tx, a, food, t, 'INR', 'expense')));
  end loop;
  perform pg_temp.expect('5.5 JPY is rejected', bad_value,
    pg_temp.attempt(b, format(tx, b, food, '5.5', 'JPY', 'expense')));
  perform pg_temp.expect('negative budget is rejected', bad_value,
    pg_temp.attempt(a, format(bg, a, food, '-5', 'INR', 2)));
  perform pg_temp.expect('budget of 10.999 INR is rejected', bad_value,
    pg_temp.attempt(a, format(bg, a, food, '10.999', 'INR', 2)));
  perform pg_temp.expect('month 13 is rejected', bad_value,
    pg_temp.attempt(a, format(bg, a, food, '5', 'INR', 13)));
  perform pg_temp.expect('duplicate category budget is rejected', duplicate,
    pg_temp.attempt(a, format(bg, a, food, '1', 'INR', 1)));
  perform pg_temp.expect('duplicate whole-month budget is rejected', duplicate,
    pg_temp.attempt(a, format(bg, a, null, '1', 'INR', 1)));
  perform pg_temp.expect('entry in another currency is rejected', bad_link,
    pg_temp.attempt(a, format(tx, a, food, '5', 'USD', 'expense')));
  perform pg_temp.expect('budget in another currency is rejected', bad_link,
    pg_temp.attempt(a, format(bg, a, food, '5', 'USD', 2)));
  perform pg_temp.expect('expense can''t use an income category', bad_link,
    pg_temp.attempt(a, format(tx, a, salary, '5', 'INR', 'expense')));
  perform pg_temp.expect('budget can''t use an income category', bad_link,
    pg_temp.attempt(a, format(bg, a, salary, '5', 'INR', 2)));
  perform pg_temp.expect('currency is locked once entries exist', bad_link, pg_temp.attempt(a,
    format('update public.profiles set preferred_currency = ''USD'' where id = %L', a)));
  perform pg_temp.expect('a category in use can''t be deleted', bad_link, pg_temp.attempt(a,
    format('delete from public.categories where id = %L', a_private)));
  perform pg_temp.expect('10.60 + 5.70 = 16.30', '16.30', (10.60 + 5.70)::text);

  -- updated_at: now() is fixed inside a transaction, so start from an old time.
  alter table public.transactions disable trigger transactions_set_updated_at;
  update public.transactions set updated_at = '2020-01-01' where user_id = a;
  alter table public.transactions enable trigger transactions_set_updated_at;
  perform pg_temp.attempt(a, 'update public.transactions set merchant = ''Shop''');
  perform pg_temp.expect('updated_at refreshes on edit', '2',
    (select count(*)::text from public.transactions where user_id = a and updated_at = now()));

  -- Deleting a user removes everything they own, and nothing of B's.
  delete from auth.users where id = a;
  perform pg_temp.expect('deleting A removes all of A''s rows', '0', (
    (select count(*) from public.profiles where id = a)
    + (select count(*) from public.categories where user_id = a)
    + (select count(*) from public.transactions where user_id = a)
    + (select count(*) from public.budgets where user_id = a))::text);
  perform pg_temp.expect('B''s rows are untouched', '4', (
    (select count(*) from public.profiles where id = b)
    + (select count(*) from public.categories where user_id = b and name = 'B private')
    + (select count(*) from public.transactions where user_id = b and amount = 500)
    + (select count(*) from public.budgets where user_id = b and amount = 9000))::text);
end;
$$;

select count(*) filter (where passed) as passed,
  count(*) filter (where not passed) as failed,
  coalesce(string_agg(test || ' (got ' || got || ')', '; ' order by id)
    filter (where not passed), 'none') as failures,
  string_agg(test, '; ' order by id) filter (where passed) as passed_tests
from results;

rollback;

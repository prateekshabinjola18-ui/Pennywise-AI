-- PERMISSIONS: remove everything, then add back only what is needed.
revoke all on public.currencies, public.profiles, public.categories,
  public.transactions, public.budgets
  from public, anon, authenticated;

grant select on public.currencies, public.profiles, public.categories,
  public.transactions, public.budgets
  to authenticated;

grant update (full_name, preferred_currency) on public.profiles to authenticated;

grant insert (user_id, name, type, icon), update (name, icon), delete
  on public.categories to authenticated;

grant
  insert (user_id, category_id, amount, currency, type, description,
          merchant, payment_method, transaction_date),
  update (category_id, amount, type, description,
          merchant, payment_method, transaction_date),
  delete
  on public.transactions to authenticated;

grant
  insert (user_id, category_id, amount, currency, month, year),
  update (category_id, amount, month, year),
  delete
  on public.budgets to authenticated;

-- CURRENCIES: everyone signed in can read them.
create policy "Signed-in users can read currencies"
  on public.currencies for select to authenticated
  using (true);

-- PROFILES: your own only. The signup trigger creates them.
create policy "Users can read their own profile"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()));

create policy "Users can update their own profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- CATEGORIES: read defaults and your own, change only your own.
create policy "Users can read default and own categories"
  on public.categories for select to authenticated
  using (user_id is null or user_id = (select auth.uid()));

create policy "Users can create their own categories"
  on public.categories for insert to authenticated
  with check (user_id = (select auth.uid()));

create policy "Users can update their own categories"
  on public.categories for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "Users can delete their own categories"
  on public.categories for delete to authenticated
  using (user_id = (select auth.uid()));

-- TRANSACTIONS: your own only, with a default category or one of yours.
create policy "Users can read their own transactions"
  on public.transactions for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Users can create their own transactions"
  on public.transactions for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.categories c
      where c.id = transactions.category_id
        and (c.user_id is null or c.user_id = (select auth.uid()))
    )
  );

create policy "Users can update their own transactions"
  on public.transactions for update to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.categories c
      where c.id = transactions.category_id
        and (c.user_id is null or c.user_id = (select auth.uid()))
    )
  );

create policy "Users can delete their own transactions"
  on public.transactions for delete to authenticated
  using (user_id = (select auth.uid()));

-- BUDGETS: your own only, for the whole month (no category), a default
-- category or one of yours.
create policy "Users can read their own budgets"
  on public.budgets for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Users can create their own budgets"
  on public.budgets for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and (
      budgets.category_id is null
      or exists (
        select 1 from public.categories c
        where c.id = budgets.category_id
          and (c.user_id is null or c.user_id = (select auth.uid()))
      )
    )
  );

create policy "Users can update their own budgets"
  on public.budgets for update to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and (
      budgets.category_id is null
      or exists (
        select 1 from public.categories c
        where c.id = budgets.category_id
          and (c.user_id is null or c.user_id = (select auth.uid()))
      )
    )
  );

create policy "Users can delete their own budgets"
  on public.budgets for delete to authenticated
  using (user_id = (select auth.uid()));

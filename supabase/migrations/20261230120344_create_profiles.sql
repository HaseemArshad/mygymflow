create table public.profiles (
    id uuid not null default auth.uid(),
    display_name text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint profiles_pkey primary key (id),
    constraint profiles_auth_user_fkey foreign key (id)
        references auth.users (id) on delete cascade,
    constraint profiles_display_name_check check (
        display_name is null or (
            char_length(display_name) between 1 and 80
            and display_name = btrim(display_name)
            and display_name !~ '^[[:space:]]*$'
            and display_name !~ '[[:cntrl:]]'
        )
    )
);

alter table public.profiles enable row level security;
revoke all privileges on table public.profiles
    from public, anon, authenticated, service_role;

create schema app_private;
revoke all on schema app_private from public, anon, authenticated, service_role;

create function app_private.set_profiles_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
    new.updated_at := pg_catalog.statement_timestamp();
    return new;
end;
$$;

revoke all on function app_private.set_profiles_updated_at()
    from public, anon, authenticated, service_role;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function app_private.set_profiles_updated_at();

create policy profiles_select_own on public.profiles
for select to authenticated
using (
    (select auth.uid()) = id
    and (select auth.jwt() ->> 'is_anonymous') = 'false'
);

create policy profiles_insert_own on public.profiles
for insert to authenticated
with check (
    (select auth.uid()) = id
    and (select auth.jwt() ->> 'is_anonymous') = 'false'
);

create policy profiles_update_own on public.profiles
for update to authenticated
using (
    (select auth.uid()) = id
    and (select auth.jwt() ->> 'is_anonymous') = 'false'
)
with check (
    (select auth.uid()) = id
    and (select auth.jwt() ->> 'is_anonymous') = 'false'
);

grant select on table public.profiles to authenticated;
grant insert (id, display_name) on table public.profiles to authenticated;
grant update (display_name) on table public.profiles to authenticated;

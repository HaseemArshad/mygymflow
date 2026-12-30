-- Local container socket only. See DATABASE_SECURITY.md for required fixtures.
-- The owner assertions and simulated SQL roles do not exercise the Data API.
begin;
set local lock_timeout = '2s';
do $$
begin
    if inet_client_addr() is not null or inet_server_addr() is not null
        or current_setting('mygymflow.isolated', true) is distinct from 'rehearsal'
    then raise exception 'Expected a verified local rehearsal socket'; end if;
    if (select count(*) from auth.users) <> 2
        or (select count(*) from auth.users where email in
            ('owner-a@example.invalid', 'owner-b@example.invalid')) <> 2
        or exists (select from public.profiles)
        or exists (select from auth.users where id = '00000000-0000-4000-8000-000000000001')
    then raise exception 'Unexpected local fixture baseline'; end if;
end;
$$;
do $$
declare
    fictional constant uuid := '00000000-0000-4000-8000-000000000001';
    owner_id uuid;
    invalid_name text;
begin
    select id into strict owner_id from auth.users where email = 'owner-a@example.invalid';
    if not (select relrowsecurity from pg_class where oid = 'public.profiles'::regclass)
        or has_any_column_privilege('anon', 'public.profiles', 'SELECT,INSERT,UPDATE')
        or has_table_privilege('anon', 'public.profiles', 'DELETE')
        or has_table_privilege('authenticated', 'public.profiles', 'DELETE,TRUNCATE')
        or has_column_privilege('authenticated', 'public.profiles', 'id', 'UPDATE')
        or not has_column_privilege('authenticated', 'public.profiles', 'display_name', 'UPDATE')
    then raise exception 'Unexpected RLS or privileges';
    end if;

    begin
        insert into public.profiles (id) values (fictional);
        raise exception 'Expected missing Auth account';
    exception when foreign_key_violation then null;
    end;
    begin
        insert into public.profiles (id) values (null);
        raise exception 'Expected required owner';
    exception when not_null_violation then null;
    end;
    foreach invalid_name in array array['', '  ', ' leading', 'trailing ', repeat('x',81), E'a\nb']
    loop
        begin
            insert into public.profiles (id, display_name) values (owner_id, invalid_name);
            raise exception 'Expected invalid name';
        exception when check_violation then null;
        end;
    end loop;
    insert into public.profiles (id, display_name) values (owner_id, 'A');
    if not exists (select from public.profiles where id = owner_id
        and created_at = now() and updated_at = now())
    then raise exception 'Unexpected timestamp defaults'; end if;
    begin
        insert into public.profiles (id) values (owner_id);
        raise exception 'Expected duplicate owner';
    exception when unique_violation then null;
    end;
    perform set_config('request.jwt.claims',
        json_build_object('sub', owner_id, 'is_anonymous', false)::text, true);
end;
$$;
-- Separate statement because statement_timestamp() is stable inside a DO block.
update public.profiles set display_name = repeat('x',80) where id = auth.uid();
do $$
begin
    if not exists (select from public.profiles where id = auth.uid()
        and char_length(display_name) = 80 and created_at = now()
        and updated_at > created_at and updated_at <= statement_timestamp())
    then raise exception 'Unexpected update trigger or boundary behavior'; end if;
end;
$$;
set local role authenticated;
do $$
declare
    subject uuid := auth.uid();
    claims jsonb;
begin
    if subject is null or (select count(*) from public.profiles) <> 1
    then raise exception 'Expected owner access before claim changes'; end if;
    foreach claims in array array[
        jsonb_build_object('sub', subject, 'is_anonymous', true),
        jsonb_build_object('sub', subject)
    ] loop
        perform set_config('request.jwt.claims', claims::text, true);
        if auth.uid() is distinct from subject or exists (select from public.profiles)
        then raise exception 'Invalid claim filtering'; end if;
        update public.profiles set display_name = null where id = subject;
        if found then raise exception 'Unexpected claim update'; end if;
        begin
            insert into public.profiles (id) values (subject);
            raise exception 'Unexpected claim insert';
        exception when insufficient_privilege then null;
        end;
    end loop;
end;
$$;
rollback;

-- Approved isolated PostgreSQL fixture only. Use an owner connection for
-- constraint isolation. This does not exercise ordinary API authorization.
begin;
do $$
declare
    fictional constant uuid := '00000000-0000-4000-8000-000000000001';
begin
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
    begin
        insert into public.profiles (id, display_name) values (fictional, '');
        raise exception 'Expected invalid name';
    exception when check_violation then null;
    end;
end;
$$;
rollback;

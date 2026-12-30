# Profile authorization and verification

The [initial migration](../../supabase/migrations/20261230120344_create_profiles.sql) uses profiles.id as the Auth UUID, primary key and indexed owner. No duplicate index, email or fitness fields. The Auth foreign key cascades on account deletion. Ordinary users cannot delete profiles. The invoker trigger in app_private maintains updated_at without an Auth trigger or elevated function. Expose public only for application tables. Keep app_private outside Data API settings.

Authentication identifies a caller. SQL grants permit operations. RLS checks each row. Revoke creator defaults before allowing authenticated SELECT, INSERT of id and display_name and UPDATE of display_name only. All policies require the signed non-anonymous claim and matching auth.uid(). INSERT checks new ownership. UPDATE checks both old and new ownership. No metadata-based permissions. Privileged roles may bypass RLS and cannot demonstrate owner security.

For future children use a unique parent key (user_id, id), matching child foreign key (user_id, parent_id), independent ownership RLS and indexes justified by queries. Preserve [canonical units and time semantics](../MASTER_PLAN.md).

## Phase 3F C1 catalog review

On 2026-12-30 the only relations in public and app_private were profiles and its valid, ready unique btree primary index. Verified required UUID id default auth.uid(), nullable text display_name and both required timestamptz columns defaulting to now(). All three constraints were validated, including the Auth cascade and length, trim, whitespace and control character checks. All four foreign key triggers were enabled.

The enabled row trigger runs before UPDATE. The sole routine in those schemas is the PL/pgSQL invoker function with empty search path assigning pg_catalog.statement_timestamp(). RLS is enabled without FORCE. All three permissive policies target authenticated and require matching id and an explicit false is_anonymous claim. Verified SELECT USING, INSERT WITH CHECK and both UPDATE expressions. A missing claim cannot satisfy the predicate.

| Role | Effective profile access | Bypasses RLS |
| --- | --- | --- |
| anon | None | No |
| authenticated | SELECT all columns, INSERT id and display_name, UPDATE display_name | No |
| service_role | No profile table or column grants observed | Yes |

None had app_private usage or create rights or direct trigger function execution. RLS bypass alone does not grant table permissions. The sole security advisor finding remained disabled leaked-password protection. See [security validation](SECURITY_VALIDATION.md) for earlier API checks and outstanding dashboard verification.

The [live suite](../../tests/integration/profiles.test.ts) uses nonpersistent ordinary sessions and verifies owner reads after denials. The [guard](../../tests/integration/profile-settings.ts) requires matching development link, independent fixtures and process-only approval. Never persist approval. Existing fixtures skip creation but updates still write. Do not repoint this suite or weaken its safeguards.

In separately approved isolation test guest denial, missing and anonymous claims, owner creation and updates, cross-owner isolation, protected columns and deletion. Read back both records after denials. Column permissions can reject owner reassignment before UPDATE WITH CHECK runs.

### Local rehearsal sequence

1. Verify the [disposable target](../setup/DATABASE_SETUP.md#optional-recovery-workstation) before every write. Use the local Auth admin interface only to provision confirmed owner-a@example.invalid and owner-b@example.invalid with independent generated passwords. Require exactly two identities and an empty profiles table. Keep all material in memory outside Git. Never use administrative keys as evidence for ordinary authorization.
2. Feed [profiles.sql](../../supabase/tests/profiles.sql) through stdin inside the verified database container with `docker exec -i -e PGOPTIONS="-c mygymflow.isolated=rehearsal" $db psql -X -v ON_ERROR_STOP=1 -U postgres -d postgres`. Require a Unix socket and no inherited host override. The session marker is an extra guard only. Verify exit 0, final rollback and empty profiles. Owner assertions expect 23503, 23502, 23514 and 23505, valid 1 and 80 character names and trigger timestamps. The authenticated role section simulates claims inside PostgreSQL. This is separate from token-bearing API tests.
3. Use three nonpersistent SDK clients pinned to the verified loopback API and local publishable key. Sign in each owner separately and keep one client unauthenticated. Before owner creation reject foreign inserts. Then exercise the [live development results](#live-development-results) matrix locally, including protected column writes, guest writes and private schema exclusion. Recheck owner values after each denial. Never invoke the hosted integration suite for this.
4. Repeat owner and denial checks after [restore](DATABASE_RECOVERY.md). Only after reviewing restored values, use local Auth administration to delete one designated disposable identity and verify only its profile disappears. Never delete an existing hosted account.

### Local results, 2026-12-30

Both clean targets passed the transactional SQL script with exit 0, four DO blocks, one updated row and zero residual profiles. This exercised null and nonexistent owners, duplicate ownership, name boundaries and invalid names, timestamp behavior and authenticated SQL role checks for true and missing is_anonymous. The latter simulated claims inside real PostgreSQL without obtaining anonymous Auth tokens.

Two separately signed-in fictional owners and an unsigned client exercised the local Data API on each stack. Source passed 32 negative assertions including two foreign inserts before creation. Restore passed the same 30 applicable assertions after import. Each owner saw only its own row. Foreign reads and updates returned zero rows. Cross-owner inserts, protected column writes, ownership changes, deletion and guest CRUD were denied. Duplicate and invalid writes failed and the private schema was rejected. Both rows were rechecked for changes after denials. Same-value owner updates preserved created_at and advanced updated_at. After recovery timing, deleting one disposable restore identity removed exactly its profile and left the other readable. No hosted accounts or rows participated.

## Application boundary

The [server-only repository](../../src/server/repositories/profiles.ts) calls verifiedId with the same request client used for queries. It returns only the name and timestamps. getOwnProfile reads without creating. ensureOwnProfile inserts the verified id only if absent and re-reads after a duplicate key race. updateOwnDisplayName accepts only an object with display_name (string or null). A successful read or update with profile null means no visible row, so never report a saved change in that case. Handle unauthorized, invalid and unavailable failures without exposing provider details. No shared cache, public endpoint or login side effects. Run `npm.cmd test -- tests/unit/profiles.test.ts` for [SDK request tests](../../tests/unit/profiles.test.ts) using mocked fetch. Generated types describe storage, domain models describe application meaning and Zod checks runtime input. The [input schema](../../src/features/profiles/schema.ts) rejects extra keys and surrounding whitespace. PostgreSQL independently enforces 1-80 characters, ordinary edge spaces, blank and control checks for non-null names. Unicode whitespace classification can differ by database locale.

## Controlled live tests

The migration is applied. Follow [manual provisioning](../setup/SUPABASE_AUTH.md#dedicated-database-test-accounts). The [guard](../../tests/integration/profile-settings.ts) verifies the CLI project name, URL, reference and distinct credentials before constructing clients. It cannot identify an accidentally substituted existing account. Verify both identities privately. Only for a separately approved Stage D2 run set MYGYMFLOW_ALLOW_REMOTE_TEST_WRITES to mygymflow-dev in the child process environment for that run alone. Never persist it in files, IDE settings or a shell profile.

Run `npm.cmd run test:db` explicitly. The [suite](../../tests/integration/profiles.test.ts) uses separate ordinary clients, verifies the expected reference and distinct identities and accepts absent fixtures or exactly MGF synthetic A and MGF synthetic B respectively. Review live grants and policies before exercising forbidden mutations. Test both absent first to isolate cross-owner inserts from duplicate conflicts. Later runs skip existing creation. Each HTTP write commits independently. A failure may leave a null or changed marker. Stop and inspect privately before separately approved recovery. Keep designated fixtures between runs. Never delete unrelated rows or accounts.

Record each operation, status, SQLSTATE, row count and final owner verification without raw payloads. A filtered read or write can return zero rows. A network error proves nothing. Unit tests and mock browser sessions do not verify PostgreSQL. Run [constraint assertions](../../supabase/tests/profiles.sql) only on approved disposable infrastructure with a matching Auth schema and the exact two fictional identities described above, with the missing-reference UUID absent. Owner SQL isolates constraints from RLS. Rollback covers that connection alone. pgTAP and local Supabase add infrastructure and remain optional.

In development inspect Table Editor definitions, Policies, column privileges and Advisors. Verify Data API exposure independently. In Preview check the existing login and protected dashboard with the authorized account. This verifies Auth only. No new browser operation or HTTP endpoint is provided.

## Live development results

2026-12-30, mygymflow-dev, migration 20261230120344. One approved live scenario passed using a publishable key and two synthetic sessions. The table started empty. Both cross-owner insert attempts preceded owner inserts, excluding duplicate keys as the cause of denial. Results below apply to both owners unless specified.

| Operation | Observed result |
| --- | --- |
| Own insert and read | HTTP 201, owner read returned the correct record |
| Duplicate own insert | 409, SQLSTATE 23505 |
| Empty, spaces only, 81 characters, embedded newline | Each update returned 400, 23514 |
| Clear name and restore fixture name | Each returned 200, one row. Creation time preserved and update time later than creation |
| Foreign insert | 403, 42501 |
| Foreign read and update | Each returned 200, zero rows |
| Change owner, write updated_at, insert with created_at | Each returned 403, 42501 |
| Own and foreign deletion | Each returned 403, 42501 |
| Guest insert against A, read/update/delete against both | Each returned 401, 42501 |

Owner re-reads verified unchanged records after forbidden mutations. Final aggregate inspection found one A and one B fixture, both updated, two rows total. Keep these for controlled reruns. No additional accounts or policies created. These checks cover combined grants and RLS. The separate C2 SQL assertions are recorded above.

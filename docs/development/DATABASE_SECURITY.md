# Profile authorization and verification

The [initial migration](../../supabase/migrations/20261230120344_create_profiles.sql) uses profiles.id as the Auth UUID, primary key and indexed owner. No duplicate index, email or fitness fields. The Auth foreign key cascades on account deletion. Ordinary users cannot delete profiles. The invoker trigger in app_private maintains updated_at without an Auth trigger or elevated function. Expose public only for application tables. Keep app_private outside Data API settings.

Authentication identifies a caller. SQL grants permit operations. RLS checks each row. Revoke creator defaults before allowing authenticated SELECT, INSERT of id and display_name and UPDATE of display_name only. All policies require the signed non-anonymous claim and matching auth.uid(). INSERT checks new ownership. UPDATE checks both old and new ownership. No metadata-based permissions. Privileged roles may bypass RLS and cannot demonstrate owner security.

For future children use a unique parent key (user_id, id), matching child foreign key (user_id, parent_id), independent ownership RLS and indexes justified by queries. Preserve [canonical units and time semantics](../MASTER_PLAN.md).

## Application boundary

The [server-only repository](../../src/server/repositories/profiles.ts) calls verifiedId with the same request client used for queries. It returns only the name and timestamps. getOwnProfile reads without creating. ensureOwnProfile inserts the verified id only if absent and re-reads after a duplicate key race. updateOwnDisplayName accepts only an object with display_name (string or null). A successful read or update with profile null means no visible row, so never report a saved change in that case. Handle unauthorized, invalid and unavailable failures without exposing provider details. No shared cache, public endpoint or login side effects. Run `npm.cmd test -- tests/unit/profiles.test.ts` for [SDK request tests](../../tests/unit/profiles.test.ts) using mocked fetch. Generated types describe storage, domain models describe application meaning and Zod checks runtime input. The [input schema](../../src/features/profiles/schema.ts) rejects extra keys and surrounding whitespace. PostgreSQL independently enforces 1-80 characters, ordinary edge spaces, blank and control checks for non-null names. Unicode whitespace classification can differ by database locale.

## Controlled live tests

The migration is applied. Follow [manual provisioning](../setup/SUPABASE_AUTH.md#dedicated-database-test-accounts). The [guard](../../tests/integration/profile-settings.ts) verifies the CLI project name, URL, reference and distinct credentials before constructing clients. It cannot identify an accidentally substituted existing account. Verify both identities privately. Only for a separately approved Stage D2 run set MYGYMFLOW_ALLOW_REMOTE_TEST_WRITES to mygymflow-dev in the child process environment for that run alone. Never persist it in files, IDE settings or a shell profile.

Run `npm.cmd run test:db` explicitly. The [suite](../../tests/integration/profiles.test.ts) uses separate ordinary clients, verifies the expected reference and distinct identities and accepts absent fixtures or exactly MGF synthetic A and MGF synthetic B respectively. Review live grants and policies before exercising forbidden mutations. Test both absent first to isolate cross-owner inserts from duplicate conflicts. Later runs skip existing creation. Each HTTP write commits independently. A failure may leave a null or changed marker. Stop and inspect privately before separately approved recovery. Keep designated fixtures between runs. Never delete unrelated rows or accounts.

Record each operation, status, SQLSTATE, row count and final owner verification without raw payloads. A filtered read or write can return zero rows. A network error proves nothing. Unit tests and mock browser sessions do not verify PostgreSQL. Run [constraint assertions](../../supabase/tests/profiles.sql) only on approved disposable infrastructure with a matching Auth schema and no matching fictional user. Owner SQL isolates constraints from RLS. Rollback covers that connection alone. pgTAP and local Supabase add infrastructure and remain optional.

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

Owner re-reads verified unchanged records after forbidden mutations. Final aggregate inspection found one A and one B fixture, both updated, two rows total. Keep these for controlled reruns. No additional accounts or policies created. These checks cover combined grants and RLS. Separate SQL assertions for null owner and invalid Auth reference remain pending in isolation.

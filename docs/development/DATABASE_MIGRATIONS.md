# Application migrations

## Phase 3F C1 baseline

On 2026-12-30 CLI 3.8.0 listed only 20261230120344 on both sides. The linked dry run returned up to date with no migrations, roles or seeds and Vault skipped. Fresh public types matched Git. The [catalog review](DATABASE_SECURITY.md#phase-3f-c1-catalog-review) found no drift in inspected objects. This does not compare every managed object or prove clean replay.

The CLI labeled the linked environment production even for mygymflow-dev. Independently match project name, reference, local link and application URL before any remote command. Stop on ambiguity. The label alone cannot distinguish MyGymFlow deployments.

## Operator workflow

The [migration directory](../../supabase/migrations) plays the role of Flyway scripts. Supabase records applied versions centrally. Git carries the SQL content. Equal timestamps alone cannot detect edited SQL, so preserve published files.

1. Synchronize PC 1, obtain branch approval and follow [setup](../setup/DATABASE_SETUP.md). Coordinate one operator. Initialize only once per repository. For a future change run `npm.cmd run db:migration:new -- descriptive_name`. Do not recreate the initial migration.
2. Review the SQL and lockfile diff in IntelliJ. Inspect existing relations, grants, RLS, dependencies, data impact and [recovery](DATABASE_RECOVERY.md). Test replay in an approved isolated instance where available. Record any missing isolation explicitly.
3. Recheck the exact development ref, CLI overrides and dashboard. Run `npm.cmd run db:migrations` and `npm.cmd run db:dry-run`. Expect only reviewed pending files. Dry-run lists work without validating SQL execution. Stop on drift or unexpected history. Never hide discrepancies with repair.
4. Obtain separate explicit approval for the exact target and SQL. Only then use `& $cli db push --remote --skip-vault` from the linked checkout. Review the interactive prompt. No seed, roles, Vault sync, reset or automated deploy. The first change adds profiles, its constraints, policies, grants and private timestamp trigger. No account or record backfill.
5. Recheck history, table definition, grants, policies and Data API settings. Run `& $cli db advisors --remote` and review [authorization tests](DATABASE_SECURITY.md). Report unrelated findings separately. Use a new corrective migration for shared changes.
6. Run `npm.cmd run db:types` and then `npm.cmd run db:types:check`. The [generator](../../scripts/database-types.ts) checks the CLI link against mygymflow-dev and the environment URL, then calls the pinned CLI for public only. It captures UTF-8 output, checks for the expected schema and replaces [database.types.ts](../../src/types/database.types.ts) via a temporary file. The check command compares a fresh generation without writing. Review the diff in IntelliJ. Never hand-edit the output. The check needs CLI login and network access, so it runs separately from builds.
7. Run regression checks. Review and publish SQL and types together after Git approval. PC 2 synchronizes and checks history without reapplying. Schema changes immediately affect both PCs and Preview. Prefer additions, update all consumers, backfill separately if approved and retire old columns later.

See [Supabase migrations](https://supabase.com/docs/guides/deployment/database-migrations) and [type generation](https://supabase.com/docs/guides/api/rest/generating-types). Local CLI help takes precedence over older flag examples.

## Isolated replay

Use only the [unlinked rehearsal roots](../setup/DATABASE_SETUP.md#optional-recovery-workstation). From each root inspect local migration history via `& $cli migration list --workdir $root`. Confirm the expected managed schemas exist, public.profiles and app_private are absent and no application version is recorded. Verify migration hashes against Git again. Only then copy the reviewed migration directory under that root's supabase directory. Recheck target, run `& $cli migration up --workdir $root` once and repeat the listing. Never add --remote or run the linked npm wrappers. Stop on unexpected versions.

Compare [C1 definitions](DATABASE_SECURITY.md#phase-3f-c1-catalog-review), including private function privileges and both UPDATE predicates. Capture `& $cli gen types --lang typescript --schema public --workdir $root` privately as UTF-8 and compare with tracked public types after normalizing line endings. Investigate differences in generated metadata separately from application columns. Do not rewrite tracked types from an isolated target. Repeat from scratch on the restore root.

### Replay evidence, 2026-12-30

Both independently initialized PostgreSQL 17.12 instances started without application relations, migration entries or Auth users. Local migration up applied only 20261230120344 on each. History and inspected catalogs matched. Local TypeScript output differed in formatting and omitted the hosted PostgREST version metadata. A strict TypeScript equality assertion on the complete public schema type passed on each. Local PostgREST v16.8 differs from hosted type metadata 17.2. Keep the hosted file authoritative.

## Failure decisions

- Stop on failed validation, unknown versions or a wrong target. Check whether any statement committed. Correct unpublished SQL only if never applied anywhere shared.
- After partial execution or drift, suspend dependent releases and coordinate a write freeze. Compare history with actual objects and test a forward correction in isolation. Use transactions where supported. Never repair history to silence unexplained differences.
- If the wrong project was changed, notify the developer immediately. Require separate approval before investigating any other environment. Assess affected records and backups before proposing recovery.
- If deployment fails after a compatible addition, retain it and roll back the app only with approval and verified compatibility. For breaking changes expand first, migrate consumers, verify any approved backfill and contract in a later release.
- For incorrect transformations or accidental edits, preserve newer writes and restore a known-good point in isolation. Reconcile differences before approving a targeted correction or cutover. Git revert cannot restore rows or undo applied SQL.

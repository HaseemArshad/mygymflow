# Database backup and recovery

Git reconstructs application DDL, never rows. Treat Free as requiring independent exports. Do not depend on downloadable managed backups or paid point-in-time recovery. Recheck [plan coverage](https://supabase.com/docs/guides/database/backups) before rollout. PITR adds cost and requires separate approval.

Before risky changes verify the exact project and stop competing writes. Obtain export authorization. Keep encrypted backups outside the clone and keep the recovery key separately in the password manager. A second encrypted copy is optional under the accepted local-only policy. Never attach dumps to issues.

Use the [Windows client setup](../setup/DATABASE_SETUP.md#weekly-backup-clients) without Docker for routine backups. One development export was authorized and verified on 2026-12-30; production exports require separate approval.

- Capture schema-only definitions for public and app_private for comparison, including grants and triggers. Review ownership and managed dependencies before restoring.
- Capture application data separately in a data-only archive. A public-only dump excludes Auth identities. Arrange separate supported Auth recovery before relying on UUID foreign keys. Do not insert into managed Auth tables. Recreated accounts may need a reviewed ownership mapping and password recovery. Reauthenticate sessions.
- Preserve Storage object bytes separately from metadata, and document provider settings, redirect URLs and private secret recovery separately.

## Weekly policy

The developer revised the scope on 2026-12-30: PC 1 is the only backup computer. Target one locally verified encrypted backup each week, retain eight distinct weekly recovery points and keep additional pre-migration points separately. A successful run is required to meet the seven-day target; a powered-off PC or failed run may exceed it. The developer accepts that loss of PC 1 or its storage can destroy the local backup history. This is not off-device disaster recovery. Store the independent recovery key in the password manager, separate from local backups. OneDrive, Graph, cross-PC scheduling and remote verification are optional future improvements, not activation gates.

### PC 1 commands and prerequisites

The Windows wrapper is `scripts/backup/backup.ps1`. The verified development configuration is active; any production target, production key and hosted production export require separate approval and verification. Create `%LOCALAPPDATA%\MyGymFlow\Backup\config.json` privately with non-secret fields `pgBin`, `backupDirectory`, `target`, `host`, `port`, `user`, `database`, `caFile`, and `synthetic`. All paths must be absolute; the backup directory must resolve outside the repository. For a hosted database, set `target` to the lower-case verified hostname, a vertical bar, the exact database user, another vertical bar, and the exact database name (for example `host.example|mygymflow_backup.projectref|postgres`). This distinguishes projects on a shared pooler. Set `synthetic` to false and `caFile` to the trusted CA used with TLS hostname verification. The tool stores only ciphertext in the backup directory. Keep the 32-byte base64 recovery key independently in the password manager; losing it makes its backups unrecoverable. Do not generate a production key without approval.

For the current schema, a narrowly scoped synthetic role successfully used `LOGIN BYPASSRLS`, `USAGE` on `public` and `supabase_migrations`, and `SELECT` on `public.profiles` and the `version` column of `supabase_migrations.schema_migrations`. The same explicit scope was subsequently verified in development and successfully created a development backup; production compatibility is unverified. `BYPASSRLS` covers any table the role can otherwise read, and `default_transaction_read_only` is a reversible default, not a complete write barrier. Review inherited and PUBLIC privileges; do not grant `pg_read_all_data` without accepting its much wider access. Create and test separate credentials on development first under explicit approval.

The following role configuration was applied to the authorized development project; the developer set its password privately. It is shown for review, not as authorization to repeat it on another project. Confirm project identity and obtain separate approval for production.

```sql
CREATE ROLE mygymflow_backup NOLOGIN NOINHERIT NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION BYPASSRLS;
ALTER ROLE mygymflow_backup SET default_transaction_read_only = on;
GRANT USAGE ON SCHEMA public, supabase_migrations TO mygymflow_backup;
GRANT SELECT ON public.profiles TO mygymflow_backup;
GRANT SELECT (version) ON supabase_migrations.schema_migrations TO mygymflow_backup;
-- LOGIN was enabled only after private password setup and privilege review.
ALTER ROLE mygymflow_backup LOGIN;
```

Review effective privileges and confirm the role cannot write application records or read Auth records. Test the exact connection and snapshot export under separate hosted-export approval. Supabase may impose different effective permissions from the local test; stop if the role cannot export all rows, and do not broaden it without review.

A non-secret configuration example (replace every placeholder; create it outside Git):

```json
{
  "pgBin": "C:\\Users\\WINDOWS_USER\\AppData\\Local\\Programs\\MyGymFlow\\PostgreSQL-17.12-4\\bin",
  "backupDirectory": "C:\\Users\\WINDOWS_USER\\AppData\\Local\\MyGymFlow\\DevelopmentBackups",
  "target": "POOLER_HOST|mygymflow_backup.PROJECT_REF|postgres",
  "host": "POOLER_HOST",
  "port": 5432,
  "user": "mygymflow_backup.PROJECT_REF",
  "database": "postgres",
  "caFile": "C:\\Users\\WINDOWS_USER\\AppData\\Local\\MyGymFlow\\development-ca.crt",
  "synthetic": false
}
```

Use the lower-case actual hostname in both `host` and `target`, and the exact matching user and database in `target`. The session-pooler username is normally `mygymflow_backup.PROJECT_REF`; direct connections use the role name without that suffix. Obtain the actual details and trusted certificate from the verified development project's dashboard. Do not include passwords or keys in the file.

The wrapper has one active configuration and one active pair of DPAPI files. Keep development and production backups in separate directories. Before switching, stop the task, preserve the development configuration and both protected files privately under a development-specific name, and retain its recovery key in the password manager. Configure and test production separately only after approval; never overwrite the only copy of an old recovery key. Resume the task only after verifying which configuration is active.

After any required key-creation approval, one way to create exactly 32 random bytes without printing the key is the command below. Paste the clipboard value into a private password-manager entry, independently confirm it was saved, then clear the clipboard with `Set-Clipboard -Value ''` and clear any clipboard history that retained it. The clipboard may be accessible to other local applications. Keep development and production keys distinct.

```powershell
node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('base64'))" | Set-Clipboard
```

After the configuration and recovery key are approved, run `powershell -NoProfile -File scripts/backup/backup.ps1 -Action save-secrets` and enter the recovery key and database password at the prompts. Windows DPAPI protects copies for the current Windows user. Then run the wrapper with `-Action check-key` and paste the key retrieved independently from the password manager into its hidden prompt; it reports only whether the keys match. The key must also remain in the password manager. Never place credentials in the JSON, command arguments, repository or logs.

From the repository, use `powershell -NoProfile -File scripts/backup/backup.ps1 -Action check-connection` to verify hosted TLS, hostname, role, database, PostgreSQL version and the read-only default. Then use `-Action status`, `-Action create`, `-Action pre-migration`, or `-Action retention` to inspect candidates. Use `-Action verify -FileName <filename.mgf>` for an existing point. `-Action retention-apply` deletes the listed older weekly points only after authenticating the entire inventory; it preserves eight distinct weeks and migration points. Review candidates first. Failed, partial or inaccessible points block retention. A `.mygymflow.lock` left by a crash blocks later operations: verify no backup process is running before manually removing that lock. An interrupted `.partial` requires review before removal. Do not delete actual retained backups without the required approval.

On PC 1, the developer-authorized development task is installed with daily and logon catch-up triggers; `-Action unregister` removes it. The task runs only when the relevant user session and DPAPI credentials are available. Its action points into this repository checkout, so switching branches, deleting it or executing untrusted changes can alter or break scheduled execution; review the task and working tree after branch changes. It checks whether a backup is due, prevents overlap and records sanitized outcomes in `%LOCALAPPDATA%\MyGymFlow\Backup\schedule.log`. Review that log and Task Scheduler results; a PC that is off or a signed-out user cannot report a failure. Routine backups do not require Docker.

### Operational rehearsal requirements

`-Action restore-synthetic -FileName <filename.mgf>` restores only to a separately prepared synthetic loopback target. It requires `MGF_VERIFIED_OWNER_IDS` to contain the independently verified synthetic owner UUIDs as a comma-separated list (or `none` for an empty archive); it checks this mapping, archive authentication, migration history, an empty profiles table and the existence of the archived owner UUIDs before a transactional restore. UUID existence alone does not prove identity: independently verify the owner-to-identity mapping before restore. This command does not create a disposable stack, recreate accounts, verify actual Docker bindings or shut down resources. Use the full [local Supabase safeguards](../setup/DATABASE_SETUP.md#optional-recovery-workstation), recreate identities through Auth and verify their mapping, constraints, ownership, timestamps and RLS. A production identity mapping or hosted restoration needs separate approval. Passwords, MFA, sessions, provider settings and Storage objects are not in the application-table archive.

A local synthetic test on 2026-12-30 exported from the previously migrated source stack and restored to its independent migrated restore stack after clearing only synthetic profiles. The missing synthetic account was recreated through local Auth; both UUID/email mappings matched. Repository SQL constraint and RLS assertions passed before import, restored records including timestamps matched the source, and both owner-isolation checks plus anonymous privilege denial passed after import. Actual loopback mappings and listeners were checked and the started services were stopped. A subsequent run rejected a missing identity mapping and restored only after an independently compared mapping was supplied. A later fresh target replayed the actual migration, recreated both synthetic identities through Auth and restored a newly produced archive; record values, ownership, timestamps, constraints, both owner RLS checks and anonymous privilege denial passed. The fresh target and its disposable data volume were removed, its dedicated network removed, and all rehearsal listeners closed. Test keys and ciphertext were discarded.

## Proposed C2 synthetic drill

**Executed locally on 2026-12-30.** PostgreSQL 17.12 pg_dump produced a 1,539-byte custom archive with one public.profiles table-data entry and two synthetic rows. The versioned AES-256-GCM envelope was 1,568 bytes. Inventory, authenticated SHA-256 manifest, disk readback, independent decryption and modified-ciphertext rejection passed. Plaintext stayed in process memory and pipes. The synthetic archive is outside Git with its randomly generated key separately protected by Windows DPAPI on PC 1. This does not demonstrate cross-PC key recovery.

A separate clean stack replayed the Git migration. Admin provisioning recreated two fictional Auth accounts using the same deterministic fixture UUIDs and fresh passwords. Both confirmed identities were checked before import. No remapping was needed. pg_restore completed in one transaction with constraints and triggers enabled. A keyed digest of both owners' complete API results matched before any updates. [Authorization checks](DATABASE_SECURITY.md#local-results-2026-12-30) and timestamp updates passed again. Measured time from beginning restore setup through integrity and API verification was **83.021 seconds**, including an initial guard stop and retry, with images cached and Docker already running. The cascade test and shutdown followed timing.

Only application data was recovered. The drill did not recover actual Auth users, passwords, sessions, MFA factors, provider settings, Storage objects or environment secrets. It did not test hosted export, off-device publication, weekly automation, a lost PC, different UUID mapping or a full app login. The operating targets above remain conditional.

1. After separate approval prepare [isolated infrastructure](../setup/DATABASE_SETUP.md#optional-recovery-workstation). Confirm a fresh PostgreSQL 17 Supabase baseline, no application tables and no shared credentials. Replay Git migrations once. Compare history, public types, constraints, triggers, grants and policies with the [catalog baseline](DATABASE_SECURITY.md#phase-3f-c1-catalog-review). Use target-specific local type generation. The repository check script deliberately targets shared development.
2. Provision only approved isolated synthetic identities through supported Auth mechanisms. Establish known owner rows through ordinary clients. Run separate owner-level SQL constraints and ordinary authorization tests. Record expected synthetic counts, timestamps and ownership privately.
3. Prefer matching PostgreSQL 17 [pg_dump](https://www.postgresql.org/docs/17/app-pgdump.html) custom format for application data only. Restrict the first drill to public.profiles. Verify successful exit, nonzero size, checksum after transfer, independent decryption and archive inventory. Inspect expected objects before restoring. A readable inventory alone does not verify row recovery.
4. On a second clean isolated target replay the same migrations. Confirm compatible Auth identities or rehearse an explicitly reviewed one-to-one UUID mapping before import. Stop on missing or ambiguous owners. Never disable constraints to force recovery. Use [pg_restore](https://www.postgresql.org/docs/17/app-pgrestore.html) for a matching custom archive with error stopping and a single transaction where compatible. Plain SQL requires a reviewed SQL client script with error stopping. Avoid clean/drop options.
5. Verify restored values, counts, timestamps and correct ownership before any further updates. Repeat constraints, grants, trigger behavior and ordinary owner, guest and cross-owner checks. Test sign-in with recovered identities. Record API versus application coverage separately. Measure recovery point and elapsed time. On failure quarantine the isolated target, retain the last good artifact and investigate before retrying. Obtain separate cleanup approval.

This drill cannot restore passwords, MFA factors, sessions, configuration or Storage bytes from a profiles archive. Identity recovery and private configuration reconstruction remain separate gates. No shared development export is needed.

## Archive handling for the approved local drill

Start a recovery timer when beginning reconstruction of the second clean target. Stop only after integrity, owner and denial checks pass. Record backup age separately. For the first synthetic drill only, use the verified source container's PostgreSQL 17 tools with a local socket. Use pg_dump options `-Fc --data-only --table=public.profiles --no-owner --no-privileges`. Keep binary output away from PowerShell text pipelines. Require successful exit, nonzero length and a private pg_restore --list review limited to expected profile data. Never print rows. Keep plaintext on encrypted private storage or in memory.

Use authenticated encryption with an independently recoverable key and a fresh random nonce per archive using [Node crypto](https://nodejs.org/api/crypto.html). Preserve the format version, nonce and authentication tag with ciphertext. Protect the key separately and verify retrieval independently. Compare protected SHA-256 digests before and after transfer, authenticate the entire archive before handing plaintext to the restore tool, then compare the original and decrypted digests. Reject tampered bytes.

If both isolated Auth UUIDs match, require empty profiles and restore with pg_restore --data-only --single-transaction --exit-on-error under the verified local owner. If UUIDs differ, stop direct import. Verify one-to-one correspondence by the two controlled fixture names and independently confirmed Auth identities. Use a separate isolated staging database with the same column layout to inspect the archive privately and map only id during transactional import into the constrained target. Abort on duplicates, ambiguity, missing users or mismatched counts. Preserve all other values including timestamps. Do not rewrite managed Auth tables, disable triggers or waive constraints. Repeat the [local assertions](DATABASE_SECURITY.md#local-rehearsal-sequence) appropriate to populated profiles before the final cascade check.

## Restore rehearsal

Use an approved disposable Supabase-compatible target with matching roles and Auth dependencies. Verify checksums and target. Rebuild from migrations or a reviewed schema archive once. Restore compatible account identities first, then application rows in dependency order using pg_restore with error stopping for custom archives. Restore Storage separately. Compare counts and ownership, constraints, grants, policies, timestamps, login and denial tests. Record elapsed time, missing resources and recovery point. Never rehearse on shared development or production.

On migration failure freeze writes, compare history with actual objects, identify partial changes and preserve evidence privately. Review a forward correction or restore to isolation before requesting any shared action. Never reset the shared project. Production-scale recovery and independent key retrieval remain unverified.

## Phase 3F - development backup operational verification, 2026-12-30

The developer confirmed resetting the development database administrator password, privately setting the backup-role password, saving the development recovery key in the password manager, and successful `save-secrets` and independent `check-key`. The old administrator password was not used. The development-only role was enabled after its privilege review: BYPASSRLS and profiles SELECT are present; tested profile and migration writes, Auth access, admin flags and role memberships are absent. PUBLIC retains some PostgreSQL function privileges, including large-object creation, and the read-only default is not an absolute write barrier.

The private configuration matched the separately verified mygymflow-dev pooler tenant and TLS CA. The backup credential connected with `verify-full`; the tool confirmed the expected role, database, PostgreSQL 17 and read-only default. A connection to the same pooler IP using an intentionally wrong hostname failed certificate-name verification. The first negative-test matcher was too narrow to classify the certificate error; a corrected check confirmed the name mismatch. One authorized development export was encrypted and locally verified, then independently re-verified from disk: snapshot 2026-12-30 22:51:37 UTC, ciphertext 2,388 bytes. Local status reported one point and not due. No production connection or export.

Installed the authorized per-user development Task Scheduler task. Actual settings showed an interactive user, daily and logon triggers, StartWhenAvailable, IgnoreNew and a 15-minute limit. A manually triggered task returned 0, appended a sanitized success log and left exactly one authenticated point with due=false. The task remains Ready with a future run scheduled. This tests a current-point skip, not a powered-off missed run. The task executes this repository checkout; branch changes can alter or break it. PC 1 loss can destroy local backup history.

GitHub main reported unprotected and no repository rulesets; detailed protection settings were inaccessible to the integration and remain a developer dashboard check. Local checks after verification-command edits passed 104 Vitest cases with 2 opt-in skips, lint, typecheck, formatting, standard build and redacted secret scans of publishable files and reachable history. The encrypted backup and DPAPI/configuration directories resolve outside the repository; no backup artifacts were found in publishable Git paths. User still owns staged review, publication, Preview/iPhone checks and merge; production keys, production role/backup and activation require separate approval. OneDrive, Graph and PC 2 remain deferred.

## Phase 3F - development backup configuration, earlier state, 2026-12-30

Historical checkpoint: the later operational-verification entry above supersedes the pending login and credential status below.

The developer authorized the development-only backup role, TLS checks, key/configuration, one encrypted export and conditional development scheduled task. Connector project metadata and the existing local link independently matched mygymflow-dev. Read-only catalog review found profiles RLS enabled, no PUBLIC application-table or column write grants, no PUBLIC-callable non-system security-definer functions and no installed network extensions. PostgreSQL still grants PUBLIC execution of `lo_create`, so the account is not an absolute database-wide write barrier and the read-only transaction default can be changed.

Created `mygymflow_backup` in the development database only, initially NOLOGIN, NOINHERIT, NOSUPERUSER, NOCREATEDB, NOCREATEROLE, NOREPLICATION and BYPASSRLS, with SELECT on profiles, SELECT on migration-history version, and schema usage. Effective checks verified no memberships (including predefined server-file, signal and write-all roles), profile or migration-history writes, Auth access, object ownership, public-schema creation or database creation; BYPASSRLS and the read-only default are present. PUBLIC execution remains on large-object creation and some PostgreSQL signaling/WAL functions; PostgreSQL applies its own authorization checks to signaling. These metadata checks do not prove a universal read-only boundary. Password setup and enabling login remain pending. The private local configuration directory and a no-secret configuration template were created outside Git. The developer was given private instructions to download the development CA, set the role password, enter the pooler hostname and store a development key and password through DPAPI and the password manager. Do not ask for secret values in chat.

Read-only GitHub checks found no repository rulesets and main reported unprotected; the detailed protection endpoint was inaccessible to the integration. No GitHub settings changed. The `check-key` wrapper was added and passed synthetic matching and mismatch tests; `check-connection` was added with unit coverage for role, database, server version, read-only default and TLS output. Hosted backup, actual TLS connection, independent key retrieval and task installation remain pending completion of the developer's private setup. At the last existence-only check the development CA and two DPAPI credential files were not present. Role login must remain disabled until the developer confirms the private password setup. Production and Git publication remain unauthorized. Current local validation passed: lint, typecheck, formatting, 104 Vitest tests (2 opt-in skipped), standard Turbopack build and redacted secret scans.

## Phase 3F - fresh recovery and backup-role verification, 2026-12-30

The developer accepted a manual fresh-stack procedure instead of automated Docker lifecycle tooling. A fresh unlinked local Supabase stack replayed the hash-matched application migration. All five container identities, the dedicated network, actual Docker mappings and Windows listeners were checked before synthetic accounts were recreated through local Auth. A pipeline-produced encrypted archive from the synthetic source was verified and restored into the fresh target. A missing identity mapping was rejected; independently matched synthetic identities, record values, timestamps, constraints, both owner RLS checks and anonymous privilege denial passed. The fresh project and its disposable volume and network were removed, the retained source stopped and all listeners closed. This covers synthetic application records, not actual Auth recovery, passwords, MFA, sessions, settings or Storage.

A temporary synthetic `LOGIN BYPASSRLS` role with explicit schema usage, SELECT on profiles and SELECT on only the migration-history version column created and verified an archive. The inspected role lacked the tested profile write, Auth SELECT, superuser and role-creation privileges; PostgreSQL PUBLIC privileges still require review. The role was dropped and its source container stopped. Hosted role support and effective privileges remain unverified. The hosted archive target now includes hostname, database username and database name, preventing projects sharing a pooler hostname from sharing an inventory accidentally. Added a reusable loopback adapter source; an inert probe verified loopback mapping and rejection of unsafe publish syntax. No hosted role, key, export or scheduled task was created. Current local checks passed: lint, typecheck, formatting, 103 Vitest cases (two opt-in cases skipped), standard Turbopack build, dependency audit and redacted secret scanning; synthetic and unconfigured Edge runs passed earlier in this session chain.

Remaining gates: approve and verify development role, TLS connection, independently recoverable production key and Windows-protected credentials, development backup, task installation and hosted verification; then complete final publication, Preview/iPhone and post-merge production activation under their separate approvals. OneDrive, Graph, PC 2 and automated fresh-stack lifecycle remain deferred.

## Phase 3F - PC 1 backup and synthetic restore, 2026-12-30

The local command now holds a PostgreSQL repeatable-read exported snapshot through catalog inspection and `pg_dump`, encrypts a custom archive and authenticated metadata, verifies local readback and binds it to a target. The PowerShell wrapper loads the independent key and database password from per-user DPAPI files, offers status, due, create, pre-migration, verify, retention inspection and explicit retention deletion, and provides a daily/logon Task Scheduler definition. A filesystem lock prevents local overlap and requires manual review after a crash. Hosted connections require a matching hostname and TLS CA; no hosted connection, actual credential, production key or scheduled task has been created or tested.

A real archive from the retained synthetic full Supabase source was restored into the independent retained restore database. Before import, the missing synthetic account was recreated through local Auth, both UUID/email identity maps matched, synthetic profiles were cleared, and repository rollback-only constraint/RLS SQL checks passed. The restored records, ownership and timestamps matched the source; both owners' SQL RLS isolation checks and anonymous column-privilege denial passed afterward. Docker port mappings and listeners were checked as loopback and the started resources stopped. This is not a new automated full-stack lifecycle or a hosted Auth recovery. The synthetic restore command rejects absent or mismatched explicitly verified owner UUIDs and checks target UUID existence; the operator must independently verify identity mapping. A repeat test rejected missing mapping and passed after comparison. Earlier C2 replayed the actual migration; this run reused those migrated stacks. No production data was accessed.

Using synthetic DPAPI credentials and no installed task, the scheduled due-check created one point and skipped the second run. Retention, wrong-key/tamper and lock tests use synthetic files. Standard Turbopack build passed; synthetic Edge passed 12 tests and unconfigured Edge passed 5 with 7 expected skips. Lint, typecheck, formatting and Vitest passed (102 passed, 2 opt-in skipped); npm audit found zero vulnerabilities. Gitleaks 8.30.1 found no leaks in the current publishable file copy or 20 reachable commits. F2/F3 remain incomplete pending a reviewed actual identity-recovery procedure, hosted-safe role and TLS verification, independent real key recovery and approved task installation. The later scope revision defers automated fresh-stack lifecycle tooling. F4 publication and F5 activation remain pending.

Proposed consolidated PR title: `Validate cloud security and add local backup recovery tools`.

Draft PR description: Phase 3F validates the isolated database and authentication foundation while Production application access remains disabled. It preserves SDK cache directives across Proxy cookie batches, adds synthetic security and migration-replay coverage, and provides encrypted PC 1 backups with local retention, a per-user due check and a synthetic restore path. The existing profiles migration is unchanged. The development-only backup role is provisioned separately from migration history. One development archive was encrypted and verified; the developer confirmed independent key retrieval, and the installed per-user task completed a current-backup due check. No production backup or production task was configured.

Validation available for review: local lint, TypeScript, formatting, unit tests, standard Turbopack build, synthetic and unconfigured Edge tests, dependency audit, secret scans and a fresh synthetic Supabase restore with ownership and RLS checks. Before publication review all tracked and untracked changes and complete the staged-content review after staging is authorized. The installed task runs the current checkout, so branch changes must be reviewed. Protected Preview, live session checks, physical iPhone verification, GitHub protection and developer review remain pending. Production keys, hosted production export and activation remain separate approvals. There are no UI changes in this phase beyond existing foundation behavior.

## Phase 3F - simplified PC 1 scope, 2026-12-30

The developer replaced the off-device, OneDrive, Graph and cross-PC backup gates with PC 1 local encrypted backups and explicitly accepted loss of local backup history if PC 1 or its storage is lost. Keep an independently recoverable key in the password manager. Optional future remote copies do not gate activation. The earlier two-PC backup and off-device requirements below are historical.

Added an **experimental synthetic-only** command in `scripts/backup/local.ts`. It holds a repeatable-read exported snapshot during catalog and migration inspection and `pg_dump`, inspects the custom archive, encrypts authenticated metadata and data together, and verifies ciphertext after local write. It provides synthetic creation, verification, due/status and retention inspection; hosted connections are blocked. Against the retained C2 synthetic source with the actual migrated schema, creation, local readback, status and verification passed with a temporary synthetic key. The source was stopped, the listener closed and the temporary ciphertext removed. This did not independently restore the new archive. A separate fresh bare PostgreSQL image failed actual migration replay because `auth.jwt()` was absent; the partial disposable container was removed and its listener closed. Use a complete local Supabase stack for the independent restore; do not substitute a mock for Auth identity recovery.

F2 and F3 remain incomplete: reviewed hosted-safe target/credentials, secure per-user key access, retention execution, overlap prevention, scheduling and independent restoration with supported Auth identities, timestamps, ownership, constraints and RLS. F4 remains pending. F5 is preparation only; Production remains disabled. No hosted backup, production key, task installation or Git publication occurred.

Current checks: lint, typecheck, formatting and Vitest passed (99 tests, 2 opted-in tests skipped in the ordinary run). npm audit reported zero vulnerabilities. Gitleaks 8.30.1 found no leaks in the publishable working files or 20 reachable commits. The developer previously verified the standard workspace Turbopack build. Playwright, final migration compatibility and full release review remain pending.

## Phase 3F - F2 local PostgreSQL fixture, 2026-12-30

The developer independently ran `npm.cmd run build` in normal Windows PowerShell in the actual repository and reported the standard Turbopack production build passed, including compilation, TypeScript, page generation and expected routes. This is developer-confirmed evidence; no build engine change was made.

Installed the official EDB PostgreSQL 17.12-4 per-user client subset outside Git after verifying the published SHA-256 and EnterpriseDB signatures. `psql`, `pg_dump` and `pg_restore` report 17.12. No standalone server or service was installed. The local-only fixture adapter uses actual catalog inspection and a custom data-only archive, with version, inventory, migration and archive-list checks. On a disposable Docker PostgreSQL 17.12 fixture, verified actual Docker mapping and host listener were loopback before creating a simplified synthetic table and row. A real archive was encrypted and read back via the existing synthetic pipeline; a separate unexpected-table check failed safely. The container was removed and its listener closed. This did not replay migrations, restore records or test Auth. The test adapter is not operational and does not provide a shared transaction between catalog checks and export. No hosted connection or export occurred.

F2 remains incomplete: hosted-safe credentials and TLS, operational commands, independently recoverable keys, authenticated operational manifests, off-device publication, safe retention, task automation, independent restoration and identity recovery are still required. F3 cross-PC and operational verification, F4 final review and publication, and F5 activation remain pending. Graph setup and behavior remain unverified; no external registration or permission was created. Production remains disabled. The previous notes stating client installation still needs authorization are historical; the developer authorized this installation for PC 1 in this session.
# MyGymFlow handoff

## Phase 3F - F2 continuation, 2026-12-30

The developer independently ran `npm.cmd run build` in normal Windows PowerShell in this repository and confirmed the standard Turbopack production build passed, including TypeScript, page generation and expected routes. This is developer-reported evidence, not a build run in this session.

The synthetic pipeline completion marker now uses HMAC-SHA-256 over a domain identifier, the backup UUID and encrypted payload. Focused tests cover forged digest markers and copying a marker to a different backup ID. Existing synthetic artifacts using the former unauthenticated marker are incompatible. This remains test-only code, not a production backup format or independent key recovery mechanism. Full Vitest passed 99 tests in 14 files; lint, typecheck, formatting and `git diff --check` passed in this session.

The expected branch is checked out and existing changes remain local. PostgreSQL client executables and Docker were not found on PATH or at the usual Docker installation path in this execution environment. WSL status failed inside the sandbox but succeeded outside it. Client installation, database adapter, actual archive, recovery automation and F2/F3 remain incomplete. No hosted resources, scheduled tasks or production keys were changed. Next: locate the actual Docker executable and independently verify an official Windows PostgreSQL 17 binary distribution, its checksum and license before the authorized client installation; then implement and exercise the real adapter on a guarded disposable database.

Graph research: Microsoft's permissions reference lists delegated `Files.ReadWrite.AppFolder` for personal accounts, but its resumable upload endpoint lists `Files.ReadWrite` as least privileged. Do not assume app-folder permission works for every required operation. Registration, consent, token handling, upload/download verification and costs remain untested. Prefer manual remote verification of encrypted OneDrive copies if the narrower Graph path proves impractical. Local sync alone is not remote verification and must not authorize retention deletion.

## Phase 3F - F2 synthetic integration, 2026-12-30

Added a synthetic-only backup/restore pipeline using injected source and storage interfaces. It checks the inventory and migration, encrypts a manifest and synthetic archive, reads ciphertext back before creating a completion marker, verifies before restore and calls cleanup after failures. It is not a PostgreSQL, OneDrive or Docker implementation and must not be used for production. Wrong-key, missing marker, tamper, interrupted publication and scope tests passed. Full Vitest passed 98 tests across 14 files. Lint, typecheck and formatting passed.

Loopback diagnostic failed with EACCES inside the sandbox and succeeded with escalation. A standard Turbopack build in the previously clean temporary copy succeeded under escalation. The current workspace standard build still replayed the earlier EACCES error under escalation. A fresh junction-based temporary copy failed package resolution because Turbopack rejects dependencies outside its root. Earlier webpack build passed. This evidence points to sandbox networking and possibly cached build state, but does not establish the exact cause of the workspace failure. No build configuration changed.

F2 remains incomplete. PostgreSQL client and catalog integration, key recovery, authenticated remote publication, scheduling, Docker restoration and identity recovery require further implementation and verification. Graph registration and consent, client installation, hosted roles and exports remain separate approvals.

## Phase 3F - F2 local foundation, 2026-12-30

F2 is in progress. Added pure synthetic backup policy checks for an explicit table inventory, due dates, verified remote inventories, eight distinct UTC weeks, retained migration points and loopback bindings. Added an in-memory AES-256-GCM archive envelope with authentication and synthetic tamper tests. These are building blocks only. There is no operational backup, catalog query, manifest, storage verification, scheduler, recovery command or production key management yet. Do not use these helpers for production backups.

Focused Vitest passed 5 tests in 2 files. Full Vitest passed 95 tests in 13 files. Lint, typecheck and formatting passed. Standard Turbopack build failed on loopback EACCES even after escalation. A separate webpack production build passed. No hosted exports, permissions, client installations, scheduled tasks or OneDrive integration.

## Phase 3F - F1 closed, 2026-12-30

The developer confirmed mygymflow-prod exposes public and graphql_public, excludes app_private, and Vercel scopes both Supabase variables to Development and Preview only. Production application access remains disabled. These are developer-confirmed dashboard results. Together with the earlier production migration, catalog, advisor and anonymous HTTP checks, F1 is closed. F2 operational backup and independent recovery are still required before activation.

## Phase 3F - F1 follow-up and F2 preparation, 2026-12-30

Production Data API requests with an ordinary publishable key and no user session returned 401 for public.profiles and 406 for app_private. This checks denial and private-schema exclusion, not the complete exposed-schema list. Development local URL and link still match mygymflow-dev. Vercel Production variable scopes and actual deployed configuration remain developer-confirmed, pending a private dashboard check. F1 closure is pending those dashboard checks. No accounts or records were created.

The [F2 implementation plan](docs/development/BACKUP_IMPLEMENTATION_PLAN.md) is proposed only. No tool installation, hosted exports, keys, scheduler tasks or storage integrations were performed. Independent Auth identity recovery, remote object verification and storage provider choice remain open.

## Phase 3F - F1 production foundation, 2026-12-30

After explicit approval, CLI 3.8.0 applied 20261230120344_create_profiles.sql to independently verified mygymflow-prod. Migration history contains that version and the subsequent dry run shows no pending migrations. Catalog checks verified the empty profiles table, columns and defaults, primary key, cascading Auth foreign key, display-name constraint, timestamp trigger, invoker function, three ownership policies, RLS and inspected role/column grants. An anon-role SQL read returned permission denied. No application users or profiles exist. Security advisors returned no findings. The Data API exposed-schema setting and live HTTP anonymous denial remain unverified. Signup and anonymous sign-in settings and absent Vercel Production variables remain developer-confirmed. No production account or application activation.

Development link and local environment still target mygymflow-dev. No hosted exports or F2 tooling. The independent recovery pipeline, scheduling, storage, cross-PC keys and actual identity recovery remain production activation gates. The accepted ADR status below supersedes earlier historical proposal status.

## Phase 3F - F1 production preparation, 2026-12-30

Developer confirmed administrative MFA and recovery readiness, created mygymflow-prod in the Free organization, disabled signup and anonymous sign-in, left Auth users empty and kept Vercel Production variables absent. Connector independently verified distinct healthy development and production projects in us-east-1 on PostgreSQL 17.12, an empty production public schema, no migration history, zero Auth users and no security advisor findings. Auth configuration and Vercel scope remain developer-confirmed.

An ignored isolated administrative workspace contains a hash-matched copy of the existing migration. CLI 3.8.0 targeted the independently verified production reference explicitly. Its dry run reported only 20261230120344_create_profiles.sql and no roles or seeds. No migration was applied. The CLI labeled its environment unverified, so the separate project identity check remains essential. Existing development link and environment were not changed. Explicit migration approval remains required.

The developer accepted ADRs 0003 through 0006 on 2026-12-30. F2 tooling, backups and activation remain pending.

## Phase 3F - Stage E review, 2026-12-30

Developer accepted C2 and revised the [release sequence](docs/development/RELEASE_WORKFLOW.md). Keep chore/cloud-security-validation and one consolidated PR. Published checkpoint bc8222a follows main 973077f. Subsequent rehearsal notes and Stage E docs remain local. Review against main including new files. The application change preserves SDK cache headers across successive Proxy cookie batches. The migration, shared database test guards, dependencies and lockfile are unchanged.

Clean temporary source copy without ignored configuration, Node 26.15.1 and npm 11.21.3. Install, dependency tree, audit (zero reported vulnerabilities), CLI 3.8.0, lint, typecheck and formatting passed. Vitest passed 90 tests across 11 files. Both local builds passed. Edge passed 12 synthetic cases and 5 unconfigured cases with 7 intentional skips. Verified development link, Auth reachability, migration 20261230120344, empty dry run and matching public types. No live sign-in, write suite, hosted export, new Docker drill or Production access. C2 evidence below is historical.

[ADR review](docs/decisions/README.md) retains accepted 0002 and 0007. The earlier 0001 proposal is resolved by 0002. Partial approvals for authentication and visual identity leave 0003 and 0004 proposed. Remote-first operation and profile ownership have implementation evidence. Full 0005 and 0006 approval remains open.

Next decision is [F1 closed provisioning](docs/setup/PRODUCTION_SETUP.md). Confirm project capacity, region, cost, security and migration scope before authorization. F2 builds tooling, F3 proves recovery across PCs, F4 requires final validation, publication, Preview acceptance and developer merge. Only F5 may enable access with explicit approval. Production readiness remains blocked. Phase 4 follows acceptance.

## Phase 3F - C2 synthetic profile rehearsal completed, 2026-12-30

The branch and origin tracking ref matched developer checkpoint bc8222a. Its Ready Preview returned Vercel redirects for /, /login and /dashboard. Authenticated Preview behavior and final revision remain unverified. No staging, commit, push, deployment or Production access by Codex.

After restart WSL 2 worked. Installed Docker Desktop 4.103.0 per user from a verified Docker signature, automatic startup off. The first empty database published a wildcard port despite bridge defaults. Stopped before applying SQL or creating accounts. Retried with explicit loopback mappings via a temporary process-local argument adapter. See [setup and shutdown](docs/setup/DATABASE_SETUP.md#optional-recovery-workstation). All ten rehearsal containers stopped. No remaining listeners, Desktop exited and docker-desktop WSL stopped.

Both [local replays](docs/development/DATABASE_MIGRATIONS.md#replay-evidence-2026-12-30) passed public schema type equality and catalog comparison. Both SQL runs rolled back cleanly. [API checks](docs/development/DATABASE_SECURITY.md#local-results-2026-12-30) passed 32 source and 30 restore negative assertions plus owner positives. [Recovery](docs/development/DATABASE_RECOVERY.md#proposed-c2-synthetic-drill) took 83.021 seconds through verification with cached images. Two restored records matched exactly. Disposable identity cascade passed afterward. No hosted records touched. Temporary review evidence and ciphertext are PC 1 only. Weekly automation and off-device recovery remain unimplemented.

The developer accepted the scoped C2 results. Hosted sessions, iPhone, PC 2, MFA, dashboard settings, branch protection and final Preview remain open.

Earlier Windows Setup event 13 was resolved by the developer's restart. Focused Vitest passed 40 tests in three files. Both Gitleaks scans reported zero findings (87 files and 20 reachable commits including merges).

The first source startup was aborted to close the wildcard listener. An initial restore guard also stopped on retained source containers. After a malformed network command was rejected before execution, a separate guard verified all five source containers by name and stopped state before creating the restore network.

The [revised weekly policy](docs/development/DATABASE_RECOVERY.md#weekly-policy) targets eight weekly points plus pre-migration copies, a conditional seven-day recovery point and same-day recovery. Either PC may eventually run client-only backups. No schedule, shared provider, hosted backup or verified restore exists.

## Phase 3F - C2 preparation and Stage D, 2026-12-30

On chore/cloud-security-validation at 973077f the developer accepted [ADR-0007](docs/decisions/0007-local-rehearsals.md). Existing shared development remains remote-first. Two temporary, unlinked CLI 3.8.0 configurations validated without remotes. Recreate if missing. At this earlier checkpoint only random in-memory bytes had been tested.

Stage D reconfirmed hosted development history, dry run, types, Auth settings and anonymous denials. [Cloud evidence](docs/development/SECURITY_VALIDATION.md#private-dashboard-checks) includes unprotected main, historical Preview redirects before the first Phase 3F deployment. No Production access or cloud changes. Local Edge initially failed two new cases due to a fixed redirect status expectation and a single-use mock refresh assumption. After correcting the fixtures, 12 synthetic tests passed, including renewal and browser restart. Unconfigured passed 5 with 7 intentional skips. Both builds used a temporary copy with existing dependencies. Live hosted sessions, iPhone, PC 2 and private settings remain unverified.

This preparation preceded the successful post-restart drill above.

## Phase 3F - C1 read-only review, 2026-12-30

On chore/cloud-security-validation at 973077f, verified the independent link and URL for healthy mygymflow-dev, PostgreSQL 17.12. CLI 3.8.0 needed the existing Windows login outside sandbox isolation. Migration listing matched 20261230120344, dry run reported no work and public types matched. The CLI environment label production referred to the linked development project. No MyGymFlow Production access. [Catalog checks](docs/development/DATABASE_SECURITY.md#phase-3f-c1-catalog-review) found no inspected drift. Only the known leaked-password warning remained. All 40 focused unit tests passed across three files. No record queries, exports, migrations, account changes, live write tests or installations.

The [synthetic recovery plan](docs/development/DATABASE_RECOVERY.md#proposed-c2-synthetic-drill) was prepared in C1. The post-restart drill above supersedes that initial status.

## Phase 3F - Stage B local validation, 2026-12-30

Approved standalone Gitleaks and Stage B. PC 1 verified 8.30.1 against the official archive checksum. Zero findings across 85 pre-edit files and all 19 reachable commits including merges. Developer plans manual GitHub ruleset configuration. No GitHub changes by Codex.

Proxy now retains SDK cache headers across multiple cookie updates. Added synthetic denial, outage, history and browser isolation coverage. npm.cmd test passed 90 tests across 11 files. Lint, typecheck and format:check passed. Workspace Turbopack loopback EACCES persisted on retry. In a clean temporary source copy with existing dependencies and no .env.local, both npm.cmd run build configurations passed. Edge test:e2e passed 10 synthetic tests and 5 unconfigured tests with 5 configured-only skips. No fresh install or live sessions.

See [manual development checks](docs/setup/SUPABASE_AUTH.md#manual-checks), [authentication decisions](docs/development/AUTHENTICATION.md) and [incident response](docs/development/INCIDENT_RESPONSE.md). Free retained. MFA, CAPTCHA, provider changes and real revocations are unapproved. Live persistence, refresh, logout, recovery, device testing and administrative MFA remain unverified. Production untouched and activation blocked.

## Phase 3F - Stage A audit, 2026-12-30

Local chore/cloud-security-validation starts at 973077f. See the [security audit](docs/development/SECURITY_VALIDATION.md) for evidence and dashboard checks. GitHub main was unprotected at inspection. npm reported zero vulnerabilities. Targeted history checks found no suspected real credentials.

Development metadata confirms the single migration, RLS, profile privileges and disabled signup and anonymous sign-in. Leaked-password protection remains disabled. No personal rows, live logins, writes, deployments or Production access. Earlier Preview metadata matched the Phase 3E head. Current environment scopes and Phase 3F Preview remain unverified.

The revised release gates above supersede the original Stage A sequencing.

## Phase 3E - merged, 2026-12-30

[PR #5](https://github.com/HaseemArshad/mygymflow/pull/5) merged feat/database-foundation at 05bf48c into main at 973077f after d27ba4c. CLI 3.8.0 generated config.jsonc and [20261230120344](supabase/migrations/20261230120344_create_profiles.sql). [ADR-0005](docs/decisions/0005-remote-first-database-development.md) and [ADR-0006](docs/decisions/0006-database-ownership-and-access.md) remain proposed.

Initial mygymflow-dev inspection found PostgreSQL 17.12 and empty migration history. After developer approval, applied only 20261230120344_create_profiles.sql via linked CLI with Vault skipped. No seeds, roles, accounts or application records created by the migration. Local and hosted versions matched and the follow-up dry-run found nothing pending. Preserve this applied file.

Verified zero profiles, four columns, constraints, primary index, enabled timestamp trigger, private invoker function, RLS and three ownership policies. Effective authenticated access permits SELECT, INSERT of id/display_name and UPDATE of display_name only. No ordinary DELETE. Anonymous zero-row GET returned 401/42501 and app_private returned 406/PGRST106. Security advisor reported one Auth warning for disabled leaked password protection. No settings changed. Catalog checks do not prove live ownership enforcement.

## Phase 3D - merged

[PR #4](https://github.com/HaseemArshad/mygymflow/pull/4) merged both 3cfa3a5 and 9a772d0 at d27ba4c after PRs #1-3. Developer approved the revised black and pink theme and forward-facing cat beneath the pink barbell, confirmed localhost and Preview login and confirmed updated Production branding with sign-in intentionally absent.

## Developer-confirmed infrastructure

- Phase 3A complete. Vercel mygymflow on Hobby deploys main automatically via GitHub. The developer opened the [foundation](https://mygymflow-plum.vercel.app) on desktop and iPhone.
- Phase 3B complete on the first PC. Supabase mygymflow-dev uses Free in US East (Northern Virginia). The developer configured local, Vercel Development and Preview settings. Production Supabase settings remain intentionally absent.
- Cloud settings, deployment and devices were not independently inspected in Phase 3C. Second workstation setup remains outstanding, leaving the [two-PC gate](docs/MASTER_PLAN.md#13-execution-milestones-and-gates) open.

## Developer review

On 2026-12-29 the developer confirmed manual account creation, successful local password login and authenticated dashboard rendering. Public signup and anonymous sign-in were disabled in development. Read-only Auth settings corroborated both switches, email enabled and confirmation required. No signup attempts or additional accounts. No live logout, persistence or refresh claims.

## Phase 3D implementation

Approved private manual accounts, password login, persistent SSR sessions and independent protected checks under [ADR-0002](docs/decisions/0002-nextjs-modular-monolith.md). Added POST login and local logout, Proxy refresh, confirmed non-anonymous identity checks, private verification page and unavailable fallback. Developer approved black and pink and a forward-facing seated cat beneath a pink barbell. [ADR index](docs/decisions/README.md) retains proposed implementation decisions. No new packages, cloud changes or database operations.

The home card now shows the shared brand and a configured-only sign-in link without the foundation placeholder. Removed the two front paws from the seated mascot after developer review. Updated the accessible description and icon spacing. No authentication runtime changes in this refinement.

## Phase 3D validation

Windows locked native modules during npm ci. Restored workspace dependencies without saving changes and ran clean npm ci in an isolated temporary copy. Dependency listing, audit (zero reported), lint, typecheck, format:check and 43 Vitest tests passed. Both production builds passed. Edge Playwright passed 9 with synthetic Auth and 5 with empty settings (4 configured-only skips). Mock coverage includes expiry denial and refresh cookie propagation. Browser checks include console errors, narrow layouts, keyboard focus and local image decoding. A separate visible-control check confirmed 44px minimum login targets. SVG XML parsed. These checks do not establish full accessibility or physical Safari behavior.

Development check:supabase passed after network retry (401 without key, 200 with publishable key). No credentials used for automated login. No Production configuration changes. Git whitespace, 91 local Markdown links and anchors, environment exclusions and a targeted tracked-file secret pattern search passed. No dedicated secret scanner available. External link availability was not exhaustively checked.

## Stage C verification, 2026-12-30

Developer approved public type generation, typed clients and [profile repository](src/server/repositories/profiles.ts). CLI migration history matched. Generated public types matched fresh output. No remote records or accounts modified. No UI changes. Typecheck, lint, format and 76 Vitest tests passed, including 18 repository tests using the SDK with mocked transport. Clean temporary npm ci, dependency listing and audit passed with zero reported vulnerabilities. Both default production builds passed in that copy. Edge passed 9 synthetic Auth tests and 5 unconfigured tests with 4 configured-only skips. Auth settings returned 401 without a key and 200 with the publishable key. Stage C used mocked transport.

## Stage A validation

Windows clean temporary npm ci, dependency listing and audit passed with zero reported vulnerabilities. CLI config validation, lint, typecheck, formatting and all 58 unit tests passed. Workspace Turbopack hit loopback EACCES. Both default builds passed in a clean temporary copy with loopback access. Workspace Webpack fallback also passed. Edge Playwright passed 9 synthetic Auth tests and 5 unconfigured tests with 4 configured-only skips. Auth settings returned 401 without a key and 200 with the publishable key after network retry. Git whitespace, local links, exclusions and targeted secret patterns checked. No dedicated scanner available.

CLI login and linking verified on PC 1. Stage D1 read-only checks found zero profiles, RLS enabled, three policies, email enabled and signup and anonymous access disabled. Prepared [manual provisioning](docs/setup/SUPABASE_AUTH.md#dedicated-database-test-accounts) and an ignored blank template on PC 1. The test guard checks the independent CLI link and requires separate process opt-in. All 83 unit tests, lint, typecheck and format checks passed. No account creation, sign-in or remote writes during preparation.

## Stage D2 results

Developer provisioned two confirmed synthetic accounts and authorized only designated fixture writes. The initial credential guard stopped before sign-in. After correction, npm.cmd run test:db -- --reporter=verbose passed one live Vitest scenario. See [observed results](docs/development/DATABASE_SECURITY.md#live-development-results). The final aggregate check found exactly two expected profiles with updated timestamps. Security advisor repeated the disabled leaked-password protection Auth warning. No Auth configuration changes.

C2 subsequently exercised the isolated SQL, replay and application-data restoration gates. Obtain separate authorization before future hosted writes.

Second PC remains outstanding. Carry live logout, persistence, refresh and physical iPhone Safari checks to Phase 3F. Review recovery, MFA, abuse controls, revocation and separate production infrastructure before personal data. Developer controls merge.
## Phase 3F5 production milestones and handoff order, 2026-12-31

Historical tracker recovery: restored the full 110-line PROGRESS.md from Git revision 12590e136750e64f74971c1e728af04ff9dfe508 after the subsequent main revision had truncated it to three lines. The restored prior history remains intact; this entry integrates later verified milestones.

F4: Developer tested the PR #6 Preview successfully on desktop and physical iPhone Safari. Actual access-token refresh was not independently verified; other checks not specifically confirmed remain unverified. Developer confirmed production Auth settings: email sign-in and confirmation enabled, public signup and anonymous sign-in disabled, only the personal account present; public/graphql_public exposed, app_private excluded and rate limits reviewed.

F5 backup: Production backup role and narrow read grants were configured and checked against project ntlbdadwsuuvrseofwrp, PostgreSQL 17.12, migration 20261230120344. Production recovery key was independently checked. First encrypted production archive was 2,139 bytes and created in 2.57 seconds; saved archive verification, integrity, migration and table inventory passed. Production status and retention inspection passed with one verified recovery point. Plaintext dump absent. Existing task was transitioned in place with rollback XML preserved privately. Daily/logon triggers, missed-start, overlap and 15-minute limit retained. Manual task run exited 0, wrote sanitized success and skipped duplicate export because current; task returned Ready. Development config, credentials and archives remain intact and manual operation remains possible.

Production activation: Developer reports Vercel Production-only NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY were configured and deployment redeployed. GitHub main is 3098ab141f278465eb62e025223709fa095e2a6f. Vercel deployment dpl_GYQtiZSXZPEteQxif96YEUsfyQQQ is Ready at that SHA and carries the mygymflow-plum.vercel.app production alias. Supabase mygymflow-prod is ACTIVE_HEALTHY, ref ntlbdadwsuuvrseofwrp, PostgreSQL 17.12; project URL matches ref and a non-disabled publishable key exists. Direct anonymous HTTP route checks from this execution environment failed before receiving an HTTP response, so production route protection/connectivity through the deployed app is not independently confirmed here. Developer initial production app tests remain pending.

Review sequencing: independent Astra Pro security review is deferred until after Vercel production activation, deployment and initial desktop/iPhone app testing. The independent review and any resulting fixes remain required before Phase 3 closure. Additional review findings: backup wrapper `register` builds a task action without propagating production selectors, so registering anew would default to development; current transitioned task is explicitly configured and works. Add a correction before future task re-registration. Review/strengthen config-content validation as well as selector filename matching; current wrapper checks selector pairing and later pipeline validates connection and backup metadata, but PowerShell does not fully validate config fields against the target identity before use. No fixes to these findings in this activation-preparation checkpoint.

Next: developer completes production desktop and physical iPhone smoke testing without personal records: home/sign-in, logged-out dashboard denial, account login, reload/session persistence, logout, Back/direct route denial, console and private cache behavior. Report pass/fail and sanitized symptoms; actual token refresh stays unverified unless naturally observed. Then complete independent Astra Pro review and resolve findings, rerun applicable validation, and only then close Phase 3 and prepare Phase 4A handoff. No production data records, Vercel/cloud edits by Codex, Git commit or push in this checkpoint. Local tracker update remains unpublished.
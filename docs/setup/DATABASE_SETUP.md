# Database setup on each Windows PC

Use the [workstation guide](DEVELOPMENT_WORKFLOW.md) and synchronize the approved branch first. Both PCs and Preview share mygymflow-dev. Production has no Supabase variables. Keep independent browser sessions and ignored .env.local files. No local database or Docker is required for routine hosted access.

From IntelliJ's PowerShell terminal at the repository root run

```powershell
npm.cmd ci
npm.cmd run db:version
$cli = '.\node_modules\.bin\supabase.cmd'
& $cli config validate
& $cli login
& $cli link --project-ref <development-ref>
npm.cmd run db:migrations
```

Replace the angle-bracket placeholder with the project reference copied from mygymflow-dev settings before running the link command. Verify the name, US East region and reference against the dashboard and local hosted URL. Check supabase/.temp/project-ref locally after linking. Stop on mismatch. Use the interactive browser login and private password prompt if required. Keep CLI credentials in the OS credential store or private CLI user directory. Never put them in commands, screenshots, chat or repository files.

The [v3 CLI](https://supabase.com/docs/guides/local-development/cli/migrating-to-v3) is pinned at 3.8.0. Use its generated config.jsonc format, PostgreSQL 17 and disabled signup. No global npm installation or config push. Git carries the lockfile, configuration, migrations and generated public types. Each PC maintains ignored linking state. A CLI login is independent of application login.

On PC 2 compare local and remote history. Already applied versions require no action. If remote is ahead, synchronize code before proceeding. Coordinate with PC 1 if SQL is still unpublished. See [migration workflow](../development/DATABASE_MIGRATIONS.md) and [test setup](../development/DATABASE_SECURITY.md).

## Weekly backup clients

Future only. Both PCs should use the same supported Windows x64 pg_dump and pg_restore release compatible with the target PostgreSQL major version. For PostgreSQL 17 prefer current patched 17.x clients. Obtain the [PostgreSQL Windows binary archive](https://www.postgresql.org/download/windows/) linked to EDB, verify the publisher and integrity before use and extract privately outside Git. Retain required runtime libraries. Use explicit versioned executable paths, verify both --version results and test a synthetic archive before deployment. No database service, cluster initialization, Docker or global PATH change is required. No standalone tools have been installed.

For a future approved hosted test prefer the [Supabase direct connection](https://supabase.com/docs/guides/database/connecting-to-postgres) with certificate validation. If IPv6 is unavailable, test session pooling on IPv4 separately for dump consistency, permissions and timeouts. Avoid transaction pooling. Verify complete authorized table coverage under a dedicated least-privilege backup identity. An RLS-filtered subset cannot establish a full backup. Keep secrets out of arguments, task definitions and synced directories. See the [weekly policy](../development/DATABASE_RECOVERY.md#weekly-policy).

## Optional recovery workstation

[ADR-0007](../decisions/0007-local-rehearsals.md) approves optional isolation on PC 1. Repeat this section on another PC only if selected for recovery work.

1. Check Windows support, firmware virtualization, SLAT, free RAM, disk and the [Docker Desktop Windows prerequisites](https://docs.docker.com/desktop/setup/install/windows-install/). Use Linux containers. [Personal use](https://docs.docker.com/subscription/desktop-license/) qualifies for free Docker Desktop use. Verify the installed release supports the exact Windows edition and servicing channel. The requirements matrix and Home Linux-container note need reconciliation before installation on this PC.
2. When required, the developer runs `wsl --install --no-distribution` from elevated PowerShell and restarts if prompted. Check `wsl --version` (Docker requires at least 2.1.5) and `wsl --status`. See [Microsoft WSL commands](https://learn.microsoft.com/en-us/windows/wsl/basic-commands). Stop on missing virtualization support. Do not disable security features. Install one verified compatible official runtime and have the developer review and accept its terms.
3. In a private directory outside Git create two fresh roots. Each gets only supabase/config.jsonc with a different project_id, public API schema, PostgreSQL 17, seeds and signup disabled. Use API and database ports 55321/55322 and 56321/56322 with shadow ports 55320 and 56320. Check listeners and reservations before each start. Run sequentially to avoid shared auxiliary ports. Keep reviewed SQL in review/migrations and review/tests outside automatic discovery. Verify hashes against Git and current reviewed tests. Never copy .temp, .env files, credentials or records. With the repository CLI executable in $cli, run `& $cli config validate --workdir $root` for each root and require no remotes.
4. Before any mutation verify the exact root, project ID, local Docker context and engine endpoint, absence of remote overrides and links, local container labels, volume identity and loopback bindings. Reject remote Docker contexts and inherited provider or database credentials. Require loopback-only [published ports](https://docs.docker.com/engine/network/port-publishing/) before startup. Verify the runtime's binding policy and CLI behavior first. Do not rely on client URLs alone. Stop on uncertainty.
5. Proposed CLI 3.8.0 command after those checks is `& $cli start --workdir $root --exclude realtime,storage-api,imgproxy,mailpit,studio,edge-runtime,logflare,vector,supavisor`. Keep Postgres, Auth, gateway, PostgREST and metadata services. Verify the selected release's image set, download size and dependencies before pulling. Keep startup credentials private. Confirm health, actual port mappings, fresh volumes and PostgreSQL 17 plus psql, pg_dump and pg_restore versions inside the exact database container. Use [replay instructions](../development/DATABASE_MIGRATIONS.md#isolated-replay).
6. Recheck identity before `& $cli stop --workdir $root --project-id $id`. Retain volumes for review. Never use global stop, prune or volume deletion. A retained volume is not a clean baseline. Recheck port availability and target identity on restart.

C1 found about 31 GiB total RAM and 875 GiB free on the workspace drive. Only the Windows WSL launcher resolved. Docker, Podman, psql, pg_dump and pg_restore were absent from PATH. The launcher alone cannot confirm a usable Linux backend. No installations or starts were attempted.

### On-demand operation on PC 1

After installation leave [Start Docker Desktop when you sign in](https://docs.docker.com/desktop/settings-and-maintenance/settings/) disabled under Settings → General. Verify Windows Startup Apps as well. Start Desktop manually from Start or use `docker desktop start` if supported. Wait for engine readiness, inspect `docker context show`, verify the local endpoint, and record existing workloads via `docker ps` before the checks above. Never start Desktop as part of a weekly task.

After each drill stop only the verified rehearsal project as above. Check `docker ps` and inspect each recorded rehearsal container ID for stopped or removed state. Verify the rehearsal listeners have closed. Preserve reusable images, volumes and approved encrypted artifacts. If Desktop was started for the drill and no other work depends on it, choose Quit Docker Desktop or `docker desktop stop`. Confirm with `docker desktop status` where available. Otherwise leave the engine running and report the reason. Never shut down unrelated WSL distributions or prune resources.

| C2 option | Requirements and limits |
| --- | --- |
| Local [Supabase stack](https://supabase.com/docs/guides/local-development/cli/getting-started), selected | One compatible runtime is conditionally approved. The developer controls Windows feature activation, elevation, license acceptance and restarts. Allow several GiB of RAM and disk for services, images, volumes and archives. Repeatable Auth, API, SQL and restore tests without consuming a cloud slot. Hosted settings and patch versions may differ. |
| Temporary hosted Supabase project | Closest hosted behavior and less local runtime load. Requires network, project and cleanup approvals, suitable export tools and a spare [Free project slot](https://supabase.com/pricing). Two active projects are allowed. Capacity is unverified and a temporary project could occupy the future Production slot. |
| Standalone PostgreSQL 17 | Requires approved server and client tooling and space for a cluster plus archives. Lower service overhead. Faithful roles, Auth references and claim functions require extra setup. Useful for SQL and archive mechanics but insufficient to establish hosted Auth or API behavior. |

Keep routine work remote-first. For a future local rehearsal use a separate unlinked source copy without .env.local, CLI link files or remote credentials. Verify a local target and restrict network exposure to the workstation. Never use the linked npm migration scripts there. The application accepts hosted origins only. Use a separate isolated test client for local API assertions without relaxing that restriction. See [recovery](../development/DATABASE_RECOVERY.md).

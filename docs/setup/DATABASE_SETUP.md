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

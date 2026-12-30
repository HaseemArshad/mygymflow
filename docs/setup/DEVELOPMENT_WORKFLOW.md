# Development on two Windows computers

GitHub holds the shared project record. **Local credentials, uncommitted changes, installed dependencies and local Codex session history do not automatically synchronize through GitHub.** Neither do stashes, unpushed commits, IDE settings or ChatGPT browser conversations. Each PC needs its own checkout and configuration.

The developer owns decisions, approvals and final review. Use ChatGPT browser for planning, architecture, research and learning. Bring approved specifications into the repository. Use Codex CLI for scoped implementation, debugging, tests and documentation, and IntelliJ IDEA Community Edition for manual edits and review. See the [handoff](../../PROGRESS.md) for developer-confirmed cloud setup.

## First setup on each PC

1. Set up Windows PowerShell, Git for Windows with Git Credential Manager, IntelliJ IDEA Community Edition, Codex CLI and a browser with developer tools. Use IntelliJ's **File → Open** for this workflow. The VS Code commands in [master plan](../MASTER_PLAN.md) §12 are optional alternatives.
2. Sign in separately on each PC using trusted sign-in flows. Use MFA and a password manager. Configure Git author name and email, considering a GitHub noreply address for public commits. Verify locally with `git config --get user.name` and `git config --get user.email`. Keep personal output out of shared logs.
3. In PowerShell, from a parent projects directory, run the following once per new checkout. If the project already exists, open it and follow the resume steps instead.

```powershell
git --version
codex.cmd --version
git clone https://github.com/HaseemArshad/mygymflow.git
Set-Location mygymflow
git remote get-url origin
git status --short --branch
```

4. Open the repository root in IntelliJ. Read [AGENTS.md](../../AGENTS.md), [PROGRESS.md](../../PROGRESS.md) and the [safety policy](../PUBLIC_REPOSITORY_SAFETY.md). No application install is needed for documentation work.

## Start or resume work

These Git instructions are for the developer. Codex follows the [approval boundaries](../../AGENTS.md). From the repository root, inspect the current checkout first.

```powershell
git status --short --branch
git fetch --prune origin
git branch -avv
```

If changes are present, preserve and review them before switching. For new work, follow the [Git lifecycle](../development/GIT_WORKFLOW.md) to synchronize main and create a branch.

For unfinished work, verify the remote branch exists. Replace `feat/workout-logging` with its actual name. Choose **one** command.

- First checkout of a published branch on this PC — `git switch --track origin/feat/workout-logging`
- Branch already exists locally — `git switch feat/workout-logging`

Then synchronize and compare the latest commit with the sending PC.

```powershell
git pull --ff-only origin feat/workout-logging
git status --short --branch
git log -1 --oneline
```

Start `codex` at the repository root. A fresh session can use this prompt.

> Read AGENTS.md and its required references. Check Git status, branch and recent commits. Summarize the current deliverable, verified results, blockers and next step. Flag conflicts and wait for my task scope before editing.

Give the session the approved task and acceptance criteria. Explain any local-only context without sharing private data. Keep lasting decisions in [ADRs](../decisions/README.md) and the next action in the handoff.

## Local configuration when needed

From the root, verify `git check-ignore .env.local` prints the filename. Stop if it does not. Create the local file only if absent.

```powershell
if (-not (Test-Path -LiteralPath .env.local)) {
    Copy-Item -LiteralPath .env.example -Destination .env.local
}
```

Populate development values privately on each PC through a password manager. Keep [.env.example](../../.env.example) empty of values. Only the Supabase URL and publishable key are client-facing here. Keep service role and USDA keys server-only, never prefixed with `NEXT_PUBLIC_`. Provision Shortcut tokens separately. Never paste secrets into commands, AI sessions or logs.

On the second PC, receive the published branch, run `npm.cmd ci` with the pinned tools and configure the two values independently. Use the hosted HTTPS project origin for `NEXT_PUBLIC_SUPABASE_URL` and its publishable key for `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Custom domains and local emulators are outside this phase. Leave server-only placeholders empty. Verify the target privately against mygymflow-dev. Shell variables take precedence over the file, so use a clean PowerShell session.

Run `npm.cmd run check:supabase` from the repository root. Node loads the ignored file for this local command. A ten-second timeout covers two read-only GETs to `/auth/v1/settings`. The gateway must reject the keyless request before the script sends the publishable key. Success requires a valid settings response. No settings or credentials are printed. The check cannot verify the project name, login, database operations or RLS. On failure check the development configuration, project availability and network privately. Never substitute a privileged key.

Keep Vercel Development and Preview on synthetic development data and leave both Production settings absent. Browser variables are embedded at build time, so rebuild for each environment. Never promote a development build containing those values to Production. Keep exports and encrypted backups outside the checkout.

The CLI shows the method, path and HTTP status for each call. A 401 without a key followed by 200 with the publishable key is expected. This endpoint belongs to Supabase Auth. It does not run on localhost or require a Vercel deployment.

## IntelliJ terminal on Windows

If PowerShell cannot find npm.cmd, restart IntelliJ and any launcher after installing Node. Check `Get-Command node,npm.cmd`. For a verified default Windows installation, restore the directory for this terminal session only with the following commands.

```powershell
$env:Path = "C:\Program Files\nodejs;$env:Path"
node --version
npm.cmd --version
```

Run `npm.cmd run dev -- --hostname 127.0.0.1 --port 3000` in one terminal and keep it open while using localhost. Use a second terminal for `npm.cmd test` (Vitest), `npm.cmd run check:supabase` (live Auth check) and `npm.cmd run build` followed by `npm.cmd run test:e2e` (Playwright). The browser tests manage their own temporary server on port 3100. Neither test server nor local development requires redeploying Vercel.

## Using the clients

Import `createClient` from `@/lib/supabase/client` in browser code. On the server await `createClient()` from `@/lib/supabase/server` per request. Server Components only read cookies. For writes a Route Handler must pass and return the same `NextResponse` so cookies and SDK cache headers travel together. Never share a server client between requests.

Server Actions use `createClient("action")` for cookie writes. Proxy refreshes sessions and protected pages independently verify identity. On each workstation follow [Auth setup](SUPABASE_AUTH.md) and [test both configurations](../development/AUTHENTICATION.md). Phase 3E must verify ownership and denied anonymous and second-user writes.

## Run the application foundation

Never scaffold again on the second PC. Match [the Node pin](../../.nvmrc) and [package requirements](../../package.json) on each computer with Node 26.15.1 LTS and npm 11.21.3. Use installed Microsoft Edge for Playwright. The foundation needs no environment file. Use the Windows launchers below if PowerShell blocks script wrappers. Leave the execution policy unchanged.

```powershell
node --version
npm.cmd --version
$env:NEXT_TELEMETRY_DISABLED = "1"
npm.cmd ci
npm.cmd run dev -- --hostname 127.0.0.1
```

Run `npm.cmd ci` after checkout or lockfile changes. It replaces installed dependencies. Open [the local page](http://127.0.0.1:3000) or the printed address. Check the heading, readiness message, dark theme, narrow layout and browser console. Stop with Ctrl+C.

## Validate from the repository root

```powershell
$env:NEXT_TELEMETRY_DISABLED = "1"
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run format:check
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
npm.cmd audit
```

Stop and investigate failures. Playwright starts and stops the production server on loopback port 3100. Keep that port free and rebuild after source changes. To inspect production separately, run `npm.cmd start -- --hostname 127.0.0.1` after building. See [all scripts](../../README.md). Edge viewport checks do not cover actual iPhone Safari, VoiceOver or installed PWA behavior. Record those separately when available.

## Review and hand off

1. Open IntelliJ's Commit or Local Changes view. Compare each changed file, open new files in full and check for unrelated edits or sensitive data. Review `git status --short` alongside `git diff` and `git diff --cached` because untracked files have no ordinary diff.
2. Update PROGRESS.md with the branch, what works, unfinished work, checks run and next action. Review it too.
3. Follow the [Git workflow](../development/GIT_WORKFLOW.md) to commit and push reviewed changes on the feature branch. An unfinished checkpoint can stay there until review. A stash stays on the original PC.
4. Fetch origin and compare `git rev-parse HEAD` with `git rev-parse '@{upstream}'` after confirming the upstream in `git branch -vv`. Verify a clean status. If publication is pending, work remains local.
5. Stop editing on the first PC. On the other PC follow the resume steps and verify the same commit before continuing.

## Troubleshooting

| Symptom | Safe response |
| --- | --- |
| Missing branch or commit | Verify origin, fetch and inspect remote branches. Check the first PC for unpushed commits or local edits. |
| Dirty checkout | Review changes with their owner. Save a reviewed branch checkpoint before switching. Avoid resets and cleanup commands. |
| Fast-forward refused or push rejected | Fetch and inspect `git log --oneline --left-right 'HEAD...@{upstream}'` for a tracked branch. Preserve both histories and agree on conflict resolution with the developer. Never force push. |
| Authentication fails | Verify the remote URL and account, then reauthenticate through Git Credential Manager. Keep tokens out of URLs. |
| Different behavior across PCs | Compare branch, commit, Node/npm versions, lockfile and required variable names without exposing values. Reinstall from the matching lockfile when appropriate. |

## Shared development database

Neither workstation needs Docker for ordinary development or the planned [weekly backups](../development/DATABASE_RECOVERY.md#weekly-policy). Only PC 1 is designated for optional recovery rehearsals. PC 2 will eventually need compatible [PostgreSQL client utilities](DATABASE_SETUP.md#weekly-backup-clients) and independent private credentials. No backup task is configured on either PC.

PC 2 acceptance checklist after approved publication. Verify Git, Node 26.x, npm 11.21.3, Codex authentication and IntelliJ terminal resolution. Clone or fast-forward the reviewed branch and match its SHA. Run npm.cmd ci, configure ignored .env.local independently and authenticate and link the repository CLI to mygymflow-dev. Run npm.cmd run db:version, db:migrations, db:types:check and check:supabase through npm.cmd run. Run the automated checks in the validation section, then npm.cmd run dev and [verify login and logout](SUPABASE_AUTH.md#manual-checks). Do not reapply existing migrations. Record PC 2 separately. [Optional isolation](DATABASE_SETUP.md#optional-recovery-workstation) is unnecessary for ordinary development.

Follow [database setup](DATABASE_SETUP.md) on each PC. Only one operator applies reviewed migrations after separate approval. Installing dependencies and starting Next.js never applies SQL.

# Development on two Windows computers

GitHub holds the shared project record. **Local credentials, uncommitted changes, installed dependencies and local Codex session history do not automatically synchronize through GitHub.** Neither do stashes, unpushed commits, IDE settings or ChatGPT browser conversations. Each PC needs its own checkout and configuration.

The developer owns decisions, approvals and final review. Use ChatGPT browser for planning, architecture, research and learning. Bring approved specifications into the repository. Use Codex CLI for scoped implementation, debugging, tests and documentation, and IntelliJ IDEA Community Edition for manual edits and review. Vercel deployments and Supabase database and authentication are future services.

## First setup on each PC

1. Set up Windows PowerShell, Git for Windows with Git Credential Manager, IntelliJ IDEA Community Edition, Codex CLI and a browser with developer tools. Use IntelliJ's **File → Open** for this workflow. The VS Code commands in [master plan](../MASTER_PLAN.md) §12 are optional alternatives.
2. Sign in separately on each PC using trusted sign-in flows. Use MFA and a password manager. Configure Git author name and email, considering a GitHub noreply address for public commits. Verify locally with `git config --get user.name` and `git config --get user.email`. Keep personal output out of shared logs.
3. In PowerShell, from a parent projects directory, run the following once per new checkout. If the project already exists, open it and follow the resume steps instead.

```powershell
git --version
codex --version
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

When deployment is approved, configure Vercel environment variables separately for development, preview and production. Use isolated synthetic data for development and previews. Keep production credentials away from untrusted builds. Keep exports and encrypted backups outside the checkout, including ignored folders.

## After application initialization only

Scaffold once on an approved branch. Other checkouts receive the scaffold through Git. Install the same supported Node.js and npm versions on both PCs once selected. Check `node --version` and `npm --version` against project pins.

- With a reviewed `package.json` and matching committed `package-lock.json`, run `npm ci` on each PC after initial checkout or dependency changes. It replaces local installed dependencies.
- Run `npm run` to list actual scripts. The following names are planned in the master plan. Use each only after it exists and confirm what it runs.
- Start with `npm run dev`, open the URL printed by the server, inspect responsive layout and console errors in browser developer tools, and stop with Ctrl+C.
- Planned checks are `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Use configured integration and end-to-end scripts when available. Record missing checks. Verify mobile behavior on iPhone Safari and the installed PWA when available.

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

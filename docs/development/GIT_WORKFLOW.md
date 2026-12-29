# Git workflow

Use lightweight GitHub Flow. Keep `main` stable and reviewed. Create one short-lived branch per independently reviewable deliverable. Use pull requests for every merge into `main`. Avoid permanent develop or release branches unless a later need justifies them.

These PowerShell examples are developer actions. [Agent permissions](../../AGENTS.md) apply separately to branch changes, staging, commits, pushes and PR creation. Implementation approval alone authorizes none of them. The developer controls approval and merging. Never force push, discard unrelated work or bypass checks. Shared history changes require explicit authorization.

## Naming

Use `type/short-kebab-case-description` for branches.

| Purpose | Example |
| --- | --- |
| Feature | `feat/workout-logging`, `feat/nutrition-tracking` |
| Bug fix | `fix/workout-save-error` |
| Maintenance | `chore/phase-1-development-conventions` |
| Documentation | `docs/setup-guide` |
| Refactoring | `refactor/workout-service` |
| Tests | `test/authentication` |

Use Conventional Commits for commits and squash titles. Write `type(optional-scope): imperative summary`, omitting parentheses when there is no scope. Explain the reason in the body when useful. Flag breaking changes with `!` before the colon and describe migration steps.

```text
docs: document workstation setup
fix(training): prevent duplicate workout saves
test(auth): cover cross-user access denial
```

## Deliverable lifecycle

The example follows a new setup guide. Substitute the actual branch and reviewed paths. Stop on errors or unexpected changes.

1. **Synchronize main.** Check for a clean tree before switching. Run each command separately.

   ```powershell
   git status --short --branch
   git switch main
   git pull --ff-only origin main
   ```

2. **Create a branch.** Run `git switch -c docs/setup-guide` once. For an existing branch, follow the [resume instructions](../setup/DEVELOPMENT_WORKFLOW.md).
3. **Implement locally.** Keep changes scoped to the agreed acceptance criteria.
4. **Validate.** Check documentation links and content. For application changes run the relevant configured checks in [AGENTS.md](../../AGENTS.md). Record results and gaps.
5. **Review in IntelliJ.** Inspect each diff and open untracked files. Remove unrelated changes from the proposed submission without discarding local work.
6. **Update [progress](../../PROGRESS.md).** Include remaining steps and validation. Review the handoff and recheck affected files.
7. **Commit reviewed paths.** Stage only intended files. Inspect every staged line against the [safety policy](../PUBLIC_REPOSITORY_SAFETY.md). Enable secret scanning and push protection where available. Stop if sensitive material or unexpected files appear.

   ```powershell
   git add -- docs/setup/DEVELOPMENT_WORKFLOW.md PROGRESS.md
   git status --short
   git diff --cached --check
   git diff --cached
   ```

   After review, run `git commit -m "docs: document workstation setup"`. Keep messages public-safe. If a secret was exposed, revoke or rotate it immediately and assess exposure. A later deletion leaves history intact.
8. **Push the branch.** Confirm its name, then run `git push -u origin docs/setup-guide`. For subsequent pushes verify the upstream with `git branch -vv` before `git push`.
9. **Open a GitHub PR** targeting `main`. Complete the [template](../../.github/pull_request_template.md) with acceptance evidence and any limitations.
10. **Review checks and previews** when available. Investigate failures and verify previews use synthetic development data. Report unavailable checks. Repeat validation after fixes.
11. **Obtain developer approval.** Review the final diff and record the decision. For a solo change, document self-review in the PR. Honor any independent review rules configured on GitHub.
12. **Developer merges** through GitHub, preferably by squash merge with a Conventional Commit title. Delete the remote branch when no further work depends on it.
13. **Synchronize both PCs.** On each clean checkout repeat step 1 and run `git fetch --prune origin`. Verify the merged content and any local-only commits before optional local cleanup with `git branch -d docs/setup-guide`. Squash merges can leave Git unable to confirm ancestry. If deletion is refused, retain the branch for inspection.

## Switching computers before a merge

Finish a coherent checkpoint on the feature branch using steps 3–8. Include unfinished tasks and failing checks in the handoff. Confirm the pushed commit matches the local commit. Resume the same branch on the second PC using the [workstation guide](../setup/DEVELOPMENT_WORKFLOW.md). Only one PC should edit the branch at a time. Leave incomplete work off `main`.

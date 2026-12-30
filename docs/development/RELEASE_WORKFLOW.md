# Phase 3F release workflow

Stage E prepares one PR from chore/cloud-security-validation to main. Each later stage needs its own authorization. Record dated outcomes and unresolved checks in [the handoff](../../PROGRESS.md). Keep private evidence outside Git. Stop on uncertain targets, unexpected cost, exposed credentials, missing recovery evidence or authorization failures.

## F1 through F5

1. **F1** requires project-owner approval for the [closed provisioning runbook](../setup/PRODUCTION_SETUP.md). Keep both Production variables absent. Verify the empty baseline and record any exceptions before F2.
2. **F2** requires tooling review. Convert the temporary helpers into versioned commands and tests for the [weekly policy](DATABASE_RECOVERY.md#weekly-policy) and [independent rehearsal](DATABASE_RECOVERY.md#operational-rehearsal-requirements). Select existing private storage, compatible client versions, minimum export privileges and a separately recoverable key design. Test locally with synthetic inputs. Review generated task definitions before installation. No hosted credentials in source, process arguments or reports.
3. **F3** verifies the PC 1 local backup, scheduling behavior and independent Docker restoration with synthetic records and ownership checks. Hosted connections, exports and task installation require separate approval. OneDrive, Graph and cross-PC backup verification are optional future improvements and do not gate activation.
4. **F4** requires developer review in IntelliJ of the entire main diff including untracked files, final clean checks and review of staged content when staging is approved. Repeat [Stage E checks](#validation) plus F2/F3 regression tests. Obtain separate publication approval. Match protected Preview to the exact pushed SHA and complete [manual checks](SECURITY_VALIDATION.md#private-dashboard-checks) including hosted session renewal, logout, Back and physical Safari. Replace draft results with final evidence. Open one PR only when authorized. Repeat affected checks after any revision. Developer reviews and merges. Verify the merged deployment SHA with access still disabled under separate permission.
5. **F5** requires explicit post-merge approval for [activation and smoke tests](../setup/PRODUCTION_SETUP.md#activation). Require developer acceptance before Phase 4. Keep personal records out until feature-specific security and recovery pass.

## Validation

Use a fresh source copy without ignored credentials. Run npm ci, npm ls --depth=0, npm audit, npm run db:version, npm run lint, npm run typecheck, npm run format:check and npm test. Follow [authentication testing](AUTHENTICATION.md) for separate synthetic and empty builds and Playwright runs. Check local Markdown links, ignored artifacts, git diff --check against main and [redacted scans](SECURITY_VALIDATION.md). In the independently verified development checkout run npm run check:supabase, db:migrations, db:dry-run and db:types:check via npm scripts. Never run the database write suite as a release check.

CI remains optional and unapproved. Standard public runners can avoid added [Actions charges](https://docs.github.com/en/billing/concepts/product-billing/github-actions). A read-only pull_request job with SHA-pinned actions could repeat clean local checks and scanning without secrets, deployments or database access. Budget for action updates, full history and fork review before requiring a check.

## Later releases and failure handling

Review migrations on a branch, test clean replay, secure a development target check and approval before applying there, then verify types, grants, RLS and Preview. Review the PR and record which app versions work with each schema. Main auto-deploys. Never attach database writes to pushes.

- For additive compatible changes, verify backup readiness and obtain migration approval. Take a fresh verified point before risky work. Apply the reviewed migration before merging dependent code, verify history and compatibility with the running version, then merge and smoke test.
- For incompatible changes, expand first, deploy code compatible with both shapes, backfill under separate approval and verify counts and ownership. Switch reads only after verification. Contract in a later reviewed release after the rollback window closes.
- On wrong target, drift, failed or partial SQL, halt rollout and writes, preserve private evidence and reconcile history with actual objects. Do not retry blindly or repair history. Review a forward migration. For damaged records restore independently, reconcile recent changes and obtain approval for any live recovery.
- For an app-only failure use an approved compatible [Vercel rollback](https://vercel.com/docs/instant-rollback) or reviewed redeploy. Hobby rollback is limited to the previous deployment. Verify environment, routing and smoke tests again. Database state persists across code rollbacks.

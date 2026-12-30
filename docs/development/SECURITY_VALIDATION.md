# Security validation

## Stage A evidence, 2026-12-30

Baseline 973077f on chore/cloud-security-validation. The GitHub API confirmed public visibility, main at the same revision, [PR #5](https://github.com/HaseemArshad/mygymflow/pull/5) merged, main unprotected and no active branch rules. The PR template is present. No tracked Actions workflow exists.

### Repository and dependencies

- Inspected 84 tracked files and all 145 distinct blobs across 19 locally reachable commits in a non-shallow clone. Checked filenames, binary indicators, provider token patterns, private keys, JWTs, connection strings, credential fields, email and UUID patterns and export signatures. Also checked commit messages for selected key and connection patterns. Matches included validation inputs, synthetic test identities and the master plan's sample payload. No suspected real credentials or private exports identified. This heuristic review can miss unfamiliar formats, unreachable history and remote-only refs.
- Checked exclusions for local environment files, CLI link state, backups, exports, browser state, traces, test results, Vercel and IntelliJ metadata. The tracked environment example has empty assignments. Recheck untracked files and staged content before each publication.
- Node 26.15.1, npm 11.21.3 and repository CLI 3.8.0. All 22 direct pins matched installed and locked versions. The project npm configuration saves exact versions. Of 334 non-root lock entries, 328 reference npm registry tarballs with SHA-512 integrity metadata. Six are bundled in Tailwind's WASI dependency. This checks declarations only. Installation scripts are enabled. Only optional fsevents was flagged with an install script and it was absent on Windows.
- `npm.cmd ls --depth=0` listed the expected packages. The full npm tree reported no problems. `npm.cmd audit --registry=https://registry.npmjs.org` reported zero vulnerabilities after a network retry. Recheck before release. No dependency changes or fresh install in Stage A.

### Development infrastructure

The local CLI reference resolved to healthy mygymflow-dev on Free in us-east-1, PostgreSQL 17.12. Local URL and link metadata agreed. Read-only checks found the following.

- Auth settings enabled email and disabled signup, anonymous login and email auto-confirmation. No registration or login probes.
- Migration history contained only 20261230120344 create_profiles. Catalog checks found RLS enabled and three policies. Authenticated users can select all four profile columns, insert id and display_name and update display_name. Anonymous users have none of those privileges. Neither role has DELETE. Authenticated lacks app_private schema usage. See [database security](DATABASE_SECURITY.md) for historical live ownership tests. Policy count alone cannot detect drift.
- Anonymous zero-row Data API checks with a publishable key returned 401/42501 for public profiles and 406/PGRST106 for app_private. Confirm the full exposed schema list privately under Data API settings. The SQL session did not expose that list.
- The sole security advisor finding was disabled [leaked-password protection](https://supabase.com/docs/guides/auth/password-security), available on Pro and above. Retain a unique generated password and verify administrative MFA privately. These controls do not screen breached passwords.
- Vercel reported a ready mygymflow Preview with GitHub revision 05bf48c on feat/database-foundation. This establishes historical deployment linkage only. No application request, environment value retrieval or Production inspection.

## Before publication on either Windows PC

1. In IntelliJ inspect Git status, untracked paths and the intended diff privately. Keep local environment files, database exports, credentials, browser sessions and evidence outside the publication set. After authorized staging review the staged diff again.
2. On each x64 PC download gitleaks_8.30.1_windows_x64.zip and gitleaks_8.30.1_checksums.txt from the [official release](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1) outside Git. Compare the archive's `Get-FileHash -Algorithm SHA256` with the exact filename's checksum and the verified digest below. Stop on any discrepancy. Extract to the versioned directory below and confirm version 8.30.1. No PATH changes needed.
3. From the repository root review `git ls-files --cached --others --exclude-standard` privately. For the current snapshot copy only those reviewed files that still exist into a fresh private temporary directory preserving relative paths. Never copy ignored settings, browser state or dependencies. Set `$reviewCopy` to that directory and run the following commands. Check each exit code before continuing. Investigate any nonzero result. No broad allowlists or raw reports.

   ```powershell
   $exe = "$env:LOCALAPPDATA\Programs\Gitleaks\8.30.1\gitleaks.exe"
   & $exe version
   & $exe dir $reviewCopy --redact=100 --no-banner --exit-code=7
   & $exe git '--log-opts=--all -m' --redact=100 --no-banner --exit-code=7 .
   ```

4. On suspected exposure stop publication, report category and location only and obtain approval for revocation or rotation. Review affected history and sessions privately. Removing the current file does not invalidate leaked credentials. Never rewrite shared history automatically.

PC 1 follow-up on 2026-12-30 verified archive SHA-256 `D29144DEFF3A68AA93CED33DDDF84B7FDC26070ADD4AA0F4513094C8332AFC4E`. Both scans returned 0 with zero detections across 85 current sources before Stage B and 19 commits. Using --all alone reported 14 commits. Adding -m includes five merges. Repeat after edits and on PC 2. A clean scan cannot rule out every credential format.

## Private dashboard checks

Before enabling the future [weekly procedure](DATABASE_RECOVERY.md#weekly-policy), test both PCs with synthetic data. Exercise simultaneous starts, a stale sync view, interrupted upload, marker arriving before ciphertext, a corrupt archive, inaccessible recovery key, low storage, overdue catch-up and retention after a failed run. Require no false successes, no lost verified points, no leaked secrets and no remaining database connections or worker processes. These checks are pending.

Stage D on 2026-12-30 reconfirmed public main at 973077f, no branch protection and no applicable rules. The developer owns the planned ruleset. Development Auth still required email confirmation with email enabled, signup and anonymous sign-in disabled. Zero-row probes again returned public 401/42501 and app_private 406/PGRST106. The leaked-password warning remained. In Supabase check Integrations → Data API → exposed schemas and Authentication → Rate Limits privately. Confirm public application access is intentional, app_private excluded and token and email quotas understood.

Vercel returned a ready historical feat/database-foundation Preview for 05bf48c. Anonymous requests to /, /login and /dashboard returned 302. Redirects were not followed and no share link was created. This cannot verify app behavior. A subsequent checkpoint on chore/cloud-security-validation at bc8222a had a matching Ready Preview. Anonymous checks of all three routes redirected to Vercel (302, no-store). This verifies a protection boundary only. Verify the eventual final SHA again after publication and test privately behind Vercel authentication. Under Vercel Firewall review active rules, rate limits, bypasses and usage without changing them. Project-wide settings that include Production were left alone.

After publication match the exact pushed SHA and branch, confirm Preview scopes and protection, then follow [manual checks](../setup/SUPABASE_AUTH.md#manual-checks). Check homepage mascot and sign-in link, login and dashboard, console errors, unexpected requests, and private no-store responses without copying headers containing cookies or exporting traces. Record environment, SHA, client, date and outcome only.

- GitHub Settings, Rules and Branches. Consider a main rule requiring PRs with zero required approvals for solo work. Block deletion and force pushes. Require checks only after they reliably run. Verify the developer can still merge. Changes require approval.
- GitHub Settings, Code security and Actions. Verify [secret scanning, push protection and Dependabot](https://docs.github.com/en/code-security/getting-started/github-security-features), review alerts and confirm security update settings. Check read-only workflow token defaults, fork approvals and disabled write tokens and secrets for untrusted builds. Avoid privileged execution of PR code. These settings were unavailable through the repository metadata connector.
- Vercel project settings. Privately confirm Hobby entitlement, Git connection, fork approval controls and Preview protection. Verify Development and Preview scopes for NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY against mygymflow-dev, including branch overrides. Never reveal values. The connector lacked a safe scope-only listing for these environments. Leave Production untouched. The main deployment mapping and absent Production variables remain developer-reported.
- Record sanitized status and date only. No settings changes, CI installation or paid upgrades are authorized by this checklist.

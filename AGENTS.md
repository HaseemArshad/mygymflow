# Working on MyGymFlow

MyGymFlow is a private, single-user fitness journal for iPhone and desktop browsers. The source is public. The planned PWA uses Next.js App Router, React and strict TypeScript, Vercel Node.js APIs, Supabase Auth and PostgreSQL with Row Level Security (RLS). Offline workout drafts use IndexedDB. Check current implementation status before assuming any runtime exists.

## Start here

1. Run `git status --short --branch` and inspect relevant history and local changes. Confirm the intended branch. Preserve unrelated work and report conflicts before editing overlapping files.
2. Before substantial work, read the [overview](README.md), [handoff](PROGRESS.md), [master plan](docs/MASTER_PLAN.md) and [safety policy](docs/PUBLIC_REPOSITORY_SAFETY.md). Check [architecture decisions](docs/decisions/README.md) and applicable local instructions. Section 7 of the plan suggests future folders.
3. Follow the [workstation guide](docs/setup/DEVELOPMENT_WORKFLOW.md) and [Git workflow](docs/development/GIT_WORKFLOW.md). Confirm scope, acceptance criteria and relevant validation. Flag conflicting requirements and unresolved choices to the developer.

## Work within approval

The developer owns product decisions, scope, governance and final review. ChatGPT browser supports planning and research. Codex implements approved work locally. Explain significant choices in plain language, including why they fit, one relevant trade-off and how the developer can verify the result in IntelliJ.

| Permission | Actions |
| --- | --- |
| Within approved scope | Inspect files, history and diffs, edit relevant files, debug, run relevant local checks, tests and builds, maintain docs and recommend improvements. |
| Explicit developer approval first | Create or switch branches, stage, commit, push, open PRs, install dependencies outside scope, add costs or infrastructure, change cloud resources, apply remote migrations, rewrite shared history or perform destructive operations. Approval covers only the named actions. |
| Prohibited | Push directly to `main`, force push, merge PRs autonomously, discard unrelated changes, bypass security controls or commit secrets or personal data. |

Production health data access or modification requires separate explicit authorization. Keep routine agent work in development with synthetic data. Leave PR approval and merging to the developer.

## Implement small, reviewable changes

- Deliver one coherent behavior at a time. Use clear types, narrow unknown inputs, validate at trust boundaries with the planned Zod schemas and deny unauthorized requests by default.
- Separate UI, domain rules, persistence and privileged server logic. Extract reusable components for demonstrated needs. Match existing formatting and tooling. Avoid speculative abstractions and unnecessary dependencies.
- Follow the planned mobile-first Tailwind and shadcn/ui design. Check keyboard focus, labels, contrast, reduced motion, 44px touch targets and narrow screens. Provide text equivalents for charts.
- After scaffolding, pin supported tool versions, commit the npm lockfile with dependency changes and use `npm ci` for reproducible installs.
- Version schema changes in `supabase/migrations`. Test on isolated development data, review ownership policies and data loss risks, and plan recovery before rollout. Keep encrypted backups outside Git and verify restore before production use. Never reset production.

## Protect private data

- Follow the safety policy even in temporary work. Use empty placeholders in [the example](.env.example), ignored per-device configuration and separate Vercel environments. Keep privileged keys server-only. Never give untrusted builds production secrets.
- Require authentication, disable public signup and enforce ownership in APIs and RLS for every personal table and operation. Test owner success, anonymous denial and second-user denial, including writes. Keep private responses out of shared and service worker caches.
- Use synthetic fixtures and evidence only. Keep secrets, exports and personal records out of prompts, session logs, screenshots, issues, commits, PRs and handoffs. Review staged content and use available secret scanning before publication.

## Definition of done and handoff

- Verify acceptance criteria. For docs, check links, consistency, privacy and changed files, including untracked files. For application work, run relevant configured lint, type checks, tests and production build. Cover domain rules with unit tests, data and authorization boundaries with integration tests and critical flows with end-to-end tests. Use the [test matrix](docs/MASTER_PLAN.md) §14 for device and offline checks.
- Review the diff and Git status. Report failures, skipped checks and remaining risk. Never claim unrun checks passed.
- Update affected guides and [PROGRESS.md](PROGRESS.md) after meaningful work. Record verified state, decisions, blockers, validation and the next action. Keep planned work distinct from completed work.
- GitHub is the shared record. Local edits and conversations do not travel with a branch. Identify anything still local and any approvals pending. Keep review, push and merge status accurate until the developer completes the [PR checklist](.github/pull_request_template.md).

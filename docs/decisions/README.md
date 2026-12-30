# Architecture decision records

Use an ADR for a consequential choice that future contributors would struggle to reconstruct, such as an offline conflict policy or a change to the authentication boundary. Routine refactors and formatting choices belong in the PR.

The [master plan](../MASTER_PLAN.md) §§7–11 describes the proposed architecture and §16 lists open questions. The [safety policy](../PUBLIC_REPOSITORY_SAFETY.md) applies throughout. Existing proposals do not establish an approval date.

## Recording a decision

1. Copy the [template](0000-template.md) to the next unused four-digit number and short lowercase slug, for example `0001-offline-conflicts.md`. Reserve 0000 for the template.
2. Start as **Proposed**. Use the actual date, link supporting requirements, and describe the options genuinely considered, trade-offs, privacy effects and costs.
3. Add a relative link and status to the index. Only record **Accepted** or **Rejected** after the developer decides. Link the review and record the decision date.
4. To change an accepted decision, add a new ADR. Once accepted, mark the prior one **Superseded**, cross-link both and update the index and affected guides. Preserve the original reasoning.

## Decision index

- [ADR-0001 — Unified Next.js TypeScript application](0001-unified-nextjs-application.md) — Proposed during Phase 2, architecture resolved by ADR-0002
- [ADR-0002 — Unified Next.js modular monolith](0002-nextjs-modular-monolith.md) — Accepted 2026-12-29
- [ADR-0003 - Supabase authentication](0003-supabase-authentication.md) - Proposed implementation, private account model approved
- [ADR-0004 - Visual identity](0004-visual-identity.md) - Proposed implementation, palette and mascot direction approved

- [ADR-0005 - Remote-first database development](0005-remote-first-database-development.md) - Proposed
- [ADR-0006 - Profile ownership and access](0006-database-ownership-and-access.md) - Proposed
- [ADR-0007 - Optional local Supabase rehearsals](0007-local-rehearsals.md) - Accepted 2026-12-30

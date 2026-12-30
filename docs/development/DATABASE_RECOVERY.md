# Development backup and recovery

Git reconstructs application DDL, never rows. Treat Free as requiring independent exports. Do not depend on downloadable managed backups or paid point-in-time recovery. Recheck [plan coverage](https://supabase.com/docs/guides/database/backups) before rollout. PITR adds cost and requires separate approval.

Before risky changes verify the exact project and stop competing writes. Obtain export authorization. Use a private encrypted volume outside the clone and cloud sync. Record the UTC time, server version, migration version, export scope and checksums separately. Keep a second encrypted copy and recovery keys separately. Never attach dumps to issues.

For a reviewed logical export use compatible PostgreSQL 17 pg_dump tooling on an approved workstation or inspect the pinned CLI's db dump help and dry-run first. The CLI may require Docker. Prefer a TLS direct connection or session pooler for IPv4, with private credential prompts. Avoid transaction pooling for these operations. No tooling installation is assumed.

- Capture schema-only definitions for public and app_private for comparison, including grants and triggers. Review ownership and managed dependencies before restoring.
- Capture application data separately in a data-only archive. A public-only dump excludes Auth identities. Arrange separate supported Auth recovery before relying on UUID foreign keys. Do not insert into managed Auth tables. Recreated accounts may need a reviewed ownership mapping and password recovery. Reauthenticate sessions.
- Preserve Storage object bytes separately from metadata, and document provider settings, redirect URLs and private secret recovery separately.

## Restore rehearsal

Use an approved disposable Supabase-compatible target with matching roles and Auth dependencies. Verify checksums and target. Rebuild from migrations or a reviewed schema archive once. Restore compatible account identities first, then application rows in dependency order using pg_restore with error stopping for custom archives. Restore Storage separately. Compare counts and ownership, constraints, grants, policies, timestamps, login and denial tests. Record elapsed time, missing resources and recovery point. Never rehearse on shared development or production.

On migration failure freeze writes, compare history with actual objects, identify partial changes and preserve evidence privately. Review a forward correction or restore to isolation before requesting any shared action. Never reset the shared project. No export or restore has been verified. Isolated replay and recovery remain gates before real records.

# ADR-0006 - Profile ownership and database access

## Date

2026-12-30

## Status

Accepted 2026-12-30. The developer approved ownership, row-level security and least-privilege access.

## Context

The [authentication model](0003-supabase-authentication.md) includes an existing manually provisioned account.

## Decision

Use a shared Auth/profile primary key, explicit column grants, owner RLS and authenticated on-demand initialization. Use generated public types with a verified request-scoped SDK repository. Test with ordinary synthetic clients.

## Alternatives considered

Auth triggers can interrupt provisioning and miss existing accounts. Administrative backfill adds privilege. A separate profile owner column duplicates identity.

## Rationale

The primary key guarantees at most one profile. The repository can retry a concurrent insert without overwriting data.

## Consequences

Callers must handle absent rows. Account deletion cascades. [Live isolation checks](../development/DATABASE_SECURITY.md) require approved fixtures. Type generation follows schema application.

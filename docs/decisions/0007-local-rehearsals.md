# ADR-0007 - Optional local Supabase rehearsals

## Date

2026-12-30

## Status

Accepted by the developer in the combined Phase 3F C2 and D authorization on 2026-12-30. See the [handoff](../../PROGRESS.md). Approval covers this decision only.

## Context

Shared development has persistent Auth users and profiles. Replay, identity deletion and restoration require disposable targets. Both workstations and Preview normally use mygymflow-dev.

## Decision

Keep hosted development and Git migrations. Use optional containerized Supabase on PC 1 with separate unlinked source and restore directories, local-only connections and fictional users. Keep hosted client validation and integration guards intact. No requirement for PC 2, application builds, deployments or iPhone use. Production remains separate and unconfigured.

## Alternatives considered

A temporary hosted project consumes scarce Free capacity. Standalone PostgreSQL would require reproducing Auth, roles and API behavior. Shared development is unsuitable for destructive rehearsal.

## Rationale

Containers allow independent replay and recovery without copying personal records or introducing another hosted service.

## Consequences

Clarified by the developer on 2026-12-30. Docker runs on demand for PC 1 rehearsals only. The future [weekly two-PC procedure](../development/DATABASE_RECOVERY.md#weekly-policy) uses Windows Task Scheduler and compatible client utilities without a local server. Neither PC has to run continuously. Recovery keys must work independently of the original Windows profile. F2 will implement these procedures and F3 will test them. Storage selection remains open.

The operator maintains optional virtualization, disk capacity and a compatible licensed runtime. Check local and hosted versions separately. Follow [setup](../setup/DATABASE_SETUP.md) and [recovery](../development/DATABASE_RECOVERY.md). Successful local restoration would cover only the tested scope.

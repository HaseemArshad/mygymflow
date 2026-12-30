# ADR-0005 - Remote-first database development

## Date

2026-12-30

## Status

Proposed. Local Stage A implementation approved 2026-12-30.

## Context

Two Windows PCs share development and Preview under the [master plan](../MASTER_PLAN.md).

## Decision

Pin the npm CLI and version SQL in Git. One operator applies reviewed migrations once after separate approval. Both PCs check central history.

## Alternatives considered

A mandatory local container stack adds workstation setup. Independent hosted test infrastructure needs approval.

## Rationale

Shared hosting supports both PCs without local database maintenance.

## Consequences

Schema changes reach old clients immediately. Coordinate compatible releases and keep isolated replay and [restore verification](../development/DATABASE_RECOVERY.md) separate.

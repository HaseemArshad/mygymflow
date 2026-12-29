# ADR-0003 — Supabase authentication

## Date

2026-12-29

## Status

Proposed for implementation details. The [developer review](../../PROGRESS.md) confirms manual accounts, password login, persistent sessions and independent protected checks. The specific POST and Proxy design awaits final review.

## Context

Private accounts need persistent sessions on two devices.

## Decision

Manual confirmed accounts, disabled signup and anonymous access, POST Server Actions, SSR refresh and independent server checks.

## Alternatives considered

Browser sign-in preserves IP visibility. REST adds a separate contract.

## Rationale

Reuse existing SDKs and framework form protections.

## Consequences

Shared IP throttling and fresh Auth calls add operational cost. Review [security and testing](../development/AUTHENTICATION.md) before production.

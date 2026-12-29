# ADR-0002 — Unified Next.js modular monolith

## Date

2026-12-29

## Status

Accepted by the developer on 2026-12-29 (Approach C). See the [Phase 3C handoff](../../PROGRESS.md) for review status. This resolves the architecture proposed in [ADR-0001](0001-unified-nextjs-application.md) and preserves its original tooling rationale.

## Context

The [journal design](../MASTER_PLAN.md#7-architecture-and-dependencies) needs an iPhone and desktop UI, trusted APIs and persistent private records. One developer works across two Windows PCs and targets zero recurring cost within free quotas.

## Decision

Use one GitHub repository, one Next.js App Router application and one npm dependency tree. React and strict TypeScript serve the frontend. Next.js and TypeScript provide the backend on the Vercel Node runtime. Supabase supplies Auth and PostgreSQL as subsequent phases enable them.

Introduce modules as needed. Keep routes in `src/app`, reusable UI in `src/components`, domain features in `src/features`, and trusted auth, services and repositories in `src/server`. Shared libraries live in `src/lib` with separate browser and server entry points for Supabase. Version future SQL under `supabase/migrations`.

Treat browser inputs and session cookies as untrusted. Publishable configuration may be bundled. Protect server modules with `server-only` and keep privileged credentials out of public variables. Create a server client per request, verify identity before protected work, validate inputs and enforce ownership in APIs and database RLS. Keep private responses out of shared caches. See the [safety policy](../PUBLIC_REPOSITORY_SAFETY.md).

## Alternatives considered

- Keep the static scaffold alone. It cannot perform trusted operations.
- Deploy separate frontend and backend applications. Independent scaling would add a second deployment, API contracts and cross-origin session handling.
- Split services by feature. Independent releases would add operational overhead before there is evidence of a scaling need.

## Rationale

A single build and deployment keep UI and API changes together. Shared types and validation reduce duplication across both workstations. Vercel Hobby and Supabase Free fit the current scope without new infrastructure. Quotas and availability can change.

## Consequences

One release affects both layers. Module boundaries need review and tests, and shared types cannot grant access. Authentication and ownership enforcement remain future work. Revisit service extraction if a workload needs independent scaling, deployment or a different runtime. Preserve the service interfaces and repeat authorization tests before moving a boundary.

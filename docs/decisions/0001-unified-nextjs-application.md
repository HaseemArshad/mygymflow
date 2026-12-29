# ADR-0001 — Unified Next.js TypeScript application

## Date

2026-12-29

## Status

Proposed during Phase 2. The developer decided the application architecture in [ADR-0002](0002-nextjs-modular-monolith.md).

## Context

[Master plan §7](../MASTER_PLAN.md) calls for a private journal with a shared web UI and future authenticated APIs. Both Windows workstations need reproducible installations compatible with a future Vercel Node runtime.

## Decision

Use Next.js App Router with React and strict TypeScript for the UI and future server logic. Keep privileged code on the server. Target Node 26.x, pin 26.15.1 locally with npm 11.21.3 and use the npm lockfile. Recheck the [Next.js minimum](https://nextjs.org/docs/app/getting-started/installation), [Node release lifecycle](https://nodejs.org/en/about/previous-releases) and [Vercel runtimes](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) before upgrading or deploying.

## Alternatives considered

Keeping the documentation-only repository would defer local verification. A separate backend would require an additional build and API boundary. Node 24 LTS would require changing the first workstation's runtime.

## Rationale

One language and build keep the first application small. Node 26 LTS satisfies the framework and test tools and is already installed. A major-version range lets Vercel supply supported patch releases.

## Consequences

The application depends on Next.js server and browser boundaries. Shared types cannot enforce authorization. Future API handlers must validate inputs, authenticate requests and enforce ownership alongside database policies under the [safety policy](../PUBLIC_REPOSITORY_SAFETY.md). Local and hosted patch versions may differ. Revalidate dependency and runtime updates on both PCs. No hosting, cost or database change is part of this proposal.

# MyGymFlow

MyGymFlow is a private, single-user fitness journal for iPhone and desktop browsers with public source code. The planned PWA covers strength, cardio, core, nutrition, hydration, supplements and Apple Health imports via Apple Shortcuts.

## Current implementation

Phase 3E established the ownership-protected profiles schema. Phase 3F validates the foundation. Follow the [release gates](docs/development/RELEASE_WORKFLOW.md) and [recovery policy](docs/development/DATABASE_RECOVERY.md#weekly-policy) before enabling Production access.

The public foundation at `/` works without Supabase. Phase 3D adds `/login`, a private `/dashboard` verification page and current-session logout. Production authentication remains disabled. No personal data storage or offline functionality yet. See [authentication and testing](docs/development/AUTHENTICATION.md), [manual setup](docs/setup/SUPABASE_AUTH.md), [visual identity](docs/development/VISUAL_IDENTITY.md) and [future API conventions](docs/development/API_CONVENTIONS.md).

- Next.js 16.5.3 App Router and Turbopack, React 19.3.1 and strict TypeScript 6.0.3
- Tailwind CSS 4.3.5, locally served Geist and shadcn/ui configuration
- ESLint, Prettier, Vitest and Playwright with Microsoft Edge

## Run locally

Use Node.js 26.15.1 LTS and npm 11.21.3. From the repository root in PowerShell run the following. No environment file or credentials are needed.

```powershell
node --version
npm.cmd --version
$env:NEXT_TELEMETRY_DISABLED = "1"
npm.cmd ci
npm.cmd run dev -- --hostname 127.0.0.1
```

Open [the local application](http://127.0.0.1:3000) or the address printed by Next.js. Stop with Ctrl+C. The `.cmd` launcher works when PowerShell blocks npm scripts ending in `.ps1`.

## Supabase integration

[ADR-0002](docs/decisions/0002-nextjs-modular-monolith.md) keeps the React UI and Next.js backend in one application. In [src/lib/supabase](src/lib/supabase), `client.ts` creates a browser client and `server.ts` creates a separate cookie-aware client for each request. Both use `env.ts` to validate public settings with Zod only when called. Neither client grants administrative access.

For the live development check, configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` privately on each PC. Follow the [workstation instructions](docs/setup/DEVELOPMENT_WORKFLOW.md#local-configuration-when-needed). Development and Preview use synthetic development data. Production intentionally has neither setting. There is no fallback. Rebuild after changing public settings.

## Engineering commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run check:supabase` | Check development Auth reachability and key acceptance only. No sign-in or database queries. |
| `npm run lint` | Check ESLint rules with zero warnings allowed |
| `npm run typecheck` | Generate route types and check TypeScript |
| `npm run format:check` | Check formatting of application, tests and configuration |
| `npm run format` | Apply formatting to those files |
| `npm test` / `npm run test:watch` | Run unit tests once or watch for changes |
| `npm run build` | Generate a production build |
| `npm start` | Serve the existing production build |
| `npm run test:e2e` | After building, start a private test server on port 3100 and run Edge smoke tests |

Use `npm.cmd` in place of `npm` on Windows when needed. See [workstation setup](docs/setup/DEVELOPMENT_WORKFLOW.md) for the validation sequence.

## Repository guide

- [App Router](src/app) contains the shared layout, design tokens, page and icon. [Tests](tests) separate unit and browser checks.
- [Master plan](docs/MASTER_PLAN.md), [handoff](PROGRESS.md) and [architecture decisions](docs/decisions/README.md) distinguish planned work from implemented behavior.
- Follow the [Git workflow](docs/development/GIT_WORKFLOW.md), [agent instructions](AGENTS.md) and [PR checklist](.github/pull_request_template.md).

## Public repository safety

Use synthetic data only. Never commit credentials, real health records, exports or personal screenshots. Keep [the environment example](.env.example) empty of values. Future secrets belong in ignored local configuration and separate Vercel environments. Keep privileged keys server-only. Authentication and tested database ownership policies are required before storing personal records. Read [the safety policy](docs/PUBLIC_REPOSITORY_SAFETY.md).

Local backup commands and their authorization gates are documented in the [recovery guide](docs/development/DATABASE_RECOVERY.md#pc-1-commands-and-prerequisites).

## Database foundation

Phase 3E has applied the profiles migration to development. Both clients use [generated public types](src/types/database.types.ts). The [server repository](src/server/repositories/profiles.ts) is exercised through local tests. No application route requires it. See [Windows setup](docs/setup/DATABASE_SETUP.md), [migrations](docs/development/DATABASE_MIGRATIONS.md), [security and tests](docs/development/DATABASE_SECURITY.md) and [recovery](docs/development/DATABASE_RECOVERY.md).

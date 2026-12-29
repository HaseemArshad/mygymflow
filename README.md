# MyGymFlow

MyGymFlow is a private, single-user fitness journal for iPhone and desktop browsers with public source code. The planned PWA covers strength, cardio, core, nutrition, hydration, supplements and Apple Health imports via Apple Shortcuts.

## Current implementation

Phase 2 provides a local verification page at `/`. It displays **MyGymFlow** and **Application foundation ready**. There is no account system, personal data storage, offline support or deployment. Supabase and Vercel are planned for later work.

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

## Engineering commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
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

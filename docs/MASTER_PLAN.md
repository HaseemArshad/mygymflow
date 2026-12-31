# MyGymFlow — Master design and execution plan
Status: proposed specification, 2026-12-27. Owner: single personal user. See [the handoff](../PROGRESS.md) for current implementation and validation.

## 1. Product charter
A private, mobile-first, installable fitness journal combining strength, cardio, core, nutrition, hydration, supplements and imported Apple Health metrics. No social feed, advertising, subscriptions or mandatory AI. Target $0 recurring cost within free quotas. Success means logging a set in seconds, seeing a month of training at a glance, and recovering all records after device loss.

## 2. Competitive research and design decisions
Desk research, not hands-on usability testing. Official pages establish features; Reddit threads are anecdotal, not representative surveys. Recreate interaction patterns with original artwork, icons and styling, not proprietary assets or exact branded screens.

| Reference | Selling point / evidence | MyGymFlow implementation |
|---|---|---|
| [Strava training log](https://support.strava.com/en-us/articles/15402077-training-log) | Colored activity circles, filters, weekly overview | Dedicated month calendar with multiple icons per day and sport filters |
| [Strava history](https://support.strava.com/en-us/articles/15402014-viewing-your-activity-history-on-strava) | Weekly bars and drilldown | Weekly distance, time and session charts; tap bar to open sessions |
| [Strava community: calendar](https://www.reddit.com/r/Strava/comments/1y7sml2/is_there_anyway_to_access_other_months/) | Some users value icons and want earlier months | Month navigation, category legend, no paywall |
| [Strava community: recap](https://www.reddit.com/r/Strava/comments/1vefo8w) | Compact monthly overview valued by some | Keep calendar and monthly totals on one screen |
| [Strava community: clutter](https://www.reddit.com/r/Strava/comments/1tj7h70) | Complaints about stats buried beneath extras | No feed or coaching cards above essential stats |
| [Gainzy](https://www.usegainzy.com/) | Free templates, previous sets, PRs, volume and export; local-first | Previous values inline, PR celebration, export, offline draft |
| [Strong vs Hevy discussion](https://www.reddit.com/r/strongapp/comments/1t6o7yy/what_are_the_features_that_strong_has_over_hevy/) | Polished UI vs fast direct logging; editable routines matter | Editable live session, no social features |
| [Hevy routine discussion](https://www.reddit.com/r/Hevy/comments/1guoyzm) | Prior performance needed during planning | Show previous sets in editor and active session |
| [Hevy timer discussion](https://www.reddit.com/r/Hevy/comments/1js2fgs) | Timer should not obstruct next set | Persistent compact countdown, nonmodal |
| [Hevy set entry](https://www.reddit.com/r/Hevy/comments/15w7l8i) | Copying prior values saves effort | Copy last set and editable prefill |
| [Apple Health](https://apps.apple.com/us/app/apple-health/id1242545199) | Metric highlights, trends, drilldown | Today metric cards with source and last sync |
| [Nike Run Club](https://www.nike.com/nrc-app) | Pace, splits, distance and coaching | Cardio summary with large numbers; guided sessions later |
| [NRC community](https://www.reddit.com/r/nikerunclub/comments/1d6n8qe) | Guided runs valued for variety and motivation | Optional encouraging completion messages, future guided plans |
| [MacroFactor timeline discussion](https://www.reddit.com/r/MacroFactor/comments/1bwp21y) | Timeline and nutrient drilldown | Daily food timeline with persistent macro summary |
| [MacroFactor recipes discussion](https://www.reddit.com/r/MacroFactor/comments/xutnxt) | Recipe access can be confusing | Dedicated saved foods/recipes entry point |
| [Cronometer](https://support.cronometer.com/hc/en-us/articles/360021897491-Web-Quick-Start-Guide) | Diary, custom foods, nutrient targets, trends | Simple default diary with expandable nutrition details |
| [Cronometer recipes](https://support.cronometer.com/hc/en-us/articles/360019870111-Mobile-Create-a-Custom-Recipe) | Ingredient and serving-based recipe builder | Later recipe yield and ingredient weights |

Additional reference to inspect before implementation: MyFitnessPal meal diary, Apple Fitness rings, WaterMinder quick-add, Fitbod exercise substitutions. These are design hypotheses, not verified user sentiment. Capture current screenshots on the owner's phone during design review; do not store personal data in Git.

## 3. Scope and priorities
MVP: private auth, installable PWA, manual strength/core/cardio, Apple Health metric sync, workout import where supported or XML fallback, quick food search and grams-based estimates, macros, water, supplements, calendar and progress, offline active workout, export and restore.
Post-MVP: recipe builder, barcode scanning, hydration reminders, supersets, detailed muscle analytics, historical XML import improvements, OCR nutrition labels, food photo estimation, optional AI insights.
Native future: direct HealthKit, Watch app, live GPS and lock-screen timer. No requirement to publish publicly. No automatic medical advice or supplement dosing.

## 4. Information architecture
Bottom tabs: Today / Train / Nutrition / Calendar / Progress. Settings via Today header. Train segmented Strength / Cardio / Core. Nutrition segmented Food / Water / Supplements, saved foods and recipes accessible independently. Progress segmented Strength / Cardio / Health / Nutrition. Calendar is first-class, not buried.
Routes: /login, /today, /train, /train/active/[id], /train/history/[id], /train/routines, /train/cardio, /nutrition, /calendar, /progress, /settings, /settings/integrations, /settings/export.

## 5. Visual system
Forward-facing seated gym cat with a pink barbell above its ears. Keep the mascot compact during logging. Use the [black and pink visual system](development/VISUAL_IDENTITY.md) and semantic dark tokens. Proposed activity accents: push coral, pull blue, legs violet, core amber, cardio teal; always pair with text/icons. Geist or Inter, tabular numbers. 4/8/12/16/24/32 spacing, 16px card radius, 44px minimum touch targets. Use safe-area insets, sticky bottom tabs, avoid horizontal overflow at 320px. Desktop sidebar with max-width content. Verify WCAG AA contrast, keyboard focus, VoiceOver, reduced motion. No color-only status.
Motion: 120ms press feedback, 180–240ms sheet transitions, subtle progress fill, one brief PR animation; respect prefers-reduced-motion. Never animate input position while typing. No confetti for routine actions. Skeleton only while loading; empty, error, stale and offline states explicit.

## 6. Screen specifications
### Today
Header date picker, sync status, settings. First row: start/resume workout and quick log. Compact calories/protein/carbs/fat bars, water add buttons, supplement checklist. Health cards: steps, resting HR, latest HR, weight, sleep if available. Recent activity and mini week strip. Each card links to details. Missing values shown as unavailable, not zero.
### Train
Routine cards with category, last performed and start. Empty workout button. History list with duration and volume. Active session: sticky elapsed time, finish action, exercise cards with previous / weight / reps / done columns. Numeric keyboard, copy last set, add/remove/reorder exercise, undo, notes, optional RPE/RIR, warmup/working/drop set type. Timer uses absolute end timestamp, persists on reload, nonmodal; sound only when browser allows. Save each mutation locally first; show pending/synced. Finish review: duration, completed sets, notes, PRs, optional link Watch workout. Cancel requires confirmation. Restore unfinished session after reload.
### Exercise detail
Name, equipment, muscle groups, historical sets, best weight, rep PR, volume chart and pain history. Pain entry optional: location, side, severity 0–10, description, set reference, time. No diagnosis; never recommend pushing through pain.
### Cardio
Import inbox plus manual add. Type run/walk/cycle/row/elliptical/other, start/end, elapsed and moving duration if known, distance, elevation, energy, avg/max HR if available, notes. Pace = duration/distance, clearly label elapsed vs moving. No fabricated splits or GPS. Detail: headline distance/time/pace, HR chart only with data, splits only when imported. Edit and unlink imports.
### Core
Same session engine as strength, with timed holds, reps, optional load. Explicit core category or tag; mixed session may count for both core and lifting if completed exercises qualify. No duplicate total sessions.
### Nutrition
Daily date selector, calorie remaining and macro bars, meals or chronological timeline. Add food sheet: search, recent, favorites, custom; select result, grams or known serving, preview kcal/P/C/F, confirm. Quick estimate mode: name, grams, select comparable food or manually enter estimated nutrition. Clearly label estimate and source; no fake precision. Copy yesterday, edit/delete entries, undo. Raw/cooked distinction explicit. Missing nutrient values remain unknown. Targets editable, no automatic exercise calorie credit by default.
### Advanced recipes
Ingredients with grams and source; include oil, butter, sauces, drinks, cooking additions. Sum nutrient totals; record cooked batch yield in grams or serving count. Portion = batch totals × portion grams / cooked yield. Account for discarded oil or liquid manually. Save versioned recipe and snapshot nutrition when logged. Example: 100g ingredient at 200 kcal/100g contributes 200 kcal; 10g oil at 884 kcal/100g contributes 88.4 kcal. 300g finished batch, 150g serving = 144.2 kcal. Estimates, not lab measurements.
### Hydration and supplements
Quick add 250/500/custom mL, undo, daily target, optional beverage type. Store mL; display preferred units. Supplement catalog: name, label amount, unit, optional schedule, taken timestamp, notes. No recommended dose; distinguish planned vs taken. Future reminder opt-in, quiet hours, timezone, pause; iOS web push requires installed PWA and permission, delivery not guaranteed.
### Calendar
Month grid with previous/next, today, filters All/Lift/Cardio/Core. Day cells show P/Pull/L or custom icon plus cardio/core markers; up to three visible then +N. Tap opens day sheet with all sessions, nutrition totals, water and supplements. Monthly totals and separate category consistency cards. Week starts configurable. Rest day neutral. Current and longest consecutive-day streak optional; primary streak is consecutive completed weeks meeting user-set frequency (e.g. 3 lift, 2 cardio, 2 core, examples only). Count distinct local dates for each category; incomplete current week does not break streak; edits recompute; no pressure to train every day.
### Progress
Strength: exercise selector, top set, estimated 1RM (Epley for suitable sets, label estimate), weekly working volume = sum reps × load, sets by muscle. Cardio: distance, duration, pace by sport, weekly totals. Nutrition: daily and 7-day average with missing days excluded and coverage shown. Health: steps, weight, resting HR, sleep, source labels. Range 7/30/90/all. Charts accessible via text/table. No misleading dual axes.

## 7. Architecture and dependencies
Next.js App Router, TypeScript strict, React, Tailwind, shadcn/ui, Lucide, Motion only when needed, Recharts, Zod, Supabase JS and SSR auth, Dexie/IndexedDB, PWA manifest and compatible service worker (evaluate Serwist against selected Next version). npm lockfile committed. Pin supported Node LTS and framework versions after scaffold. Vitest and Playwright. Vercel Node runtime for API. PostgreSQL migrations in Git. Avoid unnecessary ORM or microservices. No paid AI runtime.
Flow: iPhone Watch -> Apple Health -> Shortcuts -> authenticated HTTPS POST -> Vercel -> Supabase; PWA -> Supabase with user session/RLS; food search -> server proxy -> USDA/Open Food Facts. PC can be off.
See [ADR-0002](decisions/0002-nextjs-modular-monolith.md) for the accepted unified Next.js architecture, module locations and trust boundaries. Create directories as features need them.

## 8. Data model
Personal tables use user_id UUID referencing auth.users except profiles, whose id is both primary key and owner; UUID primary keys, created_at/updated_at timestamptz, indexes on user_id/date and foreign keys. Composite owner foreign keys prevent cross-user references. Store UTC timestamps plus local activity date/timezone; kg, meters, seconds, grams, mL canonical; convert at display. Numeric nonnegative checks; null for missing values.
- profiles: timezone, units, week_start.
- goals: type, value, unit, effective_from; historical goals retained.
- exercises: name, equipment, muscle tags, measurement type, custom flag.
- routines, routine_exercises: order, target sets/reps/time, default rest.
- workouts: title, category, status, start/end, local date, notes, linked import nullable.
- workout_exercises: workout_id, exercise_id, order, notes.
- workout_sets: exercise instance, order, reps, kg, duration, type, completed_at, RPE/RIR optional.
- pain_notes: workout/exercise/set optional, location, severity, notes.
- cardio_activities: sport, start/end, distance_m, elapsed_s, moving_s, energy_kcal, HR, source, import_id.
- foods: provider, external_id, name, raw/cooked, nutrients per 100g, serving metadata.
- food_logs: timestamp, meal, grams, immutable nutrient snapshot, estimate flag, source.
- recipes, recipe_ingredients, recipe_versions: yield, servings, ingredients and snapshot.
- water_logs: timestamp, ml, beverage.
- supplements, supplement_logs: name, amount, unit, schedule optional, taken_at.
- health_samples: metric, start/end, value, unit, source, external key/fingerprint.
- health_daily: local date, metric, value, source, aggregation method, coverage.
- imported_workouts: external key, type, start/end, optional metrics, raw normalized metadata, link status.
- sync_tokens: token hash, scope, revoked_at, last_used_at; server-only.
- sync_runs: batch_id, status, counts, timestamps, error code; no raw payload in logs.
Calendar derived from completed workouts and cardio, not separate duplicate data.

## 9. Apple Health integration — feasibility gate
Reference: [Maxime Heckel serverless Shortcuts prototype](https://blog.maximeheckel.com/posts/build-personal-health-api-shortcuts-serverless/) demonstrates health sample retrieval and POST; adapt to Supabase, not its old Fauna stack. It does not establish that workout objects are available to Shortcuts. Test actual iOS actions first. [Apple Shortcuts guide](https://support.apple.com/guide/shortcuts/welcome/ios).
Phase A: create manual shortcut, Find Health Samples for steps and HR, inspect fields, select source and date range, build JSON, Get Contents of URL POST with Authorization Bearer scoped token. Test synthetic endpoint first, then own device. Add resting HR, weight, sleep, active energy only after verifying access. Never sum overlapping iPhone and Watch steps blindly: choose authoritative source or validated aggregation, compare with Health totals. Sleep stages overlap; avoid double counting. Keep missing data distinct from zero.
Phase B: check whether current Shortcuts can retrieve actual workout type/start/end/distance. If unavailable, use Apple Health export XML workout records, manual entry or later native bridge. Do not infer strength session duration from exercise minutes. Test one real run and one Watch strength workout. Imported workout inbox offers matching by time overlap and sport; user confirms link, no automatic overwrite of manual sets. One linked workout contributes once to totals. Preserve manual notes and edits. Unlink possible.
Phase C: time-of-day automation (morning/evening initially; additional triggers optional). Test locked/unlocked, permissions, network loss. Manual sync remains available. Show last successful sync, coverage and failure. No promise of every-two-hour background execution.
Contract POST /api/health/sync: schemaVersion=1, batchId UUID, timezone IANA, sentAt ISO, samples array of metric/start/end/value/unit/source/externalId optional; workouts optional only if supported. Example synthetic payload:
```json
{"schemaVersion":1,"batchId":"11111111-1111-4111-8111-111111111111","timezone":"America/New_York","sentAt":"2026-12-27T15:00:00-05:00","samples":[{"metric":"heart_rate","start":"2026-12-27T14:00:00-05:00","end":"2026-12-27T14:00:00-05:00","value":72,"unit":"bpm","source":"watch"}]}
```
Return accepted/updated/skipped counts and batch ID. 400 invalid, 401 invalid token, 413 oversized, 429 throttled, 503 retryable. Limit payload (proposed 256KB/500 samples), validate metric/unit, finite numbers, dates, ownership. Hash high-entropy token, constant-time verification where appropriate, rate limit by token, never accept user_id from payload. Service role only on server. Upsert stable external ID or deterministic fingerprint; replay batch idempotently. Rolling 3-day overlap to catch late samples; daily aggregate replacement not addition. Chunk historical data. XML parser streaming, disable external entities, limit size, parse workouts and selected records locally or in controlled chunks; never upload full export to Git. Deletion/correction reconciliation documented; no silent overwrite.
Acceptance: repeated identical batch yields no duplicates; invalid token denied; overlapping step sources tested; timezone/DST tested; missing fields preserved; manual workout linked without double counting; real device sync verified.

## 10. Nutrition providers
[USDA API](https://fdc.nal.usda.gov/api-guide/) primary generic foods; [Open Food Facts API](https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/) packaged/barcodes. Server-side USDA key, cache permitted data, debounce search, provider attribution, review ODbL obligations before redistribution. Normalize nutrients per 100g, store source and retrieval date. Formula nutrient = grams / 100 × nutrient per 100g. Never treat unknown as zero. Use explicit serving conversion, no assumed density. Offline manual food entry follows the initial logger-only scope. AI photo estimates later require user confirmation, confidence/uncertainty, opt-in privacy and cost cap. OCR label parsing preferable to guessing from photos.

## 11. Security and reliability
Repository intentionally public; application and health data private. Follow [public repository safety](PUBLIC_REPOSITORY_SAFETY.md). Never commit .env.local, keys, exports or real data, regardless of repository visibility. Supabase Auth single precreated account, disable public signup; RLS SELECT/INSERT/UPDATE/DELETE using auth.uid()=user_id, with check for writes. Test anonymous and second user denial. Service role only server, not NEXT_PUBLIC. Private pages no shared cache; service worker caches app shell/static assets only, not authenticated responses. IndexedDB contains sensitive local drafts; resolve pending changes before clearing on logout, partition by user and environment, rely on device passcode, no claim of end-to-end encryption. CSP, secure cookies, CSRF protection for cookie-auth mutations, input validation, no health data in logs or analytics. Preview deployments use synthetic dev data, not production. Backup encrypted exports regularly; restore test before daily use. Free cloud tiers may pause or change; no uptime guarantee.

### Active workout persistence

Plan for common interruptions during a 60–90 minute session. Limit initial offline support to the active logger and its dependencies. Finalize the library choice, schema, sync API, conflict handling and cache strategy during logger development.

- React renders immediate feedback. Use IndexedDB with open-source Dexie.js to save the active session, completed and warm-up sets, weights, repetitions, exercise additions, removals and order, and session notes. Keep logging and allow local Finish during outages. Show local save, pending sync, failure with retry and cloud confirmation distinctly.
- Persist workout start, rest start and expiry, rest pause state and remaining duration at pause. Derive elapsed and remaining time from timestamps on display and resume, including after screen lock. Save transitions only. Timer ticks never write to the database.
- In one local transaction save each change and its pending operation in a small durable queue. Use stable client-generated UUIDs, deletion tombstones and idempotent server writes so retries cannot duplicate sets or workouts. Respect dependencies, including edits before completion. Remove only operations acknowledged by Supabase PostgreSQL, the durable record after sync.
- Automatically attempt sync on meaningful edits, reconnect, return to foreground and reopen. Batch related changes and bound transient retries with backoff. Connectivity hints and background execution during Safari suspension are insufficient. Prefer one active workout per account. Concurrent editing is out of scope. Check revisions and surface conflicts for explicit resolution without silently overwriting unsynced work on either device.
- Isolate drafts and queues by account and environment. Pause sync on auth expiry and resume only after verifying the same account. Enforce Supabase Auth, API ownership and RLS on every replay. On logout offer sync or explicit discard before clearing local data. Keep pending work inaccessible to other accounts.
- Offline refresh and reopening require both the draft and a previously cached logger shell. Use minimal service worker caching for required static resources only. Exclude credentials, authenticated responses and unrelated personal data. Report storage and quota failures visibly. Request persistent storage where supported without assuming approval. Eviction, cleared site data or device loss can destroy unsynced work. PC 1 database backups can cover only records already synchronized when the backup runs.
- Stay within Vercel Hobby and Supabase Free. Check actual usage and applicable quotas during implementation. Avoid polling, per-edit full uploads, unnecessary serverless calls and persistent realtime subscriptions. Require no Dexie Cloud, paid sync, additional database, dedicated server or always-on PC.

## 12. Accounts and setup
Existing GitHub account/repo. Create Vercel Hobby via GitHub at https://vercel.com/signup; Supabase Free at https://supabase.com/dashboard; USDA API key at https://fdc.nal.usda.gov/api-guide/. No Apple developer account needed. Open Food Facts read access generally no account. Optional Figma. Review https://vercel.com/pricing and https://supabase.com/pricing before enabling paid features. Use MFA and password manager. Choose nearby US region for database and matching server region where possible. Create separate dev and production projects if free quota permits; otherwise use local Supabase for dev. Do not connect production until security tests pass.
On BOTH Windows PCs, PowerShell:
```powershell
winget install --id Git.Git -e
winget install --id OpenJS.NodeJS.LTS -e
winget install --id Microsoft.VisualStudioCode -e
```
Restart terminal; verify git --version, node --version, npm --version. Use Git Credential Manager browser sign-in. Configure git user.name and user.email (GitHub noreply optional). Clone:
```powershell
git clone https://github.com/HaseemArshad/mygymflow.git
cd mygymflow
code .
```
Initial scaffold only once, on a feature branch, after reviewing existing docs. Generate Next app in temporary sibling folder with create-next-app, copy generated files into repo without replacing docs or .git, inspect changes, commit lockfile. Do not run scaffold independently on second PC. After scaffold, both use npm ci and npm run dev; localhost:3000. Optional Docker Desktop + WSL2 for local Supabase; not mandatory for hosted dev project. Use npx supabase CLI pinned as dev dependency; migrations tracked, never reset production.
Environment variables (placeholder only): NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, SUPABASE_SERVICE_ROLE_KEY (server only, only if needed), USDA_API_KEY. Device token provisioned separately, not shared in Git. Put values in .env.local on each PC and Vercel environment settings, separate dev/prod. Commit .env.example with empty values. Use same Node version and npm lockfile.
Daily workflow: git switch main; git pull --ff-only; git switch -c feat/short-name; npm ci if lockfile changed; npm run dev; npm run lint; npm run typecheck; npm test; npm run build (scripts must be configured during scaffold). Commit and push branch, review PR, merge, pull on other PC. Do not sync node_modules or .env via Git. Finish/push work before switching machines. Avoid editing same branch concurrently.
Deployment: import repo in Vercel after scaffold; configure environment, preview with dev data, deploy main only after tests. Set Supabase auth redirect URLs to actual HTTPS deployment and localhost dev. On iPhone Safari open deployment, Share > Add to Home Screen. Test standalone navigation, offline, camera permission and safe areas. No PC host needed. No public App Store listing.
Costs: target Vercel Hobby $0 + Supabase Free $0 + GitHub $0 + USDA $0. Free quotas and inactivity rules can change. Optional domain, paid backups or native Apple membership later. No paid service authorized.

## 13. Execution milestones and gates

The developer revised Phase 3F on 2026-12-30. Keep one branch and one consolidated PR. Follow the [release workflow](development/RELEASE_WORKFLOW.md) in order.

- E validates the current branch, reconciles decisions and prepares the initial PR draft.
- F1 provisions a separate Supabase project while application access stays disabled.
- F2 builds reusable weekly backup and isolated recovery tools.
- F3 proves PC 1 scheduling, independent restoration and Production security; cross-PC backup recovery is optional.
- F4 repeats validation, publishes the reviewed revision, accepts Preview and completes developer review and merge.
- F5 separately enables application access after merge and verifies Production.
- Phase 4 begins fitness functionality after acceptance. Review the first feature scope separately.

Follow the [Phase 4 roadmap](ui-design/GENERAL_DESIGN_AND_TODAY.md#10-revised-roadmap). Keep 4A focused on the shell, navigation, responsive layouts, themes, reusable components and Today. After the Exercise Library (4B) and routines and scheduling (4C), establish the workout model and introduce persistence with active logging (4D). Support offline Finish before building results and history. Broader offline work remains in 4K.

### Earlier planning sequence

The numbers below order product ideas only. Use the release gates above for current phase numbering and approvals.

0. Repo docs, public repository safety, accounts, Windows tooling. Gate: both PCs clone.
1. Scaffold, CI, design tokens, mock screens, auth/RLS, dev DB. Gate: anonymous access denied and preview on iPhone.
2. Health feasibility spike before promising workout import. Gate: sample POST and actual workout availability documented; fallback selected.
3. Strength/core vertical slice, routines, local outbox, history. Gate: complete workout offline, reload, reconnect without duplicates.
4. Nutrition, water, supplements. Gate: 100g/serving calculations, unknown values, edits and totals tested.
5. Cardio manual/import, matching, calendar and streaks. Gate: same Watch workout counted once, month navigation and timezone correct.
6. Progress charts, settings, export/restore, production security and iPhone acceptance. Gate: daily-driver checklist passed.
7. Post-MVP recipes, barcode, notifications, OCR and optional recommendations.
8. Native bridge only if Shortcuts limitations justify cost and Mac/cloud build requirements.
Each PR small, includes acceptance criteria, tests, migration notes, screenshot with synthetic data. No feature marked done solely because UI renders. Keep docs updated.

## 14. Test matrix and definition of done
Unit: nutrient math, kg/lb conversion, pace, streaks, timezone/DST, dedupe, recipe yield. Integration: RLS, token scope, invalid payload, idempotency, workout link, conflict, export restore. E2E: login, start workout, add sets, finish, edit, food search, water undo, supplement taken, calendar drilldown. Mobile: real iPhone Safari and installed PWA, keyboard, offline, locked timer limitations, Shortcuts permissions. Desktop: both Windows PCs. Security: secret scan, dependency audit, no production data in preview. Performance target: local set acknowledgement under 200ms, no network wait; test rather than claim. Release only after backup restore and actual phone test.

Before approving active logging, use synthetic data on a physical iPhone. Run a normal 60–90 minute workout. Interrupt Wi-Fi and cellular service, use airplane mode, refresh Safari offline, lock and unlock, close and reopen the browser. Check edits, elapsed time and running, paused and expired rests after recovery. Simulate a crash, quota failure, expired authentication, logout, account changes and conflicting edits on two devices. Finish offline, reconnect and retry failed requests including a lost acknowledgement. Compare the completed workout and every set with the expected record in Supabase. Verify no duplicates, silent loss or cross-account access.

When introducing cloud workout tables, update the backup inventory and backup-role permissions and verify recovery in an isolated restore.

## 15. Future intelligence and native roadmap
Rule-based plateau detection first: compare comparable exercise sessions, rep ranges and load across multiple weeks, account for missing data and pain notes. Suggest review rather than automatically prescribe progression. Cardio trends compare same sport and comparable effort; no invented HR zones. Food suggestions based on user-defined targets and preferences, not medical advice. AI optional, explicit consent before sending health data, no diagnosis, no automatic changes, cost cap. Native later via Capacitor/Swift or React Native evaluation; HealthKit permissions, Mac/Xcode or cloud build, Apple developer distribution and privacy requirements. GPS routes require explicit consent and secure location storage. No public launch commitment.

## 16. Open decisions
Confirm units, timezone/week start, category definitions, streak frequency, mascot artwork, nutrition targets, supplement fields, exact iOS workout retrieval, backup cadence, dev/prod project separation. Proposed defaults are not personal prescriptions. Current research is qualitative and limited to linked pages; exact animation timings are original proposals, not measured competitor behavior. See the [handoff](../PROGRESS.md) for deployment, account setup and device evidence.

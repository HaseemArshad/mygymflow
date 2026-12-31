# MyGymFlow — Phase 4 revised product, design and integration notes

**Status:** Product direction agreed in conversation; implementation specifications and physical-device feasibility still pending.  
**Date:** 2026-12-30  
**Purpose:** Carry forward the design decisions into a fresh Phase 4 chat, Gemini visual exploration and Codex implementation. This is a planning reference, not authorization to change production or implement every feature at once.

## 1. Product vision and constraints

Build a premium personal fitness application that feels like a native mobile product, with substantial depth presented through progressive disclosure. Prioritize fast logging, predictable navigation, attractive summaries and easy access to details. Avoid generic admin dashboards, crowded screens and unnecessary infrastructure. The application must remain usable on iPhone without either development PC running. Retain the existing Next.js/TypeScript/React architecture, Supabase Auth/Postgres/RLS and Vercel hosting. No new paid service is assumed. Existing production and development isolation remains mandatory.

Phase 3 closeout is reported complete by the owner; final configured E2E and authenticated device results were not independently supplied in this discussion. The owner publishes the final tracker changes; future implementation uses feature branches and PRs.

## 2. Visual source of truth

The four owner-provided Gemini references supersede earlier generated concepts: (1) dark Today dashboard, (2) light Today dashboard, (3) workout card states, (4) additional cardio and pairing states. Keep the original images alongside the eventual implementation brief. Do not substitute earlier neon-pink mockups. These notes describe the visible references; exact source color values, font metrics and original editable assets are not available. Extract and approve them during design-system work. Reference fidelity is a requirement, not optional inspiration.

### 2.1 Themes

| Token role | Obsidian & Rose | Cream & Matcha |
|---|---|---|
| Canvas | Near-black, subtle warm/plum undertone | Warm cream |
| Surface | Layered dark charcoal | Soft ivory |
| Border | Thin muted plum/grey | Thin sage-grey |
| Main text | Warm off-white | Near-black |
| Secondary text | Muted warm grey | Muted olive-grey |
| Accent | Dusty rose, not neon | Matcha green |
| Progress | Soft rose gradient | Soft green gradient |
| Avatar | Rose circle, white initial | Sage circle, white initial |

Support Dark, Light and Follow system. Persist preference; avoid theme flash at startup. Both themes use the same hierarchy, dimensions, interactions and mascot. Use semantic CSS tokens rather than hard-coded colors in components. Check contrast in both themes; preserve appearance as closely as accessibility allows. Do not use accent color alone to communicate status. No exact hex values are approved yet.

### 2.2 Visual asset inventory

Each distinctive illustration/icon should be a reusable asset rather than improvised CSS or a screenshot of a whole screen. Use SVG for scalable icons, progress shapes and simple illustrations; transparent high-resolution raster artwork is acceptable for the detailed cat. Maintain consistent stroke weights, rounded ends, proportions and theme variants. Lucide is acceptable only where the reference is closely matched. Use CSS/SVG for live data, not static rendered numbers.

- Wordmark: MyGymFlow with small tilted outlined dumbbell, matching the reference; final app icon/logo exploration still pending.
- Mascot: grey tabby with open round dark eyes, white muzzle and chest, pink cheeks and inner ears, forehead stripes, whiskers, tiny smile, two paws gripping the macro card and curled visible tail. Preserve outline, softness, proportions and detail; no arbitrary redraw per page. Same cat in both themes. Earlier seated cat logo and closed-eye concepts are not the current dashboard mascot reference.
- Clipboard: tilted rounded rectangular checklist with circular checkmarks and short horizontal lines, softly tinted to match theme; no dumbbell substitution in empty workout card.
- Calories: outlined flame and circular ring with rounded caps, subtle gradient, muted track.
- Macros: outlined flexed arm, bread and droplet icons; consistent small sizes.
- Steps: five detailed paw prints, each representing one fifth of the target, partial fill supported; outline/empty state remains visible.
- Hydration: five soft rounded water droplets, partial fill, subtle inner highlight; quantity per icon follows the user's target rather than a hard-coded 500 mL.
- Weight: outlined scale, small trend pill, data-driven sparkline and subtle area fill.
- Quick actions: apple, dumbbell, water droplet, scale; matching outline style.
- Navigation: home, dumbbell, apple, calendar, bar chart; selected home filled in reference, active top indicator.
- Workout metric icons: watch/source, stopwatch, flame, heart, weight/volume, stacked sets, distance, pace, incline, calendar, checkmark and trophy; match reference proportions.
- Outdoor run: decorative route-like curved line with endpoints, generic and reusable. Never represent it as actual location data. No map action.

Keep assets organized with descriptive names and shared components. Decorative artwork should be hidden from assistive technology; meaningful icons need accessible labels. Do not ship a large image for an entire UI screen. Optimize raster assets and SVGs; preserve original master assets privately or in approved project design references.

## 3. Today dashboard — layout and behavior

Reference mobile layout: fixed bottom navigation, vertically scrolling content, warm dark/light canvas, consistent side gutters, rounded cards with thin borders and understated depth. At the reference viewport the main summaries and quick actions are visible; Today's Activity is below the fold. Do not shrink type or controls just to fit everything on shorter phones. On narrow phones, adapt columns if needed. Avoid blank artificial spacer areas; use natural card spacing. Desktop adapts to wider grids/sidebar without changing information architecture.

| Order | Component | Visual and functional specification |
|---|---|---|
| 1 | Header | Tilted dumbbell wordmark left; outlined bell and circular generic initial avatar right. Profile opens settings; notification affordance must not pretend to have a working service before implemented. |
| 2 | Greeting | Small date, bold time-appropriate greeting, subdued subtitle; local timezone. |
| 3 | Calories + Macros | Two adjacent cards, calorie card narrower than macro card. Mascot overlaps top edge of macro card without covering data. |
| 4 | Today's Workout | Full-width adaptive card; default clipboard, title, explanatory text and Plan Workout button. |
| 5 | Steps + Hydration | Equal-width cards with numeric total/goal and custom paw/droplet progress. |
| 6 | Weight | Compact full-width card with scale, latest weight, trend pill, sparkline and detail affordance. |
| 7 | Quick Actions | Four equal tiles: Log Food, Start Workout, Add Water, Log Weight. |
| 8 | Today's Activity | Below initial viewport, chronological actual activity, expandable details; no fabricated day-start event. |
| 9 | Navigation | Today, Train, Nutrition, Calendar, Progress; fixed with safe-area inset. |

### 3.1 Nutrition summary

Calorie ring shows consumed amount, target, kcal unit and remaining-to-goal pill. Macro card shows Protein, Carbs, Fat, actual/target grams, percentage and horizontal bars. Use accurate fractions and clamp graphical fills at full while showing actual over-target values. Distinguish unset target, zero logged and missing data. Do not silently adjust food target using exercise calories; any such policy must be separately approved. Example values in references are illustrative only. The 2,175 kcal example and macro grams are not a required mathematically consistent dataset; use coherent synthetic fixtures for tests. Tap opens Nutrition detail.

### 3.2 Steps and hydration

Show daily total and user-defined goal; five paw prints or droplets each represent 20% of goal. Partial fill must reflect exact fraction (e.g. 72% = 3.6 of five droplets). Display percentage and optional per-droplet quantity. Hydration is manual initially; quick add should use configurable volume and allow undo. Steps details show source, last update and historical trends. No data received is not zero. Avoid counting overlapping phone/watch samples twice. No automatic health-derived hydration assumption.

### 3.3 Weight

Show latest recorded measurement, unit preference, signed change and comparison period. Sparkline uses actual chronological values for the stated period; do not show an upward line for a downward trend. Weight decrease is not universally good: use neutral semantic styling unless a user goal supports interpretation. Empty state invites logging or goal setup. Canonical storage kg, presentation kg/lb.

### 3.4 Interaction and navigation

Five persistent tabs: Today (summaries), Train (workouts/routines/exercises/cardio), Nutrition (diary/food/macros/recipes), Calendar (daily history/scheduling), Progress (trends/PRs/measurements). Settings and integrations behind avatar. Use bottom sheets for short logging/matching tasks, full screens for complex editors, clear back navigation and sensible scroll restoration. Avoid dead buttons; future features should have honest unavailable states until implemented. Keep navigation reachable one-handed. Detailed tab designs will be specified after Gemini generates approved references, not invented here.

## 4. Adaptive workout card system

Use one shared card family with typed states and consistent metric rows, badges, actions and icon assets. Match the reference's subtle dark surface, thin border, muted rose accents, rounded status pills and compact controls; light variant uses equivalent matcha styling. Separate planned schedule, actual workout session and imported activity; derive display state rather than storing contradictory UI flags.

| State | Content | Action |
|---|---|---|
| Unplanned | Clipboard, No workout planned, schedule/choose routine | Plan Workout |
| Planned routine | Name, estimated duration, exercise preview chips, +N more | Start Workout |
| Upcoming | Scheduled local time, exercise count, estimate, previous performance if known | Preview Routine; overflow menu |
| Active | Elapsed time, current exercise, completed sets | Resume Workout |
| Paused | Saved progress, paused status | Resume |
| Completed manually | Time, volume, sets, PR count when known | View Summary |
| Imported strength | Synced · Apple Health, source time, duration, active kcal, average HR | View Details; Add Notes |
| Imported outdoor run | Distance, time, pace, average HR, decorative route icon | View Details; Add Notes |
| Imported indoor incline walk | Time, incline if known, distance, active kcal | View Details; Add Notes |
| Needs confirmation | Past scheduled workout, no confirmed completion | Mark Completed; Skip / Reschedule |
| Match available | Candidate imported activity and logged session | Review Match |
| Paired and completed | Combined training and watch metrics, source badge | View Summary |
| Skipped | Skipped status, schedule | Reschedule |

The four reference boards explicitly show synced strength, planned routine, upcoming, completed, outdoor run, indoor incline walk, needs confirmation and paired completion. Active, paused, matching and skipped states are proposed additions. No real route is available, so replace View Route with View Details while preserving button appearance. Replace Apple Health Verified with Paired with Apple Health: Apple does not verify lifting logs. Incline is optional/manual unless actually supplied. Missing metrics should be omitted or marked unavailable, not fabricated.

### 4.1 Multiple workouts

Support multiple sessions per day. Proposed main card priority: active/paused, upcoming, latest completed; surface pending matches or confirmations without hiding them. Additional workouts appear in timeline and Calendar. Example: morning run, midday paired chest workout, evening planned walk. A completed run does not imply that a scheduled chest workout was completed.

## 5. Apple Health integration — revised scope

**Preferred:** Apple Shortcuts automation. **Fallback:** manual Apple Health XML import for initial history, missed data and recovery. **Deferred:** native iOS companion and GPS. No actual route tracking, coordinates, maps, location permissions or route files in current scope. The outdoor run graphic is purely decorative.

A PWA cannot directly access HealthKit. Shortcuts can act as an iPhone-side bridge for supported data. The minimum owner requirement is reliable execution with phone unlocked, connected and able to run the shortcut. Locked/background execution is desirable but not a release requirement. Do not promise real-time or guaranteed hourly sync. Actual Shortcuts workout access and trigger behavior must be demonstrated on the owner's physical iPhone/Watch; the design is not proof of availability.

### 5.1 One reusable shortcut, multiple triggers

Create MyGymFlow Health Sync, called by personal automations. Prefer hourly during waking hours, workout-end trigger, morning catch-up, end-of-day reconciliation and manual invocation. Thirty-minute intervals are optional if useful and reliable. Time-of-day automations may need individual setup; do not use a continuously running Wait loop or assume a PWA opening is an app automation trigger. A web Sync Now button may launch the installed shortcut via a supported URL, with explicit user action and fallback instructions. Verify on device. Workout-end trigger may fire before all watch data reaches the phone; subsequent hourly/end-of-day runs reconcile delayed information.

| Trigger | Scope | Notes |
|---|---|---|
| Workout ends | Recent workouts and relevant supported metrics | Essential, test Watch trigger and data arrival |
| Hourly | Current day totals and bounded recent changes | Preferred; configure practical waking schedule |
| Morning | Today and previous-day corrections | Catch overnight delays |
| End of day | Daily totals and missed activities | Essential reconciliation |
| Manual | Same bounded sync | User can retry on demand |
| 30-minute | Same bounded sync | Optional, not default |

Each run should send a compact batch of approved supported metrics, not the entire Health database. Avoid collecting unrelated sensitive categories. Start with steps and workouts if feasible; add energy, distance, weight and heart-rate summaries only after verification. No continuous heart-rate streaming. Use one API request per bounded batch where practical; do not promise every metric is accessible in Shortcuts.

### 5.2 Metric capability and provenance

| Metric | Desired handling | Feasibility caveat |
|---|---|---|
| Steps | Daily authoritative total or reconciled samples | Compare with Apple Health displayed totals; overlapping sources matter |
| Workout type/start/end/duration | Imported activity | Verify Shortcuts can retrieve completed workouts and identifiers |
| Active energy | Daily and workout-specific separately | Never add workout calories to a daily total that already includes them |
| Heart rate | Workout average or relevant summary | Use available source summary; otherwise document aggregation method |
| Walking/running distance | Daily or workout-specific | Keep scopes separate |
| Pace | Derived from distance and duration if available | Define elapsed vs moving time; avoid misleading labels |
| Body weight | New timestamped measurements | Preserve manual entries and provenance |
| Resting heart rate | Optional supported summary | Not required for first release |
| Incline | Manual or explicitly supplied | Watch alone may not know treadmill incline |
| GPS | Excluded | Decorative route icon only |

### 5.3 Synchronization contract (proposed, not final API schema)

Phone → HTTPS Vercel endpoint → authenticated owner-scoped validation → normalization/deduplication → Supabase → dashboard/history. Manual XML importer uses the same normalization/reconciliation rules. No PC or persistent worker required for normal requests. Use bounded requests and pagination/chunking where needed. Large XML imports may exceed hosting request limits; investigate client-side parsing/chunking or a bounded upload workflow before choosing implementation. Never store raw export unnecessarily.

Include schema version, batch/request identifier, capture timestamp, local timezone/day, metric scope, source identifiers where available, units and observation times. Store canonical kg/m/s/g/mL and UTC timestamps with local-day context. Distinguish observed time from received time. Preserve missing/null versus zero. Handle timezone changes and daylight saving boundaries. Validate finite numbers, reasonable ranges, supported types, timestamp consistency, payload size and owner identity. Return sanitized accepted/updated/duplicate/rejected counts and last success. Retry transient failures without duplicating data. Partial metric failure should not imply complete sync success.

### 5.4 Deduplication and reconciliation

Daily cumulative totals are snapshots, not increments. Example: 1,200 → 2,450 → 3,100 → 4,820 steps means stored total 4,820, not sum. Accept newer authoritative corrections including decreases; reject stale snapshots overwriting newer ones. Do not sum phone and watch raw samples blindly. If Shortcuts cannot produce trustworthy totals, show unsupported/partial status and use XML/manual fallback rather than inventing an aggregation rule.

For workouts, prefer stable source IDs when available; otherwise use normalized source/type/start/end/duration and cautious candidate matching. Do not assume identical timestamps guarantee identical activities. Cross-method XML/Shortcut imports may lack shared identifiers; ambiguous records need review. Preserve original provenance and avoid destructive merges. Use unique constraints and transactional upserts where appropriate. Replayed batch must be idempotent. Reconcile bounded recent days to catch delayed data; initial proposal today plus previous day, with a configurable lookback for workouts. Do not hard-code final windows before testing. Handle deletions/corrections explicitly; do not assume absence from a partial batch means deletion.

### 5.5 Security and privacy

Use dedicated revocable, scoped high-entropy sync token, hashed at rest, associated with verified owner; never embed service-role key, database password or account password in Shortcut. Send token in authorization header, not URL. Server derives owner from credential, not submitted owner ID. Rate and size limits, replay/idempotency controls, sanitized errors and logs; no raw health payload or token in logs. Restrict endpoint to ingestion only. Preserve existing RLS and ownership conventions, composite owner FKs for child tables, explicit grants and anon/foreign-owner denial tests. No personal health data, XML, credentials or real screenshots in public Git. Separate dev synthetic testing from production. Extend backup inventory, grants and restore tests whenever new tables are introduced. No production health access without explicit approval.

### 5.6 Physical-device feasibility acceptance

Before implementing full ingestion, verify with owner on iPhone/Watch:

1. Manual Shortcut can read supported metrics with permission and send a harmless synthetic/test payload to an approved dev endpoint.
2. Workout-end automation actually triggers, runs unlocked with network, and retrieves a completed activity or reports unsupported access.
3. Determine latency between Watch completion and available phone data; repeat after delayed arrival.
4. Compare step totals against Health app, including overlapping phone/watch usage; do not accept inflated totals.
5. Test hourly time-of-day setup and manual retry; test locked behavior separately as optional.
6. Verify available workout IDs, types, duration, active energy, distance and HR; document unsupported fields.
7. Test no network, permission denial, duplicate run, out-of-order data and revoked credential.
8. Verify no sensitive values leak in logs or URLs; use synthetic fixtures for backend tests.

Minimum release criterion: reliable unlocked/network-connected sync for the supported scope, honest freshness indication and XML fallback. If workout retrieval is unavailable through Shortcuts, use Shortcuts for supported daily metrics and XML for workouts until another approved solution exists. No native app commitment is required.

## 6. Workout pairing — permanent feature

MyGymFlow records routines, exercises, actual sets/reps/weights, rest, RPE/RIR, notes and PRs. Apple Health records physiological/activity metrics such as duration, active calories, HR, distance and pace. Pairing enriches a session without overwriting either source. Even a future native companion would benefit from this distinction.

Example: scheduled Upper Body — Push Day with bench press 4×8, incline dumbbell press 3×10, cable fly 3×12, overhead press 3×10, triceps pushdown 3×12. User logs actual performance and starts Traditional Strength Training on Watch. Imported example: 52 min, 340 kcal, 128 bpm. A matching sheet shows session 7:12 AM, 18 completed sets, 11,420 lb volume, five exercises versus imported activity 7:15 AM and watch metrics. These are illustrative, not personal records.

Primary action Pair Workouts; alternatives Keep Separate and Choose Another Workout. Suggest matches using local date, time overlap, duration and compatible type. Initially require explicit confirmation; no automatic pairing. Unpair reversibly without deleting either record. Proposed MVP one imported activity per session and vice versa, with future multi-part workout support if needed. Enforce ownership and uniqueness transactionally. A scheduled routine alone is not proof of completion; Mark Completed can create a completion record with unknown sets, not fabricate planned performance. Paired summary appears as one workout in Today, Train, Calendar and Progress. Count activity calories and workouts once. Preserve distinct manual vs watch duration if they differ; label source rather than silently overwrite.

## 7. Conceptual data model

| Entity | Responsibility |
|---|---|
| Workout template | Reusable routine definition |
| Scheduled workout | Planned occurrence and local schedule |
| Workout session | Actual performance and completion status |
| Exercise logs | Actual sets, reps, weights, notes |
| Imported activity | Normalized source activity and provenance |
| Activity pairing | Reversible relationship, confirmation metadata |
| Health measurements | Timestamped measurements and daily snapshots |
| Import history | Batch outcome, freshness and dedupe metadata |
| User preferences | Theme, units, timezone and goals |

These are conceptual boundaries, not an approved migration list. Add tables only when needed by a deliverable. Keep original source data distinct from derived summaries; avoid duplicate canonical facts. Use existing server-side verified identity and RLS conventions. No unnecessary generic integration framework for a single personal project.

## 8. Health settings and status UX

Profile → Apple Health integration. Show method (Shortcuts/XML), setup status, last successful sync, per-metric freshness, unsupported/permission-denied/failed states, unmatched workout count, Sync Now, historical import, setup instructions, credential revocation and sanitized import history. A configured shortcut is not proof of active connection. Show stale data with timestamp rather than replacing with zero. On Today, steps and health cards link to details with last updated time. Avoid intrusive repeated notifications for expected delayed data.

## 9. Performance, accessibility and visual acceptance

Targets, not measured guarantees: immediate feedback within 100 ms where feasible, INP ≤200 ms, LCP ≤2.5 s, CLS ≤0.1, typical transitions 120–250 ms. Test on physical iPhone and desktop. Touch targets at least 44×44 CSS px, safe areas, readable text, keyboard/focus support, VoiceOver, reduced motion, zoom and no horizontal overflow. Use semantic buttons/links, accessible progress values, text alternatives for charts and non-color status cues. Avoid unnecessary client bundles, giant image backgrounds, excessive animation and full-page reloads. Use optimistic updates only when rollback/reconciliation is safe; never cache private data across users. Preserve private/no-store authentication protections.

Visual acceptance: compare screenshots against approved references at a fixed mobile viewport (proposed 390 CSS px wide), both themes, empty/populated states, and smaller/larger widths. Compare hierarchy, spacing, asset shapes, typography, borders, colors and navigation; document deviations and obtain approval. Exact pixel equivalence across devices is not promised. No synthetic personal metrics in production. Use dedicated fixtures and screenshot tests; review physical iPhone in Vercel Preview before merge.

## 10. Revised roadmap

| Stage | Deliverable |
|---|---|
| 4A.1 | Approved visual references and detailed UX specifications for five tabs |
| 4A.2 | Asset library, exact theme tokens, shared design system |
| 4A.3 | Mobile shell, responsive navigation, theme switching |
| 4A.4 | Today dashboard and visual workout card states, honest empty states |
| 4A.5 | Early Shortcuts physical-device feasibility spike |
| 4B | Exercise library |
| 4C | Routine management and workout scheduling |
| 4D | Active logging with [local recovery and synchronization](../MASTER_PLAN.md#active-workout-persistence), then completion, results and history |
| 4E | Calendar |
| 4F | Nutrition and macros |
| 4G | Hydration and supplements |
| 4H | Cardio, supported Shortcuts ingestion, XML fallback and pairing |
| 4I | Progress analytics and PRs |
| 4J | Recipes and saved meals |
| 4K | Broader offline/PWA support and synchronization |
| 4L | Mascot and achievements |

Early feasibility is not a commitment to implement all integration infrastructure during 4A. Reorder feature work only with owner approval. Mobile quality and performance are continuous requirements, not deferred polish.

## 11. Design-to-development workflow

Owner uses Gemini Nano Banana for image concepts to conserve ChatGPT/Codex usage. ChatGPT produces detailed design briefs for Train, Nutrition, Calendar and Progress next, then analyzes returned images and records actual visible details. Do not treat prompts as proof of what generated images contain. Owner approves references. Codex receives original images plus detailed component/asset/state/interaction specifications and implements scoped feature branches. IntelliJ/local browser review, Vercel Preview on physical iPhone, tests, owner PR/merge. Keep concise durable docs in repository; this large working brief can be consolidated later rather than duplicated into many files. No need for Figma unless precise vector editing or interactive prototyping becomes useful.

## 12. Open decisions and explicit exclusions

- Final logo/app icon and exact asset files still need approval; current mascot appearance is locked to latest reference direction.
- Exact theme hex values, typography, spacing/radii and reference viewport need extraction and approval.
- Train/Nutrition/Calendar/Progress detailed layouts await Gemini briefs and images.
- Shortcuts capability, automation setup, frequency, locked behavior, stable identifiers and accurate steps remain unverified. No guarantee of instant synchronization.
- XML import implementation and payload limits need testing; no raw export retained by default.
- Pairing cardinality, match thresholds and daily lookback are proposed engineering defaults, not final owner-approved schemas.
- GPS tracking, real route maps, location storage, native iOS app, paid integrations and automatic pairing are out of current scope.
- No new production changes, migrations or code were made by this planning document.

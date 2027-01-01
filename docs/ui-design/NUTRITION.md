# MyGymFlow — Nutrition Design and Implementation Specification

## 1. Purpose and status

This document is the living design and functional specification for the Nutrition tab. Append subsequent approved Nutrition batches here rather than creating competing specifications. Batch 1 establishes the daily diary, expanded meals, nutrient breakdown and target editor. All four references are visually approved, subject to the mascot correction and implementation consistency rules below. Mockup values are synthetic examples, not actual user records or recommended dietary targets.

Use the existing global design notes, Today and Train specifications, master plan and repository conventions as governing references. Preserve shared navigation, authentication, accessibility, security and responsive behavior. This document does not authorize implementation, dependency installation, cloud changes or migrations by itself.

## 2. Shared visual language

- Mobile-first, premium near-black interface with charcoal surfaces, thin subdued borders, rounded cards, restrained dusty-rose accents and high-contrast primary text. Use established design tokens rather than extracting new colors from generated screenshots. Existing foundation colors include #0C0C0F, #18181E, #22222A, #2C2C35, #F472B6, #EC4899, #F5F5F7 and #A1A1AA; reconcile with the current repository tokens before coding.
- Reference mobile composition: approximately 390 CSS pixels wide, 18–20 px horizontal gutters, 12–16 px card gaps, 10–14 px corner radii. These are implementation starting points, not rigid screenshot measurements. Use fluid sizing, not absolute screenshot coordinates.
- Shared header: pink dumbbell brand mark, MyGymFlow wordmark, notification control and circular account avatar. Reuse shell components; do not build a separate Nutrition shell.
- Shared navigation: Today, Train, Nutrition, Calendar, Progress. Nutrition always uses the apple icon, highlighted pink when active. Preserve established icons for other tabs.
- Standard content screens retain navigation; focused editors use their own sticky action footer instead. Respect safe-area insets, keyboard resizing, reduced motion, visible focus, accessible names and at least 44 px touch targets. Do not reproduce mock iOS status bars or home indicators as application elements.
- On desktop, reuse the established responsive shell and navigation. Allow cards to expand or form sensible columns without stretching text and charts excessively. Mobile references are the visual priority; desktop layout remains subject to review.
- Food assets: reusable muted grayscale/softly shaded illustrations with restrained color, consistent scale and transparent or charcoal-compatible backgrounds. Image 2 is the preferred style reference. Do not mix emoji, unrelated stock photography and generated illustrations arbitrarily. Use category fallback icons for foods without dedicated assets. Track asset licensing and provenance; build the full asset library in a later dedicated pass. No per-food runtime AI generation.

## 3. Batch 1 — Approved screen references

| Image | Screen | Approval |
| --- | --- | --- |
| 1 | Nutrition landing / daily diary | Approved with mascot correction |
| 2 | Expanded meal / scrolled diary | Approved |
| 3 | Daily nutrient breakdown | Approved |
| 4 | Nutrition targets | Approved |

These are four views of one coherent feature, not four independent data models. Image 2 is a state of Image 1, not a separate navigation destination. Preserve the visual hierarchy and composition as closely as practical while correcting generated inconsistencies and inaccessible controls.

### 3.1 Image 1 — Nutrition landing page

#### Layout from top to bottom

1. Shared application header.
2. Left-aligned Nutrition heading, with a compact date selector directly beneath: previous-day chevron, Today, Dec 31 with dropdown chevron, next-day chevron. On the right, the Nutrition mascot.
3. **Mascot correction:** use the established gray cat identity peeking over the top-right border of the Daily Nutrition card, paws resting on the edge and a small apple beside it. Do not use the fully seated pose in the reference. Keep the illustration clear of the title, date controls and card actions; decorative and non-interactive. Preserve the approved mascot identity, not a new cat design.
4. Full-width Daily Nutrition card. Heading upper left; small target and settings controls upper right. Main visualization: thick rounded pink calorie ring on the left with consumed calories centered in large white type and `kcal consumed` beneath. On the right, two vertically stacked lines with prominent target and remaining values and muted labels. Below, three equal macro columns in Protein, Carbohydrates, Fat order, each with label, consumed/target grams and a thin progress bar. Bottom-left pink View Nutrient Breakdown link with chevron.
5. Full-width pink Log Food button with plus icon, dark text and rounded corners.
6. Meals heading left and total daily food calories right. Four stacked rounded cards in Breakfast, Lunch, Dinner, Snacks order. Each has a small meal illustration, name, calorie and food count subtitle, independent plus button and expansion chevron. Empty meals remain visible.
7. Two equal-width secondary cards below meals: Hydration (droplet, consumed/target mL, progress bar, plus) and Supplements (capsule, logged/expected count, chevron). These are entry points to later batches, not separate implementations of their underlying logic.
8. Persistent shared navigation, Nutrition selected. Scroll content must clear navigation and any active-workout mini-bar from Train.

#### Example data

| Metric | Value |
| --- | --- |
| Consumed / target / remaining | 1,680 / 2,400 / 720 kcal |
| Protein | 120 / 180 g |
| Carbohydrates | 165 / 240 g |
| Fat | 60 / 80 g |
| Breakfast | 420 kcal, 3 foods |
| Lunch | 640 kcal, 4 foods |
| Dinner | 480 kcal, 3 foods |
| Snacks | 140 kcal, 1 food |
| Hydration | 1,500 / 2,500 mL |
| Supplements | 2 / 3 logged |

#### Behavior

- Default to the user's current local calendar date. Date arrows move one calendar day; dropdown opens date picker. Maintain selected date across Nutrition subviews and back navigation. Never silently log against today when another date is selected. Future dates may show targets and empty diary; planned meals are not consumed food. Future actual logging policy should be settled before implementation.
- Log Food opens the shared food logging flow with selected date and a meal selection. Meal plus opens the same flow with that meal preselected. Food search, serving selection and custom foods belong to subsequent batches.
- Target icon opens Nutrition Targets. Settings icon may open broader Nutrition settings when defined; do not create redundant or dead controls. View Nutrient Breakdown opens Image 3 for the same date.
- Ring fraction = consumed kcal / target kcal; clamp visual fill to 0–100%, not the underlying value. Remaining = target minus consumed; if negative, show absolute amount labeled Over target. Avoid punitive language or celebration of undereating. No target means show consumed amount and Set target action rather than divide by zero.
- Macro bars use each nutrient's own target. Show actual values even above target. Do not add exercise calories to food targets automatically; any future net-calorie feature requires explicit design.
- Today tab and Nutrition must share the same daily totals, hydration and supplement sources. Do not maintain duplicate counters.

### 3.2 Image 2 — Expanded meal / scrolled diary

#### Layout and visual behavior

- When scrolling beyond the main heading, show a compact sticky date header with calendar icon and selected date. A condensed daily summary may remain immediately beneath it: slim calorie progress bar and one line of calories/remaining and macro totals, wrapping at narrow widths. Avoid duplicate full-size hero cards or abrupt layout jumps.
- Meals section retains its heading and daily total. Breakfast, Dinner and Snacks are collapsed in the reference; Lunch is expanded inline. Keep card alignment and outer borders consistent.
- Expanded header: meal illustration in a small rounded tile, title and calories/food count left; add, collapse and overflow controls right. Add and overflow must not accidentally toggle the card.
- Beneath header, three compact macro columns with colored dots, muted labels and bold gram values. Divider separates summary from food rows.
- Food rows: illustrated tile left; food name and quantity plus P/C/F grams in the center; right-aligned kcal and overflow menu on right. Thin separators between rows. Allow long names to wrap; preserve readable quantities and accessible actions.
- Bottom of expanded card: two equal outlined actions, Add Food in pink and Save as Meal in secondary styling. Save as Meal must look enabled when available; the muted mockup is not a requirement to disable it.

| Food | Quantity | Protein | Carbs | Fat | Energy |
| --- | --- | --- | --- | --- | --- |
| Grilled Chicken Breast | 150 g | 46 g | 0 g | 7 g | 248 kcal |
| Cooked White Rice | 180 g | 5 g | 51 g | 1 g | 234 kcal |
| Steamed Broccoli | 100 g | 1 g | 7 g | 0 g | 35 kcal |
| Teriyaki Dressing | 35 g | 0 g | 14 g | 8 g | 123 kcal |
| Total | | 52 g | 72 g | 16 g | 640 kcal |

#### Behavior

- Meal expansion is local UI state, not a database mutation. Multiple meals may be expanded independently. Preserve scroll position when returning from editing a food.
- Tap food row to inspect/edit logged serving; overflow offers Edit, Move to meal, Copy and Remove as appropriate. Copy creates a distinct entry; move preserves identity and updates its meal/date atomically. Confirm destructive actions or provide reliable undo. Meal overflow may offer copy meal or clear meal with explicit confirmation; finalize menu details in later logging batch.
- Save as Meal creates a reusable meal template from selected entries and quantities, not another consumed meal. Ask for a name; preserve original diary. Later template edits must not alter historical entries. Disable when empty, pending or unavailable, with explanation.
- Aggregate from logged entries only. Adding, editing, moving or removing food updates meal, day, Today and breakdown totals after successful mutation; show pending state and recoverable errors. Optimistic UI is optional, not a requirement for initial release.
- Image 2's condensed macro values differ from Image 1. Correct to the same 120/180, 165/240, 60/80 example across both views. Do not copy inconsistent mockup numbers into independent fixtures.

### 3.3 Image 3 — Daily Nutrient Breakdown

#### Layout

- Nested header: pink back link Nutrition, centered Nutrient Breakdown title, settings icon right. Shared bottom navigation remains visible.
- Date row centered with previous/next chevrons on opposite sides. Use full weekday and month/day; include year when necessary.
- First full-width card: three equal columns, consumed, target, remaining; remaining emphasized in rose. Full-width horizontal calorie bar beneath.
- Macronutrient Distribution card: heading, donut chart left, three-row legend right. Donut center shows total logged kcal. Legend order Protein, Carbohydrates, Fat with grams and percentage aligned right. Below, three horizontal nutrient target bars with labels left and consumed/target values right. Use consistent rose, muted mauve and warm beige series colors across chart, legend and target editor. Text labels must remain understandable without color.
- Additional Nutrients section: one rounded card with rows Fiber, Total Sugars, Saturated Fat, Sodium. Label left, thin progress track middle when target exists, value and unit right. Distinguish minimum-style targets from upper limits. No target means numeric value and No target, not an arbitrary bar.
- Vitamins & Minerals section: same compact row treatment for Potassium, Calcium, Iron, Vitamin C, Vitamin D. Neutral progress colors, clear units and target values. Additional supported nutrients can be exposed through later settings.
- Muted completeness note beneath: Nutrient totals reflect available food data. Centered outlined Edit Nutrition Targets action below. Ensure it is not clipped by navigation as in the reference.

| Nutrient | Consumed | Example target / limit |
| --- | --- | --- |
| Fiber | 22 g | 30 g target |
| Total sugars | 38 g | No target |
| Saturated fat | 15 g | 20 g limit |
| Sodium | 1,850 mg | 2,300 mg limit |
| Potassium | 2,400 mg | 3,400 mg target |
| Calcium | 720 mg | 1,000 mg target |
| Iron | 11 mg | 18 mg target |
| Vitamin C | 65 mg | 90 mg target |
| Vitamin D | 12 mcg | 20 mcg target |

#### Calculations and data quality

- Macro energy estimates use protein × 4, carbohydrate × 4, fat × 9 kcal/g. Example 480 + 660 + 540 = 1,680 kcal. Percentages are approximately 29%, 39%, 32%. Donut slices use unrounded macro-derived energy proportions, not gram proportions. Use deterministic rounding for displayed percentages. If all macro energy is zero, show an empty ring without invalid percentages.
- Food energy from provider/label is authoritative for logged calories; macro-derived energy can differ due to rounding, fiber, alcohol and other factors. Do not overwrite calories or fabricate a missing macro to force agreement. If necessary, label the donut as distribution of known macro energy and explain differences from logged kcal.
- Distinguish null/unknown from explicit zero. For each nutrient aggregate known values and completeness (known entry count / applicable entry count). If incomplete, show Known total or partial-data indicator; if entirely unknown, show Not available. Never claim a nutrient goal has been achieved or a limit respected when coverage is incomplete. Empty diary is distinct from a diary with unknown values.
- Upper-limit bars indicate amount relative to limit, not a goal to fill. Show clear text when exceeded. No automatic medical interpretation, deficiency diagnosis or personalized recommendations.
- Use consistent units: g for macros/fiber/sugars/saturated fat, mg for sodium and applicable minerals/vitamins, mcg for vitamin D and other applicable nutrients. Normalize provider units explicitly; never assume mg equals mcg. Keep full calculation precision and round only for display.
- Supplement nutrient contributions are included only if explicitly quantified and enabled under the later supplement specification. Do not double count food and supplement sources or infer nutrients from a supplement checkmark.

### 3.4 Image 4 — Nutrition Targets

#### Layout

- Focused editor with Cancel left, Nutrition Targets centered and Save right. No five-tab navigation. Brief explanatory sentence beneath header.
- Daily Calories card: title, large numeric field with kcal suffix right, muted Daily energy target caption.
- Macronutrient Targets card: heading, full-width Grams / Percentages segmented control. Three divided rows, colored dot and nutrient name left, calculated kcal and percentage beneath, editable numeric value right with unit. Stacked horizontal allocation bar below with corresponding labels; allocation status line beneath.
- Additional Nutrient Targets card: Fiber, Saturated Fat, Sodium rows, each with target/limit caption and right-aligned numeric input. Manage Vitamins & Minerals chevron opens a focused list editor using the same design language; detailed subview to be specified later.
- Effective-date card with calendar icon, Apply changes from caption and selected date. Informational card explains historical preservation. Fixed pink Save Targets footer above safe area. Top Save and bottom Save Targets invoke the same validated submission; disable while pending or unchanged. Cancel/back prompts only when unsaved edits exist.

#### Example target configuration

2,400 kcal; protein 180 g (720 kcal, 30%); carbohydrate 240 g (960 kcal, 40%); fat 80 g (720 kcal, 30%). Fiber 30 g target, saturated fat 20 g limit, sodium 2,300 mg limit. These are fixture values only, not automatically assigned health recommendations.

#### Editing logic

- Grams mode: entered grams remain authoritative while editing. Derive energy and percentages using 4/4/9. Changing calorie target does not silently rewrite grams. Show allocated energy, unallocated or overallocated amount. Allow deliberate mismatch with clear warning rather than inventing food targets; confirm this policy before implementation.
- Percentages mode: percentages represent shares of daily calorie target. Require sum of 100% within a documented rounding tolerance before save. Derive grams = target kcal × percentage / energy factor / 100. Changing calories in this mode recalculates grams. Switching modes must preserve equivalent values within rounding tolerance; if grams are not fully allocated, explain the discrepancy and request adjustment before percentage mode can be saved. Avoid cumulative rounding drift.
- Store one canonical target representation (recommended: precise gram values and kcal, plus optional preferred editing mode); do not store independently editable contradictory grams and percentages. Use shared pure calculation functions on client and server.
- Validate finite numeric values, positive calorie target when configured, nonnegative nutrient values, sensible technical bounds and correct units. Optional targets can be cleared; null differs from zero. A zero upper limit is not a division denominator. Do not impose medical targets based on mockups. Use decimal numeric input and accessible labels, not placeholder-only fields.
- Effective date defaults to today in user timezone. Recommend today/future effective dates for initial release; historical correction requires explicit separate behavior. Store dated target versions, resolve the latest effective date on or before selected diary date. No applicable version means no target configured. Saving same effective date updates that version intentionally; future versions remain intact. Past diary dates before the effective date retain their previous target. Food entries are never rewritten by target changes.
- Save all fields in one atomic operation; validation failure preserves draft. Prevent duplicate submissions. Return to originating screen with selected date preserved. Show success only after persistence succeeds.

## 4. Data and implementation architecture

Use the existing Next.js App Router, TypeScript, React, Tailwind/shared UI components, Supabase PostgreSQL/Auth/RLS and validation conventions. No new paid service, background worker, nutrition AI or subscription is required for this batch. Exact routes, table names and component locations below are proposals, not existing repository contracts.

### 4.1 Suggested domain model

| Entity | Responsibility |
| --- | --- |
| Food definition | Stable identifier, name, provider/source ID, nutrient basis, serving metadata, optional illustration category; custom definitions owner-scoped |
| Food log entry | Owner, local diary date, meal category, quantity/unit, normalized amount, immutable-at-logging nutrient snapshot and source metadata, timestamps |
| Nutrition target version | Owner, effective local date, energy/macro targets, optional nutrient targets/limits, timestamps; unique owner/effective date |
| Saved meal and items | Owner-scoped reusable template with food references, quantities and sufficient snapshot data; independent from diary entries |
| Hydration/supplement records | Later feature-owned data exposed through shared daily summary queries |

Use a bounded typed nutrient structure with explicit units and nullability. Choose relational columns for frequently queried macros and energy; optional micronutrients may use validated structured data or relational nutrient rows. Decide during schema design, not from mockup aesthetics. Avoid storing raw provider payloads unnecessarily. Store normalized quantities in g or mL where valid; mass-volume conversion requires known density or provider serving mapping. Preserve original serving description and source. Historical food snapshots prevent provider corrections or custom food edits from silently changing diary history. Explicit entry edits may replace the snapshot after confirmation of the chosen food/serving.

### 4.2 Query and mutation boundaries

- Suggested routes: `/nutrition`, `/nutrition/breakdown`, `/nutrition/targets`; expanded meals are inline state. Carry selected date through validated URL state or existing shared date convention.
- Shared server-side daily summary service retrieves owner-scoped entries and effective targets, computes meal totals, nutrient completeness and daily totals. Reuse for Today and Nutrition. Prefer one bounded daily query or a small fixed number of queries, not one request per card/food.
- Shared pure functions: normalizeServing, calculateEntryNutrients, aggregateMeal, aggregateDay, calculateMacroEnergy, resolveEffectiveTarget, calculateProgress. Names illustrative. Keep UI components free of duplicated business arithmetic.
- Suggested reusable components: NutritionDateSelector, DailyNutritionCard, CalorieRing, MacroProgress, MealCard, FoodLogRow, NutrientDonut, NutrientProgressRow, NutritionTargetForm, AllocationBar, HydrationSummaryCard, SupplementSummaryCard. Use existing shared cards/buttons/dialogs and chart tooling where suitable; simple SVG/CSS rings and bars are sufficient.
- Mutations use existing authenticated server action/service/repository pattern and schema validation. Derive owner from verified session, never trust a submitted owner ID. Return typed errors and revalidate affected day views after successful writes. Use transactions for multi-record operations; use stable mutation IDs where retries could duplicate entries. Avoid repeated polling and per-keystroke remote writes.
- Local form state is sufficient for target editing; full offline Nutrition logging is deferred. Network errors must preserve unsaved form inputs and avoid false success. Do not extend active-workout IndexedDB scope to Nutrition without a separate design decision.
- External food provider integration, barcode scanning, custom foods and serving conversion UI are subsequent batches. No API key in client bundle. Keep provider lookups server-side and within free quotas; do not require paid APIs for core manual logging.

### 4.3 Security, recovery and cost

- Apply existing owner-scoped RLS, grants, constraints and composite owner foreign-key conventions to every new private table. Test anonymous denial and cross-user isolation. Shared public food catalog, if introduced, requires explicit read/write policy; user-created foods are private by default.
- Store diary dates as local calendar dates and event timestamps in UTC; use the user's timezone for Today/Calendar boundaries. Do not derive diary date by slicing a UTC timestamp.
- Each migration must update the existing backup inventory, least-privilege backup grants and restore validation as required before production rollout. Preserve historical target versions and food snapshots in backup scope. No health/nutrition records, secrets or real screenshots in public Git.
- Keep the existing Supabase Free and Vercel Hobby architecture. Prefer bounded indexed queries (owner/date, owner/effective date), small payloads, no unnecessary realtime subscriptions, no permanent scheduled aggregation and no new infrastructure. Free-tier quotas are not guaranteed indefinitely; monitor actual usage.

## 5. States and acceptance tests

- Loading: stable skeleton cards matching final layout; avoid showing fabricated zero values before data loads. Empty: visible meal categories, Log Food action, appropriate no-target state. Error: retry with selected date preserved; distinguish failed load from empty diary. Partial nutrient data: explicit coverage indication.
- Verify example meal totals sum to 1,680 kcal; Lunch sums to 640 kcal and 52/72/16 g. All screens use consistent fixture data. Verify ring at 70%, macro bars at correct fractions, macro donut percentages, zero/no target, over-target and incomplete-data states.
- Test serving scaling, decimal rounding, unit conversion, explicit zero vs unknown, energy/macro mismatch, percentage/gram switching, invalid values and effective-date resolution including future versions and timezone boundaries.
- Test meal expand/collapse, date navigation, add/edit/move/copy/remove entry, save meal without duplicating consumption, target save/cancel/retry, duplicate-submit prevention and historical snapshot stability.
- Test authenticated owner CRUD, anonymous denial, second-user denial, foreign-key ownership, transaction failure and backup/restore scope. Use synthetic fixtures only.
- Browser checks at 320, 390, 768 and 1440 px; physical iPhone Safari check when available. Verify sticky date header, keyboard, safe areas, active-workout mini-bar coexistence, no clipped actions, accessible chart summaries, contrast, focus order and reduced motion.
- Run repository-required lint, typecheck, formatting, unit, relevant integration and Playwright tests, production build and migration checks. Do not claim tests have passed before execution.

## 6. Batch 1 decisions and follow-up

Approved: four visual compositions, calorie ring, macro bars, inline meals, nutrient donut, nutrient/limit rows, grams/percentage target editor, dated targets, apple navigation icon and corrected peeking cat. No mockup regeneration required.

Implementation refinements proposed here: consistent nutrient palette, explicit incomplete-data semantics, target mismatch handling, effective-date versioning, independent meal expansion, condensed scroll header and food illustration fallback. Review these with the user before treating unresolved behavior as final. Exact schema, provider mapping, food logging flows, saved meal/recipe editor, hydration/supplements and asset production remain later work. Do not implement placeholder actions as working features.

Batch 1 is a design approval, not a completed implementation. Append subsequent approved batches to this file. Reconcile conflicts with global design notes and existing repository conventions before coding.

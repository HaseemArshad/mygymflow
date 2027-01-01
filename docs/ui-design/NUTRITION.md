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

---

# Nutrition Batch 2 — Food Discovery, Nutritional Inspection and Food Entry Management

## 1. Approval Status and Scope

**Status:** Approved with documented implementation refinements.

Nutrition Batch 2 establishes the primary food discovery and food logging workflows within MyGymFlow.

Approved visual references:

| Reference | Screen |
|---|---|
| Batch 2 — Image 1 | Food Search & Discovery |
| Batch 2 — Image 2 | Food Details |
| Batch 2 — Image 3 | Log Food — Serving, Quantity and Meal Selection |
| Batch 2 — Image 4 | Edit Logged Food |
| Batch 1 — Image 2 | Expanded Meal Card — integration reference |

The four Batch 2 mockups are approved as the visual foundation for these workflows.

Explicit implementation refinements documented in this section take precedence over conflicting details in generated mockups.

All displayed example foods, nutritional values, dates and meal records are synthetic design fixtures. They must not become hardcoded application records or personalized nutrition recommendations.

## 2. Relationship to Nutrition Batch 1

The Nutrition landing page remains the primary daily nutrition dashboard.

Batch 2 extends the existing Nutrition landing page and expanded meal card workflows.

Food discovery, food details, food logging and food editing are supporting screens and overlays within the Nutrition feature.

They are not additional primary navigation tabs.

### 2.1 Entry Points

The Food Search & Discovery screen can be opened from:

- The primary Log Food button on the Nutrition landing page.
- The plus button within a collapsed meal card.
- The plus button within an expanded meal card.
- The Add Food button at the bottom of an expanded meal card.

When opened from a specific meal, inherit:

- Selected nutrition date.
- Selected meal category.
- Current authenticated user context.
- Appropriate return destination.

Example:

Opening Add Food from the expanded Lunch card for December 31 must initialize the food discovery workflow with Lunch and December 31 already selected.

Do not require redundant meal selection.

When opened from the general Log Food button, initialize the date from the selected Nutrition dashboard date and provide an appropriate editable meal selection.

### 2.2 Navigation Flow

```text
Nutrition Landing Page
    |
    +-- Log Food
    |
    +-- Expanded Meal Card
            |
            +-- Add Food
                    |
                    v
            Food Search & Discovery
                    |
                    +-- Select Food
                    |       |
                    |       v
                    |   Food Details
                    |       |
                    |       +-- Log This Food
                    |               |
                    +-- Quick Add --+
                                    |
                                    v
                            Food Entry Editor
                               Create Mode
                                    |
                                    +-- Add to Meal
                                    |       |
                                    |       v
                                    |   Nutrition / Expanded Meal
                                    |
                                    +-- Add & Log Another
                                            |
                                            v
                                    Food Search & Discovery
```

Historical editing:

```text
Nutrition Landing Page
    |
    v
Expanded Meal Card
    |
    +-- Select Logged Food
    |
    +-- Food Context Menu > Edit
            |
            v
    Food Entry Editor
         Edit Mode
            |
            +-- Save Changes
            |
            +-- Cancel
            |
            +-- Duplicate Entry
            |
            +-- Remove Entry
```

Preserve appropriate search, scroll, date and meal context when navigating backward.

After a successful food mutation, refresh affected meal and daily nutrition summaries without requiring a full browser reload.

## 3. Shared Visual Design Requirements

Continue the established MyGymFlow visual identity from the approved Today, Train and Nutrition Batch 1 designs.

### 3.1 Color and Surface Treatment

Use existing application design tokens rather than introducing independent Nutrition-specific theme values.

Visual characteristics:

- Near-black application background.
- Charcoal primary cards.
- Slightly elevated secondary surfaces.
- Thin muted card borders.
- Dusty pink primary actions.
- White or near-white primary text.
- Muted gray secondary text.
- Restrained pink selection states.
- Muted destructive red for removal actions.
- Consistent rounded corners.
- Minimal shadows.
- No excessive gradients or glass effects.

Use the existing typography, spacing, button, input and card primitives wherever possible.

### 3.2 Food Illustration Library

The generated Batch 2 mockups use more colorful food illustrations than the approved expanded meal design from Batch 1.

This is a mockup inconsistency, not an approved change to the application asset direction.

Final food illustrations must follow the approved food asset aesthetic:

- Predominantly grayscale.
- Soft shading.
- Recognizable food shapes.
- Restrained visual detail.
- Consistent perspective and proportions.
- Small rounded charcoal illustration containers.
- Consistent illustration for the same food across all screens.

Food illustration examples:

- Grilled chicken breast.
- Cooked white rice.
- Broccoli.
- Greek yogurt.
- Banana.
- Rolled oats.
- Eggs.
- Bread.
- Fruit.
- Vegetables.
- Meat.
- Fish.
- Beverages.
- Condiments.

Food illustrations should be reusable static assets.

Do not generate a unique image for every external food database result.

Use category-based illustration mappings and a generic food fallback when a specific illustration is unavailable.

A dedicated food asset library will be planned after the primary application mockup design process.

Do not require external image hosting, paid image generation or runtime AI image generation.

### 3.3 Macronutrient Colors

Use consistent nutrient colors throughout Nutrition:

| Nutrient | Visual color |
|---|---|
| Protein | Dusty pink |
| Carbohydrates | Muted mauve |
| Fat | Warm beige |

The same mapping must be used in:

- Daily nutrient breakdown.
- Food details.
- Food entry nutritional previews.
- Macronutrient distribution charts.
- Relevant meal-level nutritional summaries.

Do not rely exclusively on color to communicate nutrient identity.

Include readable labels and numerical values.

### 3.4 Navigation and Safe Areas

Standard application navigation remains:

1. Today — house.
2. Train — dumbbell.
3. Nutrition — apple.
4. Calendar — calendar.
5. Progress — bar chart.

The Nutrition apple icon is highlighted pink when Nutrition is active.

Food discovery retains standard navigation.

Food Details replaces standard navigation with a fixed Log This Food action.

Food Entry Editor uses a focused modal presentation with its own actions.

Respect iPhone safe areas and dynamic browser viewport changes.

Scrollable content must remain accessible above fixed action bars.

No destructive action, input or nutrient row may become permanently hidden behind navigation or fixed buttons.

### 3.5 Mascot Usage

Do not introduce mascot illustrations into these focused functional workflows.

The Nutrition landing page retains its separately approved cat-and-apple mascot treatment.

## 4. Image 1 — Food Search & Discovery

### 4.1 Screen Purpose

Provide a fast and reusable interface for discovering foods, accessing previously logged foods and beginning the food logging process.

Optimize for repeated daily use rather than browsing a commercial food catalog.

### 4.2 Vertical Layout

Render the following sections in order:

1. Navigation header.
2. Meal and date destination selector.
3. Search field and filter control.
4. Food collection segmented control.
5. Frequently Logged section.
6. Food results section.
7. Standard bottom navigation.

The primary content area is vertically scrollable.

### 4.3 Navigation Header

Left:

- Pink back chevron.
- Nutrition label.

Center:

- Log Food title.

Right:

- Compact outlined square plus button.

The back action returns to the appropriate Nutrition entry point.

The plus button is reserved for custom food creation, which will be specified in a subsequent Nutrition batch.

Do not ship a nonfunctional custom food action before the supporting workflow exists.

### 4.4 Meal and Date Destination Selector

Position a compact rounded selector centrally beneath the header.

Example:

`Lunch · Today, Dec 31`

Include:

- Meal illustration or icon.
- Selected meal name.
- Selected date.
- Downward chevron.

Selecting this control allows the destination meal and date to be changed.

Changes update the active food logging context without discarding search results unnecessarily.

### 4.5 Search Field

Place a wide rounded search input below the destination selector.

Include:

- Magnifying glass icon on the left.
- Search foods... placeholder.
- Clear action when text is entered.
- Separate rounded filter button on the right.

The filter button may support practical filters such as food source and available food categories.

Only expose filters backed by implemented data and functionality.

Avoid creating an unnecessarily complex filtering system.

### 4.6 Food Collection Segmented Control

Display four horizontally aligned segments:

| Segment | Purpose |
|---|---|
| All | Searchable database foods and personal food definitions |
| Recent | Foods previously logged by the current user |
| Favorites | Foods explicitly favorited by the current user |
| My Foods | Custom food definitions owned by the current user |

The active segment uses a dusty pink fill with dark text.

Inactive segments use muted text on a charcoal surface.

Search should operate within the selected collection where appropriate.

Recent, Favorites and My Foods should not require external food database requests to render their initial contents.

### 4.7 Frequently Logged Section

Position beneath the segmented control.

Display the section title Frequently Logged.

Use two compact side-by-side cards on typical mobile widths.

Each card contains:

- Food illustration on the left.
- Food name.
- Calories per reference serving.
- Small circular pink plus button.

Example cards:

| Food | Reference |
|---|---|
| Grilled Chicken Breast | 165 kcal / 100 g |
| Cooked White Rice | 130 kcal / 100 g |

Allow food names to wrap naturally.

On narrower devices, adapt the layout without clipping text or controls.

Frequently logged foods should be derived from actual user food logging history.

Use a simple bounded recent-history frequency calculation.

A reasonable initial approach is ranking foods by logging frequency within the previous 30 days, using most recent usage as a tie-breaker.

Do not implement a recommendation engine, AI ranking system or scheduled analytics process for this feature.

Hide the section when insufficient history exists.

Tapping the card opens Food Details.

Tapping the plus button opens Food Entry Editor directly.

### 4.8 Food Results List

Display food results inside a vertically arranged rounded card or grouped list.

Each food row contains:

- Left-aligned food illustration.
- Primary food name.
- Reference serving and calories.
- Compact protein, carbohydrate and fat values.
- Food source label.
- Favorite star when applicable.
- Right-aligned quick-add button.

Use subtle horizontal separators between rows.

Example fixture:

| Food | Serving | Energy | Protein | Carbs | Fat |
|---|---:|---:|---:|---:|---:|
| Grilled Chicken Breast | 100 g | 165 kcal | 31 g | 0 g | 3.6 g |
| Cooked White Rice | 100 g | 130 kcal | 2.7 g | 28.2 g | 0.3 g |
| Steamed Broccoli | 100 g | 35 kcal | 2.4 g | 7.2 g | 0.4 g |
| Plain Greek Yogurt | 100 g | 59 kcal | 10 g | 3.6 g | 0.4 g |
| Banana | 100 g | 89 kcal | 1.1 g | 22.8 g | 0.3 g |
| Rolled Oats | 40 g | 150 kcal | 5 g | 27 g | 3 g |

Example supporting text:

`100 g · 165 kcal`

`P 31 g · C 0 g · F 3.6 g`

Source labels may include:

- USDA FoodData Central.
- My Food.

Only display a source label when supported by actual food metadata.

The example USDA values in the mockup are synthetic fixtures and are not verified external database records.

### 4.9 Favorite Behavior

Standardize on the star icon shown in the approved Batch 2 mockups.

Use:

- Outlined star for an unfavorited food.
- Filled dusty pink star for a favorited food.

Favorites reference food definitions, not individual logged food entries.

Favorite operations must be scoped to the authenticated user.

Prevent duplicate favorite relationships.

Removing a favorite must not remove any logged food records.

### 4.10 Search and Discovery Logic

The initial food discovery view should prioritize available personal and previously retrieved food data.

Avoid automatically issuing an external food database search whenever the screen is opened.

Recommended initial behavior:

- Load recent foods, favorites and frequently logged foods from persisted application data.
- Search personal and locally available food definitions.
- Initiate external database searches only when appropriate.
- Debounce typed search queries.
- Require a reasonable minimum query length for external requests.
- Use bounded result pages.
- Prevent stale search responses from replacing newer search results.
- Reuse previously retrieved food definitions where appropriate.
- Handle provider rate limits and temporary failures gracefully.

Suggested starting values:

- Debounce: approximately 300–500 milliseconds.
- External search minimum: 2–3 meaningful characters.
- Result page size: approximately 20–25 foods.

These are implementation defaults, not mandatory architectural constants.

Validate actual provider behavior before finalizing.

Do not perform one external API request for every keystroke.

Do not download or mirror an entire external food database into Supabase.

### 4.11 Empty, Loading and Error States

Support:

- No recent foods.
- No favorites.
- No personal foods.
- No matching search results.
- Initial loading.
- Loading additional results.
- External food database temporarily unavailable.
- Search rate limit reached.
- Network connection unavailable.

Previously available personal foods should remain usable when an external food provider fails, provided the application can retrieve those records.

Do not present a provider failure as an empty successful search.

## 5. Image 2 — Food Details

### 5.1 Screen Purpose

Allow the user to inspect a food's nutritional composition and reference serving before logging it.

Food Details represents a food definition, not a recorded food entry.

### 5.2 Navigation Header

Left:

- Pink back chevron.
- Foods label.

Center:

- Food Details.

Right:

- Favorite star.
- Three-dot contextual menu.

The contextual menu may expose appropriate actions based on the food source.

External database foods must not be directly editable as though they were user-owned food definitions.

### 5.3 Food Identity Card

Position immediately below the header.

Use a horizontal rounded card.

Left:

- Medium-sized food illustration.
- Rounded charcoal illustration container.

Right:

- Prominent food name.
- Food preparation or descriptive information.
- Food source label.
- Reference serving.

Example:

```text
Grilled Chicken Breast
Cooked · Skinless
USDA FoodData Central
Reference serving: 100 g
```

Do not invent preparation details when the source does not provide them.

Allow long food names to wrap.

### 5.4 Calorie and Macronutrient Summary

Place a rounded nutrition summary card below the food identity card.

Top-left:

- Large calorie value.
- Supporting reference serving label.

Example:

```text
165 kcal
Per 100 g
```

Below, arrange three evenly distributed nutrient columns:

- Protein: 31 g.
- Carbohydrates: 0 g.
- Fat: 3.6 g.

Use subtle vertical separators where appropriate.

Below the nutrient columns, display a horizontal segmented macronutrient energy distribution bar.

Use the approved nutrient color mapping.

Example estimated distribution:

- Protein: approximately 79%.
- Carbohydrates: 0%.
- Fat: approximately 21%.

Zero-value nutrients must not occupy artificial chart space.

### 5.5 Macronutrient Energy Distribution Logic

Calculate estimated macronutrient energy contributions using:

```text
Protein energy = protein grams × 4
Carbohydrate energy = carbohydrate grams × 4
Fat energy = fat grams × 9

Macro energy total =
    protein energy +
    carbohydrate energy +
    fat energy
```

Calculate segment percentages using the macro energy total as the denominator.

Example:

```text
Protein: 31 × 4 = 124 kcal
Carbohydrates: 0 × 4 = 0 kcal
Fat: 3.6 × 9 = 32.4 kcal

Macro energy total = 156.4 kcal

Protein distribution ≈ 79.3%
Fat distribution ≈ 20.7%
```

The source-provided calorie value remains 165 kcal.

Do not replace source-provided energy with calculated macronutrient energy.

Differences may result from rounding, fiber, food-specific energy calculations or other source methodology.

If required macro values are unavailable, do not display a misleading complete distribution chart.

If total macro energy is zero, render an appropriate empty state rather than dividing by zero.

### 5.6 Nutrition Per Selector

Position a separate rounded card below the nutritional summary.

Title:

Nutrition Per

Example selectable chips:

- 100 g.
- 1 oz.
- Custom grams.

The selected chip uses pink fill.

Changing the reference quantity recalculates the displayed nutrient values.

Only offer units with known and supported conversions.

Food-specific servings must have an established mass or another reliable conversion to the nutrient reference basis.

Do not assume that one cup or one piece has a universal gram weight.

Selecting Custom grams opens an appropriate numerical input.

The selected reference quantity may initialize the subsequent food logging quantity.

Changing this selector does not create a logged food entry.

### 5.7 Detailed Nutritional Information

Place a section titled Nutritional Information below the serving selector.

Use a rounded grouped card containing horizontally aligned nutrient rows.

Nutrient labels appear on the left.

Amounts and units appear on the right.

Example:

| Nutrient | Amount per 100 g |
|---|---:|
| Protein | 31 g |
| Carbohydrates | 0 g |
| Total Sugars | 0 g |
| Fiber | 0 g |
| Total Fat | 3.6 g |
| Saturated Fat | 1 g |
| Sodium | 74 mg |
| Cholesterol | 85 mg |

Supporting nutrient rows may use indentation and muted text to communicate their relationship to broader nutrient categories.

Use subtle horizontal separators.

The displayed amounts must update when the selected reference quantity changes.

### 5.8 Vitamins & Minerals

Position a separate expandable card below the primary nutrient table.

Collapsed state:

- Vitamins & Minerals title.
- Supporting availability text.
- Downward chevron.

Expanded state:

- Available vitamin and mineral measurements.
- Appropriate nutrient names.
- Consistent measurement units.
- Subtle separators.

Use grams, milligrams or micrograms according to the nutrient's defined unit.

Unavailable measurements must remain distinguishable from measured zero values.

Do not fabricate nutrient measurements.

### 5.9 Source Information

Display muted informational text above the fixed bottom action:

`Nutrition values are based on the selected food source and reference serving.`

Preserve actual source metadata.

Do not imply that all food database entries have independently verified nutritional accuracy.

### 5.10 Fixed Bottom Action

Hide the standard bottom navigation.

Display a fixed full-width pink primary button:

`Log This Food`

The button opens Food Entry Editor in create mode.

Carry forward:

- Selected food definition.
- Available serving definitions.
- Selected reference quantity.
- Meal destination.
- Nutrition date.
- Relevant source metadata.

## 6. Images 3 and 4 — Shared Food Entry Editor

### 6.1 Architectural Decision

The original Batch 2 mockups depict separate create and historical edit interfaces.

The approved implementation will instead reuse one shared Food Entry Editor.

This is an intentional refinement to improve user experience and reduce duplicated code.

Both modes must share:

- Food identity component.
- Serving selector.
- Quantity input.
- Increment and decrement controls.
- Quick quantity presets.
- Nutritional calculation logic.
- Live nutrient preview.
- Meal selector.
- Date selector.
- Time selector.
- Notes input.
- Validation rules.
- Loading and error treatment.

The editor supports:

```ts
type FoodEntryEditorMode = "create" | "edit";
```

The final implementation may use an equivalent discriminated union or another appropriately typed design.

Do not maintain independent nutrient calculation implementations for create and edit.

### 6.2 Presentation

Use Image 3 as the primary visual reference for both modes.

On mobile:

- Large rounded bottom sheet.
- Dimmed underlying screen.
- Small drag handle.
- Scrollable form content.
- Fixed bottom actions.
- Appropriate safe-area padding.

On desktop:

- Responsive centered dialog or equivalent shared modal presentation.

The bottom sheet may expand to near-full-screen height when required.

Ensure keyboard interactions do not hide the quantity input or confirmation action.

Support accessible modal focus management, dismissal and keyboard navigation.

### 6.3 Header

Create mode:

`Log Food`

Edit mode:

`Edit Logged Food`

Include a close or cancel control.

Dismissal must not persist unsaved changes.

If meaningful changes would be lost, provide appropriate discard confirmation.

### 6.4 Food Identity Card

Position directly below the header.

Include:

- Small food illustration.
- Food name.
- Source information.
- Reference serving and energy.

Example:

```text
Grilled Chicken Breast
USDA FoodData Central · 165 kcal per 100 g
```

In edit mode, the displayed identity and nutritional basis must come from the recorded entry's preserved snapshot.

Do not silently substitute a newer external food definition.

### 6.5 Historical Entry Notice

Edit mode only.

Display a compact muted informational strip beneath the food identity card.

Text:

`Changes apply to this logged entry only. The original food and other meal records will not be modified.`

Do not display this notice in create mode.

### 6.6 Serving Unit Selector

Position beneath the food identity card or historical notice.

Section title:

Serving & Quantity

Use a rounded full-width dropdown.

Example:

```text
Serving Unit
Grams (g)
```

Supported units may include:

- Grams.
- Ounces.
- Defined food-specific servings.
- Other units with a reliable conversion.

Do not support arbitrary volume-to-mass conversion without an established food-specific relationship.

Changing serving units should preserve the represented quantity where practical.

Do not unexpectedly multiply or reduce the consumed portion when switching units.

### 6.7 Quantity Input

Display a prominent numerical quantity input centered horizontally.

Example:

`150 g`

Place a circular decrement control on the left and increment control on the right.

The numerical value must be directly editable.

Support decimal quantities.

Use an appropriate mobile numerical keyboard.

Recommended initial increments:

| Unit | Suggested increment |
|---|---:|
| Grams | 5 g |
| Ounces | 0.5 oz |
| Defined serving | 0.5 serving |

These increments are initial usability defaults and may be adjusted during implementation testing.

The increment buttons must not restrict the precision of direct manual input.

Prevent invalid, negative, non-finite or unreasonably large quantities.

Allow temporarily incomplete input while the user is typing.

Do not enable submission until the final quantity is valid.

### 6.8 Quick Quantity Presets

Position a horizontal row of rounded chips beneath the quantity input.

Example for grams:

`50 g | 100 g | 150 g | 200 g`

The matching selected quantity uses pink fill.

Other chips use dark surfaces and muted borders.

Selecting a chip immediately updates:

- Quantity input.
- Nutritional preview.
- Relevant primary action text.

Quick presets may vary by serving unit.

Do not require arbitrary values such as 180 g to become permanent presets merely because they appear in an editing mockup.

If the current quantity does not match a preset, leave all preset chips unselected.

### 6.9 Live Nutritional Preview

Position a prominent rounded card below the quantity controls.

Example title:

`Nutrition for 150 g`

Display:

- Large calorie value.
- Protein.
- Carbohydrates.
- Fat.
- Compact horizontal macro distribution bar.

Example:

```text
248 kcal
Protein: 46.5 g
Carbohydrates: 0 g
Fat: 5.4 g
```

Use the same calculation and display components in create and edit modes.

The preview must update immediately when quantity or serving changes.

Do not require a server request for each quantity adjustment.

Use pure local calculation functions operating on the available nutritional reference data.

The server must independently validate and calculate authoritative persisted values when saving.

### 6.10 Removal of Historical Calorie Comparison

The original Image 4 contains:

`Previously 248 kcal → Updated 297 kcal`

This comparison strip is not required in the approved implementation.

Remove it.

Use the same live nutritional preview layout as create mode.

The updated quantity and nutritional values provide sufficient feedback.

Do not imply that increasing or decreasing a calorie value is inherently positive or negative.

### 6.11 Meal Selection

Position below the nutritional preview.

Section title:

Add to Meal

Display four compact selectable meal options:

- Breakfast.
- Lunch.
- Dinner.
- Snacks.

Include the corresponding approved food or meal illustration.

The selected meal uses a pink outline or restrained pink surface.

Create mode inherits the destination meal.

Edit mode initializes the previously recorded meal.

The user may change the destination before saving.

Use the same meal selector in both modes.

On narrow screens, allow a responsive arrangement such as a two-by-two grid rather than shrinking labels or touch targets excessively.

### 6.12 Date and Time

Position below meal selection.

Use two compact side-by-side controls where space permits.

Date example:

`Today, Dec 31`

Time example:

`12:30 PM`

Include calendar and clock icons.

Create mode:

- Inherit the selected Nutrition date.
- Allow an optional consumption time.

Edit mode:

- Initialize the recorded date.
- Initialize the recorded consumption time when available.

The selected date represents the user's intended local nutrition day.

The optional consumption time must not be confused with the database creation timestamp.

Do not require the user to provide an exact time when they only know the meal and date.

Changing a historical entry's date must update both the original and destination daily summaries.

### 6.13 Food Notes

Position below date and time controls.

Use a rounded text input or compact multiline textarea.

Label:

`Note (Optional)`

Example placeholder:

`Meal preparation or portion details.`

Edit mode prepopulates the existing note.

Example:

`Adjusted portion after weighing.`

Apply reasonable length validation.

Treat notes as plain text.

Do not render user-entered notes as executable markup.

### 6.14 Create Mode Actions

Primary full-width dusty pink button.

Example:

`Add to Lunch · 248 kcal`

The button label updates according to:

- Selected meal.
- Calculated calorie value.

If calories are unavailable, use a clear meal-specific action without fabricating a calorie amount.

Secondary action:

`Add & Log Another`

Behavior:

1. Validate the current food entry.
2. Persist it successfully.
3. Update affected Nutrition summaries.
4. Return to food discovery.
5. Preserve the selected meal and date.
6. Reset the previous food-specific editor state.

Do not return to food discovery as though saving succeeded when persistence failed.

The normal Add to Meal action returns to the relevant Nutrition dashboard or expanded meal.

### 6.15 Edit Mode Actions

Primary full-width dusty pink button:

`Save Changes`

Do not include Add & Log Another in edit mode.

Additional contextual actions:

- Duplicate Entry.
- Remove Food Entry.

Place these actions below the main form content and above the fixed action region, or in an appropriate contextual menu.

Duplicate Entry should open a new create-mode editor initialized from the recorded entry.

The user confirms the new entry before persistence.

Remove Food Entry uses muted destructive red and a trash icon.

Require confirmation before removal.

Do not delete the underlying food definition, favorite relationship or unrelated entries.

Avoid duplicate top and bottom Save actions unless needed for responsive usability.

If both are provided, they must invoke the same validated save operation.

## 7. Nutritional Calculation Requirements

### 7.1 Reference-Based Calculations

Each food definition must have an explicit nutrient reference basis.

Example:

```text
Reference quantity: 100 g
Energy: 165 kcal
Protein: 31 g
Carbohydrates: 0 g
Fat: 3.6 g
```

For a mass-based food:

```text
Scaling factor =
    consumed quantity in grams /
    reference quantity in grams

Consumed nutrient amount =
    reference nutrient amount × scaling factor
```

### 7.2 Example: Create Food Entry

Selected quantity:

150 g

```text
Scaling factor = 150 / 100 = 1.5

Energy = 165 × 1.5 = 247.5 kcal
Protein = 31 × 1.5 = 46.5 g
Carbohydrates = 0 × 1.5 = 0 g
Fat = 3.6 × 1.5 = 5.4 g
```

Displayed values:

- 248 kcal.
- 46.5 g protein.
- 0 g carbohydrates.
- 5.4 g fat.

### 7.3 Example: Edit Food Entry

Updated quantity:

180 g

```text
Scaling factor = 180 / 100 = 1.8

Energy = 165 × 1.8 = 297 kcal
Protein = 31 × 1.8 = 55.8 g
Carbohydrates = 0 × 1.8 = 0 g
Fat = 3.6 × 1.8 = 6.48 g
```

Displayed values:

- 297 kcal.
- 55.8 g protein.
- 0 g carbohydrates.
- 6.5 g fat.

### 7.4 Precision and Rounding

Preserve sufficient numerical precision in persisted nutritional values.

Round only at the presentation boundary where practical.

Recommended display behavior:

- Calories: whole kcal.
- Macronutrients: up to one decimal place.
- Micronutrients: appropriate precision for their measurement units.

Do not repeatedly round intermediate values.

Daily totals must be calculated from underlying nutrient amounts rather than summing already-rounded display strings.

Use consistent calculation functions across:

- Food Details.
- Food Entry Editor.
- Expanded Meal.
- Daily Nutrition.
- Nutrient Breakdown.
- Future nutrition history and progress charts.

### 7.5 Missing Nutrient Values

Represent unavailable nutrient data separately from measured zero.

Conceptual distinction:

```ts
type NutrientAmount = number | null;
```

Where:

- `0` means the source reports zero.
- `null` means the value is unavailable.

Scaling an unavailable nutrient must preserve its unavailable status.

Aggregated nutrient totals should communicate incomplete coverage where relevant.

Do not silently imply that all logged foods supplied complete micronutrient information.

## 8. Data Model and Historical Integrity

### 8.1 Separate Food Definitions from Logged Entries

Food definitions describe reusable nutritional reference data.

Logged food entries describe actual user-recorded consumption.

These must remain separate concepts.

A food definition may contain:

- Stable identifier.
- Food name.
- Description.
- Source type.
- External source identifier.
- Reference quantity.
- Reference unit.
- Nutrient reference values.
- Supported serving definitions.
- Illustration category.
- Relevant ownership metadata.
- Source retrieval or revision information.

A logged food entry may contain:

- Stable entry identifier.
- Authenticated owner identifier.
- Associated food definition reference where available.
- Preserved food identity and nutritional snapshot.
- Selected serving unit.
- Selected quantity.
- Canonical quantity where applicable.
- Meal category.
- Local nutrition date.
- Optional consumption time.
- Notes.
- Calculated nutrient amounts or sufficient snapshot data to derive them.
- Creation and update timestamps.

These are conceptual requirements, not an approved final SQL schema.

Determine the simplest appropriate relational design during implementation.

Avoid unnecessary tables and premature abstractions.

### 8.2 Historical Nutritional Snapshots

When a food is logged, preserve the nutritional reference data required to reproduce the entry.

Historical records must not change merely because:

- An external food database updates its values.
- A personal custom food is edited.
- A food definition is renamed.
- A serving definition changes.
- A food is removed from Favorites.
- An external food becomes unavailable.

Editing an existing quantity must use the historical entry's preserved nutritional basis.

Do not silently recalculate old records using newly retrieved external values.

If a future feature explicitly allows replacing the nutritional basis, require a clear user action.

### 8.3 Food Entry Mutation Behavior

Create:

- Validate ownership and input.
- Resolve the trusted nutritional basis.
- Calculate nutrient amounts.
- Persist a new entry.
- Update affected Nutrition views.

Edit:

- Verify ownership of the existing entry.
- Preserve its identifier.
- Validate updated fields.
- Recalculate using the preserved nutritional basis.
- Update only the selected entry.
- Refresh affected meal and daily summaries.

Duplicate:

- Create a new entry identifier.
- Initialize from the selected historical entry.
- Require confirmation.
- Do not overwrite the original.

Remove:

- Verify ownership.
- Require confirmation.
- Remove only the selected recorded entry.
- Recalculate affected summaries.

Prevent accidental duplicate creation caused by repeated taps or retrying a request with an uncertain outcome.

Use a stable client-generated entry identifier or another simple idempotent creation mechanism where appropriate.

## 9. Integration with Nutrition Batch 1

### 9.1 Expanded Meal Card

After a successful create, edit, duplicate or removal operation, update:

- Food count.
- Meal calorie total.
- Meal protein total.
- Meal carbohydrate total.
- Meal fat total.
- Individual food row.
- Daily calorie total.
- Daily remaining calories.
- Daily macro progress indicators.
- Nutrient Breakdown values.

The expanded meal card remains the primary place for inspecting recorded food entries.

Selecting a food row or its Edit contextual action opens the shared Food Entry Editor in edit mode.

The existing Add Food action opens Food Search & Discovery with the meal context inherited.

### 9.2 Fixture Consistency

Batch 1 and Batch 2 generated images contain inconsistent example macro values.

These are mockup artifacts and must not be reproduced as application behavior.

Example:

The Batch 1 expanded meal image displays 7 g fat for a 150 g chicken entry.

The Batch 2 reference definition specifies 3.6 g fat per 100 g.

Using the Batch 2 reference definition, 150 g contains 5.4 g fat.

For connected development fixtures, use one consistent food definition and derive all dependent values.

Do not hardcode independent meal totals, daily totals or chart percentages.

The same rule applies to inconsistent daily macro targets and consumed values appearing across Batch 1 images.

## 10. Suggested Code Organization

Follow the existing MyGymFlow Next.js modular monolith architecture.

Introduce feature-specific files only as required.

Illustrative component organization:

```text
src/features/nutrition/
    components/
        food-search/
        food-details/
        food-entry-editor/
        shared/
    hooks/
    calculations/
    validation/
    types/
```

Possible reusable components:

| Component | Responsibility |
|---|---|
| FoodSearchScreen | Food discovery composition |
| FoodSearchInput | Search input and clear action |
| FoodCollectionTabs | All, Recent, Favorites, My Foods |
| FrequentFoodCards | Frequently logged foods |
| FoodResultRow | Search result presentation |
| FoodIdentityCard | Reusable food identity |
| FoodIllustration | Shared asset mapping and fallback |
| FavoriteFoodButton | Favorite state and interaction |
| FoodDetailsScreen | Nutritional inspection |
| NutrientTable | Detailed nutrient measurements |
| MacroDistributionBar | Calculated macro energy distribution |
| FoodEntryEditor | Shared create/edit workflow |
| ServingUnitSelector | Supported serving units |
| QuantityInput | Direct input and step controls |
| QuantityPresets | Quick quantity selections |
| FoodNutritionPreview | Live calculated nutrition |
| MealSelector | Meal destination |
| FoodEntryDateTime | Date and optional time |
| FoodEntryActions | Mode-specific actions |

These names and directories are illustrative.

Do not create empty directories or unnecessary wrapper components in advance.

Reuse existing application primitives and conventions.

### 10.1 Shared Calculation Utilities

Provide pure, independently testable functions for:

- Serving conversion.
- Quantity normalization.
- Nutrient scaling.
- Macronutrient energy distribution.
- Nutrient aggregation.
- Display rounding.
- Validation of supported units.

Do not embed core nutritional calculations exclusively within React components.

### 10.2 Server Responsibilities

Server-side functionality should handle:

- Authentication.
- Ownership verification.
- Food database access where necessary.
- Trusted nutritional reference resolution.
- Input validation.
- Authoritative nutrient calculations.
- Database persistence.
- Favorite operations.
- Recent and frequently logged food retrieval.
- Safe error responses.

Do not trust client-provided owner identifiers or calculated nutrient totals as authoritative.

Use existing server action, repository and service conventions where appropriate.

Do not introduce a separate backend application.

## 11. External Food Database and Free-Tier Constraints

USDA FoodData Central remains the planned initial external food database integration, subject to implementation-time validation of its current API terms, quotas, nutritional fields and serving information.

Keep the integration compatible with the existing Supabase Free and Vercel Hobby architecture.

Do not introduce:

- Paid nutrition APIs.
- Subscription services.
- Dedicated search infrastructure.
- Redis or another external cache service.
- Background synchronization workers.
- Full external food database replication.
- AI food recognition.
- Nutritional label OCR.
- Runtime AI image generation.

### 11.1 API Key Protection

External provider credentials must remain server-side.

Use the existing planned environment variable convention:

`USDA_API_KEY`

Do not expose this value through a `NEXT_PUBLIC_` variable.

Do not commit credentials to Git.

### 11.2 Efficient Retrieval and Caching

Use a restrained retrieval strategy:

- Debounced search.
- Bounded result sizes.
- Pagination.
- Reuse of previously retrieved food definitions.
- Persist food definitions needed for favorites and logged entries.
- Avoid repeated external lookups for already available staple foods.
- Fetch detailed nutritional information only when needed.
- Handle rate limits and provider outages.

Use existing Supabase persistence and appropriate application-level caching rather than introducing additional infrastructure.

Any shared caching must exclude user-specific meal history, favorites, notes and other private records.

The exact caching strategy should be selected during implementation based on actual provider behavior and measured application needs.

### 11.3 Cost Expectations

The proposed feature design does not inherently require paid infrastructure.

However, remaining within free-tier quotas depends on actual database storage, requests, compute usage and external API limits.

Validate these limits during implementation.

Do not enable paid services or upgrade infrastructure without explicit approval.

## 12. Persistence and Network Failure Behavior

Food logging is a short transactional workflow, unlike the long-running active workout logger.

Do not automatically extend the active workout local persistence architecture into a full offline Nutrition synchronization system.

For the initial Nutrition implementation:

- Keep entered form values intact while the editor remains open.
- Display a clear saving state.
- Prevent duplicate submissions.
- Preserve entered values when a save fails.
- Provide a retry action.
- Do not report success until persistence is confirmed.
- Do not silently discard an entry because a request failed.
- Handle uncertain save outcomes without creating duplicate entries.

Full offline Nutrition logging, durable offline mutation queues and cross-device conflict resolution remain deferred unless separately approved.

Do not promise that unsaved Nutrition form data survives a browser refresh or browser storage eviction.

This scope intentionally differs from the minimum durable local persistence planned for active workouts.

## 13. Database Security and Backup Integration

All personal Nutrition records must be protected by the established authenticated ownership and Row Level Security architecture.

Requirements:

- User-owned custom foods.
- User-owned logged food entries.
- User-owned favorites.
- Owner-scoped recent and frequent food queries.
- No anonymous access to private nutrition records.
- No cross-user access.
- Appropriate database constraints.
- Safe server-side validation.
- Ownership-aware relationships.

Publicly sourced food definitions may use an appropriate shared or private storage model, provided they do not expose personal logging history.

When Nutrition tables are introduced:

- Add reviewed database migrations.
- Update generated database types.
- Update backup table inventory.
- Update backup role grants as required.
- Update restore dependencies and verification logic.
- Verify ownership and RLS behavior.
- Include relevant synthetic Nutrition data in recovery testing.

Follow the existing MyGymFlow migration and backup policies.

Do not bypass the current backup inventory safeguards when introducing Nutrition tables.

## 14. Accessibility and Responsive Requirements

All screens must support:

- Readable contrast.
- Accessible labels for icon-only controls.
- Clear selected states.
- Keyboard navigation.
- Appropriate focus management.
- Screen-reader-readable nutrient labels and values.
- Large touch targets.
- Mobile numerical keyboards.
- Responsive text wrapping.
- Safe-area-aware action bars.
- Scrollable modal content.
- Reduced-motion preferences.

Use approximately 44 CSS pixel touch targets for frequently used mobile controls where practical.

Quantity increment controls, favorite stars, quick-add buttons and modal dismissal controls must not become difficult to operate.

Do not rely on hover-only interactions.

Do not reproduce the iPhone status bar or home indicator as application-rendered decorative elements.

## 15. Acceptance Criteria

### 15.1 Food Discovery

- Opening Add Food from Lunch inherits Lunch and the selected date.
- All, Recent, Favorites and My Foods display the appropriate collections.
- Frequently logged foods are derived from actual user history.
- Empty collections render appropriate empty states.
- Search is debounced and bounded.
- Stale responses cannot overwrite newer search results.
- Food rows open Food Details.
- Quick-add buttons open Food Entry Editor without silently creating records.
- Favorites persist correctly.
- External search failure does not erase available personal foods.

### 15.2 Food Details

- Food identity and source information are accurate.
- Reference serving is clearly displayed.
- Changing the reference quantity updates nutritional values.
- Macro distribution percentages are calculated correctly.
- Zero-value nutrients do not create artificial chart segments.
- Missing nutrient values remain distinguishable from zero.
- Vitamins & Minerals expands and collapses correctly.
- Log This Food preserves the selected food and destination context.

### 15.3 Shared Food Entry Editor

- Create and edit modes reuse the same core editor components.
- Direct quantity input supports decimals.
- Increment and decrement controls behave correctly.
- Quantity presets update the preview.
- Serving conversions preserve the intended portion.
- Meal selection is editable.
- Date and optional time are editable.
- Notes are supported.
- Invalid input cannot be submitted.
- The nutritional preview updates without external API requests.
- Save failure preserves the entered form values.
- Repeated taps do not create duplicate entries.

### 15.4 Create and Edit Behavior

- Adding food updates the correct meal.
- Add & Log Another preserves the selected meal and date.
- Editing prepopulates recorded values.
- Editing changes only the selected entry.
- Editing does not modify the original food definition.
- Historical nutrient snapshots remain intact.
- Moving an entry updates both affected dates or meals.
- Duplicate Entry creates a separate record after confirmation.
- Remove Food Entry requires confirmation.
- Meal and daily summaries update after successful mutations.

### 15.5 Security and Infrastructure

- Unauthenticated users cannot access private Nutrition records.
- One user cannot access another user's records.
- External API credentials are never exposed to the browser.
- Server-side calculations and validation reject invalid submissions.
- Nutrition tables are included in the established backup scope.
- No paid infrastructure is introduced without approval.

### 15.6 Visual Acceptance

- The four approved mockups remain recognizable in the implementation.
- Food illustrations follow the grayscale asset direction.
- Nutrition consistently uses the apple navigation icon.
- Create and edit modes use a consistent editor layout.
- The historical calorie comparison strip is removed.
- Macronutrient charts use calculated proportions.
- Fixed controls do not obscure content.
- Mobile and desktop layouts remain usable.
- No unnecessary mascot or decorative elements are added.

## 16. Final Batch 2 Decision

Nutrition Batch 2 is approved.

The primary food discovery, food details, serving configuration, meal selection and historical editing workflows are established.

The most significant refinement is the adoption of a shared Food Entry Editor for both creation and editing.

The original Image 4 remains a functional reference for historical editing capabilities, but Image 3 establishes the common editor layout.

Prioritize:

- Fast repeated food logging.
- Accurate nutritional calculations.
- Consistent historical records.
- Reusable components.
- Simple and maintainable persistence.
- Secure user ownership.
- Efficient external database usage.
- Compatibility with existing free-tier infrastructure.

Do not expand this batch into recipes, saved meals, custom food creation, barcode scanning, AI recognition or application-wide offline synchronization.

Those capabilities remain subject to their respective design batches and implementation phases.

---

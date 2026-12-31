# **Tab 2 — Train**

Train will probably be the most interactive and functionally complex section of MyGymFlow.

I want us to design it around three distinct activities:

- **Before training:** Discover exercises, build routines and plan workouts.
- **During training:** Log exercises and performance as efficiently as possible.
- **After training:** Review results, personal records and Apple Health pairing.

These should feel like connected experiences rather than unrelated features.

## 1. Train landing page — Batch 1 revised direction

Status: visual direction accepted in principle; revisions requested; not implementation-ready.

The supplied light-mode Gemini reference is the primary Train landing-page reference. Save it as `references/train/train-home-light-v1.webp` if using the proposed reference folder. Dark mode remains to be reviewed. Shared requirements are in `GENERAL_DESIGN_AND_TODAY.md`.

### Layout, in reading order

| Section | Revised requirement |
|---|---|
| Header | Existing tilted dumbbell wordmark, bell, circular initial avatar; reuse shared shell |
| Title | Train, followed by actual local date only; remove Week 4 of block |
| Hero | Adaptive workout card with exact shared peeking grey tabby |
| Schedule controls | Scheduled time pill and one Adjust Time action; remove Move Earlier |
| Primary action | Start Workout, Resume Workout or relevant state action |
| Shortcuts | Routines, Exercises, Cardio, History; neutral pills opening dedicated screens |
| Your Routines | Up to four real routines in two columns; Show All replaces Create Routine |
| Weekly Training | Compact seven-day strip; reduce vertical padding; retain full width unless a narrower version proves readable |
| Recent Workouts / PR Highlights | Compact provisional previews; stack if necessary |
| Bottom navigation | Fixed shared five-tab bar, Train selected |

Allow natural scrolling. Do not compress all content into the initial viewport. Do not add a permanent Apple Health Synced label or new dashboard sections.

### Visual reference analysis

The reference is a 756 × 1344 portrait image, not a CSS viewport specification. It shows warm cream with subtle sage tint, ivory cards, restrained shadows, thin muted borders, dark text, matcha accents, rounded outline navigation pills and small exercise illustrations. Preserve the visual proportions, typography hierarchy, icon stroke treatment and exact mascot character. The cat overlaps the top-right edge of the hero, with visible tail, paws, pink cheeks and round eyes. Use the shared mascot asset, not a new approximation. The full-width primary button has a play triangle. The routine cards have title, one metadata line, small illustrated exercise tiles and a chevron. The day strip uses circular indicators. The bottom navigation uses outlined icons with a filled/colored Train icon. Reproduce both themes using shared tokens, not separate layout implementations. Colors and dimensions require final extraction and accessibility validation; image pixels are not exact CSS measurements.

### Start Workout semantics

A routine is a reusable template, a scheduled workout is a dated plan, and a session is actual performed activity. Starting a scheduled workout creates or resumes an owned session, snapshots the routine targets, records actual start, opens the logger and starts elapsed timing. Preserve original scheduled time; starting early does not reschedule it. No sets are automatically marked complete. Starting does not launch an Apple Watch workout or prove Apple Health synchronization. Prevent duplicate sessions on double taps/retries; if an active session exists, resume or explicitly resolve it before starting another. Persist session progress and recover after refresh. Show pending/error feedback if creation fails; do not falsely report saved data.

Adjust Time opens one date/time sheet, supports earlier/later/another day, and updates the schedule only. Use local timezone for display and canonical timestamps for persistence. Cancel leaves the schedule unchanged. Recurring schedules and editing one occurrence versus a series remain to be specified.

| Hero state | Content/action |
|---|---|
| No scheduled workout | Clipboard and Start Workout; choose empty session or saved routine |
| Scheduled | Time, name, planned exercises/sets, estimated duration; Start Workout |
| Active | Elapsed time, actual completed sets, current exercise; Resume Workout |
| Paused | Saved progress; Resume Workout |
| Completed | Actual summary; View Summary |
| Missed | Review Workout; confirm actual completion or reschedule/skip |
| Multiple scheduled | Prioritize active, then upcoming, then recent completed; access remaining schedule |

Reuse Today status logic and imported/pairing state model. Never equate planned targets with performed sets. The above state details are proposed engineering defaults pending later mockups.

### Routine preview and management

Show up to four cards, e.g. Push, Pull, Legs and Incline Cardio. No invented routines for empty slots. Strength cards show exercise count, estimated duration and planned sets; cardio cards show relevant activity/duration/distance instead. Use individual reusable exercise thumbnails with licensing checked. Card opens routine detail; Show All and Routines both open the routine library, where creation, editing, duplication, organization, scheduling and starting are available. Pinning or recent-use ordering is proposed, not yet approved. Empty library needs a useful route to creation inside management.

### Weekly Training

Use seven local calendar days and actual completed activity. Count distinct training days, not workout records; paired imported/manual records must not double count. If a goal is configured, show completed days versus goal; otherwise show completed days without an invented denominator. Current day, completed day, scheduled day and no activity must be distinguishable without color alone. Tapping a day may open Calendar (proposed). Keep the widget compact vertically; narrower horizontal layout is an open visual experiment. The reference's Monday header, Wednesday highlight, two completed checks and 4 of 5 days active are inconsistent synthetic examples and must not be reproduced as logic.

### Recent workouts, PRs and Health

Recent workout preview opens the actual summary; PR preview opens achievement/exercise detail (proposed). Hide or use honest empty states when unavailable. Keep both secondary and compact. Imported activities and pairing live in History and workout details; contextual unmatched-activity notice only when actual records exist. Last successful import belongs in integration settings and is not proof of complete sync. No GPS tracking, actual maps or location storage; decorative run SVG only.

### Implementation and acceptance notes

Use shared React components and theme tokens, responsive grid, accessible semantic buttons/links, 44px touch targets, safe-area bottom navigation, reduced-motion support and readable contrast. Do not use the full mockup as a UI image. Asset inventory: shared dumbbell wordmark, bell, avatar, cat, clipboard, clock/edit/play, routine folder, exercise dumbbell, cardio shoe, history clock, exercise thumbnails, chevrons, weekly check indicators, watch/trophy and shared navigation icons. Prefer SVG for icons, transparent high-quality mascot artwork where appropriate. Use existing matching assets before creating new ones.

Data requirements (conceptual, not final schema): owned routine templates and exercise targets, scheduled occurrences, actual session snapshots and set logs, imported activities and reversible pairing, training-day aggregates and optional goal, PR calculations. Use existing auth/RLS ownership conventions and update backup scope/recovery tests for new tables. No production data in public mockups. Avoid unnecessary fetches, use immediate feedback with safe persistence, and test schedule changes, duplicate start, resume, empty states, date boundaries, paired activity counts and both themes on physical iPhone. Visual acceptance uses screenshot comparison at agreed viewport plus narrow-screen tests; exact reference fidelity is the target subject to accessibility and responsive behavior.

## **2. Complete Train screen inventory**

We will need more than one mockup for this tab.

| Screen               | Purpose                                  | Design priority |
| -------------------- | ---------------------------------------- | --------------- |
| Train home           | Main training hub                        | Essential       |
| Exercise library     | Search and discover exercises            | Essential       |
| Exercise details     | Instructions, muscles and performance    | Essential       |
| My routines          | Manage saved workout templates           | Essential       |
| Routine details      | Preview a routine                        | Essential       |
| Routine builder      | Create and edit routines                 | Essential       |
| Active workout       | Log sets, reps and weights               | Critical        |
| Exercise picker      | Add or replace exercises during training | Essential       |
| Rest timer           | Track recovery between sets              | Essential       |
| Workout completion   | Review and save workout                  | Essential       |
| Workout summary      | Detailed completed session               | Essential       |
| Workout history      | Browse past sessions                     | Essential       |
| Cardio hub           | Log and review cardio                    | Essential       |
| Apple Health pairing | Combine imported and manual records      | Essential       |
| Personal records     | Review exercise achievements             | Recommended     |

We can generate these as several related Gemini design boards rather than forcing everything into one image.

# **3. Exercise library**

The exercise library should be genuinely useful, not just a dropdown of exercise names.

### **Exercise discovery**

| Filter           | Examples                                      |
| ---------------- | --------------------------------------------- |
| Muscle group     | Chest, back, shoulders, legs, arms, core      |
| Specific muscle  | Upper chest, lats, rear delts, hamstrings     |
| Equipment        | Barbell, dumbbell, cable, machine, bodyweight |
| Exercise type    | Compound, isolation, cardio, mobility         |
| Favorites        | Personally saved exercises                    |
| Recently used    | Exercises from recent workouts                |
| Custom exercises | User-created exercises                        |

Search should be fast and support common alternative exercise names.

### **Individual exercise details**

Each exercise could contain:

| Information          | Example                                   |
| -------------------- | ----------------------------------------- |
| Name                 | Barbell Bench Press                       |
| Illustration         | Exercise movement reference               |
| Primary muscles      | Chest                                     |
| Secondary muscles    | Triceps, anterior deltoids                |
| Equipment            | Barbell and bench                         |
| Instructions         | Setup and execution                       |
| Previous performance | Last recorded sets                        |
| Personal records     | Heaviest weight, estimated 1RM            |
| History              | Previous sessions containing the exercise |
| Progress chart       | Strength development over time            |
| Personal notes       | Technique cues or preferences             |

We will need to decide where our exercise illustrations and exercise dataset come from. We should not assume that commercial exercise GIFs or illustrations can be freely copied into a public repository.

# **4. Routines and workout planning**

Routines should be reusable templates, independent of the actual workouts you perform.

For example:

**Upper Body — Push Day**

| Exercise               | Sets | Target reps | Rest   |
| ---------------------- | ---- | ----------- | ------ |
| Barbell Bench Press    | 4    | 6–8         | 3 min  |
| Incline Dumbbell Press | 3    | 8–12        | 2 min  |
| Cable Fly              | 3    | 12–15       | 90 sec |
| Overhead Press         | 3    | 8–10        | 2 min  |
| Lateral Raise          | 3    | 12–15       | 60 sec |
| Triceps Pushdown       | 3    | 10–12       | 90 sec |

A routine should support creating, editing, duplicating, reordering exercises, scheduling and starting immediately.

Changing a routine later must not change historical workout records.

### **Routine organization**

I would support folders or groups so you can organize your routines without creating an excessively long list.

| Folder         | Routines                           |
| -------------- | ---------------------------------- |
| Push Pull Legs | Push, Pull, Legs                   |
| Upper Lower    | Upper A, Lower A, Upper B, Lower B |
| Full Body      | Full Body A, Full Body B           |
| Cardio         | Incline Walk, Outdoor Run          |
| Custom         | User-defined routines              |

We can keep the initial interface simple while allowing this depth.

# **5. Active workout logger**

This is the screen I would spend the most time refining.

During a workout, you should be able to log a set within seconds using one hand.

## **Proposed workout header**

| Element        | Purpose                                         |
| -------------- | ----------------------------------------------- |
| Workout name   | Current session                                 |
| Elapsed timer  | Total workout duration                          |
| Completed sets | Session progress                                |
| Pause          | Pause session timing                            |
| Finish         | Complete workout                                |
| Minimize       | Return to other tabs without losing the session |

## **Exercise logging card**

An example of how the functional structure could work:

**Barbell Bench Press**

Chest · Barbell

| Set | Previous | Weight (lb) | Reps | Done |
| --- | -------- | ----------- | ---- | ---- |
| W   | 95 × 10  | 95          | 10   | ✓    |
| 1   | 185 × 8  | 185         | 8    | ✓    |
| 2   | 185 × 8  | 190         | 8    | ✓    |
| 3   | 185 × 7  | 190         | 8    | ☐    |
| 4   | 185 × 6  | 190         | 6    | ☐    |

`+ Add Set`

The actual design should use large editable controls, rounded surfaces, subtle row separators and clear completion indicators.

### **Logging functionality**

| Feature              | Proposed behavior                           |
| -------------------- | ------------------------------------------- |
| Previous performance | Display the last comparable set             |
| Prefilled values     | Use previous performance or routine targets |
| Set completion       | Single tap                                  |
| Add set              | Append another set immediately              |
| Delete set           | Accessible contextual action                |
| Warm-up sets         | Clearly distinguished from working sets     |
| Drop sets            | Supported set classification                |
| Failure sets         | Optional classification                     |
| Supersets            | Group exercises together                    |
| RPE / RIR            | Optional advanced fields                    |
| Notes                | Per exercise and per workout                |
| Reorder exercises    | Edit exercise sequence                      |
| Replace exercise     | Choose an alternative                       |
| Rest timer           | Start automatically after completing a set  |
| Undo                 | Reverse accidental completion               |
| Autosave             | Preserve workout progress                   |

Advanced functionality should be available without making the default logging interface complicated.

For example, RPE and RIR could be enabled through workout preferences or expanded set details instead of permanently occupying columns in every exercise table.

## **Active workout persistence**

If you navigate to Nutrition to log a drink or return to Today to check something, your workout should remain active.

A compact persistent workout bar could appear immediately above the bottom navigation:

**Push Day · 32:18 · 12/18 sets** — Resume

The workout must not disappear when you refresh the page or accidentally close the browser. We should establish reliable draft persistence early, even before full offline functionality is introduced.

# **6. Rest timer**

I would integrate the rest timer directly into the active workout experience rather than require a separate page.

| Control             | Behavior                           |
| ------------------- | ---------------------------------- |
| Countdown           | Remaining rest duration            |
| +15 seconds         | Extend rest                        |
| −15 seconds         | Shorten rest                       |
| Skip                | Continue immediately               |
| Default duration    | Configurable per exercise          |
| Automatic start     | Optional after set completion      |
| Completion feedback | Sound or vibration where supported |

The timer should calculate remaining time from timestamps rather than depend exclusively on JavaScript running continuously in the background.

iOS web applications have limitations around background execution, notifications and vibration. We will need to test these before promising native-app-equivalent timer alerts.

# **7. Workout completion and summary**

When you finish a workout, you should see a polished summary rather than simply return to the Train page.

| Metric             | Example               |
| ------------------ | --------------------- |
| Workout            | Upper Body — Push Day |
| Duration           | 52 min                |
| Total volume       | 11,420 lb             |
| Completed sets     | 18                    |
| Exercises          | 5                     |
| Personal records   | 2                     |
| Active calories    | 340 kcal, if imported |
| Average heart rate | 128 bpm, if imported  |

Below the summary, show individual exercise performance, achievements, notes and Apple Health pairing status.

The mascot could have a celebratory pose here, using a separately approved illustration that retains the exact character design from Today.

The completion screen should also allow you to save a newly created workout as a reusable routine.

# **8. Cardio**

Cardio should have its own accessible section within Train while still appearing in Today, Calendar and Progress.

| Activity          | Supported metrics                          |
| ----------------- | ------------------------------------------ |
| Outdoor running   | Distance, time, pace, heart rate, calories |
| Treadmill running | Distance, time, pace, speed                |
| Incline walking   | Time, incline, speed, distance, calories   |
| Outdoor walking   | Steps, distance, duration                  |
| Cycling           | Distance, time, speed, heart rate          |
| Stair climber     | Duration, level, floors if available       |
| Elliptical        | Duration, distance, calories               |
| Rowing            | Distance, duration, pace                   |
| Other cardio      | Duration and optional metrics              |

Users can log these manually or import supported Apple Health information.

As agreed, outdoor running cards use a decorative route SVG. No GPS tracking, actual maps or location storage.

# **9. Apple Health pairing within Train**

The existing general design document already establishes the pairing architecture, so we should reuse it rather than invent another system.

Train should provide a dedicated place to review imported activities that have not been paired.

A typical flow:

Finish workout in MyGymFlowSave workout sessionFinish Apple Watch workoutShortcuts synchronizationImported activityPotential matchReview pairingPair workoutsKeep separateEnriched workout summary

The matching interface should use the same card styles, badges and metric icons established in your Today workout widget references.

# **10. Visual direction for Train**

Train should feel slightly more performance-oriented than Today, while retaining the same overall identity.

| Element          | Direction                                     |
| ---------------- | --------------------------------------------- |
| Colors           | Identical shared theme tokens                 |
| Cards            | Same rounded surfaces and understated borders |
| Exercise imagery | Consistent exercise illustrations             |
| Workout metrics  | Large, readable numbers                       |
| Primary actions  | Dusty rose or matcha                          |
| Completed sets   | Subtle filled checkmark controls              |
| Personal records | Restrained achievement treatment              |
| Mascot           | Occasional, not present on every card         |
| Navigation       | Same fixed five-tab navigation                |
| Logging controls | Large, efficient and easy to operate          |

I would avoid excessive mascot artwork inside the active workout logger. During training, speed and clarity matter more than decorative content.

# **11. What we should decide before generating Gemini mockups**

These are the main product decisions I would like us to settle.

| Decision                     | My proposed default                             |
| ---------------------------- | ----------------------------------------------- |
| Exercise library             | Built-in catalog plus custom exercises          |
| Exercise illustrations       | Consistent anatomical or movement illustrations |
| Routine folders              | Yes                                             |
| Weekly workout schedules     | Yes                                             |
| Previous performance         | Always visible during logging                   |
| Automatic weight suggestions | Previous performance initially                  |
| RPE and RIR                  | Optional advanced functionality                 |
| Supersets                    | Yes                                             |
| Drop sets and warm-ups       | Yes                                             |
| Automatic rest timer         | Yes, configurable                               |
| Active workout mini-bar      | Yes                                             |
| Workout autosave             | Yes                                             |
| Personal records             | Automatically calculated from actual logs       |
| Cardio                       | Dedicated section within Train                  |
| Apple Health pairing         | Manual confirmation                             |
| AI-generated workouts        | Deferred                                        |
| Social features              | Deferred                                        |
| GPS                          | Excluded                                        |

These are proposals, not finalized requirements or implementation commitments.

# 12. Mockup review and remaining design batches

Batch 1: light Train home reviewed. User requested removal of block label and Move Earlier, Show All instead of Create Routine, up to four routines, thinner weekly widget, no generic Apple Health sync badge. Recent workouts and PR highlights retained provisionally. Start semantics and other engineering details above are recommendations for confirmation. Dark revision and final layout remain pending.

Next Gemini task: revise Batch 1 in both themes using the same reference and shared Today assets. Keep layout and visual fidelity, apply only the listed revisions, allow scrolling, and use consistent synthetic dates and metrics. Show a scheduled hero with one Adjust Time control, four routine cards (Push, Pull, Legs, Incline Cardio), compact weekly strip, recent/PR previews below. Do not introduce training blocks or a sync badge. Generate separate high-resolution portrait screens, not a collage. Optional narrower weekly variant only if readable.

Remaining batches (provisional):

| Batch | Screens |
|---|---|
| 2 | Exercise library, search/filters, exercise details, custom exercise creation |
| 3 | Routine library, preview, builder, scheduling |
| 4 | Active logger dark/light, rest timer and advanced controls, minimized session |
| 5 | Completion, detailed summary, history |
| 6 | Cardio hub, manual logging, Apple Health pairing |

Each batch will be reviewed visually, functionally and technically in this same living TRAIN.md. Revise superseded requirements rather than accumulating contradictions. Initial proposals in sections 2–11 are not approved implementation commitments. Preserve shared decisions in GENERAL_DESIGN_AND_TODAY.md. No implementation until scoped design approval. No repository changes made by this review.
## Batch 1 — Final Train Landing Page Design Review

**Status:** Visual direction approved. Functional specification remains a living document.

### Approved visual reference

The revised Obsidian & Rose Train landing page is the primary visual reference for the Train home screen. Preserve its layout, typography, component proportions, spacing, colors, borders, mascot, iconography and overall visual fidelity as closely as possible.

The previously generated Cream & Matcha mockup establishes the corresponding light-theme appearance. Apply the revised dark-mode layout consistently to both themes.

### Approved layout

The Train landing page contains the following components in order:

1. Shared MyGymFlow application header, notification bell and circular profile initial.
2. Train heading and current local date.
3. Peeking grey-and-white tabby mascot.
4. Adaptive workout status card.
5. Routines, Exercises, Cardio and History navigation shortcuts.
6. Your Routines section with Show All navigation.
7. Up to four routine cards arranged in a two-column grid.
8. Compact Weekly Training widget.
9. Recent Workouts preview.
10. PR Highlights preview.
11. Shared fixed five-tab bottom navigation.

Do not introduce additional permanent dashboard sections without a clear usability requirement.

### Final revisions accepted

- Remove training block numbering.
- Retain Adjust Time as the only explicit rescheduling control.
- Start Workout creates or resumes an actual workout session as appropriate, rather than merely modifying its scheduled time.
- Preserve scheduled and actual workout timestamps separately.
- Replace Create Routine with Show All.
- Display up to four existing routines.
- Support both strength and cardio routine previews.
- Use compact weekly training indicators.
- Do not display a generic Apple Health Synced badge.
- Preserve natural vertical scrolling.

### Exercise icon and asset direction

Disregard the realistic exercise thumbnails shown in the revised Gemini mockup.

Routine preview cards should instead use simple, consistent, muted-grey exercise silhouettes or line-art SVG icons, comparable in visual complexity to the cardio activity icons.

These icons should be reusable across routine cards, exercise lists, workout summaries and other appropriate components.

Exercise demonstration photographs, anatomical movement illustrations and animated exercise demonstrations are separate potential features and are deferred for now.

Do not introduce a large exercise imagery dependency during initial implementation.

### Data and usability requirements

- Routine previews must represent actual saved routines.
- Strength routines display applicable exercise counts, planned sets and estimated duration.
- Cardio routines display applicable planned duration, target incline, distance or activity type.
- Planned target metrics must not be presented as completed workout measurements.
- Weekly training indicators must reflect actual dates, completed workouts and configured training goals.
- Recent workouts and personal records must derive from real recorded data.
- Missing information must use appropriate empty states.
- All scrollable content must remain accessible above the fixed bottom navigation.
- Smaller mobile viewports must support natural text wrapping and responsive layouts.
- Both themes must use the same component structure and functionality.

### Remaining design work

The Train landing page visual exploration is complete for now.

Subsequent design batches will establish the detailed interfaces and behavior for exercise discovery, routine management, active workout logging, workout history, cardio and Apple Health pairing.

Future design discoveries may revise this landing page where necessary. This approval does not prevent subsequent improvements.

## Batch 2 — Exercise Library and Exercise Management

**Status:** Visual direction approved. Functional and technical requirements remain subject to refinement during subsequent design batches and implementation planning.

### Reference images

The four approved Obsidian & Rose mockups establish the visual direction for:

1. Exercise Library.
2. Exercise Search and Advanced Filters.
3. Exercise Details.
4. Create Custom Exercise.

Preserve the visual fidelity of these references as closely as technically practical. Apply the shared Cream & Matcha theme using the same layouts, components, interactions and assets.

No additional light-mode mockups are required at this stage.

### Revised exercise illustration decision

This section supersedes the earlier Batch 1 preference for exclusively simple exercise icons.

Use one consistent library of moderately detailed monochromatic exercise illustrations throughout MyGymFlow.

The approved illustration style consists of simplified human figures performing recognizable exercises, identifiable gym equipment, multiple shades of grey, clean silhouettes and transparent backgrounds.

Do not use hyperrealistic photographs, detailed anatomical muscle fibers, realistic faces, animated demonstrations or white image backgrounds.

Reuse the same illustration assets at different display sizes across:

- Train landing routine previews.
- Exercise Library.
- Exercise Details.
- Routine management.
- Active workout logging.
- Workout summaries.
- Relevant Progress screens.

Do not maintain separate simplified and detailed versions of every exercise unless an actual rendering problem justifies it.

Prefer SVG assets where practical. High-quality transparent raster assets are acceptable where vector recreation would compromise fidelity.

Dedicated illustrations are not required for every catalog entry at launch. Provide generic equipment-based or category-based fallback illustrations.

Custom exercises use a default illustration. Custom image uploads and user-generated exercise artwork are deferred.

Bulk illustration generation, reusable vector figure components and existing appropriately licensed illustration resources may be investigated. Do not assume generated raster images are editable SVG files or that third-party exercise illustrations can be redistributed without permission.

### Exercise Library — approved layout

The Exercise Library is accessed from Train through the Exercises navigation shortcut.

Preserve the following layout:

1. Dedicated navigation header with back arrow, Train label, centered Exercises title and outlined add button.
2. Wide rounded search field.
3. Separate advanced filter button with slider icon.
4. Segmented navigation.
5. Horizontally scrollable muscle-group filter chips.
6. Vertically scrollable exercise list.
7. Shared bottom navigation with Train highlighted.

The segmented navigation should support:

- All.
- Favorites.
- Recent.
- Custom.

Custom exercises also appear in All and may appear in Favorites and Recent when applicable.

The exercise list uses a rounded container with subtle separators between rows. Each row contains a monochromatic exercise illustration, exercise name, muscle-group and equipment metadata, and favorite heart control.

Tapping the row opens Exercise Details. Tapping the heart toggles the favorite independently.

The add button opens Create Custom Exercise.

Use the same list presentation for default browsing, searching and filtered results. Do not switch to a two-column exercise grid as depicted in the background of the advanced-filter mockup.

Preserve search text, selected filters, segment selection and scroll position when returning from Exercise Details.

### Search and discovery

Support searching by canonical exercise name and common alternative names.

Search should be case-insensitive and tolerate ordinary whitespace differences.

Search, muscle-group filters and advanced filters must work together.

The Recent segment should reflect exercises actually used in completed workouts, ordered by most recent usage.

Favorites and personal exercise history are user-specific.

Provide appropriate loading, empty catalog, no matching results, no favorites, no recent exercises and no custom exercises states.

Do not display fabricated exercise history or personal data.

### Advanced filter bottom sheet

Use the second approved mockup as the reference for the filter bottom sheet, but retain the Exercise Library layout and navigation header established by the first mockup underneath it.

The sheet includes:

- Dimmed background.
- Rounded upper corners.
- Drag handle.
- Filters heading.
- Clear All action.
- Muscle-group selection.
- Equipment selection.
- Exercise-category selection.
- Favorites-only toggle.
- Custom-exercises-only toggle.
- Full-width Show Results button with matching result count.

Selected filter chips use the active theme accent with readable contrasting text. Unselected chips use outlined neutral surfaces.

Allow multiple selections within appropriate filter categories.

Use OR logic within a category and AND logic across different categories.

The matching result count updates as draft filter selections change.

Apply draft filters when Show Results is pressed. Dismissing without applying preserves the previous active filters.

Clear All resets the sheet's filter selections without unexpectedly deleting the user's search query.

Display applied filters as removable chips when appropriate.

The sheet must support keyboard navigation, focus management, accessible labels, dismissal and mobile safe-area handling.

The filter implementation must return logically correct results. For example, an exclusively Barbell-filtered result must not include an exercise classified only as Dumbbell.

### Exercise Details — approved layout

Preserve the third mockup's visual structure:

1. Back navigation to Exercises.
2. Favorite heart and overflow menu.
3. Larger exercise illustration in a rounded dark or theme-appropriate surface.
4. Exercise name and classification pills.
5. Last Session card.
6. Personal Record card.
7. Strength Progression chart.
8. Recent History timeline.
9. Personal Notes card.
10. Fixed contextual primary action.

Display primary and secondary muscles, equipment and exercise category using compact metadata pills.

The illustration must have a transparent background and remain visually consistent with the smaller Exercise Library illustration.

The Last Session card derives from the most recent completed workout containing the exercise. Clearly define the displayed set as the best eligible working set from that session.

The Personal Record card displays applicable calculated achievements. For conventional weight-and-repetition exercises, distinguish heaviest completed weight from estimated one-repetition maximum.

The Strength Progression chart must use a clearly defined metric. Do not combine estimated 1RM and heaviest working-set weight into an ambiguous series.

Potential selectable chart metrics include:

- Estimated 1RM.
- Heaviest weight.
- Training volume.
- Repetitions.
- Duration.
- Distance where applicable.

The available metrics depend on the exercise tracking type.

Use a shared calculation layer for exercise performance, personal records and progression statistics.

Recent History displays actual completed exercise logs. Include date, relevant set values, completed set count and exercise-specific volume where applicable.

View All History opens the complete history for that exercise.

Personal Notes are persistent, editable, user-specific information associated with the exercise.

Built-in exercise instructions, instructional demonstrations and form cues are deferred until after V1.0. Do not require an instructional content library for initial release.

The fixed Add to Routine action opens a routine-selection interface.

When Exercise Details is opened from an active workout or another exercise-selection context, adapt the primary action to the relevant operation, such as Add to Workout.

### Create Custom Exercise — approved layout

Preserve the fourth mockup's form structure, including rounded inputs, selectable chips, grouped tracking-type controls and fixed primary action.

The form supports:

- Exercise name.
- Primary muscle group.
- Optional secondary muscles.
- Equipment.
- Exercise category.
- Tracking type.
- Optional personal notes.
- Default exercise illustration.

Retain the bottom Save Exercise button. Remove the redundant header Save action.

Cancel or back navigation returns to the previous screen. Protect unsaved form changes from accidental loss where appropriate.

Validate required fields and normalize exercise names. Warn about likely duplicate exercises without preventing legitimate exercise variations.

Use a default generic or category-based illustration for custom exercises.

After successful creation, the exercise becomes available throughout the user's catalog, routine builder and workout logger.

Custom exercises support the same applicable logging, favorites, history, personal records and progression functionality as built-in exercises.

Users may edit their custom exercise definitions but cannot modify shared built-in definitions.

Prefer archiving custom exercises with historical references instead of deleting their associated workout history.

Tracking-type changes must not invalidate existing exercise logs.

### Exercise tracking types

The initial tracking-type model must support:

- Weight and repetitions.
- Repetitions only.
- Duration.
- Distance and duration.

Investigate assisted weight and repetitions and bodyweight plus added weight during the active workout design batch.

The selected tracking type determines applicable workout input fields, calculations, charts and personal records.

Do not display weight-based statistics for duration-only or distance-based activities.

### Shared exercise catalog

Maintain one canonical exercise catalog reused across Train, routine management, active workout logging, workout history and Progress.

The catalog contains shared built-in exercises and private user-created exercises.

Exercise definitions should support stable identifiers, names, alternative names, muscle classifications, equipment, exercise category, tracking type and illustration identifiers.

Personal favorites, notes and performance records must remain separate from shared exercise definitions.

Use stable exercise identifiers for routine and workout references rather than relying on exercise names.

Exercise renaming, archiving or routine editing must not corrupt historical workout records.

Select the initial exercise dataset and confirm its licensing before importing or redistributing it.

### Exercise selection contexts

Reuse the Exercise Library components in different application contexts:

- Standalone exercise browsing.
- Adding exercises to routines.
- Adding exercises to active workouts.
- Replacing exercises.
- Inspecting exercise-specific Progress information.

Standalone browsing opens Exercise Details.

Selection contexts may expose selection controls, confirmation actions and context-specific navigation rather than requiring every selection to open the full details page.

The precise selection interfaces will be finalized during routine management and active workout design batches.

### Performance calculations

Calculate personal records from successfully completed workout logs, not planned routine targets.

For eligible conventional strength exercises, estimated one-repetition maximum may initially use the Epley formula, subject to agreed repetition-range and set-eligibility rules.

Clearly label estimated 1RM as an estimate.

Calculate applicable exercise training volume from completed weight multiplied by repetitions.

Do not confuse individual exercise volume with total workout volume.

Define warm-up set treatment, unilateral exercise counting, dumbbell weight conventions, bodyweight exercise handling and assisted exercise progression during active workout design.

The calculation layer must use consistent canonical units and convert to the user's preferred display units.

All mockup statistics are illustrative. Actual values must be internally consistent and derived from recorded data.

### Preliminary technical approach

Use the existing Next.js, React, TypeScript, Tailwind CSS, Supabase, Zod, Vitest and Playwright architecture.

Use shared accessible components for search fields, segmented controls, filter chips, bottom sheets, favorite buttons, forms and charts.

Use PostgreSQL for the canonical exercise catalog and private user data.

Client-side filtering and caching may be used for a reasonably sized exercise catalog. Avoid unnecessary external search infrastructure.

Use optimistic favorite interactions with appropriate rollback on failure.

Use server-side validation and database constraints for custom exercise creation and modification.

Apply owner-based access controls and RLS to personal exercise information.

New persistent tables must be included in the existing migration, security, backup and recovery processes.

Use shared TypeScript calculation functions for performance metrics and personal records.

Recharts or lightweight SVG charts may be used for exercise progression.

Use CSS and selective Motion transitions without compromising responsiveness.

### Visual and functional acceptance criteria

- Closely reproduce the approved mockups.
- Preserve the existing MyGymFlow visual identity.
- Use consistent monochromatic exercise illustrations with transparent backgrounds.
- Support both shared themes.
- Keep search and filtering responsive.
- Preserve browsing state during navigation.
- Ensure fixed actions and navigation do not obscure scrollable content.
- Support small mobile viewports and accessible touch targets.
- Provide correct filtering and result counts.
- Persist favorites, custom exercises and personal notes.
- Display accurate performance calculations.
- Support meaningful empty, loading and error states.
- Prevent unauthorized access to another user's personal exercise data.
- Avoid unnecessary dependencies, paid services and premature instructional-content development.

### Deferred functionality

- Built-in exercise instructions and form cues.
- Animated exercise demonstrations.
- Detailed anatomical illustrations.
- Custom exercise image uploads.
- AI-generated exercise recommendations.
- Advanced automated strength programming.

### Remaining decisions

The exact exercise dataset, illustration-production workflow, complete tracking-type model, personal-record eligibility rules and advanced chart calculations remain open for later design and implementation review.

Batch 2 visual exploration is complete for now. Subsequent design discoveries may revise these requirements.
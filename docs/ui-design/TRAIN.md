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

## Batch 3 — Routine Management and Workout Scheduling

**Status:** Visual direction approved. Functional and technical requirements remain subject to refinement during subsequent design batches and implementation planning.

### Reference images

The four approved Obsidian & Rose mockups establish the visual direction for:

1. My Routines.
2. Routine Details.
3. Routine Builder.
4. Schedule Workout.

Preserve the visual fidelity of these references as closely as technically practical, including typography, iconography, component proportions, information hierarchy, card surfaces, borders, spacing and primary action styling.

The owner retains the original reference images for implementation comparison.

Apply the shared Cream & Matcha theme using the same layouts, components, interactions and assets.

No additional image generation or light-mode mockups are required for this batch.

The latest approved Batch 1, Batch 2 and Batch 3 requirements supersede conflicting earlier brainstorming requirements in this document.

### Core routine-management concepts

Maintain a clear distinction between:

- Saved routines: reusable workout templates.
- Scheduled workouts: planned occurrences assigned to dates and optionally times.
- Actual workout sessions: workouts that have been started, paused or completed.

Creating or editing a routine does not start a workout.

Scheduling a routine does not start a workout.

Starting a routine immediately creates or resumes an actual workout session as appropriate.

An actual workout session does not require an existing scheduled occurrence.

Planned targets must never be presented as completed exercise performance.

Editing a routine must not modify historical workout records.

Use shared routine, scheduling and workout-session functionality across Today, Train, Calendar and Progress.

Do not create separate implementations or independent copies of workout information for each tab.

### Shared visual and asset requirements

Retain the established MyGymFlow visual identity:

- Near-black canvas with subtle warm plum undertones.
- Layered dark charcoal surfaces.
- Thin muted plum-grey borders.
- Warm off-white primary text.
- Muted warm-grey secondary text.
- Dusty rose accent colors.
- Consistent rounded controls.
- Restrained gradients and visual depth.

Use the same semantic theme tokens and equivalent Cream & Matcha styling established in the general design document.

Reuse the moderately detailed monochromatic exercise illustrations approved in Batch 2.

The same exercise must use the same illustration throughout the Exercise Library, Train landing page, routine management, active workout logger and relevant history and Progress screens.

Do not generate separate simplified and detailed versions of every exercise.

Use transparent backgrounds, recognizable exercise silhouettes and consistent shades of grey.

Generic equipment-based or category-based fallback illustrations are acceptable where dedicated illustrations are unavailable.

Custom exercises use the established default illustration.

Do not introduce realistic exercise photography, anatomical muscle illustrations, instructional demonstrations or custom image uploads.

Standardize routine pinning on a pushpin icon. Do not alternate between bookmark and pushpin icons for the same operation.

Exercise favorites continue using the established heart icon.

The mascot is not required on routine-management screens. Preserve functional space rather than introducing decorative artwork unnecessarily.

### My Routines — approved layout

My Routines is accessible through:

- Train → Routines.
- Train → Your Routines → Show All.

Both entry points open the same complete routine library.

Preserve the first mockup's layout:

1. Dedicated navigation header with back arrow and Train label.
2. Centered My Routines title.
3. Outlined add button.
4. Wide rounded routine search field.
5. Separate advanced filter button.
6. Expandable routine folders.
7. Routine preview cards.
8. Shared fixed bottom navigation with Train highlighted.

The routine library must remain naturally scrollable.

Do not introduce a separate full application branding header on this secondary screen.

The add button opens the routine builder in creation mode.

The library must support both small collections of routines and substantially larger collections organized into folders.

### Routine search, filtering and sorting

Support case-insensitive searching by routine name.

Normalize ordinary whitespace differences.

Search should include routines inside collapsed folders.

When searching, matching routines must remain discoverable without requiring the user to manually expand every folder.

Preserve the user's folder expansion state when clearing a search or returning from Routine Details.

Reuse the established search-field and advanced-filter components from the Exercise Library where practical.

The routine filter sheet may support:

- Routine folder.
- Strength or cardio classification.
- Pinned routines.
- Recently used routines.
- Archived routines where appropriate.

Potential sorting options include:

- Recently used.
- Recently created.
- Alphabetical.
- User-defined ordering if subsequently required.

Do not permanently expose all filter and sorting controls on the main library screen.

Display applied filters clearly and provide a straightforward reset action.

Provide appropriate loading, empty library, no matching results and error states.

Do not display fabricated routines or placeholder routine cards as if they were saved user data.

### Routine folders and organization

Use the expandable folder presentation established in the first mockup.

Example folders include:

- Push Pull Legs.
- Upper Lower.
- Full Body.
- Cardio.
- Custom user-defined folders.

Each folder header should display:

- Folder icon.
- Folder name.
- Actual routine count.
- Expand or collapse affordance.

All routines belonging to a folder must be visually associated with that folder.

Correct the minor grouping inconsistency in the mockup where the first routine appears inside the folder container while subsequent routines appear as independent cards.

Individual routine cards may retain their own borders, provided folder membership remains visually clear.

Users should be able to:

- Create folders.
- Rename folders.
- Expand and collapse folders.
- Move routines between folders.
- Remove folders.
- Maintain routines without assigning them to a folder.

Folder removal should not delete the routines it contains. Move affected routines to the ungrouped collection after appropriate confirmation.

Use a simple single-level folder hierarchy initially.

Nested folders are not required.

Folders are organizational containers, not automated training programs.

A Push Pull Legs folder does not imply any particular workout order, recurrence pattern or scheduled training frequency.

Folder counts must derive from actual contained routines.

Define filtered-count presentation consistently when search or filters are active.

### Routine preview cards

Preserve the visual structure of the approved routine preview cards.

Strength routine cards contain:

- Routine name.
- Pin indicator when applicable.
- Exercise count.
- Estimated duration.
- Planned set count.
- Up to four reusable exercise illustrations.
- Detail navigation affordance.
- Contextual overflow menu.

The exercise illustrations represent the first four exercise entries in the routine's actual saved order.

If a routine contains fewer than four exercises, display only the applicable illustrations.

Do not invent exercises to fill unused preview space.

Cardio routine cards display relevant activity illustrations and planned metrics such as:

- Activity type.
- Target duration.
- Target distance.
- Target incline where applicable.

Do not display meaningless strength-training set counts for cardio-only routines.

Planned targets must remain distinguishable from actual recorded measurements.

Tapping the main routine card opens Routine Details.

The overflow menu is an independent interaction and must not unintentionally trigger card navigation.

### Routine management actions

Provide discoverable access to:

- Create routine.
- Open routine.
- Edit routine.
- Duplicate routine.
- Pin or unpin routine.
- Move routine to another folder.
- Schedule routine.
- Start routine immediately.
- Archive routine.

Use contextual menus for secondary management actions rather than permanently displaying every operation on each card.

Duplicating a routine creates an independent editable template with its own identifier and copied exercise configuration.

Duplication must not duplicate workout history, completed performance, scheduled occurrences or recurrence definitions.

An archived routine should no longer appear in ordinary routine selection or Train landing shortcuts.

Preserve historical workout references.

Define how existing future schedules are handled when a routine is archived. Do not silently delete planned workouts or leave unusable recurring schedules without notifying the user.

Prefer archiving over destructive deletion when historical or scheduled references exist.

### Routine pinning and Train landing page integration

The Train landing page continues displaying a maximum of four routine shortcuts.

My Routines is the complete library.

The proposed initial shortcut-selection policy is:

1. Pinned routines receive priority.
2. Remaining available positions are filled by recently used routines.
3. Recently created routines may fill remaining positions when no workout history exists.

Allow up to four pinned routines initially.

If all four positions are occupied, provide a clear way to unpin or replace an existing pinned routine.

Pinned state is user-specific and persistent.

Pinning does not schedule a workout or change the routine's folder.

Do not create a separate complex dashboard-customization interface for this functionality.

The exact ordering of multiple pinned routines may be finalized during implementation planning.

Routine changes must be reflected in the Train landing preview without maintaining a separate copy of routine metadata.

### Routine Details — approved layout

Preserve the second mockup as the primary visual reference.

The screen contains:

1. Back navigation to Routines or the originating context.
2. Pin control and overflow menu.
3. Prominent routine name.
4. Folder and muscle-focus metadata.
5. Three-part summary widget.
6. Optional routine-notes card.
7. Ordered exercise preview list.
8. Fixed contextual action bar.

The summary widget displays:

- Total exercise count.
- Total planned working-set count where applicable.
- Estimated workout duration.

Use the established dumbbell, list and clock iconography.

Preserve the compact three-column summary presentation and thin vertical separators.

Estimated duration must be clearly labeled as an estimate.

For cardio-only routines, adapt the summary to applicable activity targets rather than forcing strength-specific metrics.

The routine-notes card contains user-authored routine information.

Hide the card when no routine notes exist, unless an appropriate editing affordance is required.

Do not insert fabricated coaching advice or built-in exercise instructions.

### Ordered exercise preview

Display exercises in their saved routine order.

Each exercise row should include:

- Exercise position number.
- Reusable monochromatic exercise illustration.
- Exercise name.
- Muscle-group and equipment metadata.
- Planned set count.
- Target repetitions or repetition range.
- Planned rest duration.
- Optional target weight where configured.
- Optional exercise-specific routine notes.
- Relevant previous-performance reference where available.

Use the rounded list container and subtle row separators established in the mockup.

Maintain a compact, readable layout.

Do not introduce completed-set checkboxes, active workout timers or editable logging controls into Routine Details.

Routine Details is a preview, not the active workout logger.

The exercise row may open Exercise Details when appropriate, with navigation preserving the originating routine context.

For exercises with individually configured set targets, provide an accurate compact summary and a discoverable way to inspect the detailed targets.

Do not misrepresent varied per-set targets as one identical target applied to every set.

### Previous-performance references

Retain the compact previous-performance label shown beneath Barbell Bench Press.

Example:

Last: 185 lb × 8

The value must derive from the most recent completed workout containing the exercise and follow the shared exercise-performance eligibility rules.

Use the best eligible working set from that session for conventional strength exercises, consistent with Batch 2.

Apply the reference consistently to other exercises when applicable performance exists.

Adapt the displayed information to the exercise tracking type.

Examples:

- Weight and repetitions: 185 lb × 8.
- Repetitions only: 15 reps.
- Duration: 60 sec.
- Distance and duration: 3.2 mi · 28 min.

Do not display weight-based performance for exercises that do not use weight tracking.

Do not substitute historical performance for planned targets.

Do not automatically record previous performance as current completed performance.

Omit the reference or provide an appropriate neutral empty state when no eligible history exists.

Detailed exercise analytics remain available through Exercise Details and Progress.

### Routine Details actions

Preserve the fixed bottom action bar shown in the approved mockup.

Include:

- Secondary outlined Schedule button.
- Primary filled Start Workout button with play icon.

The primary action remains visually more prominent.

Do not stack the standard five-tab bottom navigation underneath this contextual action bar.

Ensure the complete exercise list can scroll above the fixed actions.

Editing, duplication, folder organization and archiving remain accessible through the overflow menu.

Do not add unnecessary permanent buttons that disrupt the approved layout.

### Start Workout behavior

Starting a routine immediately creates an actual workout session and opens the active workout logger.

Starting does not merely create a scheduled occurrence for the current time.

An unscheduled workout may be started directly from a saved routine.

If the user starts an existing scheduled occurrence, associate the actual session with that occurrence.

Preserve the original scheduled date and time separately from the actual session start timestamp.

Starting early or late does not automatically rewrite the original schedule.

If starting directly from Routine Details while a matching scheduled occurrence exists, provide a predictable association mechanism.

Where multiple matching occurrences exist or the association is ambiguous, allow the user to choose the intended occurrence or start an independent session.

Do not silently complete or consume an unrelated scheduled workout.

Prevent duplicate sessions caused by repeated taps, retries or concurrent requests.

If an unfinished session already exists, offer to resume it or explicitly resolve it before starting another.

Do not discard an unfinished workout automatically.

Starting a session snapshots the relevant routine exercise configuration and planned targets.

Do not automatically mark any planned sets as completed.

Do not start an Apple Watch workout or claim Apple Health synchronization.

Today and Train must reflect the active session through their shared adaptive workout-card state model.

### Routine Builder — approved layout

Preserve the third mockup's visual direction.

Use one shared builder for creating and editing routines.

The screen contains:

1. Cancel or back navigation.
2. Centered New Routine or Edit Routine title.
3. Routine name field.
4. Optional folder selector.
5. Optional routine-notes field.
6. Live routine-summary strip.
7. Ordered expandable exercise cards.
8. Add Exercise action.
9. Fixed Save Routine button.

Remove the redundant Save action from the top-right header.

Retain one prominent bottom Save Routine action.

Hide the standard five-tab navigation while the user is in the focused editor.

The folder and notes fields may appear side by side on sufficiently wide viewports.

Stack them vertically where necessary for readability and comfortable input.

Do not shrink controls or text to force the reference layout onto smaller phones.

### Routine metadata

Support:

- Required routine name.
- Optional folder.
- Optional routine notes.
- Estimated duration with an optional user override, subject to final calculation design.

Routine focus should preferably derive from the included exercises rather than requiring the user to maintain duplicate muscle classifications.

A routine may contain strength exercises, cardio activities or a combination where the tracking model supports it.

Do not require users to manually classify every routine as a predefined workout program.

Validate routine names and normalize ordinary whitespace.

Warn about confusing duplicate names where appropriate without preventing legitimate variations.

### Expandable exercise cards

Each routine exercise card should contain:

- Drag handle.
- Exercise illustration.
- Exercise name.
- Relevant classification metadata.
- Expand or collapse control.
- Contextual overflow menu.

Collapsed cards display a compact summary of applicable planned targets.

Expanded cards reveal editable exercise configuration.

Preserve the mockup's compact presentation with one expanded exercise and several collapsed exercises.

Allow users to inspect and edit other exercises without navigating away from the routine builder.

Exercise expansion must not discard unsaved values.

The exact accordion behavior, including whether multiple cards may remain expanded simultaneously, can be finalized through usability testing.

Do not permanently expose every exercise configuration field for every exercise.

### Basic exercise configuration

For conventional weight-and-repetition exercises, support:

- Planned working-set count.
- Fixed repetition target or repetition range.
- Optional target weight.
- Rest duration.
- Optional exercise-specific routine notes.

The default configuration applies shared targets to the exercise's planned working sets.

Example:

- Sets: 3.
- Repetitions: 6–8.
- Target weight: not specified.
- Rest: 3 minutes.

Use clear labels and visible units.

Do not require target weight for every exercise.

An unspecified target weight must remain distinguishable from a target of zero.

Support the user's preferred display units while storing canonical values.

Use appropriate numeric keyboards on mobile devices.

Validate numeric values, repetition ranges, units and required fields.

Prevent invalid negative values, non-finite numbers and reversed repetition ranges.

Rest duration may be zero when the user intentionally does not require a rest period.

Do not impose unnecessary bodybuilding-specific restrictions on otherwise legitimate routine configurations.

### Advanced Sets

Retain the Advanced Sets affordance shown in the mockup.

Advanced Sets provides optional individual-set configuration rather than applying one identical target to every set.

Proposed initial functionality includes:

- Warm-up sets.
- Working sets.
- Individual repetition targets.
- Individual repetition ranges.
- Individual optional target weights.
- Individual rest-duration overrides.
- Individual set notes where useful.

This supports common workout structures such as warm-ups, top sets, pyramid sets and back-off sets without requiring automated programming.

Example:

| Set | Type | Weight target | Rep target | Rest |
|---|---|---:|---:|---|
| W1 | Warm-up | 95 lb | 10 | 60 sec |
| W2 | Warm-up | 135 lb | 5 | 90 sec |
| 1 | Working | 185 lb | 8 | 3 min |
| 2 | Working | 195 lb | 6 | 3 min |
| 3 | Working | 185 lb | 8 | 2 min |

The initial product direction is to support basic individual-set customization within V1.0.

The exact Advanced Sets interface and complete set-type model will be finalized during Batch 4.

Do not prematurely implement advanced set controls before establishing compatibility with the active workout logger.

Routine-level defaults and individual-set overrides must have a predictable relationship.

If the user changes the basic configuration after creating individual-set overrides, do not silently erase those overrides.

Provide an explicit reset or update mechanism where necessary.

Warm-up sets must be distinguishable from planned working sets.

If the summary displays working sets only, make that meaning clear when warm-ups are present.

Estimated duration should account for planned warm-up activity when applicable.

Supersets, drop-set automation, RPE-based programming, automatic progressive overload and advanced training-program generation remain deferred unless separately approved.

### Exercise tracking-type adaptability

The routine builder must use the exercise's canonical tracking type to determine the available target fields.

| Tracking type | Applicable planned targets |
|---|---|
| Weight and repetitions | Sets, repetitions, optional weight, rest |
| Repetitions only | Sets, repetitions, rest |
| Duration | Duration, applicable sets, rest |
| Distance and duration | Distance, duration and supported activity targets |

For incline cardio, support appropriate planned duration and target incline where applicable.

Do not require strength-training fields for cardio activities.

Do not display weight controls for exercises that do not track weight.

Do not assume that a treadmill incline target represents actual measured incline.

The complete assisted-weight and weighted-bodyweight tracking models remain open for Batch 4.

### Exercise ordering and management

Users must be able to reorder exercises within a routine.

Preserve the visible drag handles from the approved mockup.

Support touch-based drag-and-drop without interfering with normal vertical scrolling.

Provide accessible alternatives such as Move Up and Move Down actions.

Reordering changes the saved routine exercise order and associated preview order.

Reordering must not change exercise identity, individual set targets or exercise notes.

Use stable routine-exercise identifiers rather than array positions as component identity.

Exercise contextual actions may include:

- Replace exercise.
- Duplicate exercise entry.
- Remove exercise.
- Move exercise up.
- Move exercise down.
- Edit exercise-specific notes.

Replacing an exercise must validate compatibility between the old and new tracking types.

Do not silently carry incompatible weight, repetition or duration targets into a replacement exercise.

If targets cannot be safely preserved, explain the change and allow the user to configure appropriate replacements.

Removing an exercise from a routine does not remove it from the canonical exercise catalog or historical workouts.

### Add Exercise and shared exercise picker

The Add Exercise action opens the existing Exercise Library in a selection context.

Reuse:

- Exercise search.
- Muscle-group filters.
- Advanced filters.
- Favorites.
- Recent exercises.
- Custom exercises.
- Shared exercise illustrations.

Support selecting one or multiple exercises before confirming the selection.

Do not require opening the full Exercise Details screen for every selection.

Provide a clear indication of selected exercises.

After confirmation, return to the routine builder with the selected exercise entries added in a predictable order.

Preserve all existing unsaved routine changes while the picker is open.

Cancelling the picker must leave the routine unchanged.

Custom exercises created through the picker must become available through the shared canonical exercise catalog.

Creating a custom exercise and adding it to a routine are distinct operations. Cancelling the routine editor should not silently delete an already saved custom exercise.

Prevent accidental duplicate selections while allowing intentional repeated exercise entries where appropriate.

The exact picker layout can be refined during Batch 4 because the active workout logger will reuse the same selection functionality.

### Live routine summary

Retain the compact summary strip shown in the builder.

Display:

- Current exercise count.
- Current planned working-set count where applicable.
- Current estimated duration.

Update the summary when exercises, set targets, rest periods or timed activity targets change.

Do not require a save operation or server request for every summary recalculation.

Use shared TypeScript calculation functions.

Do not present draft targets as completed workout statistics.

### Estimated workout duration

Routine duration is an estimate rather than a guaranteed workout length.

Potential calculation inputs include:

- Planned working sets.
- Planned warm-up sets.
- Expected repetition execution time.
- Planned rest periods.
- Timed exercise duration.
- Cardio activity duration.
- Exercise transition allowances.

Avoid arbitrary duration values unrelated to routine configuration.

Support an optional user-defined duration estimate where appropriate.

Clearly distinguish a calculated estimate from an explicit user override.

The exact initial estimation formula remains an implementation decision.

Use deterministic calculations with documented assumptions and unit tests.

Do not count unnecessary final-set rest periods unless they are explicitly part of the estimation policy.

Historical session durations may support more personalized estimates in a future enhancement.

Do not require sufficient workout history before a newly created routine can display a useful estimate.

### Routine persistence and unsaved changes

The routine builder maintains a local editing draft until the user saves.

Editing fields, expanding cards, reordering exercises or adding exercises should not require individual remote writes.

Save Routine persists the complete validated routine configuration.

Use a transactional persistence strategy so routine metadata, exercise ordering and set targets cannot become partially saved.

Prevent duplicate routine creation caused by repeated save requests.

Display saving progress and meaningful failure feedback.

Do not report success until persistence is confirmed.

If saving fails, preserve the user's draft so the operation can be retried.

Protect unsaved changes when the user cancels, navigates back or attempts to leave the editor.

Do not silently discard a populated routine draft.

Do not require a confirmation dialog when no meaningful changes exist.

The initial product direction is to require at least one valid exercise before a routine can be used for scheduling or starting.

Whether empty routine drafts can be saved separately remains an implementation decision.

Use revision or equivalent concurrency protection where necessary to avoid silently overwriting changes made from another browser or device.

### Routine editing and historical integrity

A saved routine is a reusable template, not a historical workout record.

Editing a routine must not alter:

- Previously completed workout exercise lists.
- Historical set performance.
- Actual session timestamps.
- Historical training volume.
- Previously earned personal records.
- Existing Apple Health activity associations.

The proposed initial policy is that future unstarted scheduled workouts reference the current saved routine.

When the user starts a workout, snapshot the relevant routine configuration and planned targets into the actual session.

After session creation, subsequent routine changes must not modify that session's configuration.

This applies to active, paused and completed sessions.

A routine edited after scheduling but before starting should use its latest valid configuration under this policy.

Do not silently modify occurrence-specific overrides.

The final handling of explicit scheduled-routine snapshots or advanced routine versioning may be refined later if a concrete use case requires it.

Do not introduce a full routine-versioning subsystem prematurely.

### Schedule Workout — approved layout

Preserve the fourth mockup as the primary scheduling reference.

Use the established rounded bottom-sheet presentation with a dimmed background.

The underlying screen should be the actual originating Routine Details screen, not the inconsistent alternative header generated in the mockup.

The sheet contains:

1. Drag handle.
2. Schedule Workout heading.
3. Close control.
4. Selected routine summary.
5. Date selection.
6. Compact weekly calendar strip.
7. Time selection.
8. Anytime option.
9. Repeat control.
10. Optional occurrence-specific note.
11. Scheduling confirmation summary.
12. Full-width Schedule Workout button.

Reuse the existing accessible bottom-sheet component family.

The sheet must support scrolling on smaller viewports.

Ensure the keyboard, safe-area insets and fixed actions do not obscure date controls, notes or confirmation actions.

Closing without confirmation must not create or modify a scheduled workout.

### Selected routine summary

Display the selected routine's actual name and applicable planned metadata.

Example:

Upper Body — Push Day

6 exercises · 18 sets · Est. 55 min

Use the existing routine and exercise iconography.

The summary must reflect the routine's current valid configuration.

Do not display fabricated exercise counts or estimates.

Cardio routines should display applicable duration, distance or incline targets.

### Date selection

Retain:

- Today.
- Tomorrow.
- Pick a date.
- Compact weekly date strip.

Today and Tomorrow must derive from the user's current local date.

Do not derive these options from the server's UTC calendar date.

The weekly strip must display actual weekday and date relationships.

Provide sufficient month and year context when the displayed week crosses calendar boundaries.

Support selecting dates beyond the currently visible week through the date picker.

Keep the selected date synchronized across quick-selection buttons, the weekly strip, the full date picker and the confirmation summary.

Do not use a hard-coded example date.

Use the shared date-selection components for future Calendar integration where appropriate.

### Time selection

Provide a clear and accessible hour/minute selection interface.

Respect the user's preferred 12-hour or 24-hour display convention.

The mockup's increment and decrement controls may be retained if useful, but they must not be the only way to select a time.

Allow direct selection of an intended time.

Do not introduce a separate Move Earlier action.

Existing scheduled workouts use the established Adjust Time behavior.

### Anytime scheduling

Retain the Anytime option as part of the scheduling design.

Anytime represents a workout planned for a particular local calendar day without a specific scheduled hour.

Examples:

- Friday at 6:00 PM.
- Saturday, Anytime.

An Anytime workout must still appear on its assigned day in Today, Train and Calendar.

Do not store Anytime as midnight, noon or another fabricated default timestamp.

Represent the scheduled local date separately from the optional scheduled time.

The interface must distinguish between a timed workout and an Anytime workout.

When Anytime is selected, disable or hide the specific time controls as appropriate.

Switching between Anytime and a timed workout must update the confirmation summary.

An Anytime workout should not be treated as missed merely because an arbitrary hour has passed.

Apply the shared missed-workout policy after the scheduled local day has ended without confirmed completion.

The exact ordering of Anytime and timed workouts within daily schedule lists should be predictable and consistent across Today, Train and Calendar.

### Repeat scheduling

Retain the Repeat control shown in the mockup.

The initial product direction includes basic recurring workout scheduling within V1.0.

Proposed recurrence options:

- Does not repeat.
- Daily.
- Weekly.
- Selected weekdays.

Does not repeat remains the default.

Keep the recurrence configuration simple and accessible through a secondary selection interface.

Avoid permanently displaying a complex recurrence editor in the primary scheduling sheet.

Recurring schedules should support an appropriate start date and optional end condition.

Advanced recurrence patterns such as every third week, monthly ordinal weekdays and complex training cycles are not initial requirements.

Recurring workouts remain planned occurrences, not actual completed sessions.

A recurring schedule must not automatically start a workout or mark an occurrence as completed.

### Recurrence and occurrence management

Distinguish the recurrence-series definition from individual scheduled occurrences.

Users must be able to modify or cancel a single occurrence without unintentionally changing the entire series.

When editing an occurrence belonging to a recurring schedule, provide explicit scope selection where appropriate.

Potential scopes include:

- This workout only.
- This and future workouts.
- Entire remaining series.

Preserve completed and historical occurrences.

Changing a recurring series must not rewrite actual workout history.

Represent individual exceptions such as rescheduled, skipped or cancelled occurrences.

Prevent duplicate occurrence creation when the same recurrence period is evaluated multiple times.

Use a stable series identifier and deterministic occurrence identity.

Do not generate an unlimited number of future database rows.

Evaluate bounded recurrence expansion or rolling occurrence materialization during implementation planning.

Whichever approach is selected must support reliable queries from Today, Train and Calendar.

Basic recurrence should not require an always-running PC, external calendar service, paid scheduling service or dedicated background worker.

### Timezone and calendar correctness

Use the user's relevant local timezone for scheduling and presentation.

Store sufficient information to preserve the intended local date, optional wall-clock time and applicable IANA timezone.

Timed occurrences should resolve to appropriate canonical timestamps.

Anytime occurrences should retain their date-only semantics.

Recurring workouts intended for 6:00 PM should normally remain at 6:00 PM in their recurrence timezone across daylight saving transitions.

Do not implement weekly recurrence by blindly adding fixed UTC intervals.

Handle ambiguous and nonexistent local times predictably.

Do not silently move existing workouts when the user's device timezone changes.

The final travel and timezone-change policy should be documented before implementation.

Test:

- Midnight boundaries.
- Month boundaries.
- Year boundaries.
- Leap years.
- Daylight saving transitions.
- Device timezone changes.
- Recurring schedules across timezone-offset changes.

### Multiple scheduled workouts

Support multiple planned workouts on the same day.

For example:

- Morning outdoor run.
- Evening Push Day.
- Anytime incline cardio.

The presence of another scheduled workout must not automatically prevent scheduling.

Where useful, display a subtle indication of existing planned workouts or overlapping estimated time ranges.

Do not introduce mandatory conflict-resolution dialogs for ordinary same-day scheduling.

An actual completed cardio session must not automatically complete a separate scheduled strength routine.

Use the shared Today and Train workout-card priority rules to surface active, upcoming and completed activity.

Additional planned workouts remain accessible through the daily schedule and Calendar.

### Occurrence-specific notes

Retain the optional Note for this workout field.

Occurrence-specific notes are distinct from persistent routine notes.

Example routine note:

Focus on controlled repetitions.

Example occurrence note:

Train after work.

Changing an occurrence-specific note must not modify the saved routine's notes.

For recurring schedules, define whether a note belongs to the recurrence-series default or an individual occurrence override.

Do not silently propagate a one-time note to every future workout.

### Scheduling confirmation

Display a concise summary of the selected routine, date, time or Anytime status, and recurrence where applicable.

The summary must update as the user changes the scheduling form.

Before saving, use prospective language such as:

Friday, January 1 at 6:00 PM · Upper Body — Push Day

Do not imply that a workout has already been successfully scheduled before persistence is confirmed.

The Schedule Workout button creates the planned occurrence or recurrence definition.

Prevent duplicate submissions caused by repeated taps or retries.

Display pending and error states appropriately.

Preserve scheduling selections if persistence fails.

After successful scheduling, refresh the relevant Today, Train and Calendar information.

Do not create actual workout performance, start elapsed timing or mark exercises as completed.

### Adjust Time and rescheduling

Reuse the Schedule Workout component for existing planned occurrences.

The rescheduling variant may display:

- Adjust Time heading.
- Existing selected routine.
- Existing scheduled date.
- Existing scheduled time or Anytime state.
- Existing applicable occurrence notes.
- Save Changes action.

Rescheduling updates the planned occurrence only.

Do not change the actual timestamps of already recorded sessions.

Do not create a second occurrence when the intended operation is to update an existing one.

For recurring schedules, require appropriate occurrence or series scope selection.

Cancelling the sheet leaves the existing schedule unchanged.

### Routine and workout lifecycle

The intended shared lifecycle is:

Exercise catalog → Routine template → Optional scheduled occurrence → Actual workout session → Completed workout history → Exercise performance and Progress.

A user may start a routine without scheduling it.

A user may also create an empty workout session through the appropriate Train or Today action and add exercises during the workout.

Starting a session must preserve the relevant planned configuration independently of subsequent routine edits.

Actual completed sets are the source of performance calculations.

Planned sets and target weights must not contribute to actual training volume or personal records.

Scheduled, active, paused, completed, skipped and needs-confirmation states must follow the shared workout lifecycle established in the general design document.

Do not store contradictory independent UI flags when the correct state can be derived from authoritative schedule and session information.

### Preliminary data architecture

The following entities represent conceptual responsibilities, not finalized table definitions:

- User-owned routine folders.
- User-owned saved routines.
- Ordered routine exercise entries.
- Planned exercise targets.
- Optional individual planned set targets.
- Recurring workout definitions.
- Individual scheduled workout occurrences and recurrence exceptions.
- Actual workout sessions.
- Session-specific exercise snapshots.
- Actual workout set logs.

Use stable identifiers and explicit relationships.

Routine exercise entries reference the canonical exercise catalog.

Do not use exercise names as relational identifiers.

Maintain separate identities for routine exercise entries and canonical exercise definitions.

The same canonical exercise may appear in multiple routines or multiple intentional entries within one routine.

Use stable ordering information.

Define database constraints for valid relationships, target values and ownership.

Use transactional operations for saving or duplicating routines with dependent exercise and set records.

Preserve historical references when exercises or routines are renamed or archived.

Avoid unnecessary duplicate storage of derived routine counts, duration estimates and performance statistics.

Introduce persistent cached aggregates only where a demonstrated performance requirement justifies them.

The final schema must be reviewed together with the active workout and workout-history requirements from subsequent batches.

### Preliminary technical approach

Retain the existing MyGymFlow architecture:

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Supabase Auth.
- Supabase PostgreSQL.
- Row Level Security.
- Zod.
- Vitest.
- Playwright.
- Vercel hosting.

Use reusable components for:

- Secondary-screen headers.
- Search fields.
- Filter buttons and bottom sheets.
- Folder headers.
- Routine cards.
- Exercise illustration previews.
- Summary metrics.
- Expandable exercise cards.
- Numeric target inputs.
- Contextual overflow menus.
- Exercise selection.
- Date selection.
- Time selection.
- Fixed contextual action bars.
- Confirmation dialogs.
- Loading, empty and error states.

Use local React editing state for routine drafts.

Use shared TypeScript utilities for routine summaries, duration estimates, unit conversion and recurrence calculations.

Use server-side validation for persistent mutations.

Use PostgreSQL transactions or equivalent atomic persistence for related routine records.

Evaluate dnd-kit or another suitable accessible drag-and-drop implementation for exercise reordering.

Do not install a drag-and-drop dependency before confirming mobile touch behavior, accessibility, licensing, compatibility and actual need.

Use CSS and selective Motion transitions for expansion, collapse, sheet transitions and reordering feedback.

Respect reduced-motion preferences.

Evaluate an appropriate timezone-aware date utility before implementing recurrence.

Do not introduce multiple overlapping date libraries unnecessarily.

Use existing shared UI primitives wherever they can reproduce the approved design.

No additional backend framework, external search service, calendar service, dedicated worker or paid infrastructure is assumed.

### Security and ownership

All personal routines, folders, schedules, recurrence definitions and workout records must be owner-scoped.

Preserve existing Supabase authentication and RLS conventions.

Use explicit ownership relationships and appropriate composite owner foreign keys for dependent records.

Prevent cross-user associations between routines, folders, private custom exercises, schedules and workout sessions.

Derive the authenticated owner from verified server-side identity.

Do not trust submitted owner identifiers.

Validate access to shared built-in exercise definitions and private custom exercises appropriately.

Test authorized owner access, anonymous denial and second-user isolation.

Do not expose service-role credentials or privileged database credentials to the browser.

Use synthetic development fixtures.

Do not include personal routines, workout history, health information or private screenshots in the public repository.

### Backup and recovery requirements

Every new persistent routine-management and scheduling table must be integrated into the existing migration, backup and disaster-recovery processes.

Update:

- Explicit backup table inventory.
- Restricted backup-role grants.
- Migration compatibility validation.
- Backup metadata validation.
- Ownership and relationship checks.
- Restore ordering and dependency handling.
- Synthetic backup and restore tests.
- Relevant recovery documentation.

The current backup implementation must not be assumed to automatically support newly introduced application tables.

Preserve the fail-closed behavior for unexpected schema or migration changes.

Restore tests must demonstrate that routines, ordered exercise entries, planned targets, schedules and relevant ownership relationships remain intact.

Do not perform unauthorized production backup exports, migrations or recovery operations during design or development.

### Performance and responsive behavior

Keep routine browsing and editing responsive.

Avoid fetching individual exercise metadata separately for every visible routine card.

Retrieve required related data efficiently.

Avoid unnecessary server requests when expanding cards, changing draft targets or reordering exercises.

Use appropriate loading boundaries and immediate local editing feedback.

Optimistic updates may be used for simple operations such as pinning, provided failures can be rolled back correctly.

Do not falsely report successful persistence.

Preserve relevant search, filter, folder expansion and scroll state when navigating between routine screens.

Ensure long routine names, exercise names and notes wrap naturally.

Support smaller mobile viewports without horizontal overflow.

Allow all scrollable content to remain reachable above fixed navigation and contextual action bars.

Maintain consistent layouts across Obsidian & Rose and Cream & Matcha.

Adapt desktop layouts without changing the underlying information architecture.

### Accessibility and interaction requirements

Maintain accessible touch targets of at least approximately 44 CSS pixels where practical.

Provide accessible labels for:

- Add routine.
- Pin and unpin.
- Filter controls.
- Expand and collapse.
- Overflow menus.
- Drag handles.
- Date controls.
- Time controls.
- Anytime selection.
- Save and schedule actions.

Do not rely exclusively on color to communicate selection, pinning, expansion or validation status.

Support keyboard navigation and visible focus states.

Provide non-drag alternatives for reordering.

Use appropriate focus management and restoration for bottom sheets, menus and dialogs.

Ensure screen readers can identify exercise order, planned targets and expanded state.

Decorative exercise illustrations should not create redundant screen-reader announcements when the exercise name is already available.

Test mobile keyboard interactions, safe-area handling and scrolling on physical iPhone.

### Required empty, loading and error states

Provide appropriate states for:

- No saved routines.
- No routine folders.
- Empty folder.
- No matching search results.
- No pinned routines.
- Archived routine.
- Missing or archived exercise reference.
- Routine loading failure.
- Invalid routine configuration.
- Unsaved routine changes.
- Routine save failure.
- Concurrent routine modification.
- Scheduling failure.
- Invalid date or time.
- Existing unfinished workout.
- Ambiguous scheduled-occurrence association.

Do not fabricate successful actions or populated data.

Empty states should provide useful next steps without unnecessary decoration.

### Visual and functional acceptance criteria

Implementation must:

- Closely reproduce all four approved mockups.
- Preserve the established MyGymFlow design identity.
- Support both shared themes.
- Reuse the approved exercise illustration library.
- Maintain consistent routine pinning iconography.
- Provide a complete searchable routine library.
- Support optional collapsible folders.
- Preserve correct folder membership and counts.
- Support routine creation, editing, duplication and archiving.
- Support routine pinning and Train landing-page integration.
- Display accurate exercise counts and planned-set totals.
- Display clearly labeled duration estimates.
- Preserve saved exercise ordering.
- Support expandable exercise configuration.
- Support optional target weights and repetition ranges.
- Provide accessible exercise reordering.
- Reuse the canonical Exercise Library for exercise selection.
- Preserve unsaved routine drafts during related navigation.
- Persist routine configuration atomically.
- Provide appropriate scheduling and rescheduling functionality.
- Support Today, Tomorrow and arbitrary date selection.
- Support timed and Anytime workouts.
- Support basic recurring scheduling according to the finalized implementation scope.
- Preserve historical and completed workout records.
- Distinguish planned targets from actual completed performance.
- Prevent duplicate sessions and duplicate scheduling submissions.
- Protect private user data through existing ownership and RLS conventions.
- Integrate new persistent tables into backup and recovery processes.
- Avoid unnecessary dependencies and infrastructure.

### Testing requirements

Use unit tests for:

- Routine exercise counts.
- Planned working-set counts.
- Duration estimation.
- Unit conversion.
- Repetition-range validation.
- Tracking-type-specific target validation.
- Exercise ordering.
- Routine duplication behavior.
- Pinning and shortcut selection.
- Date and time calculations.
- Anytime scheduling.
- Recurrence expansion.
- Recurrence exceptions.
- Historical snapshot behavior.

Use database and integration tests for:

- Routine ownership.
- Folder ownership.
- Private custom exercise relationships.
- Atomic routine persistence.
- Invalid dependent records.
- Duplicate submissions.
- Cross-user access denial.
- Anonymous access denial.
- Historical integrity after routine changes.
- Backup and restore compatibility.

Use Playwright for representative end-to-end flows:

- Create a routine.
- Add exercises through the shared picker.
- Configure planned targets.
- Reorder exercises.
- Save and reopen a routine.
- Edit and duplicate a routine.
- Organize routines into folders.
- Pin and unpin routines.
- Verify Train landing-page shortcuts.
- Schedule a timed workout.
- Schedule an Anytime workout.
- Reschedule an occurrence.
- Configure basic recurrence when implemented.
- Start a workout from a routine.
- Prevent unintended duplicate workout sessions.
- Preserve unsaved changes appropriately.
- Handle loading, empty and failure states.

Perform visual comparison against the owner-retained reference images.

Test narrow mobile viewports, both themes, keyboard interaction, safe-area behavior and physical iPhone usability.

### Reference data consistency

Use internally consistent synthetic examples during implementation and testing.

The approved Push Day reference contains six exercises and eighteen planned working sets:

| Exercise | Sets | Target repetitions | Rest |
|---|---:|---|---|
| Barbell Bench Press | 3 | 6–8 | 3 min |
| Incline Dumbbell Press | 3 | 8–12 | 2 min |
| Cable Fly | 3 | 12–15 | 90 sec |
| Overhead Press | 3 | 8–10 | 2 min |
| Cable Lateral Raise | 3 | 12–15 | 60 sec |
| Triceps Pushdown | 3 | 10–12 | 90 sec |

The approximate 55-minute duration is illustrative.

The earlier routine example containing four bench press sets totals nineteen sets and should not be used as the eighteen-set reference fixture.

Use actual calculations rather than reproducing inconsistent mockup numbers.

### Deferred functionality

The following are not required for initial routine management:

- Nested routine folders.
- Community routine sharing.
- Routine marketplaces.
- AI-generated workout programming.
- Automated training blocks and mesocycles.
- Automatic progressive overload.
- Advanced RPE-based programming.
- Complex recurrence patterns.
- Full routine-versioning infrastructure.
- Historical-performance-based personalized duration prediction.
- Built-in exercise instructions.
- Animated exercise demonstrations.
- Detailed anatomical illustrations.
- Custom exercise image uploads.
- External calendar synchronization.
- Real GPS route tracking.

Do not introduce permanent inactive controls for deferred functionality without an appropriate and honest unavailable state.

### Remaining decisions

The following details remain open for subsequent design and implementation review:

- Exact routine filter and sorting options.
- Ordering of multiple pinned routines.
- Exact routine duration estimation formula.
- Whether empty routine drafts may be saved.
- Accordion behavior for expanded exercise cards.
- Exact Advanced Sets interface.
- Complete set-type and tracking-type models.
- Assisted-weight and weighted-bodyweight exercises.
- Warm-up set treatment in performance calculations.
- Dumbbell and unilateral exercise weight conventions.
- Detailed exercise picker interaction.
- Recurrence expansion and persistence strategy.
- Exact recurrence end-condition controls.
- Travel and timezone-change behavior.
- Archive behavior for routines with future scheduled occurrences.
- Final routine, scheduling and workout-session database schema.

These decisions should be finalized where appropriate during Batch 4, Batch 5 and Calendar design.

Batch 3 visual exploration is complete for now.

No additional mockups are required for routine management unless subsequent design discoveries identify a meaningful usability issue.

The next design batch will establish the active workout logger, rest timer, session persistence, individual set logging and advanced workout controls.

## Batch 4 — Active Workout Logging: reviewed design and implementation specification

### 1. Status and scope

All four Gemini mockups are visually approved with the refinements below. No regeneration is required. Append this section to `docs/ui-design/TRAIN.md`; retain the previous Train, Exercise Library and Routine Management sections. This is an evolving design specification, not authorization to implement all features in Phase 4A. Earlier general design requirements remain applicable. Where this section explicitly refines active workout behavior, use this section. Confirm unresolved product choices before implementation.

Reference images, in order: Active Workout Logger; Active Rest Timer; Manage Exercise; Minimized Active Workout. The developer retains the reference images locally. Request them when implementing visual details; do not substitute unrelated generated artwork. Example data is synthetic, never a production seed.

### 2. Visual fidelity and shared components

- Match the approved Obsidian & Rose screenshots as closely as practical: near-black canvas, subtle plum undertones, layered charcoal cards, thin muted borders, dusty rose controls, warm off-white text and muted secondary labels. Avoid neon, excessive glow, heavy shadows and glass effects.
- Cream & Matcha uses the same layout, typography, dimensions, interaction hierarchy and semantic states with cream surfaces and matcha accents. Use shared semantic theme tokens, not duplicate pages. Ensure contrast in both themes.
- Reuse the existing moderately detailed grey exercise silhouettes on transparent backgrounds. No white tiles, photorealism or anatomical illustrations. One reusable asset per exercise where available; a consistent generic fallback for custom exercises. Reuse the same bench press and incline dumbbell press assets in library, routines, logger and history.
- Preserve the visual proportions and spacing of the references, not their baked-in status bars, home indicator, sample text or mathematical errors. Use actual device safe-area insets. Do not draw a fake iOS status bar.
- At approximately 390 CSS pixels, use a compact mobile layout with comfortable outer gutters, rounded cards, readable numeric fields and restrained dividers. Derive final spacing from the reference images and physical-device review. At 320 pixels, wrap metadata and reduce nonessential whitespace without horizontal page overflow. Desktop may use a centered wider logger; retain hierarchy.
- Minimum 44 CSS pixel interactive targets where practical, including visually small checkmarks and overflow controls. Accessible names, focus indicators, keyboard operation, non-color completion cues, reduced motion and readable contrast. Numeric fields should avoid iOS focus zoom and use suitable input modes.
- Keep the focused logger free of the mascot, global branding and primary tabs. Restore the approved mascot and branding when minimized to Train. Reuse bottom-sheet, button, progress-ring, exercise-card, numeric-field and contextual-menu primitives.

### 3. Image 1 — focused active workout logger

#### Layout

Dedicated header: left downward chevron (minimize), centered Active Workout, right overflow. Below it, routine title and In Progress status. Summary card contains three equal columns separated by thin vertical dividers: elapsed time, completed working sets / current planned working sets, and working-set volume. A thin rose progress bar sits beneath. Keep the summary compact; do not add calories, heart rate or charts to this screen.

Expanded exercise card: illustration on left; exercise name, muscle/equipment metadata and planned sets/reps/rest beneath; overflow on right. Thin divider followed by Last session reference and the set table. Columns: Set, Previous, Weight (display unit), Reps, completion. Warm-ups W1/W2; working sets 1/2/3. Editable rounded numeric fields; filled rose checked control for completed rows, outlined control for incomplete rows. Keep the completed state legible without relying on color. Add Set and notes controls beneath. Upcoming exercises appear as collapsed rows with reusable illustration, name, target and completed/total sets; expand on demand. Scroll naturally rather than compressing all six exercises into one viewport.

Fixed bottom action bar: outlined Add Exercise on left, filled Finish Workout on right. Keep content and focused inputs clear of the bar and keyboard. Hide global tabs in focused mode. Minimize returns to the originating app context or Train fallback without ending the session.

#### Reference fixture

Upper Body — Push Day, six exercises, 18 working sets, estimated 55 minutes. Elapsed 12:48; two completed working sets; volume 2,960 lb. Bench press targets 3 × 6–8, rest 180 seconds. Warm-ups 95 × 10 and 135 × 5 completed. Working sets 1 and 2 each 185 × 8 completed; set 3 suggested 185 × 8 but incomplete (previous 185 × 7). Upcoming incline dumbbell press 3 × 8–12, cable fly 3 × 12–15, overhead press 3 × 8–10, cable lateral raise 3 × 12–15, triceps pushdown 3 × 10–12. Use these only in mockups and synthetic tests.

#### Interaction rules

- Start Workout creates an actual session with its own ID and start timestamp, linked to the selected scheduled occurrence and routine when applicable. Snapshot routine exercise order, targets, rest settings and relevant labels. Starting early preserves original scheduled time and records actual start separately. Ad hoc workouts may have no routine or schedule. Resume opens the same session, never creates another.
- Recommend one active session per user initially; enforce server-side as well as in UI. Duplicate taps/retries must return the existing session or a clear conflict. If another session is active, offer Resume rather than silently replace it.
- Set targets, suggested inputs and actual recorded values are distinct. Prefilling from targets or previous performance is a convenience, not a completed record. Checkmark explicitly commits actual values and completion timestamp. Validate before completion. Undo completion removes it from totals and cancels its associated rest timer if still current; retain editable values. Editing completed values requires explicit correction and recalculation, not another completed set.
- Previous column uses most recent completed historical session for that exercise and matching set type/order where available. Do not use the current session or a planned target as historical performance. Missing history displays a dash. Last session summary must use a defined actual set selection (recommend most recent session's heaviest working set, with reps; label appropriately).
- Warm-up and working sets are separate types. Warm-ups remain in history but do not count toward working-set progress or working-set volume. Add Set defaults to working; warm-up available through contextual action. Stable IDs and explicit order are independent of visible numbering.
- Progress = completed working sets / current planned working sets. 2/18 = 11.11%, not the longer line in image 1. Zero denominator shows no progress, not NaN. Adding/removing working sets updates denominator. Volume = sum of completed working-set external load × reps under a documented load convention; fixture 185 × 8 × 2 = 2,960 lb. Do not count incomplete or warm-up sets. Bodyweight-only and duration exercises must not fabricate external load volume. Define dumbbell per-hand convention and assisted exercise treatment before release; label consistently and test conversions.
- Store canonical kg and convert to preferred display units without repeatedly rounding stored values. Reps are nonnegative integer drafts; completed rep-based sets require a valid positive count. Allow zero external load where meaningful. Validate finite values, bounds, target ranges and rest durations on client and server. Support decimal input without destructive reformatting while typing.
- Adapt rows to exercise tracking type: weight/reps, reps only, duration, distance/duration. Do not force strength inputs onto cardio or timed holds. Detailed cardio experience remains Batch 6.
- Add Exercise opens reusable Exercise Library picker and appends selected exercises to this session only. Notes are session-exercise notes, separate from reusable exercise notes and routine notes. Expand/collapse does not change completion or order. Keep completed exercises accessible for correction. Current exercise is explicit UI/session context, not necessarily the first incomplete item.
- Finish Workout opens a review/confirmation, showing incomplete working sets/exercises if any. User can return or explicitly finish partial workout. Never auto-complete unfinished sets. Persist final completed performance, actual end time and duration, stop rest timer and remove mini-bar. Completion is idempotent and atomic with schedule linkage where applicable. Results screen is Batch 5. Discard is a separate destructive action with confirmation; no accidental discard through Back/minimize.

### 4. Image 2 — active rest timer

#### Visual specification

Rounded dark bottom sheet over the dimmed existing logger. Small drag handle, centered Rest Timer heading, contextual exercise and completed set, circular dusty rose countdown ring, large tabular MM:SS numerals, configured duration caption. Up Next card uses the same exercise illustration, next set label, target range and suggested load. Three large controls: −10 sec, circular pause/resume, +10 sec. End Rest Now is a full-width outlined action. Collapse chevron hides the sheet. Keep the underlying logger intact; no mascot, charts or native iOS overlays.

#### Behavior and decisions

- User requested ten-second rather than fifteen-second adjustments, pause, skip and end rest now. Recommended interpretation: End Rest Now terminates an active countdown; Skip Rest is a pre-start bypass when offered. Do not show two identical active actions unless user explicitly wants redundant labels. Confirm this distinction before implementation.
- Completing a working set starts its configured rest timer when enabled and another set remains; use per-set override, otherwise exercise rest default. Recommend warm-up rest only when configured. Zero rest means no timer. Final set of session should not force a countdown. The next-set preview follows actual remaining exercise order, including transitions to another exercise.
- Store timer ID, session ID, triggering set ID, configured duration, deadline, paused remaining duration and status. Use timestamps rather than decrementing a persisted counter each second. Remaining = max(0, deadline − current time). Use a lightweight foreground tick only for display. Recompute on visibility change, focus, refresh and reopen. Pause stores remaining time and clears running deadline; resume creates a new deadline. Workout elapsed time continues during rest pause.
- −10 clamps at zero and expires when appropriate; +10 extends remaining time within a validated bound. Adjustments affect current timer, not routine defaults. Keep ring denominator meaningful after extensions (recommend effective total duration). Natural expiry and End Rest Now clear current countdown and return to logging if sheet is open. Never complete the next set automatically. Minimize leaves timer running. No stacking multiple active rest timers; completing another set supersedes the old timer deterministically.
- Show compact rest indicator in focused logger when sheet is collapsed, and in global mini-bar when workout minimized. Tap to reopen timer. Foreground audio/haptic cues may be optional and capability-tested. No guarantee of sound, notifications or JS execution while iOS suspends Safari. No Live Activities, Dynamic Island, Picture-in-Picture or Apple Watch controls.

### 5. Image 3 — contextual Manage Exercise sheet

Rounded sheet, dimmed logger, drag handle and close control. Heading Manage Exercise; exercise illustration and name, metadata and working/warm-up counts. Prominent but restrained text: Changes apply to this workout only. Configure Set section with explicit set selector, Working/Warm-up segmented control, target reps/range, optional target weight and rest override. Use compact Apply Changes action for editable fields; dismissing dirty edits asks whether to discard. Other menu actions commit independently after validation. Do not silently apply half-entered values.

Action list: Add Working Set, Add Warm-up Set, Edit Rest Duration, Exercise Notes, Replace Exercise, Reorder Exercise. Add individual set removal/reordering through contextual set controls, not permanently visible clutter. Separate destructive Remove Exercise row with muted red treatment. All actions update session snapshot only; no implicit saved routine mutation. Reuse accessible picker and reorder components, with move up/down alternatives to drag. Sheet scrolls independently and respects keyboard and safe area.

Changing targets never overwrites recorded actual values. Set type changes for completed sets require explicit confirmation because totals change. Rest default edits affect future rests; current timer changes only through explicit timer controls. Replacement should preserve completed exercise records by default: keep completed portion and replace remaining work, or require explicit destructive confirmation to delete recorded performance. Removal with completed sets must clearly describe impact and require confirmation. Reordering preserves stable IDs and historical values. Recalculate totals after every relevant mutation. Do not introduce supersets, drop sets, RPE/RIR, AI coaching or automatic progression in initial release.

### 6. Image 4 — minimized active workout

Preserve approved Train landing layout: branding, profile initial, notification affordance, date, peeking cat, four navigation shortcuts, four routine cards and compact weekly training. Replace scheduled hero with In Progress card, actual elapsed time, completed/total working sets, current exercise and accurate progress line. Resume Workout opens same session. Hide Adjust Time for an already-started session. Today workout card should use the same underlying session state. Correct white-background routine thumbnails to approved transparent grey assets.

Persistent mini-bar immediately above five-tab navigation: small dumbbell icon, short routine title, elapsed time, optional Rest MM:SS, upward chevron. Keep one compact row with secondary text, no Finish or discard button. Entire bar opens existing logger; optional rest text action may reopen timer without ambiguous nested controls. Recommended thin top line represents remaining rest fraction only when a timer exists; otherwise hide. Do not show the inaccurate near-full line in reference as workout progress. Long titles truncate accessibly. Add bottom padding to scroll content equal to combined nav/bar/safe-area height. Bar must not obscure final rows or keyboard interactions.

Mount shared bar in authenticated app layout, visible across Today, Train, Nutrition, Calendar and Progress while an active session exists and focused logger is closed. Hide on auth screens and focused logger; contextual full-screen forms may temporarily hide it without ending session. No external Safari overlay. Browser Back, route changes, refresh and temporary suspension must not finish a workout. Preserve navigation origin, expanded exercise and scroll context where practical. Minimize is a presentation state, not a workout lifecycle status.

### 7. Data model and lifecycle (proposed, not final migration)

Separate reusable exercise definitions, routines, routine exercises/set targets, scheduled occurrences, workout sessions, session exercises and session sets. A session owns snapshot values and optional source references. Historical records survive routine edits/archival; use deliberate deletion semantics rather than cascading routine deletion into history. Session lifecycle: active → completed or discarded; minimized/expanded is UI state. Scheduled occurrence lifecycle remains separate. Rest timer state: idle/running/paused/expired/ended. Do not confuse rest pause with workout pause; full-session pause is not required initially.

Proposed session fields: UUID, owner UUID, optional routine and scheduled occurrence references, title snapshot, status, actual started/ended timestamps, revision and timestamps. Session exercise: stable UUID, session and owner IDs, exercise reference, label/tracking-type snapshot, order, targets/default rest and notes. Session set: stable UUID, parent and owner IDs, order, type, target range/load/rest override, actual load/reps/duration/distance as applicable, completion timestamp. Persist rest state locally and optionally server-side for recovery; do not create one DB write per tick. Derived progress and volume should be computed consistently from source records, not independently editable counters.

Use UTC instants, local timezone for display, canonical kg/meters/seconds, owner-scoped foreign keys and RLS. All user-owned tables enforce owner isolation; global exercise catalog read-only to ordinary users, custom exercises owner-scoped. Validate authenticated identity server-side and never trust client owner IDs. Use transactional operations for start/finish and multi-row changes, idempotent mutation IDs and revision/conflict checks. Exact schema, constraints and indexes require review against existing migrations and routine design. No service-role key in browser. No new production migrations without explicit approval.

### 8. Persistence, performance and offline resilience

Introduce narrowly scoped IndexedDB/Dexie workout draft persistence during active logger implementation rather than deferring critical recovery to general PWA offline phase. Confirm dependency and architecture with developer. React state provides immediate interaction; local durable draft/outbox protects unsynced edits; Supabase is durable server record. Persist edits and completion promptly, not only at Finish. Acknowledged server writes clear corresponding outbox entries. Retry transient failures with bounded backoff and idempotency. Keep visible truthful save state when pending or failed; never claim synced without acknowledgement. Do not block every tap on network latency.

Namespace local data by authenticated user and session. On logout/account change, prevent access by another user and handle unsynced data explicitly. Do not silently delete unsynced workout or expose private records in shared caches. IndexedDB can be evicted by OS/browser; local persistence is not an independent guaranteed backup. Phase 4D must support offline refresh and reopening of a previously loaded logger when its local draft and required static resources remain available. Follow the [persistence plan](../MASTER_PLAN.md#active-workout-persistence) and test recovery on a physical iPhone. Handle storage errors and quota failures visibly.

On reload/reopen, reconcile local draft/outbox with server revision, recover active session and rest deadline. Do not blindly overwrite newer server state from another device. Recommend one editing device at a time initially with explicit conflict recovery. Duplicate completion, start, finish and retry must not create duplicate rows. Use stable client-generated IDs where appropriate. No silent last-write-wins for conflicting completed performance.

Use shared authenticated layout and feature-scoped state; isolate timer subscriptions so one-second ticks do not rerender all exercise rows or refetch data. Keep assets local, optimized and cached appropriately; private API responses remain no-store. Lazy-load noncritical management sheets/history. Avoid heavy animation and full-page loading on set completion. Aim for immediate visual response (roughly under 100 ms on target device), measure rather than promise network latency. Test physical iPhone Safari and installed PWA, keyboard, scroll, orientation, suspension and recovery. Do not request unnecessary infrastructure or subscriptions.

### 9. Apple Health boundary and downstream integration

Active logger records manual strength performance independently of Apple Health. Starting/finishing MyGymFlow does not start/stop an Apple Watch workout. No fabricated sync status or calorie/HR estimates. Future Apple Shortcuts ingestion and XML fallback may import independently recorded workouts. User can pair a completed planned/manual session with a matching imported workout to enrich duration, active energy and heart rate when available. Preserve both sources and provenance; do not overwrite manual set records or double-count activity. Keep pairing reversible and deduplicated. GPS tracking is out of scope; future run card may use a generic decorative route icon, not fabricated actual route data. Detailed import feasibility and pairing UI belong to Batch 6 and general Today design notes.

### 10. Security, backup and release requirements

Every new user-owned table requires migration, grants, RLS and owner-isolation tests, generated type updates and backup inventory review. Existing encrypted backup scope is not automatically expanded by new tables. Update backup role read grants, expected schema inventory, restore ordering and synthetic recovery tests as part of schema deliverables. Keep dev/prod separate; no personal workout data in public Git, screenshots, fixtures or logs. Preserve existing backup protections and require separate authorization for hosted writes, exports or production migration. No automatic destructive cleanup. Follow AGENTS.md and existing Git/release workflow.

### 11. Acceptance tests

Unit tests: start/resume state transitions, one active session, duplicate mutations, warm-up exclusion, 2/18 progress, 2,960 lb volume, zero denominator, unit conversion, tracking types, validation, add/remove/reorder, undo/correction, partial finish, timer deadline/adjust/pause/resume/expiry and next-set selection. Fake clocks for deterministic timer tests.

Integration tests: owner A/B and anonymous isolation, cross-owner FK rejection, session snapshot unaffected by routine edit, transaction rollback, idempotent start/finish, revision conflicts, archive/history preservation, backup inventory and restore with synthetic data.

Playwright: start scheduled/ad hoc workout, log warm-up and working sets, verify incomplete prefill excluded, edit/undo, add set/exercise/notes, manage set override, rest controls and collapse, minimize across all tabs, resume same session, refresh and restore, simulate network loss/retry and conflict, finish partial workout after confirmation, no mini-bar afterward. Test keyboard navigation, both themes, 320/390/768/1440 widths, bottom bar overlap, accessible dialogs and reduced motion. Physical iPhone review is required for visual fidelity and suspension behavior. Synthetic browser tests do not establish native background capability.

### 12. Deferred and open decisions

Approved visual direction; no new mockups required. Confirm Skip Rest versus End Rest Now semantics, completed-set edit/removal policy, load conventions, warm-up auto-rest default, single active session and local persistence dependency before coding. Exact routes/schema and save-state presentation are implementation proposals, not finalized contracts. Batch 5 covers workout results/history, Batch 6 cardio and Apple Health pairing. App-wide offline cold launch, native iOS/Watch integrations, GPS, advanced training analytics and advanced set classifications remain deferred. Do not expand Phase 4A into active workout implementation solely because this design is approved.


---

# Train — Batch 5: Workout Completion, History, Details and Historical Editing

## 1. Design review status

**Status: Visually approved with minor consistency and functional corrections.**

Batch 5 consists of four approved mobile-first mockups:

1. Workout Complete.
2. Workout History.
3. Workout Details.
4. Edit Workout.

These mockups establish the post-workout experience and historical workout management interface.

They extend the previously approved Train landing page, Exercise Library, Routine Management and Active Workout Logging designs.

The mockups should be treated as high-fidelity visual references, not literal screenshots of implemented functionality.

Preserve their visual composition, typography, spacing, iconography, hierarchy, card styling and overall appearance as closely as reasonably possible.

Functional corrections documented below take precedence over inconsistent sample data or accidental visual deviations within generated mockups.

All design decisions remain subject to refinement during development and physical-device testing.

## 2. Shared visual direction

Continue using the established MyGymFlow design system.

### Dark theme

- Obsidian-black application background.
- Slightly elevated charcoal card surfaces.
- Restrained dusty rose and muted pink accents.
- Thin, subtle card borders.
- Softly rounded corners.
- High-contrast primary text.
- Muted secondary text.
- Restrained gradients and glows where appropriate.
- Premium, understated fitness application aesthetic.

### Light theme

Although Batch 5 was generated exclusively in dark mode to conserve image generation usage, all screens must support the established light theme.

Use:

- Warm cream background.
- Soft off-white card surfaces.
- Matcha and muted sage green accents.
- Dark readable primary text.
- Subtle warm-grey borders.
- Equivalent visual hierarchy and component structure.

Do not redesign screen layouts between themes.

Use shared semantic theme tokens rather than individually hardcoded colors.

### Navigation consistency

The established five-tab navigation remains:

| Tab | Icon |
|---|---|
| Today | Home |
| Train | Dumbbell |
| Nutrition | Apple |
| Calendar | Calendar |
| Progress | Ascending bar chart |

The alternative cutlery, calendar and line-chart navigation icons accidentally introduced in the Workout Details mockup are not approved replacements.

Reuse the canonical navigation assets throughout the application.

## 3. Screen 1 — Workout Complete

### 3.1 Purpose

Provide a rewarding but concise completion experience immediately after a workout is finished.

This screen should communicate:

- The workout has been completed.
- The user's performance has been recorded.
- Relevant achievements have been identified.
- Detailed historical information remains accessible.
- The user can return to normal application navigation.

The screen should feel celebratory without becoming distracting or excessively gamified.

### 3.2 Header and completion indicator

Preserve the mockup's focused full-screen presentation.

Include:

- Centered Workout Complete header.
- Close button in the upper-right corner.
- Circular completion checkmark.
- Restrained pink glow surrounding the completion indicator.
- Prominent Workout Complete! heading.

The standard five-tab navigation is hidden on this screen.

The completion indicator should represent the actual completion state, not simply the user pressing Finish Workout.

### 3.3 Workout identity

Display:

- Recorded workout name.
- Local completion date.
- Short congratulatory message.

Example:

Upper Body — Push Day

Wednesday, December 30

Another session in the books.

The workout name should come from the completed session snapshot.

Do not depend on the current name of the original routine, since routines may subsequently be renamed or archived.

### 3.4 Celebratory mascot

Create a dedicated celebratory mascot asset matching the approved grey-and-white MyGymFlow cat.

Preserve the visual characteristics shown in the mockup:

- Grey tabby markings.
- White lower face and chest.
- Pink inner ears.
- Pink cheeks.
- Closed smiling eyes.
- Open smiling mouth.
- Raised paw.
- Visible paw pads.
- Curved tail.
- Soft, clean illustrated appearance.

The mascot must retain the identity and proportions of the established peeking cat.

Do not generate an unrelated mascot for this screen.

The asset should have a transparent background and be reusable in other appropriate completion or achievement experiences.

Position the mascot beside the workout identity section and overlapping the upper edge of the summary area, as shown in the approved reference.

The mascot must not obscure important statistics or interactive controls.

### 3.5 Workout summary grid

Use the approved two-column, two-row summary card layout.

| Statistic | Icon | Example |
|---|---|---|
| Duration | Clock | 1h 12m |
| Working sets | Completion checkbox | 18 / 18 |
| Volume | Dumbbell | 12,435 lb |
| Exercises | Exercise list | 6 / 6 |

Each card should contain:

- Small contextual icon.
- Prominent primary statistic.
- Muted descriptive label.

All values must be calculated from actual recorded workout data.

Do not hardcode sample statistics.

#### Duration

Calculate workout duration using recorded session timestamps and the established workout timing convention.

Rest periods normally remain part of elapsed workout duration.

Minimizing the active workout or leaving Safari temporarily must not reset the session duration.

If workout pausing is supported, distinguish explicitly paused workout time from ordinary rest periods.

#### Working sets

Count completed working sets.

Warm-up sets must not contribute to the working-set completion count.

The denominator represents the applicable working-set target for the session, accounting for session-specific exercise and set changes.

Retain sufficient information to distinguish original planned targets from actual performance where necessary.

#### Volume

Calculate completed working-set volume using the established weight convention.

Exclude:

- Warm-up sets.
- Uncompleted sets.
- Duration-only exercises.
- Distance-only exercises.
- Exercises without a meaningful recorded resistance value.

Do not automatically assign body weight as resistance for bodyweight exercises.

Dumbbell and unilateral exercise conventions must be consistent throughout active logging, history, progression and PR calculations.

#### Exercises

An exercise should only be marked fully completed when its applicable session targets have been satisfied.

Distinguish:

- Fully completed exercises.
- Partially completed exercises.
- Skipped exercises.
- Exercises removed from the session.

A workout can be completed without every planned exercise or set being completed.

Do not prevent legitimate partial workout completion.

### 3.6 Personal record card

Display a conditional achievement card when one or more personal records are achieved.

Preserve:

- Trophy icon.
- New Personal Record heading.
- Exercise name.
- Achieved performance.
- Improvement indicator.
- Previous comparable performance.

Example:

Barbell Bench Press

190 lb × 8

+5 lb

Previous: 185 lb × 8

This example represents a new eight-repetition weight record, not necessarily an absolute maximum-weight record.

The interface must identify the relevant record category.

Do not compare unrelated repetition counts as though they represent the same record.

Initial PR support should prioritize understandable record types such as:

- Highest recorded working-set weight.
- Highest weight for a particular repetition count.
- Estimated one-repetition maximum, where appropriate.

More advanced achievement categories may be introduced later.

Do not display a fabricated improvement when no prior comparable record exists.

A first recorded performance may establish a baseline rather than being presented as an improvement.

If no PR is achieved, omit the achievement card and allow the surrounding content to reflow naturally.

If multiple PRs are achieved, support a compact collection or expandable summary.

Avoid duplicating the same achievement unnecessarily.

### 3.7 Exercise summary

Display completed workout exercises in their recorded order.

Each row should include:

- Shared exercise illustration.
- Exercise name.
- Completed working-set count.
- Concise performance summary.
- Completion indicator where applicable.

Example:

Barbell Bench Press

3 working sets · 190 lb × 8

The performance summary should represent a clearly defined recorded set, such as the best qualifying working set.

Do not present the best set as though every set used that weight and repetition count.

Use actual recorded performance rather than the original routine targets.

All exercises must remain accessible.

The mockup displays only the first three exercises due to available screen space. The implementation should allow the remaining exercises to be reached by scrolling or expanding the summary.

Partially completed and skipped exercises must not receive misleading full-completion checkmarks.

### 3.8 Workout notes

Display the saved workout notes beneath the exercise summary.

Support:

- Existing session notes.
- Optional post-workout notes.
- Empty note state.
- Multiline content.

Notes should remain consistent across the completion screen, historical details and historical editing interface.

The completion screen should not introduce a separate unrelated notes record.

### 3.9 Bottom action bar

Preserve the fixed two-button bottom action bar.

Secondary action:

View Workout Details

Primary action:

Done

View Workout Details opens the completed historical workout record.

Done returns to the Train landing page or the appropriate originating application context.

The Train landing page and Today dashboard should reflect the completed workout state.

Closing the completion screen must not discard the workout.

Repeatedly pressing Done or reopening the completion screen must not create duplicate workout records.

### 3.10 Offline completion

Follow the previously documented active workout persistence architecture.

A workout may be completed locally when internet connectivity is temporarily unavailable.

The completion experience should remain available.

When the completed workout has not yet been acknowledged by Supabase, display a small, nonintrusive synchronization indicator.

Example:

Saved on this device · Sync pending

Distinguish:

- Locally saved completion.
- Cloud-confirmed completion.
- Synchronization failure requiring attention.

Do not falsely claim that a workout has been backed up or uploaded when it exists only in local browser storage.

PR calculations performed using incomplete locally available history should be treated as provisional until validated against authoritative historical data.

Pending completion must synchronize without creating duplicate sessions or sets.

## 4. Screen 2 — Workout History

### 4.1 Purpose

Provide a searchable, filterable chronological library of recorded workouts.

The interface should support both casual browsing and long-term historical retrieval.

Workout History is accessible from the Train landing page.

The standard five-tab navigation remains visible, with Train selected.

### 4.2 Header

Preserve:

- Back navigation to Train.
- Centered Workout History title.
- Contextual overflow menu.

The overflow menu should only contain meaningful implemented actions.

Do not introduce nonfunctional export or management actions merely because an ellipsis appears in the mockup.

### 4.3 Search

Use the approved full-width rounded search field with a separate filter button.

Search should support relevant workout information such as:

- Workout name.
- Routine name captured at the time of completion.
- Workout type.
- Recorded exercise names.
- Relevant workout notes where appropriate.

Search should be case-insensitive.

Use reasonable debouncing for server-backed searches.

Avoid sending unnecessary network requests on every keystroke.

The default history view should not require downloading the user's entire historical workout dataset.

### 4.4 Workout type selector

Preserve the segmented control:

- All.
- Strength.
- Cardio.

All is the default selection.

The selected segment uses the established theme accent.

The classification must derive from the recorded workout type, not from the presence of an arbitrary keyword in the workout name.

Mixed workouts should have a consistent documented classification strategy.

Changing the selection updates the displayed workout cards and associated summary statistics.

### 4.5 Advanced filters

The filter button may open a reusable bottom sheet consistent with the Exercise Library filter design.

Potential initial filters include:

- Date range.
- Routine.
- Exercise.
- Workout source.
- Workouts containing personal records.

Additional filters should only be introduced when useful.

Provide:

- Clear filters.
- Apply or Show Results action.
- Visible indication when filters are active.

Avoid duplicating the primary All / Strength / Cardio selector unnecessarily.

### 4.6 Month navigation

Preserve the centered month and year heading with previous and next arrows.

Example:

December 2026

The arrows navigate between calendar months.

Allow the month heading to open a compact month/year picker for faster historical navigation.

Use the user's configured local timezone when determining calendar boundaries.

Correctly handle:

- Month transitions.
- Year transitions.
- Leap years.
- Months containing no workouts.
- Workouts spanning midnight.

Assign workouts to a consistent local calendar date, normally their recorded start date.

Do not treat UTC midnight as the user's local day boundary.

### 4.7 Monthly summary strip

Preserve the compact horizontal summary card.

Example:

12 workouts · 10h 24m trained

Avg: 52m / session

Display:

- Matching completed workout count.
- Total recorded training duration.
- Average session duration.

Calculate these statistics across the complete matching dataset for the selected month and filters, not merely the currently loaded page of results.

Exclude active, cancelled and uncompleted scheduled workouts.

Include completed partial workouts where appropriate.

Do not double-count an imported Apple Health activity that has already been paired with a manually logged workout.

Handle zero matching workouts without division-by-zero errors or misleading statistics.

### 4.8 Date grouping

Group workout cards by their local recorded date.

Use descending chronological order by default.

Example:

Wednesday, Dec 30

Tuesday, Dec 29

Monday, Dec 28

Multiple workouts on the same date should appear beneath one shared date heading.

Use stable ordering for workouts with identical timestamps.

### 4.9 Strength workout cards

Preserve the approved rounded horizontal card composition.

Include:

- Strength workout icon.
- Recorded workout name.
- Local start time.
- Duration.
- Completed working-set count.
- Recorded volume.
- Exercise count.
- Conditional PR indicator.
- Navigation chevron.

Example:

Upper Body — Push Day

6:00 PM · 1h 12m

18 working sets · 12,435 lb · 6 exercises

1 PR

The entire card should open Workout Details.

The PR indicator must reflect actual calculated records associated with the workout.

Do not display a PR indicator for workouts without qualifying achievements.

### 4.10 Cardio workout cards

Cardio cards should use activity-specific icons and statistics.

Outdoor Run example:

8:15 AM · 28 min

3.2 mi · 8:45 /mi pace · 310 kcal

Incline Cardio example:

10:30 AM · 35 min

2.1 mi · 10% avg incline · 280 kcal

Display only available and meaningful measurements.

Do not substitute zero for unavailable imported measurements.

Do not invent incline, calories, heart rate or distance values.

### 4.11 Decorative running route

Preserve the pink decorative route graphic shown on the Outdoor Run card.

Create a reusable transparent SVG containing:

- Curved route-like line.
- Starting point.
- Ending point.
- Restrained accent glow if appropriate.

This is a decorative activity illustration only.

It does not represent an actual recorded route.

Do not introduce:

- GPS tracking.
- Mapping libraries.
- Location permissions.
- Route reconstruction.
- Map service subscriptions.

Do not label the decorative graphic as the user's actual route.

Real route tracking remains outside the current web application scope.

### 4.12 History states

Support:

- Initial loading.
- Empty workout history.
- Empty selected month.
- No matching search results.
- Recoverable request failure.
- Pending locally completed workouts.
- Normal populated history.

Use restrained skeleton loading where necessary.

Maintain stable card dimensions to reduce layout movement.

Avoid blanking the entire screen during ordinary filter or month changes when a smoother transition is possible.

## 5. Screen 3 — Workout Details

### 5.1 Purpose

Provide a complete read-only representation of an individual recorded workout.

This is the authoritative historical inspection screen.

It must remain independent of subsequent changes to the original routine.

### 5.2 Header

Preserve:

- Back navigation.
- Centered Workout Details title.
- Pencil edit icon.
- Contextual overflow menu.

The edit icon opens historical workout editing.

The overflow menu may contain implemented actions such as deleting a recorded workout, subject to confirmation and appropriate safeguards.

Back navigation should return the user to the originating history context where practical.

Preserve the selected month, search filters and scroll position.

### 5.3 Workout identity and status

Display:

- Completion status.
- Recorded workout name.
- Original routine or folder context where available.
- Recorded local date.
- Actual start and end times.

Example:

Completed

Upper Body — Push Day

Wednesday, December 30, 2026 · 6:00 PM – 7:12 PM

Push Pull Legs

The routine or folder label represents historical context.

Renaming or removing a routine should not silently rewrite the historical workout identity.

If a workout was not fully performed, communicate the distinction between session completion and full target completion.

### 5.4 Summary strip

Preserve the compact four-column summary strip.

Display:

- Duration.
- Completed working sets.
- Volume.
- Exercise count.

Use the same calculation rules as the Workout Complete screen and Workout History cards.

Do not independently calculate conflicting versions of the same statistics.

Use shared domain-level calculation functions.

### 5.5 Personal record summary

Display a compact PR summary when applicable.

Example:

Personal Record

Barbell Bench Press · 190 lb × 8 (+5 lb vs previous 8-rep best)

The PR summary should link conceptually to the relevant recorded set.

Historical edits must be capable of changing or removing previously calculated achievements.

A PR must not remain permanently attached to an invalidated set.

### 5.6 Exercise cards

Display all recorded exercises in their historical order.

Preserve the expandable and collapsible card design.

Each card includes:

- Shared exercise illustration.
- Recorded exercise name.
- Relevant muscle group and equipment metadata.
- Working-set and warm-up-set counts.
- Expansion control where appropriate.

Historical records must remain readable even if the underlying exercise is renamed, archived or otherwise changed later.

The implementation should retain sufficient historical exercise identity and metadata.

### 5.7 Expanded set table

Preserve the compact table structure.

| Set | Weight | Reps | Completed |
|---|---|---|---|
| W1 | 95 lb | 10 | Warm-up |
| W2 | 135 lb | 5 | Warm-up |
| 1 | 185 lb | 8 | Yes |
| 2 | 185 lb | 8 | Yes |
| 3 | 190 lb | 8 | Yes · PR |

Warm-up rows must remain visually distinct.

Working-set rows should be numbered consistently.

A qualifying PR should be indicated beside the specific set responsible for the achievement.

Incomplete sets must remain distinguishable from completed sets.

Adapt the table columns according to the exercise tracking type.

Examples:

- Weight and repetitions.
- Repetitions only.
- Duration.
- Distance and duration.

Do not display irrelevant weight columns for duration-only exercises.

### 5.8 Exercise-level volume

Display calculated working-set volume beneath applicable exercise tables.

For the approved bench press example:

185 × 8 + 185 × 8 + 190 × 8 = 4,480 lb

Warm-up volume is excluded from this working-set total.

The calculation must follow the same resistance convention used throughout the application.

### 5.9 Exercise notes

Display session-specific exercise notes beneath the recorded set table when available.

Example:

Controlled repetitions throughout.

Distinguish:

- General personal exercise notes.
- Routine instructions.
- Notes recorded during this specific workout.

Historical workout notes must not be overwritten by later changes to general exercise notes.

### 5.10 Collapsed exercise cards

Collapsed cards should provide concise recorded performance information.

Preserve:

- Exercise illustration.
- Exercise name.
- Compact secondary summary.
- Expansion indicator.

Prefer actual recorded performance over purely planned repetition ranges.

Do not label an exercise Completed if its applicable completion requirements were not satisfied.

### 5.11 Workout notes

Preserve the dedicated Workout Notes card.

Display the same saved session notes used by the completion screen and historical editing screen.

Hide or use an appropriate empty state when no notes exist.

### 5.12 Apple Health pairing section

Preserve the compact Apple Health activity section shown near the bottom of the mockup.

Unpaired state example:

No Apple Health activity paired.

Pair Activity

This section provides a connection to the upcoming Batch 6 pairing workflow.

A manually logged strength workout may subsequently be enriched using a compatible imported Apple Health activity.

Potential enrichment includes:

- Apple Watch recorded duration.
- Active energy.
- Average heart rate.
- Other supported and available measurements.

Retain the distinction between MyGymFlow-recorded performance and imported measurements.

Do not overwrite manually logged sets, repetitions, resistance or exercise notes with Apple Health data.

Do not imply live HealthKit connectivity.

Do not display Apple Health verification or synchronization claims unless supported by actual imported data and recorded provenance.

Detailed pairing rules, candidate matching, unpairing and import behavior will be specified in Batch 6.

### 5.13 Navigation

Retain the established bottom navigation with Train selected.

Correct the accidental navigation icon substitutions present in the generated mockup.

Ensure the final card remains fully reachable above the navigation and device safe area.

## 6. Screen 4 — Edit Workout

### 6.1 Purpose

Allow the user to correct or enrich an existing recorded workout.

Historical editing should reuse appropriate components from the active workout logger and routine builder.

It must not reactivate the workout or modify the original routine.

### 6.2 Focused editing layout

Preserve:

- Cancel action.
- Centered Edit Workout title.
- Save action.
- Fixed Save Changes button.
- Hidden standard bottom navigation.

The top and bottom save controls should perform the same validated save operation.

Do not create separate save behaviors.

Disable save controls when no valid changes are available or a save operation is already pending.

### 6.3 Workout name

Allow the recorded workout name to be edited.

This changes the historical session name only.

It must not rename:

- The original routine.
- Other recorded workouts.
- Existing future scheduled workouts.

### 6.4 Date and time editing

Preserve the compact date, start time, end time and duration controls.

Example:

Dec 30, 2026

6:00 PM

7:12 PM

1h 12m

Provide appropriate mobile date and time selection controls.

Duration should normally be derived from the recorded start and end timestamps.

Avoid maintaining multiple independently editable values that can contradict one another.

If direct duration editing is supported, update the appropriate timestamp consistently.

Handle:

- Workouts spanning midnight.
- Timezone conversion.
- Daylight-saving transitions.
- Invalid start/end combinations.
- Historical date corrections.

Use clear validation feedback.

Do not silently move workouts to unintended calendar dates.

### 6.5 Historical editing notice

Preserve the informational notice:

Changes apply to this recorded workout only. Your saved routine will not be modified.

This distinction is fundamental to the data model.

A routine is a reusable template.

A scheduled workout is a planned occurrence.

An active workout is an ongoing session.

A completed workout is a historical performance record.

These entities must not be treated as interchangeable.

### 6.6 Live editing summary

Display a compact summary of the current editing draft.

Include:

- Exercise count.
- Completed working-set count.
- Calculated working-set volume.

Update these statistics as valid changes are made.

The preview should reflect the editing draft without prematurely modifying the authoritative saved record.

### 6.7 Editable exercise cards

Reuse the established expandable exercise card design.

Include:

- Drag handle.
- Shared exercise illustration.
- Exercise name.
- Relevant metadata.
- Expansion control.
- Contextual management menu.

Allow exercise ordering to be changed.

Provide an accessible alternative to drag-and-drop, such as Move Up and Move Down.

Historical editing should not trigger rest timers or active workout behavior.

### 6.8 Editable set table

Reuse the visual structure of the active workout set table.

Support:

- Warm-up sets.
- Working sets.
- Recorded weight.
- Recorded repetitions.
- Completion state.
- Adding sets.
- Removing sets.
- Editing set type where appropriate.

Adapt inputs according to the exercise tracking type.

Use appropriate mobile keyboard input modes.

Allow users to correct an accidentally recorded weight, repetition count or completion state.

Do not trigger a rest countdown when a historical set is marked complete.

### 6.9 Previous performance column

If the Previous column is retained, it must represent performance from an earlier qualifying workout.

It must not display the workout currently being edited as its own previous performance.

Determine historical comparisons using the edited workout's chronological position.

Exclude the current workout from previous-performance queries.

If no comparable previous session exists, show an appropriate unavailable state.

The previous-performance column is contextual information, not editable historical data.

### 6.10 Add Exercise

Preserve the outlined Add Exercise action.

Open the existing Exercise Library selection workflow.

Allow supported exercises to be added to the historical record.

Use the established custom exercise functionality when an exercise does not exist in the predefined library.

Do not modify the original routine when adding an exercise to historical records.

### 6.11 Workout notes

Provide an editable multiline workout notes field.

Reuse the same underlying session notes record.

Support empty notes and removal of existing notes.

### 6.12 Save behavior

Historical editing should use an explicit editing draft.

Changes are not committed to the authoritative historical record until Save or Save Changes succeeds.

Validate the entire submitted change set.

Apply related database modifications atomically where practical.

Avoid partial updates that leave the workout summary inconsistent with its recorded exercises or sets.

Provide:

- Saving state.
- Successful save feedback.
- Recoverable failure feedback.
- Protection against duplicate submissions.
- Basic stale-record or revision conflict detection.

If saving fails, retain the user's editing draft.

Do not silently discard entered changes.

### 6.13 Cancel and unsaved changes

If the user cancels without changes, return directly to Workout Details.

If unsaved changes exist, provide a discard confirmation.

Protect against accidental loss through:

- Back navigation.
- Closing the editing interface.
- Navigating away where reasonably detectable.

Browser-level navigation protection should be treated as best effort, especially on mobile Safari.

### 6.14 Offline editing scope

The earlier local persistence requirement specifically prioritizes active workout logging and completion.

Full offline editing of historical workouts is not an initial requirement.

Historical editing may require connectivity to save.

If connectivity is lost during editing:

- Preserve the current in-memory editing draft where practical.
- Clearly indicate that saving is unavailable or has failed.
- Allow the user to retry.
- Do not falsely indicate successful persistence.

Do not expand the initial workout synchronization architecture into a comprehensive offline history editor without a demonstrated need.

## 7. Shared workout domain logic

### 7.1 Historical snapshots

Completed workouts must preserve the relevant information necessary to reconstruct the session as it was recorded.

Consider preserving:

- Recorded workout name.
- Original routine reference where available.
- Historical routine context.
- Exercise identity.
- Historical exercise metadata where necessary.
- Exercise ordering.
- Planned session targets.
- Actual recorded sets.
- Warm-up and working-set classifications.
- Completion states.
- Recorded timestamps.
- Session notes.
- Exercise notes.
- Imported activity associations.

The exact database schema should be finalized during implementation.

Do not introduce unnecessary duplicate records or full event-sourcing infrastructure.

Preserve historical meaning without making the schema unnecessarily complex.

### 7.2 Shared calculations

Implement reusable domain-level calculation functions for:

- Workout duration.
- Completed working-set count.
- Exercise completion.
- Exercise-level volume.
- Workout-level volume.
- Previous comparable performance.
- Personal records.
- Estimated one-repetition maximum where supported.
- Monthly workout count.
- Monthly training duration.
- Average session duration.

The Today dashboard, Train landing page, completion screen, history, details, exercise progression and Progress tab should use consistent calculation conventions.

Avoid separately implemented formulas that produce conflicting statistics.

### 7.3 Canonical units

Continue using established canonical storage units.

Examples:

- Kilograms for resistance and body weight.
- Meters for distance.
- Seconds for duration.
- UTC timestamps for absolute times.

Convert to the user's preferred display units.

Do not repeatedly convert and round stored values during ordinary editing.

Maintain sufficient precision to prevent artificial PRs or lost improvements caused by conversion errors.

Use consistent formatting across all screens.

### 7.4 Historical corrections and derived statistics

Editing or deleting a completed workout can affect:

- Personal records.
- Exercise progression.
- Previous-performance references.
- Training volume.
- Monthly workout summaries.
- Weekly training activity.
- Calendar entries.
- Today dashboard summaries.
- Progress charts.
- Imported activity pairing context.

Recalculate or invalidate affected derived information.

Do not allow stale PRs or inaccurate summaries to remain indefinitely after historical corrections.

For initial personal-use scale, prefer straightforward indexed queries and deterministic recalculation over dedicated analytics infrastructure.

### 7.5 Personal record consistency

A personal record should derive from qualifying historical performance.

Historical PR calculations must account for chronological order.

If an older workout is edited to contain a stronger performance, later workouts may no longer represent new records.

If a qualifying set is deleted, another recorded set may become the best performance.

Do not treat PR indicators as immutable decorative labels.

Exclude warm-up sets from initial strength PR calculations.

Use comparable exercise identity and tracking conventions.

Define tie behavior consistently.

### 7.6 Apple Health provenance

Keep imported Apple Health measurements distinguishable from manually recorded workout information.
***
Pairing should enrich a workout rather than creating a second counted workout.

Preserve imported source information.

Historical editing must not silently rewrite the original imported activity.

If manually edited workout timestamps materially conflict with an existing paired activity, communicate the discrepancy and allow appropriate review.

Detailed behavior is deferred to Batch 6.

## 8. Shared exercise illustration library

### 8.1 Asset strategy

Batch 5 reinforces the requirement for a reusable exercise illustration library.

The same exercise illustration should appear consistently across:

- Train landing page.
- Exercise Library.
- Exercise Details.
- Routine cards.
- Routine Details.
- Routine Builder.
- Active Workout.
- Rest Timer.
- Workout Complete.
- Workout Details.
- Historical editing.
- Relevant Progress screens.

Do not generate unrelated illustrations for the same exercise on different screens.

### 8.2 Approved illustration style

Use moderately detailed, stylized grey human exercise figures.

Preserve the visual direction shown in the approved mockups, especially:

- Cable Fly.
- Overhead Press.
- Barbell Bench Press.
- Cable Lateral Raise.
- Triceps Pushdown.

Illustrations should contain:

- Recognizable human silhouette.
- Appropriate exercise equipment.
- Recognizable exercise position.
- Restrained grey shading.
- Clean edges.
- Transparent background.
- Consistent proportions.
- Consistent visual scale.

Avoid:

- Photorealistic exercise photographs.
- Anatomical muscle-fiber illustrations.
- Excessively detailed medical graphics.
- White rectangular image backgrounds.
- Inconsistent figure styles.
- Unnecessary duplicate assets.

These illustrations identify exercises visually.

Detailed exercise demonstrations and instructional animations remain future enhancements.

### 8.3 Asset formats

Prefer optimized SVG assets where suitable.

SVG illustrations should be reviewed for:

- Visual fidelity.
- Consistent viewBox and sizing.
- Reasonable file size.
- Valid markup.
- No unnecessary embedded raster images.
- No external resource dependencies.
- No executable or unsafe embedded content.

Complex mascot illustrations may use optimized transparent raster assets if that better preserves the approved appearance.

Do not sacrifice visual fidelity merely to force every asset into SVG format.

Generated mockups are visual references, not automatically usable vector assets.

### 8.4 Shared asset registry

Use a maintainable asset registry or equivalent mapping between exercise identities and illustration assets.

Avoid hardcoding different image paths throughout individual screens.

Support a generic exercise placeholder for:

- Custom exercises.
- Exercises awaiting dedicated illustrations.
- Missing or unavailable assets.

Use a neutral, visually consistent fallback.

The absence of a custom illustration must not prevent an exercise from being created or logged.

### 8.5 Asset preparation sequence

After completing the major application mockup review process, establish a dedicated asset preparation stage.

Prioritize:

1. Shared application branding and navigation assets.
2. Standard mascot assets.
3. Today dashboard illustrations.
4. Train and exercise illustrations.
5. Cardio illustrations.
6. Achievement and completion graphics.
7. Remaining feature-specific illustrations.

Prepare assets before the corresponding implementation phase.

Do not block Phase 4A on the completion of every possible exercise illustration.

Maintain a manageable initial exercise illustration library and expand it over time.

Review generated and third-party asset licensing before publishing assets to the public repository.

## 9. Technical implementation direction

Continue using the established MyGymFlow stack.

### Frontend

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Existing shared UI component conventions.
- Existing icon library for standard interface actions.
- Custom optimized assets for distinctive MyGymFlow illustrations.
- Existing animation conventions for restrained transitions.

Reuse components across routine editing, active workout logging and historical editing where their behavior genuinely overlaps.

Do not force unrelated behavior into a single excessively configurable component.

### Backend

- Existing Next.js server architecture.
- Supabase PostgreSQL.
- Existing Supabase authentication.
- Owner-scoped Row Level Security.
- Existing validation conventions.
- Transactional database operations where appropriate.

No additional backend platform is required.

### Local persistence

Reuse the active workout persistence architecture for pending workout completion.

Do not introduce another independent synchronization framework for workout history.

### Performance

Use:

- Indexed historical workout queries.
- Date-bounded retrieval.
- Pagination where necessary.
- Efficient aggregation.
- Lazy retrieval of detailed workout data where appropriate.
- Optimized shared assets.
- Responsive local interaction feedback.

Avoid:

- Downloading all historical workouts on every page visit.
- N+1 queries for workout cards.
- Excessive client-side filtering of large datasets.
- Repeated full-history calculations for minor interactions.
- Per-second server requests.
- Unnecessary realtime subscriptions.
- Paid analytics or synchronization services.

Remain within the existing Supabase Free and Vercel Hobby architectural constraints.

Actual usage should be measured during implementation rather than assuming unlimited capacity.

## 10. Security and disaster recovery

All historical workout information is private user data.

Enforce authenticated ownership at the database and server-operation levels.

Users must not be able to retrieve, edit or delete another account's workouts, sets, notes or imported activity associations.

Do not rely exclusively on client-side ownership checks.

Historical workout routes and responses must follow the established private caching and authentication requirements.

When new workout-related tables are introduced:

- Update the database backup inventory.
- Update the dedicated backup-role permissions.
- Update migration-aware backup validation.
- Update recovery procedures.
- Verify that relevant ownership relationships can be restored.
- Include synthetic workout records in appropriate recovery testing.

Locally pending workout data is not protected by the scheduled PostgreSQL backup until it reaches Supabase.

Do not claim otherwise.

## 11. Accessibility and mobile interaction

Preserve the approved visual fidelity while ensuring practical physical-device usability.

Support:

- Minimum practical 44 × 44 CSS pixel touch targets.
- Readable typography.
- Sufficient text contrast.
- Accessible completion controls.
- Screen-reader labels.
- Keyboard navigation where applicable.
- Accessible expand/collapse states.
- Reduced-motion preferences.
- Safe-area-aware fixed bottom action bars.
- Mobile keyboard accommodation.
- Responsive layouts at narrow viewport widths.

Do not rely exclusively on pink or green color differences to communicate completion, selection, errors or PR status.

Use accompanying text, icons or other recognizable state indicators.

The bottom action bars and navigation must not obscure the final scrollable content.

## 12. Mockup corrections

The following corrections are approved without requiring regenerated mockups.

| Reference issue | Required implementation behavior |
|---|---|
| Nutrition uses cutlery in one image | Use canonical apple icon |
| Today uses calendar icon in one image | Use canonical home icon |
| Progress uses alternative chart icon | Use canonical ascending bar chart |
| Workout volume displays 10,920 lb | Correct previously specified example is 12,435 lb |
| Bench press volume displays 4,480 lb | Correct for the recorded working sets |
| Only three exercises shown on completion | All six recorded exercises remain accessible |
| Different notes across related screens | Display the same authoritative session notes |
| Generic dumbbell used for Incline Dumbbell Press | Prefer shared exercise-specific illustration |
| Historical Previous column mirrors current workout | Retrieve earlier comparable performance |
| Collapsed cards display planned ranges | Prefer actual recorded performance summaries |
| Decorative running route resembles GPS data | Treat as decorative SVG only |

All sample values are synthetic design fixtures.

They must not be embedded as real application data.

## 13. Acceptance criteria

Batch 5 implementation should be considered complete when:

- Finishing a workout produces one durable historical session.
- Completion statistics accurately reflect recorded performance.
- Partial workouts are supported.
- Warm-up sets remain distinguishable from working sets.
- PR indicators are calculated correctly.
- The celebratory mascot matches the approved visual reference.
- Offline completion communicates pending synchronization accurately.
- Workout History supports month navigation, search and relevant filtering.
- Monthly statistics reflect the matching completed workout dataset.
- Strength and cardio cards display appropriate available measurements.
- Historical workout details expose every recorded exercise and set.
- Historical records remain meaningful after routine or exercise changes.
- Historical editing supports correcting actual recorded performance.
- Historical edits do not modify the original routine.
- Historical edits do not trigger active workout timers.
- Save failures preserve the editing draft.
- Historical corrections update affected PRs and statistics.
- Paired imported activities are not counted twice.
- All screens use consistent shared assets and navigation icons.
- Dark and light themes preserve equivalent visual hierarchy.
- Mobile scrolling and fixed action bars work correctly.
- Owner isolation and private caching requirements are satisfied.
- Relevant backup and recovery coverage is updated.
- Representative physical iPhone testing is completed.

## 14. Deferred functionality

The following are not required solely because Batch 5 has been approved:

- GPS route tracking.
- Actual route maps.
- Native iOS HealthKit integration.
- Full offline historical editing.
- Advanced workout sharing.
- Social feeds.
- AI-generated workout analysis.
- Detailed exercise instructional animations.
- Comprehensive achievement gamification.
- Paid analytics services.
- Additional synchronization infrastructure.

These may be reconsidered in future versions.

## 15. Batch status

Batch 5 is visually approved with the corrections and functional requirements documented above.

No additional Batch 5 image generation is required at this time.

The next Train design batch is:

**Batch 6 — Cardio and Apple Health Activity Pairing.**

Batch 6 will define the relationship between manually recorded workouts, planned routines, imported Apple Health activities and cardio-specific performance records.

---

# Batch 6 — Cardio and Apple Health Activity Pairing

**Status:** Visual direction approved, subject to the corrections, implementation requirements and feasibility boundaries documented below.

This batch completes the primary Train tab design review.

The four supplied dark-mode mockups are the primary visual references for:

1. Cardio Hub.
2. Cardio Activity Details.
3. Apple Health Activities.
4. Pair Activity.

Preserve the visual fidelity of these references while implementing real, accessible, responsive and data-driven components.

The mockups are design references rather than literal screenshots to embed in the application.

All example activity information is synthetic.

---

## 1. Product objectives

Cardio should be a first-class part of MyGymFlow rather than an unrelated secondary feature.

Users should be able to:

- Create and reuse cardio routines.
- Schedule cardio activities.
- Start manually tracked cardio sessions.
- Record previously completed cardio activities.
- Review historical cardio performance.
- Import supported Apple Health activities.
- Review possible matches between imported and manually recorded workouts.
- Explicitly pair compatible activities.
- Keep unrelated activities separate.
- Reverse an incorrect pairing.
- View consistent activity information across Today, Train, Calendar and Progress.

MyGymFlow must remain fully usable without Apple Health or an Apple Watch.

Apple Health is an optional enrichment and activity-import mechanism.

Do not make manual workout logging dependent on Apple Health availability.

---

## 2. Reference images and visual authority

Suggested reference filenames:

| Reference | Suggested filename |
|---|---|
| Image 1 | `train-cardio-hub-dark-v1.webp` |
| Image 2 | `train-cardio-activity-details-dark-v1.webp` |
| Image 3 | `train-apple-health-activities-dark-v1.webp` |
| Image 4 | `train-pair-activity-dark-v1.webp` |

The owner retains the original generated reference images locally.

These filenames are suggestions rather than a requirement to reorganize existing reference storage.

### 2.1 Visual fidelity requirements

Preserve the approved:

- Near-black obsidian background.
- Elevated charcoal cards.
- Subtle warm rose surface undertones.
- Dusty rose primary actions.
- Muted grey secondary typography.
- Soft off-white primary typography.
- Thin rounded card borders.
- Moderately detailed monochromatic activity illustrations.
- Compact metadata rows.
- Restrained status indicators.
- Consistent navigation and back controls.
- Generous but efficient spacing.
- Native-mobile-inspired bottom sheets.

Avoid introducing:

- Bright neon accents.
- Excessive shadows.
- Heavy glass effects.
- Photorealistic exercise imagery.
- White illustration backgrounds.
- Unnecessary mascot artwork.
- Large decorative charts without useful data.
- A separate visual design system for Apple Health.

### 2.2 Responsive interpretation

The supplied images are portrait visual references, not literal CSS viewport specifications.

Reproduce their relative proportions, visual hierarchy, alignment and reading order.

Use responsive CSS layouts rather than fixed image-coordinate positioning.

Images 3 and 4 contain artificial outer side margins. These margins are generation artifacts and must not be reproduced as black gutters around the mobile application.

On desktop, use the existing responsive application shell and appropriate constrained content widths.

Do not create separate mobile and desktop business-logic implementations.

### 2.3 Theme support

The approved references show the obsidian and dusty rose theme.

The same component structure must support the established light theme through shared design tokens.

Do not create independent dark-mode and light-mode page implementations.

---

## 3. Image 1 — Cardio Hub

### 3.1 Purpose

The Cardio Hub is the primary cardio entry point within Train.

It provides:

- Current-week cardio statistics.
- Immediate cardio actions.
- Saved cardio routines.
- Access to imported Apple Health activities.
- Recent cardio history.

The page should remain compact and actionable rather than becoming a duplicate of Today or Progress.

### 3.2 Layout and reading order

| Position | Component | Required presentation |
|---|---|---|
| Top | Subpage header | Back to Train, centered Cardio title, plus action |
| First content section | This Week summary | Full-width rounded card containing three metrics |
| Second section | Primary actions | Start Cardio and Log Activity side by side |
| Third section | Cardio Routines | Section heading, Show All, two-column routine cards |
| Fourth section | Apple Health Activities | Full-width integration navigation card |
| Fifth section | Recent Cardio | Section heading, Show All, vertically stacked activity cards |
| Bottom | Shared navigation | Five canonical tabs, Train selected |

Allow the content to scroll naturally beneath the fixed bottom navigation.

Do not compress the entire page into a single viewport.

### 3.3 Header

Preserve the reference header arrangement:

- Left-aligned pink back chevron.
- Train back-navigation label.
- Centered Cardio page title.
- Right-aligned plus icon inside a small rounded outlined button.

The plus button opens the same manual activity creation workflow as Log Activity.

Do not create two independent manual logging systems.

The duplicated entry point is intentional:

- Header plus provides a conventional creation shortcut.
- Log Activity provides a prominent descriptive action.

Both must use the same underlying form, validation and persistence logic.

### 3.4 Weekly cardio summary

The first card is a full-width rounded surface.

The heading This Week appears in the upper-left corner in muted secondary typography.

Below the heading, arrange three equally weighted metric columns horizontally.

Each column contains:

1. Small contextual icon.
2. Prominent numeric value.
3. Muted descriptive label.

Reference metrics:

| Metric | Example |
|---|---|
| Activities | 2 |
| Cardio duration | 1h 03m |
| Distance | 5.3 mi |

Use thin vertical separators between columns.

Maintain sufficient spacing around the values and icons.

The card should not contain an oversized chart, calorie ring or decorative mascot.

### 3.5 Weekly aggregation logic

Calculate weekly metrics from the authoritative completed activity dataset.

Use the user's local timezone and established Monday-start week convention.

Do not calculate weekly totals using an arbitrary rolling seven-day period while labeling the result This Week.

Rules:

- Count completed cardio activities only.
- Exclude scheduled but unperformed activities.
- Exclude discarded sessions.
- Exclude active sessions until completed.
- Count paired manual/imported records once.
- Sum the applicable authoritative cardio duration once per activity.
- Sum known recorded distances.
- Do not convert missing distance into a recorded zero.
- Do not include strength workout duration in cardio totals.
- Do not sum overlapping manual and imported measurements for the same paired activity.

When some activities lack distance, the displayed distance represents the total known distance. Provide appropriate clarification where necessary.

The reference combines December 27 and December 29, 2026, which fall in different Monday-start calendar weeks.

Correct this fixture during implementation.

Do not reproduce an inaccurate weekly total merely to match the mockup.

### 3.6 Primary cardio actions

Immediately below the weekly summary, display two approximately equal-width buttons.

Left:

- Filled dusty rose surface.
- Dark play icon.
- Start Cardio label.

Right:

- Charcoal or transparent surface.
- Thin border.
- Muted pink document/add icon.
- Log Activity label.

Keep both controls large enough for comfortable one-handed operation.

#### Start Cardio

Start Cardio begins a new MyGymFlow-recorded cardio session.

If no routine has been selected, present a compact activity-type selection workflow.

Possible entry paths:

- Select a saved cardio routine.
- Select an activity type and begin an unplanned session.

Starting a saved cardio routine snapshots its planned targets.

Starting an unplanned cardio session creates a session without requiring a reusable routine.

Reuse the existing active-session lifecycle and local workout persistence architecture.

Do not create an independent cardio session engine.

#### Log Activity

Log Activity records an activity that has already occurred.

It opens a manual activity form with:

- Activity type.
- Optional custom activity name.
- Date.
- Start time where known.
- Duration.
- Applicable activity-specific measurements.
- Optional notes.

Do not start a live timer when recording a historical activity.

Do not automatically create a reusable routine from a historical activity.

### 3.7 Existing active workout handling

MyGymFlow initially supports one active workout session per owner.

If a strength or cardio session already exists, Start Cardio must not silently create another competing active session.

Provide an appropriate path to:

- Resume the existing session.
- Explicitly finish or discard it.
- Cancel the new start request.

Reuse the previously approved active workout mini-bar.

When a cardio session is minimized, the mini-bar should display relevant cardio information rather than strength set counts.

Example:

Incline Cardio · 12:48

Optional secondary information may include the current planned activity or available recorded metric.

Minimizing remains an in-application interaction, not operating-system picture-in-picture.

### 3.8 Cardio Routines section

The heading Cardio Routines appears left-aligned.

Show All appears right-aligned in dusty rose with a small chevron.

Below the heading, arrange two equal-width routine cards.

The reference cards are taller than the compact strength routine previews because they contain a larger activity illustration above the text.

Preserve this orientation.

Each card contains:

- Activity illustration near the upper-left.
- Small navigation chevron near the upper-right.
- Routine name below the illustration.
- Relevant planned metrics on separate secondary lines.

#### Incline Cardio card

Reference presentation:

- Detailed grey human figure walking on a treadmill.
- Incline Cardio title.
- 35 min.
- 10% target incline.

#### Outdoor Run card

Reference presentation:

- Moderately detailed grey running shoe illustration.
- Outdoor Run title.
- 30 min target.
- Optional distance.

Use transparent illustration backgrounds.

The illustrations must not be enclosed in white tiles.

### 3.9 Cardio routine behavior

Cardio routines are part of the existing routine system.

Do not introduce an unrelated cardio routine database or builder.

Reuse:

- Routine ownership.
- Routine folders.
- Routine names and notes.
- Routine scheduling.
- Routine duplication.
- Routine archiving.
- Planned activity targets.
- Existing routine navigation.

Show All opens the existing routine library with the relevant cardio filter applied.

Selecting a routine card opens the corresponding routine detail screen.

The routine detail screen adapts to cardio-specific targets.

Do not display meaningless working-set counts for cardio-only routines.

### 3.10 Apple Health Activities navigation card

Below Cardio Routines, display one full-width rounded navigation card.

Reference orientation:

- Pink Apple Watch outline on the left.
- Apple Health Activities title.
- Secondary status line.
- Small pink pending-review indicator when applicable.
- Navigation chevron on the right.

Example secondary text:

1 activity needs review.

The entire card should be a coherent navigation target.

The pending count represents imported activities that currently require a matching decision.

Do not count every unpaired activity as needing review.

An independently recorded run can remain standalone indefinitely without representing an error.

When no matching decisions are pending, show a neutral state such as:

No activities awaiting review.

When Apple Health has not been configured, show an honest setup-oriented state.

Do not display a permanent Connected or Synced badge.

### 3.11 Recent Cardio section

Use the established section-heading pattern:

- Recent Cardio on the left.
- Show All on the right.

Display recent completed cardio activities as vertically stacked rounded cards.

#### Outdoor Run reference card

Left:

- Running shoe icon inside a subtle circular tinted background.

Center:

- Outdoor Run title.
- Tue, Dec 29.
- 28 min · 3.2 mi.
- 8:45 /mi pace.
- Small Apple Health source indicator.

Right:

- Decorative dusty rose curved route illustration.
- Navigation chevron.

#### Incline Cardio reference card

Left:

- Grey treadmill walking illustration inside a subtle circular background.

Center:

- Incline Cardio title.
- Sun, Dec 27.
- 35 min · 2.1 mi.
- 10% avg incline.

Right:

- Navigation chevron.

The source indicator appears only when supported by actual provenance.

Do not label a manually recorded activity as Apple Health imported.

### 3.12 Recent activity behavior

Sort recent completed activities by actual recorded activity time, newest first.

Do not sort exclusively by database creation time or import time.

A newly imported historical workout must appear according to its actual historical activity date.

Selecting an activity opens Cardio Activity Details.

Show All opens the existing Workout History library with Cardio selected.

Avoid maintaining a separate duplicate cardio history dataset.

The final card must remain fully accessible above the bottom navigation through normal scrolling.

### 3.13 Empty and loading states

Support:

- No completed cardio activities.
- No saved cardio routines.
- Apple Health not configured.
- No imported activities.
- No pending matching decisions.
- Loading.
- Recoverable network failure.

Do not populate empty states with fictional user workouts.

Use synthetic data only in approved development fixtures and tests.

---

## 4. Cardio recording and activity-specific measurements

### 4.1 Supported activity types

The initial cardio model should support the following activity types, subject to phased implementation:

| Activity | Applicable measurements |
|---|---|
| Outdoor running | Duration, distance, pace, optional energy and HR |
| Treadmill running | Duration, distance, speed, pace, optional incline |
| Incline walking | Duration, distance, speed, incline, optional energy |
| Outdoor walking | Duration, distance, optional steps and HR |
| Cycling | Duration, distance, speed, optional HR |
| Stair climber | Duration, optional level and floors |
| Elliptical | Duration, optional distance and energy |
| Rowing | Duration, distance, optional pace |
| Other cardio | Duration and supported optional measurements |

Not every measurement is required for every activity.

Do not force all activities into the same large form.

### 4.2 Activity-specific forms

Use conditional form fields based on the selected activity type.

For example:

Incline walking:

- Duration.
- Optional distance.
- Optional average speed.
- Optional average incline.
- Optional active energy.
- Notes.

Outdoor running:

- Duration.
- Optional distance.
- Derived pace when possible.
- Optional active energy.
- Notes.

Stair climber:

- Duration.
- Optional level.
- Optional floors.
- Optional active energy.
- Notes.

The detailed manual-entry form is not shown in the four approved references.

Implement it using existing form, editor and bottom-sheet conventions.

Do not require another image-generation batch solely for this form unless implementation review identifies a meaningful usability problem.

### 4.3 Planned versus actual values

A planned routine target and an actual recorded measurement are distinct.

Example:

- Planned duration: 35 minutes.
- Actual duration: 32 minutes.
- Planned incline: 10%.
- Actual average incline: 8%.

Do not automatically convert planned targets into completed performance.

The user may explicitly confirm a target was achieved, but the application must not silently invent actual results.

Preserve routine targets in the session snapshot when useful for comparison.

### 4.4 Cardio timing

Reuse timestamp-based session timing from the active workout architecture.

Do not rely on a continuously incremented in-memory counter as the authoritative duration.

Use:

- Actual start timestamp.
- End timestamp when completed.
- Pause intervals where supported.
- Derived elapsed or active duration.

Persist relevant timing state locally during the session.

Recalculate displayed elapsed time when Safari resumes or the application is refreshed.

Do not send a database request every second.

A timer can continue to represent elapsed time after the browser suspends JavaScript because its displayed value is reconstructed from persisted timestamps.

This does not imply continuous background JavaScript execution.

### 4.5 Local persistence

Reuse the approved minimum active-workout persistence strategy.

Cardio drafts should survive ordinary:

- Navigation within MyGymFlow.
- Safari refresh.
- Temporary Wi-Fi loss.
- Temporary cellular connection loss.
- Browser suspension, provided local storage remains available.

Use the same owner-scoped local draft storage and synchronization mechanisms established for strength workouts.

Do not introduce a separate offline database solely for cardio.

Browser storage can be cleared or evicted. Locally unsynchronized data is not guaranteed to survive device loss or browser data deletion.

### 4.6 Manual measurement entry

MyGymFlow does not directly read treadmill hardware or Apple Watch sensors.

Manually recorded speed, incline, distance and energy values must be entered or confirmed by the user unless supported imported data is available.

Do not:

- Estimate treadmill incline from heart rate.
- Invent distance from elapsed time alone.
- Fabricate calories from generic assumptions.
- Treat planned incline as actual average incline.
- Display live physiological measurements without an actual supported source.

---

## 5. Image 2 — Cardio Activity Details

### 5.1 Purpose

Provide a detailed historical view of one completed cardio activity.

The screen should visually complement the approved strength Workout Details screen while using cardio-specific measurements.

It should not resemble an unrelated running analytics application.

### 5.2 Layout and reading order

| Position | Component |
|---|---|
| Top | Back navigation, Activity Details title, overflow menu |
| First section | Activity identity and source information |
| Second section | Two-column, two-row primary metric grid |
| Third section | Heart Rate summary |
| Fourth section | Activity Information card |
| Fifth section | Workout Notes |
| Final content | Source-preservation information |
| Bottom | Canonical application navigation |

### 5.3 Header

Preserve:

- Left-aligned back chevron.
- Cardio back label.
- Centered Activity Details title.
- Right-aligned circular overflow control.

Use the established shared overflow icon treatment rather than introducing an unrelated control style.

The overflow menu should expose only relevant supported actions.

Imported and manually recorded activities may have different available actions.

### 5.4 Activity identity section

The reference uses a horizontal identity layout.

Left:

- Square rounded illustration container.
- Moderately detailed grey running shoe.
- Charcoal background.
- Thin border.

Center:

- Outdoor Run heading.
- Tuesday, December 29, 2026.
- 8:15 AM – 8:43 AM.
- Compact source indicator below the date and time.

Right:

- Decorative pink curved route illustration.

Preserve the relative visual balance.

The activity name remains the primary focus.

The source indicator should be visually subordinate.

At narrow widths, allow metadata to wrap rather than reducing typography to unreadable sizes.

### 5.5 Decorative route illustration

The curved pink route is an activity-category illustration.

It is not recorded GPS information.

Use a reusable SVG asset.

The same illustration may appear in:

- Cardio Hub.
- Workout History.
- Today.
- Calendar activity previews.
- Cardio Activity Details.

Mark the illustration as decorative for assistive technology.

Do not provide an interaction suggesting that it opens an actual route.

Do not generate a different fictional route for every workout.

### 5.6 Primary performance metric grid

Use a two-column, two-row grid of equally weighted rounded cards.

Preserve the reference reading order.

| Position | Metric | Example |
|---|---|---|
| Upper-left | Duration | 28m |
| Upper-right | Distance | 3.2 mi |
| Lower-left | Average Pace | 8:45 /mi |
| Lower-right | Active Energy | 310 kcal |

Each card contains:

- Prominent numeric value.
- Smaller descriptive label.
- Small contextual icon beside the label.
- Consistent internal padding.
- Left-aligned text.

Do not add unnecessary graphs to these four metric cards.

Use the same metric-card component family as the previously approved Workout Complete screen.

### 5.7 Metric adaptation

The four-card layout is the outdoor-running reference.

Other activity types should display their applicable measurements.

Examples:

Incline walking:

- Duration.
- Distance.
- Average incline.
- Average speed or active energy.

Cycling:

- Duration.
- Distance.
- Average speed.
- Active energy.

Stair climber:

- Duration.
- Level.
- Floors.
- Active energy.

Do not display irrelevant pace or distance cards solely to maintain a four-card grid.

Use a balanced layout when fewer metrics are available.

Missing values must remain distinguishable from measured zero.

### 5.8 Derived metric calculations

Calculate average pace only when a compatible duration and positive distance are available.

Conceptually:

`paceSecondsPerUnit = durationSeconds / distanceInDisplayUnits`

Calculate average speed from compatible distance and duration values.

Preserve source-provided pace or speed when available and appropriate.

Do not combine an imported distance with an unrelated manual duration without an explicit measurement-selection policy.

Clearly distinguish:

- Average elapsed pace.
- Moving pace, if the source actually provides it.
- Source-reported pace.
- Derived average pace.

Do not label elapsed-duration-derived pace as moving pace.

Perform calculations using canonical stored units before converting to display units.

Avoid accumulating rounding errors from repeated unit conversions.

### 5.9 Heart Rate card

The reference displays a full-width rounded Heart Rate card.

Header:

- Small pink heart icon.
- Heart Rate title.

Below the header, arrange two metric columns.

Left:

- 148 bpm.
- Average.

Right:

- 169 bpm.
- Maximum.

Below both values, display a restrained horizontal indicator with two labeled markers.

Preserve the visual simplicity.

Do not introduce a continuous line chart or heart-rate zones in the initial implementation.

### 5.10 Heart-rate visualization rules

The horizontal indicator represents available summary measurements only.

It does not represent:

- Recorded heart-rate samples.
- A time-series chart.
- Minimum heart rate.
- Resting heart rate.
- Heart-rate zones.
- Medical thresholds.
- A physiological assessment.

If implemented as a numeric scale, use an explicit and meaningful scale domain.

Marker positions must derive from the displayed values rather than being hardcoded to match the mockup.

Provide accessible text alternatives.

If an honest and useful scale cannot be established, retain the two prominent numeric metrics and omit the decorative scale.

Do not invent measurements to complete the visualization.

If only average heart rate is available, show only average heart rate.

If no heart-rate information is available, omit the card or show a compact unavailable state where appropriate.

### 5.11 Activity Information card

The reference places this card below Heart Rate.

Use:

- Muted Activity Information heading.
- Vertically stacked label/value rows.
- Labels aligned left.
- Values aligned right.
- Thin horizontal separators.

Reference rows:

| Label | Value |
|---|---|
| Activity type | Outdoor Run |
| Recorded by | Apple Watch |
| Imported via | Apple Health |
| Recorded duration | 28 min |

Preserve the visual layout but correct the provenance terminology.

Apple Health is the source platform.

Shortcuts and XML are import methods.

Where the information is known, use distinct fields such as:

| Label | Example |
|---|---|
| Activity type | Outdoor Run |
| Recorded by | Apple Watch |
| Data source | Apple Health |
| Import method | Shortcuts |
| Recorded duration | 28 min |

Do not infer Apple Watch as the recording device merely because information came from Apple Health.

Apple Health may contain data originating from an iPhone, another application or another supported device.

Display only provenance actually available from the imported record.

### 5.12 Workout Notes

Below Activity Information, display a rounded Workout Notes card.

Header:

- Small outlined note/edit icon.
- Workout Notes title.

Body:

Comfortable pace throughout. Felt strong during the final mile.

The note should wrap naturally.

Do not truncate longer notes without providing access to the complete text.

For imported activities, these notes belong to MyGymFlow.

Editing the note must not modify the original Apple Health measurements.

### 5.13 Source-preservation footer

The reference includes a small muted footer:

Imported activity · Original measurements preserved.

Retain this treatment for imported activities.

Do not show it for purely manual records.

Ensure the footer is not obscured by the fixed bottom navigation.

### 5.14 Editing and contextual actions

For manually recorded cardio activities, support editing applicable recorded values and notes.

For imported activities, support editing MyGymFlow-owned annotations and applicable associations.

Do not present original imported measurements as freely editable manual fields.

An imported record may be updated through an authoritative import correction.

Preserve the distinction between:

- Imported source measurements.
- MyGymFlow annotations.
- Explicit manual measurements.
- Derived presentation values.

If manual measurement overrides are introduced later, preserve the original source value and label the override clearly.

Do not silently overwrite imported provenance.

---

## 6. Image 3 — Apple Health Activities

### 6.1 Purpose

Provide a dedicated library of imported Apple Health workout activities.

This screen allows the user to:

- Review import freshness.
- Request synchronization.
- Access historical import.
- Search imported activities.
- Filter by pairing state.
- Review suggested matches.
- Inspect paired and standalone activities.

This is not the full application integration settings page.

Detailed setup, credentials and permission instructions belong in the shared profile/settings integration experience.

### 6.2 Layout and reading order

| Position | Component |
|---|---|
| Top | Back navigation, Apple Health Activities title, overflow menu |
| First section | Import summary card |
| Second section | Search field |
| Third section | All / Needs Review / Paired segmented control |
| Fourth section | Needs Review section |
| Fifth section | Recent Activities |
| Bottom | Shared navigation with Train selected |

Use the full available application content width.

Do not reproduce the artificial outer black margins in the reference.

### 6.3 Header

Preserve:

- Back chevron.
- Cardio back-navigation label.
- Apple Health Activities title.
- Pink overflow icon.

The title may require responsive typography or available-width adjustments on narrow screens.

Do not allow the title to overlap the back control or overflow menu.

### 6.4 Import summary card

The first content card is a full-width rounded charcoal surface.

Upper content:

- Small grey watch illustration on the left.
- Apple Health heading.
- Last successful import timestamp.
- Import method metadata.

Reference text:

Last successful import: Today, 8:30 AM.

Imported via Shortcuts.

Below this information, display two equal-width actions.

Left:

- Filled dusty rose Sync Now button.

Right:

- Outlined Import History button.

Maintain the compact two-row structure.

Do not introduce an oversized Apple Health logo.

### 6.5 Import freshness

The displayed last successful import timestamp must come from actual successful ingestion results.

Do not update this timestamp when:

- The user merely presses Sync Now.
- A shortcut is opened but does not send data.
- An import request fails.
- A request is rejected before ingestion.
- The application has only checked for connectivity.

Distinguish:

- Last attempted import.
- Last successful import.
- Partial import result.
- Last observation time for individual measurements.
- Last successful workout import where relevant.

A successful steps-only import must not imply that all workout data is current.

The reference timestamp is illustrative and inconsistent with the evening activity displayed below it.

Use coherent timestamps in development fixtures.

### 6.6 Sync Now behavior

Sync Now should request execution of the configured Apple Shortcuts workflow where supported.

The exact supported launch mechanism must be verified on the owner's physical iPhone.

Possible interaction:

1. User presses Sync Now.
2. MyGymFlow opens the configured shortcut through a supported user-initiated mechanism.
3. The shortcut retrieves permitted supported health information.
4. The shortcut sends a bounded authenticated request.
5. The server validates and reconciles the submitted data.
6. MyGymFlow displays the resulting import status when available.

Launching the shortcut is not proof of a successful import.

Do not show a success notification until a corresponding successful import result exists.

Do not implement continuous browser polling merely to simulate live synchronization.

Use a bounded refresh strategy or refresh on application return where appropriate.

If Shortcuts is not configured, provide a setup path.

If the device cannot launch the shortcut, provide an honest explanation and manual instructions.

### 6.7 Import History action

For the initial implementation, interpret Import History as historical activity import.

This includes the planned Apple Health XML fallback.

The action opens an appropriate historical import workflow.

It should not directly initiate an unrestricted upload of the user's entire Apple Health export.

Provide clear scope and processing information.

The history of previous import attempts is a separate concern.

Expose previous import results through the overflow menu or shared integration settings.

If implementation testing shows that Import History is ambiguous, consider the clearer label Import Historical Data while preserving the visual button treatment.

### 6.8 Search field

Below the import summary card, display a full-width rounded search field.

Reference placeholder:

Search activities...

Use:

- Left-aligned search icon.
- Muted placeholder.
- Clear action when text is present.
- Existing search input conventions.

Search should support applicable imported activity names and normalized activity types.

Do not retrieve every historical imported record into the browser solely to perform filtering.

Use bounded and indexed queries where necessary.

### 6.9 Segmented control

Below search, display three horizontally arranged segments.

- All.
- Needs Review.
- Paired.

The selected segment uses a filled dusty rose background.

Inactive segments remain charcoal with readable text.

The Needs Review segment may contain a small count indicator.

The count must reflect the applicable authoritative pending-review dataset.

Do not use an oversized notification badge.

Search and filter state should remain consistent.

### 6.10 Pairing state semantics

Support three primary presentation states:

| State | Meaning |
|---|---|
| Needs Review | A plausible candidate match exists and requires a user decision |
| Paired | An active confirmed association exists |
| Standalone | No confirmed association is required or currently exists |

Standalone is a valid normal state.

Do not represent Standalone as a failed import.

Do not require the user to review every imported run or workout.

A rejected candidate may remain standalone while still allowing a future deliberate pairing.

Do not continuously recreate a rejected suggestion without meaningful new information.

### 6.11 Needs Review section

Below the segmented control, display:

Needs Review · 1

Use restrained secondary typography.

The reference contains one prominent rounded imported activity card.

Preserve its internal hierarchy.

#### Imported activity header

Left:

- Small watch and strength activity illustration.

Center:

- Traditional Strength Training.
- Wed, Dec 30 · 6:02 PM · 1h 11m.
- 412 kcal · 118 bpm avg.

Upper-right:

- Small Possible match indicator.

The status indicator must not imply that pairing has already occurred.

#### Suggested match preview

Inside the imported activity card, display a nested tinted rounded panel.

The reference uses a horizontal arrangement.

Left:

- Small Suggested Gym Workout label.

Right:

- Small dumbbell icon.
- Upper Body — Push Day.
- 6:00 PM · 1h 12m.

A thin divider separates the label and candidate information.

Preserve this nested comparison structure.

On narrower screens, allow the label and candidate to stack if necessary.

Prefer the product terminology Suggested Workout over introducing a separate gym-workout entity.

#### Review Match action

Place a full-width filled dusty rose Review Match button at the bottom of the card.

Selecting it opens the Pair Activity confirmation interface.

It must not immediately create a pairing.

### 6.12 Multiple possible matches

The reference shows one candidate.

The implementation must support cases where multiple plausible candidates exist.

Do not automatically choose a confirmed match.

The preview may display the most relevant suggested candidate.

The review workflow must allow selection of another eligible workout.

If there is insufficient evidence to prioritize a candidate, show an appropriate multiple-candidate review state.

Do not display invented confidence percentages.

### 6.13 Recent Activities section

Below Needs Review, display a Recent Activities heading.

Use compact vertically stacked rounded cards.

#### Outdoor Run

Reference content:

- Running shoe outline.
- Outdoor Run.
- Tue, Dec 29 · 28 min · 3.2 mi · 310 kcal.
- Standalone status.
- Navigation chevron.

#### Functional Strength Training

Reference content:

- Watch and strength illustration.
- Functional Strength Training.
- Mon, Dec 28 · 56 min · 365 kcal.
- Paired status.
- Small link icon.
- Navigation chevron.

The status treatment should be compact and subordinate to the activity identity.

### 6.14 Activity navigation

Selecting a standalone imported activity opens the appropriate imported activity detail view.

Selecting a paired activity opens an appropriate detail view that exposes the confirmed association.

The user should be able to navigate to the corresponding MyGymFlow workout.

Do not create a second independent completed workout merely because the imported record is visible in this management library.

### 6.15 Filter behavior

All:

- Pending-review activities may appear in their dedicated section.
- Remaining activities appear in the recent activity list.
- Do not render the same imported record twice in the same filtered result.

Needs Review:

- Show only activities requiring a matching decision.

Paired:

- Show only activities with confirmed associations.

Search should operate within the selected filter.

Support empty results and clear-filter actions.

Use bounded pagination or incremental loading for larger histories.

### 6.16 Overflow actions

Potential supported overflow actions include:

- Apple Health setup.
- Historical import.
- Previous import results.
- Refresh activity list.
- Relevant help information.

Do not include unsupported actions merely because an overflow icon exists.

Credential creation, rotation and revocation belong to the shared integration settings workflow.

---

## 7. Image 4 — Pair Activity

### 7.1 Purpose

Provide an explicit confirmation interface before combining the presentation of a MyGymFlow workout and an imported Apple Health activity.

The user must understand:

- Which two records are involved.
- Why they are considered possible matches.
- Which information will be enriched.
- Which original information will remain unchanged.
- How to keep the records separate.

### 7.2 Presentation

Use a large rounded bottom sheet over the dimmed Apple Health Activities screen.

The sheet should use the same component family as:

- Exercise filters.
- Schedule Workout.
- Rest Timer.
- Manage Exercise.

Preserve:

- Large rounded upper corners.
- Small centered drag handle.
- Subtle backdrop dimming.
- Centered Pair Activity title.
- Circular close action in the upper-right.

Do not render another bottom navigation bar inside the sheet.

The underlying application navigation must not remain interactable while the modal is open.

### 7.3 Sheet layout

Preserve the reference order.

1. Drag handle and header.
2. Introductory explanation.
3. MyGymFlow workout comparison card.
4. Centered Suggested match connector.
5. Apple Health activity comparison card.
6. Match-reason indicators.
7. After Pairing explanation card.
8. Choose Another Workout action.
9. Pair Workouts primary action.
10. Keep Separate secondary action.

The sheet may occupy most of the mobile viewport.

Do not require all content to fit without scrolling.

Use safe-area-aware spacing and a scrollable content region.

The primary and secondary actions must remain accessible.

### 7.4 Introductory explanation

Reference text:

Combine your recorded workout with matching Apple Health activity metrics.

Use concise muted secondary typography.

Do not introduce lengthy technical explanations before the comparison cards.

### 7.5 MyGymFlow workout comparison card

The upper comparison card represents the manually recorded workout.

Use a full-width rounded charcoal surface.

Upper-left source label:

MyGymFlow Workout.

Below the source label:

- Pink dumbbell illustration.
- Upper Body — Push Day title.
- Wednesday, Dec 30 · 6:00 PM – 7:12 PM.

Below the identity, display three horizontally arranged metric columns.

| Metric | Example |
|---|---|
| Duration | 1h 12m |
| Exercises | 6 |
| Working Sets | 18 |

Use prominent values and smaller muted labels.

Below the metrics, display:

12,435 lb volume · 1 PR.

Use a small contextual icon.

The displayed values must come from the authoritative recorded session and existing workout-statistics logic.

Do not calculate volume using planned rather than completed sets.

### 7.6 Suggested match connector

Between the two cards, display the reference's centered relationship indicator.

Visual structure:

- Thin vertical connecting line.
- Small rounded tinted status surface.
- Link icon.
- Suggested match label.

The connector should visually communicate that the records may represent the same physical workout.

It must not imply that the association is already confirmed.

Do not display an arbitrary match-confidence percentage.

Use a reusable CSS or SVG connector rather than a static screenshot.

### 7.7 Apple Health activity comparison card

The lower comparison card represents the imported activity.

Upper-left source label:

Apple Health Activity.

Below the source label:

- Watch outline illustration.
- Traditional Strength Training title.
- Wednesday, Dec 30 · 6:02 PM – 7:13 PM.

Below the identity, display three horizontally arranged metric columns.

| Metric | Example |
|---|---|
| Duration | 1h 11m |
| Active Energy | 412 kcal |
| Avg HR | 118 bpm |

Preserve the same card styling as the upper comparison card.

The cards should feel related without losing their distinct source identities.

Do not force the Apple Health duration to match the MyGymFlow duration.

### 7.8 Source duration differences

The reference deliberately contains different timestamps.

MyGymFlow:

- Start: 6:00 PM.
- End: 7:12 PM.
- Duration: 72 minutes.

Apple Health:

- Start: 6:02 PM.
- End: 7:13 PM.
- Duration: 71 minutes.

These differences are normal.

The user may start or stop the watch workout slightly before or after the MyGymFlow session.

Preserve both sets of timestamps.

Do not overwrite either record to make the values identical.

### 7.9 Match-reason indicators

Below the comparison cards, display a compact row of match reasons.

Reference:

- Same date.
- Overlapping workout times.
- Compatible activity type.

Use small pink check icons and muted labels.

These reasons must be calculated from actual candidate information.

Do not hardcode all three reasons as true.

For example, an overnight workout may overlap substantially even though its displayed local calendar date differs.

Allow the reason indicators to wrap on narrow devices.

Do not shrink them to unreadable text.

### 7.10 After Pairing explanation card

Below the match reasons, display a full-width rounded information card.

Header:

- Link icon.
- After Pairing title.
- Optional information icon.

Body:

- Your exercises, sets and weights remain unchanged.
- Apple Health adds energy and heart-rate information.
- Both recorded durations are preserved.

These statements should adapt to the actual available imported measurements.

Do not promise heart-rate enrichment if no heart-rate data exists.

Do not promise energy enrichment if active energy is unavailable.

The explanation should remain concise.

### 7.11 Choose Another Workout

Display a centered dusty rose text action below the explanation card.

Label:

Choose Another Workout.

Selecting this action opens an eligible workout selection interface.

The selector should:

- Prioritize plausible matching candidates.
- Display workout name, date, time and duration.
- Support selecting another compatible completed workout.
- Exclude workouts already paired to a different imported activity unless the existing association is explicitly resolved.
- Preserve the currently selected imported activity.

Do not automatically pair a newly selected candidate.

Return to the comparison and confirmation step.

### 7.12 Pair Workouts primary action

Use a full-width filled dusty rose button.

Label:

Pair Workouts.

This is the explicit confirmation action.

On selection:

1. Validate the authenticated owner.
2. Validate the imported activity.
3. Validate the selected MyGymFlow session.
4. Verify eligibility and existing associations.
5. Create the confirmed association transactionally.
6. Refresh affected activity summaries.
7. Present a successful paired state only after confirmation from the server.

Disable repeated submission while the operation is pending.

Retries must not create duplicate associations.

If the operation fails, retain the selected comparison and allow retry.

Do not close the sheet and report success before the operation succeeds.

### 7.13 Keep Separate secondary action

Below Pair Workouts, display a full-width outlined button.

Label:

Keep Separate.

This action explicitly rejects the currently suggested association.

It must:

- Preserve the imported activity.
- Preserve the MyGymFlow workout.
- Avoid creating an association.
- Resolve or suppress the rejected suggestion.
- Allow future deliberate pairing.

Keep Separate is not a delete action.

Closing the sheet through the X button or dismiss gesture is different from Keep Separate.

Dismissal should leave the matching decision unresolved.

### 7.14 Successful pairing presentation

After a successful pairing:

- Update the imported activity status to Paired.
- Remove the resolved candidate from Needs Review.
- Update the pending-review count.
- Expose the association in the relevant MyGymFlow Workout Details screen.
- Make imported measurements available in the combined presentation.
- Refresh affected Today, Calendar and Progress summaries.

Do not create an additional duplicate historical workout.

A successful pairing does not mean Apple Health has verified the user's recorded lifting performance.

---

## 8. Apple Health integration architecture

### 8.1 Existing architectural direction

Continue using the integration direction established in GENERAL_DESIGN_AND_TODAY.md.

Preferred initial method:

Apple Shortcuts.

Historical import and fallback:

Apple Health XML.

Deferred:

Native iOS companion application and direct HealthKit integration.

A browser-based PWA cannot directly access the native HealthKit store.

Do not design application functionality around direct browser access to Apple Watch sensors.

### 8.2 Proposed data flow

```text
Apple Watch / supported health source
                |
                v
           Apple Health
                |
                v
    Apple Shortcuts or XML import
                |
                v
      Validated ingestion workflow
                |
                v
       Supabase PostgreSQL storage
                |
                v
   Normalized imported activity records
                |
                v
      Candidate matching and review
                |
                v
        Confirmed pairing, if chosen
                |
                v
 Today / Train / Calendar / Progress
```

Normal operation must not require either development PC to remain powered on.

Do not introduce a persistent background server solely for health imports.

### 8.3 Shortcuts feasibility boundary

The exact available Apple Shortcuts actions, accessible health measurements and workout retrieval capabilities must be tested on the owner's physical device.

Do not assume that all measurements visible inside Apple Health are accessible through Shortcuts.

In particular, verify:

- Completed workout retrieval.
- Workout activity type.
- Start and end timestamps.
- Duration.
- Available source identifiers.
- Active energy.
- Distance.
- Heart-rate summaries.
- Recording-device provenance.
- Permission handling.
- Repeated import behavior.
- Supported shortcut launch behavior.
- Locked and unlocked execution behavior.

The minimum release requirement remains reliable supported import functionality under verified device conditions, with honest limitations.

Guaranteed real-time synchronization is not required.

If Shortcuts cannot retrieve completed workouts reliably, retain Shortcuts for supported daily health metrics and use the XML fallback for workout history.

### 8.4 Import scheduling

Reuse the existing proposed iPhone-side automation strategy.

Potential triggers include:

- Manual invocation.
- Supported workout-end automation.
- Periodic waking-hour automation.
- Morning catch-up.
- End-of-day reconciliation.

The exact schedule remains subject to physical-device testing.

Do not introduce a permanently running shortcut loop.

Do not use Vercel server execution to simulate direct access to the user's phone health store.

### 8.5 Bounded imports

Import compact batches of relevant supported information.

Do not transmit the entire Apple Health database during every synchronization.

Use:

- Bounded lookback windows.
- Supported metric scopes.
- Versioned payloads.
- Request or batch identifiers.
- Explicit units.
- Observation timestamps.
- Source identifiers where available.
- Validated activity types.

A subsequent reconciliation import should be able to recover delayed workout information without duplicating previously imported records.

---

## 9. Historical XML import

### 9.1 Purpose

XML import provides:

- Initial historical data ingestion.
- Recovery of missed activities.
- A fallback when Shortcuts lacks required capabilities.
- Historical reconciliation.

Do not require repeated full-history XML uploads for normal daily use.

### 9.2 Privacy and processing

Apple Health exports may contain significantly more sensitive information than MyGymFlow requires.

Process only approved relevant categories.

Do not import unrelated health information.

Prefer processing approaches that avoid retaining the original raw export.

Investigate client-side parsing and bounded normalized batch submission where practical.

Large XML exports may exceed browser memory, hosting request-size or execution-duration constraints.

Verify the chosen implementation against realistic synthetic export sizes before release.

Do not load arbitrarily large XML files into memory without safeguards.

If an archive-based import is supported, validate archive contents and enforce decompression limits.

Use safe XML parsing practices.

Do not resolve external entities or fetch external resources from imported XML.

### 9.3 Import workflow

A historical import workflow should support:

- Selecting an appropriate export file.
- Validating the file.
- Identifying supported data categories.
- Selecting or confirming import scope.
- Processing bounded batches.
- Reporting accepted, duplicate, updated and rejected records.
- Recovering safely from partial failure.

Do not require every historical import to be one enormous database transaction.

Each bounded batch should have well-defined transactional behavior.

Retries must be idempotent.

### 9.4 Original export handling

Do not store raw Apple Health exports in:

- The public repository.
- Git history.
- Application logs.
- Public asset directories.
- Unnecessary cloud storage.

Do not retain original exports by default.

The normalized imported records and necessary provenance should be sufficient for normal application functionality.

---

## 10. Data model and ownership

### 10.1 Architectural separation

Maintain distinct concepts for:

1. Reusable routines.
2. Scheduled workout plans.
3. MyGymFlow-recorded workout sessions.
4. Imported external activity records.
5. Confirmed activity associations.
6. Import execution metadata.

Do not collapse all six concepts into one overloaded record.

Reuse existing entities where their responsibilities genuinely overlap.

Do not introduce duplicate strength and cardio session systems unnecessarily.

### 10.2 Conceptual imported activity model

The following is a conceptual field inventory, not a finalized migration.

| Field concept | Purpose |
|---|---|
| Internal activity ID | Stable MyGymFlow identity |
| Owner ID | Authenticated ownership |
| Source platform | Apple Health or another future approved source |
| Source activity identifier | External identity when available |
| Source activity type | Original source classification |
| Normalized activity type | MyGymFlow classification |
| Recording device/source | Available provenance |
| Import method | Shortcuts or XML |
| Start timestamp | Actual source start |
| End timestamp | Actual source end |
| Duration | Source-reported duration |
| Distance | Optional recorded distance |
| Active energy | Optional active calories |
| Average heart rate | Optional summary |
| Maximum heart rate | Optional summary |
| Other supported metrics | Explicitly supported optional values |
| First imported timestamp | Initial ingestion time |
| Last reconciled timestamp | Latest relevant reconciliation |
| User notes | MyGymFlow-owned annotation, potentially separate |
| Revision metadata | Support source corrections and reconciliation |

Avoid storing unrestricted arbitrary health payloads merely for future flexibility.

Preserve only information necessary for supported functionality.

Exact table names, columns and constraints should be decided during implementation review.

### 10.3 Manual cardio performance

Manual cardio measurements should belong to the existing workout/session architecture or an appropriate related cardio-performance entity.

Do not represent a run as a fabricated weight-and-repetitions exercise.

The model must distinguish:

- Planned targets.
- Actual recorded measurements.
- Optional missing measurements.
- Source-provided measurements.
- Derived presentation metrics.

Use the existing owner-scoped relationship conventions.

### 10.4 Conceptual pairing model

A confirmed association should identify:

- Owner.
- MyGymFlow session.
- Imported activity.
- Confirmation timestamp.
- Necessary association metadata.

Initially support:

- At most one confirmed imported activity per MyGymFlow session.
- At most one confirmed MyGymFlow session per imported activity.

This is the existing MVP one-to-one pairing direction.

Do not introduce multi-part workout pairing until a demonstrated requirement justifies it.

### 10.5 Pairing constraints

Enforce pairing eligibility at the database and server-operation levels.

Use appropriate:

- Foreign keys.
- Owner-aware relationships.
- Unique constraints.
- Transactional operations.
- Row Level Security.

A user must not be able to pair their workout with another owner's imported activity.

Do not rely on client-side filtering as the security boundary.

Concurrent pairing requests must not bypass uniqueness requirements.

### 10.6 Candidate decision state

Keep confirmed associations distinct from candidate suggestions.

Candidate suggestions may be calculated from eligible records rather than permanently storing every possible candidate combination.

Persist sufficient decision information to prevent repeatedly presenting an explicitly rejected suggestion.

A minimal rejected-candidate relationship or equivalent decision mechanism may be appropriate.

Avoid creating a complex matching subsystem with numerous tables before it is justified.

### 10.7 Canonical units

Continue using the established canonical storage conventions.

| Measurement | Canonical representation |
|---|---|
| Resistance and body mass | Kilograms |
| Distance | Meters |
| Duration | Seconds or another consistently defined canonical duration unit |
| Speed | Meters per second |
| Active energy | Kilocalories |
| Heart rate | Beats per minute |
| Incline | Explicitly defined percentage |
| Timestamps | UTC with relevant local-day/timezone context |

Use shared conversion utilities.

Display miles, kilometers, pounds or kilograms according to user preferences.

Do not store separate independent imperial and metric versions of the same measurement.

---

## 11. Import normalization and deduplication

### 11.1 Import deduplication versus workout pairing

These are different operations.

Import deduplication prevents repeated ingestion of the same external activity.

Workout pairing associates an imported activity with an independently recorded MyGymFlow workout.

Do not treat them as the same operation.

A repeated Shortcut import should not require the user to confirm the same activity again.

A newly imported activity that resembles a manual workout may require explicit pairing confirmation.

### 11.2 Stable source identity

Prefer reliable external activity identifiers when available.

Verify whether identifiers remain consistent across:

- Repeated Shortcuts executions.
- Historical XML imports.
- Source corrections.
- Different supported import mechanisms.

Do not assume that Shortcuts and XML expose identical identifiers.

### 11.3 Fallback reconciliation

Where stable shared identifiers are unavailable, use cautious normalized reconciliation based on available information such as:

- Owner.
- Source.
- Activity type.
- Start timestamp.
- End timestamp.
- Duration.
- Recording provenance.

Do not assume that identical timestamps alone prove two records are identical.

Avoid destructive merging of ambiguous records.

Use explicit review or another conservative reconciliation path when necessary.

### 11.4 Idempotent ingestion

Replaying the same accepted import request must not create duplicate activity records.

Use appropriate:

- Request identifiers.
- Unique constraints.
- Transactional upserts.
- Normalization rules.
- Reconciliation checks.

A temporary network failure followed by retry must not produce a second completed workout.

### 11.5 Source corrections

A later authoritative import may correct a previously imported measurement.

Support updating the relevant normalized source record without creating a duplicate.

Preserve confirmed associations where the underlying activity identity remains valid.

Do not infer that an activity was deleted merely because it was absent from a partial or bounded import.

Deletion reconciliation requires explicit supported evidence or user action.

---

## 12. Candidate matching logic

### 12.1 Objective

Identify plausible associations between independently recorded MyGymFlow sessions and imported Apple Health activities.

Matching should reduce manual effort without silently combining unrelated workouts.

### 12.2 Candidate eligibility

Initially consider:

- Same authenticated owner.
- Completed eligible MyGymFlow session.
- Imported activity not already paired elsewhere.
- MyGymFlow session not already paired elsewhere.
- Compatible activity classification.
- Relevant temporal proximity or overlap.

A scheduled routine alone is not a completed workout.

Do not fabricate completed sets from a schedule to create a matching candidate.

### 12.3 Time comparison

Compare actual recorded timestamps.

Use UTC timestamps for interval calculations.

Use local dates for user-facing presentation and appropriate candidate context.

Conceptual overlap calculation:

```text
overlapStart = later of the two start timestamps
overlapEnd   = earlier of the two end timestamps

overlapDuration = maximum of zero and
                  overlapEnd - overlapStart
```

Candidate relevance may consider:

- Overlap duration.
- Relative overlap.
- Start-time difference.
- End-time difference.
- Duration similarity.
- Compatible activity type.

Do not require identical timestamps.

Do not exclude valid overnight matches solely because their displayed dates differ.

### 12.4 Reference matching example

MyGymFlow session:

- 6:00 PM – 7:12 PM.
- 72 minutes.

Imported Apple Health activity:

- 6:02 PM – 7:13 PM.
- 71 minutes.

The overlapping interval is:

6:02 PM – 7:12 PM.

Overlap duration:

70 minutes.

This provides strong temporal evidence for suggesting a match.

It is not proof that the records represent the same physical workout.

### 12.5 Matching thresholds

Do not finalize arbitrary matching thresholds solely from the mockup.

Use representative synthetic fixtures and physical-device observations to establish practical candidate windows.

Keep the initial matching algorithm understandable and deterministic.

Do not introduce:

- AI-based workout matching.
- Machine-learning infrastructure.
- External similarity services.
- Paid matching APIs.

Simple time and activity-type comparisons are sufficient for the initial product.

### 12.6 Manual confirmation

Every initial pairing requires explicit user confirmation.

Do not automatically create associations based on a high candidate score.

Do not display confidence percentages unless a meaningful calibrated system exists, which is not required for the initial version.

---

## 13. Combined presentation and double-counting prevention

### 13.1 Fundamental rule

Pairing enriches the presentation of a workout.

It does not destroy either underlying record.

A paired MyGymFlow session and imported Apple Health activity represent one logical workout for relevant user-facing activity totals.

### 13.2 Source authority

For a paired strength workout:

| Information | Preferred authority |
|---|---|
| Exercises | MyGymFlow |
| Sets | MyGymFlow |
| Repetitions | MyGymFlow |
| Resistance | MyGymFlow |
| Working-set volume | MyGymFlow calculations |
| Personal records | MyGymFlow calculations |
| Workout notes | MyGymFlow |
| Manual session duration | MyGymFlow |
| Watch-recorded duration | Apple Health |
| Imported active energy | Apple Health |
| Imported heart rate | Apple Health |

Preserve both durations.

Do not replace manual lifting information with imported physiological data.

### 13.3 Paired cardio measurements

For paired cardio activities, multiple sources may provide distance, duration or energy.

Do not blindly sum the two sources.

Establish a consistent metric-selection policy during implementation.

A reasonable initial direction is:

- Preserve manual measurements.
- Preserve imported measurements.
- Prefer the explicitly designated authoritative measurement for aggregate calculations.
- Label the displayed source.
- Allow users to inspect source differences.

Do not silently switch the displayed measurement between sources on every refresh.

### 13.4 Activity count

Example:

- One MyGymFlow strength session.
- One imported Apple Watch strength activity.
- One confirmed association.

The combined workout count is one, not two.

Both underlying records remain available in their appropriate management contexts.

### 13.5 Duration

Do not add the 72-minute MyGymFlow duration and the 71-minute Apple Watch duration.

The workout did not necessarily last 143 minutes.

For strength-training duration summaries, use the established authoritative session-duration policy.

Expose the watch-recorded duration separately when relevant.

For cardio, use the applicable designated measurement source.

### 13.6 Energy

Do not sum duplicate manual and imported active-energy measurements for the same physical workout.

Also distinguish daily Apple Health active-energy totals from individual workout energy.

Daily cumulative energy may already include recorded workout energy.

Do not add workout energy to an authoritative daily active-energy total without an explicit non-overlapping aggregation policy.

### 13.7 Pending matches

Before confirmation, the application does not know with certainty whether the records represent the same workout.

Do not silently discard either record.

Provide visible pending-review information where relevant.

Avoid presenting an uncertain aggregate as definitively deduplicated.

A consistent initial policy is to retain unconfirmed records as separate activities until the user confirms pairing, while exposing the unresolved review state.

This policy should be validated against the existing Today summary requirements.

### 13.8 Cross-tab consistency

Today, Train, Calendar and Progress must consume consistent activity-summary logic.

Do not implement separate double-counting rules in each page component.

Centralize the relevant normalization, association and aggregation logic in shared server-side services or reusable domain utilities.

---

## 14. Unpairing and historical corrections

### 14.1 Unpairing

Provide a reversible Unpair Activity action from the relevant paired detail experience.

Unpairing should:

- Remove or deactivate the confirmed association.
- Preserve the MyGymFlow session.
- Preserve the imported activity.
- Preserve original measurements.
- Preserve notes according to their ownership.
- Recalculate affected summaries.
- Update pairing status.

Do not delete either source record.

### 14.2 Incorrect pairing

If the user paired the wrong workout:

1. Allow the incorrect association to be resolved.
2. Preserve both records.
3. Allow another eligible workout to be selected.
4. Require explicit confirmation of the new association.

Do not silently move an existing pairing to a different workout.

### 14.3 Historical workout edits

If a paired MyGymFlow workout is edited, preserve its association unless an explicit action or relevant eligibility issue requires review.

Changes to sets, repetitions and weights must update the existing workout calculations.

Changes to timestamps may make the original match less plausible.

Do not silently reassign the imported activity to another workout.

Where necessary, flag the association for review.

### 14.4 Source updates

If a later import corrects Apple Health measurements, update the relevant imported record.

The combined presentation should reflect the corrected source measurements.

Do not modify manual lifting records.

### 14.5 Deletion

Deleting a MyGymFlow session must not silently delete the original imported Apple Health activity.

Deleting an imported record from MyGymFlow must not imply deletion from the native Apple Health store.

Define explicit local removal and re-import behavior before implementing imported-record deletion.

Avoid repeated reappearance of deliberately removed records without an understandable reconciliation policy.

---

## 15. Shared assets and illustration requirements

### 15.1 Cardio asset inventory

Prepare reusable assets for:

| Asset | Primary use |
|---|---|
| Treadmill walking human figure | Incline cardio routines and activity cards |
| Running shoe, detailed | Cardio routine and detail identity |
| Running shoe, compact outline | History and navigation previews |
| Cycling illustration | Cycling activity |
| Stair climber illustration | Stair-climbing activity |
| Elliptical illustration | Elliptical activity |
| Rowing illustration | Rowing activity |
| Walking illustration | Walking activity |
| Decorative curved route | Outdoor run presentation |
| Watch outline | Apple Health activity source |
| Watch and dumbbell combination | Imported strength activity |
| Generic cardio placeholder | Unsupported or custom activity |

Use existing matching assets before creating additional variants.

### 15.2 Illustration style

The treadmill and shoe illustrations in Image 1 establish the desired level of detail.

Use:

- Recognizable human or equipment silhouettes.
- Several restrained shades of grey.
- Clean contours.
- Transparent backgrounds.
- Consistent proportions.
- Minimal unnecessary anatomical detail.

Avoid:

- Photorealistic human figures.
- Muscle-fiber diagrams.
- White illustration tiles.
- Inconsistent stock illustration styles.

### 15.3 Asset reuse

Use one authoritative asset mapping for activity types.

Do not hardcode different illustration paths across individual pages.

Where an existing detailed illustration remains readable at small sizes, reuse it.

Create a simpler variant only when necessary for legibility or established icon conventions.

Do not duplicate every illustration solely to create a separate landing-page version.

### 15.4 Standard interface icons

Reuse the established interface icon library for:

- Back chevron.
- Navigation chevron.
- Plus.
- Play.
- Clock.
- Distance.
- Pace.
- Flame.
- Heart.
- Search.
- Link.
- Unlink.
- Notes.
- Information.
- Checkmark.
- Overflow menu.
- Close.

Use custom illustrations primarily for distinctive activity graphics.

Do not manually recreate standard icons without a visual or functional reason.

### 15.5 Decorative route asset

Create one or a small number of reusable generic curved route SVGs.

Use dusty rose styling through appropriate theme tokens.

The asset may include small endpoint circles.

It must not encode real coordinates or resemble an actual recorded route map.

### 15.6 Licensing and publication

Review the licensing and provenance of generated or third-party assets before adding them to the public repository.

Do not include real personal health screenshots as design fixtures.

Optimize SVG and raster assets.

Do not load oversized image files for small list icons.

---

## 16. Navigation and cross-feature integration

### 16.1 Canonical bottom navigation

Use the existing shared navigation component.

The five tabs remain:

| Tab | Canonical icon |
|---|---|
| Today | Home |
| Train | Dumbbell |
| Nutrition | Apple fruit |
| Calendar | Calendar |
| Progress | Ascending vertical bars |

Train is selected throughout the standard Batch 6 pages.

Images 2 and 3 introduce filled inactive icon variants.

Do not reproduce these inconsistencies.

Preserve the canonical inactive and selected icon treatments established by the approved shared application shell.

### 16.2 Navigation relationships

Conceptual navigation:

```text
Train
  |
  +-- Cardio Hub
        |
        +-- Cardio Routine Details
        |
        +-- Start Cardio
        |
        +-- Manual Activity Logging
        |
        +-- Cardio Activity Details
        |
        +-- Workout History (Cardio filter)
        |
        +-- Apple Health Activities
              |
              +-- Imported Activity Details
              |
              +-- Pair Activity
              |
              +-- Historical Import
              |
              +-- Integration Settings
```

These are conceptual screen relationships rather than finalized Next.js route paths.

Use the existing App Router conventions.

Do not create unnecessary route duplication.

### 16.3 Today integration

Today should be able to display:

- Planned cardio activities.
- Active cardio sessions.
- Completed cardio activities.
- Imported standalone workouts.
- Paired completed workouts.
- Relevant pending matching information.

Do not introduce a second independent Today activity dataset.

### 16.4 Calendar integration

Completed cardio activities appear on the appropriate historical activity date.

Scheduled cardio routines appear as planned activities.

Imported activity timestamps must determine their historical placement.

Pairing should update the presentation without creating a duplicate completed calendar entry.

### 16.5 Progress integration

The normalized cardio dataset should support future:

- Cardio frequency.
- Total cardio duration.
- Distance trends.
- Running pace trends.
- Speed trends.
- Available heart-rate summaries.
- Activity-specific historical comparisons.

Do not implement all analytics solely because Batch 6 is visually approved.

Detailed Progress functionality belongs to the Progress design and implementation phases.

---

## 17. Technical implementation direction

### 17.1 Existing technology stack

Continue using the established MyGymFlow architecture.

Frontend:

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Existing shared UI components.
- Existing icon library.
- Existing animation conventions.
- Optimized SVG and illustration assets.

Backend:

- Existing Next.js server architecture.
- Supabase PostgreSQL.
- Supabase Auth.
- Row Level Security.
- Existing repository and service conventions.
- Existing validation conventions.

No additional backend platform is required.

### 17.2 Suggested component responsibilities

Potential reusable components include:

| Component concept | Responsibility |
|---|---|
| CardioHub | Compose cardio overview sections |
| CardioWeeklySummary | Display derived weekly metrics |
| CardioRoutineCard | Present saved cardio routine targets |
| ActivityHistoryCard | Shared historical activity preview |
| ActivityMetricCard | Display one measurement |
| ActivitySourceIndicator | Display actual provenance |
| HeartRateSummary | Display available summary measurements |
| ActivityInformationCard | Display source and activity metadata |
| ActivityNotesCard | Display and edit user annotations |
| AppleHealthImportSummary | Display import status and actions |
| ImportedActivityCard | Present an imported activity |
| PairingStatusIndicator | Display association state |
| SuggestedMatchPreview | Present candidate information |
| PairActivitySheet | Compare and confirm association |
| WorkoutComparisonCard | Present source-specific comparison data |
| MatchReasonIndicators | Display calculated matching reasons |

Names are illustrative.

Follow existing project conventions rather than creating every proposed component automatically.

Extract components when they provide meaningful reuse or simplify page responsibilities.

Avoid excessive abstraction.

### 17.3 Domain responsibilities

Keep the following logic outside purely presentational components:

- Activity normalization.
- Unit conversion.
- Weekly aggregation.
- Derived pace and speed.
- Import deduplication.
- Candidate matching.
- Pairing eligibility.
- Pairing transactions.
- Combined activity summaries.
- Source measurement selection.

Use understandable typed interfaces and shared domain utilities.

Do not duplicate these calculations across multiple React pages.

### 17.4 Server operations

Use the existing authenticated server-operation architecture for:

- Manual cardio creation.
- Historical cardio editing.
- User note updates.
- Candidate retrieval.
- Pairing confirmation.
- Pairing rejection.
- Unpairing.
- Imported activity queries.

Apple Shortcuts ingestion requires an appropriate external HTTP endpoint because the caller is outside the authenticated browser application.

Do not create unnecessary public HTTP endpoints for internal application actions.

Document external endpoint contracts when introduced.

### 17.5 Database transactions

Use transactional operations for mutations requiring multiple related changes.

Examples:

- Confirming a pairing.
- Replacing an explicitly resolved association.
- Reconciling an import batch.
- Completing a workout with related performance records.

Do not rely on a sequence of unrelated browser-side database requests to maintain cross-record consistency.

Use database constraints to protect invariants even when requests are concurrent or retried.

### 17.6 State and caching

Preserve the existing private authenticated data handling conventions.

Do not publicly cache user health or workout information.

Use client-side state for:

- Open or closed sheets.
- Search input.
- Selected filters.
- Candidate selection.
- Form drafts.
- Pending interaction state.

Use persisted authoritative data for:

- Imported activities.
- Confirmed associations.
- Completed workouts.
- Import outcomes.
- User-owned historical annotations.

Reuse the approved local active-workout persistence mechanism for unfinished cardio sessions.

Do not introduce full offline Apple Health ingestion or offline pairing as an initial requirement.

Pairing can require connectivity because it is an authoritative relationship mutation.

A failed pairing request should preserve the selected comparison and provide retry.

---

## 18. Security and privacy

### 18.1 Owner isolation

All cardio records, imported activities, notes, associations and import metadata are private user data.

Enforce ownership using:

- Verified authenticated identity.
- Owner-scoped queries.
- Row Level Security.
- Appropriate database grants.
- Owner-aware foreign keys.
- Server-side validation.

Test anonymous denial and foreign-owner denial.

Do not rely solely on the user interface to hide another user's data.

### 18.2 Shortcut authentication

Use the previously established dedicated scoped ingestion credential direction.

The credential should be:

- High entropy.
- Revocable.
- Associated with one authenticated owner.
- Limited to the approved ingestion purpose.
- Stored securely using a hashed server-side representation.

Do not embed:

- Supabase service-role keys.
- Database passwords.
- Account passwords.
- Administrative credentials.

Send the ingestion credential through an appropriate authorization header rather than URL query parameters.

The server derives the owner from the validated credential.

Do not trust a submitted owner ID.

### 18.3 Ingestion validation

Validate:

- Supported payload schema version.
- Request size.
- Supported metric scope.
- Activity type.
- Timestamp consistency.
- Numeric finiteness.
- Applicable measurement ranges.
- Source identifier format.
- Batch size.
- Replay and retry behavior.

Reject malformed or unauthorized requests safely.

Do not expose sensitive provider or database error details.

### 18.4 Logging

Application logs may contain sanitized operational information such as:

- Request outcome.
- Accepted record count.
- Duplicate record count.
- Rejected record count.
- Processing duration.
- Sanitized failure category.

Do not log:

- Raw health payloads.
- Personal workout notes.
- Complete Apple Health exports.
- Ingestion tokens.
- Database credentials.
- Unnecessary individual physiological measurements.

### 18.5 Data minimization

Import only the information required by approved MyGymFlow functionality.

Do not collect:

- GPS coordinates.
- Actual route files.
- Unrelated health categories.
- Continuous physiological data without an approved requirement.
- Unnecessary device identifiers.

Do not introduce location permissions for decorative route illustrations.

---

## 19. Free-tier sustainability and performance

### 19.1 Infrastructure constraints

Remain within the existing Supabase Free and Vercel Hobby architectural direction.

No additional paid service is required by this design.

Actual usage must be measured during implementation.

Do not assume that free-tier limits are unlimited or permanently unchanged.

### 19.2 Efficient ingestion

Prefer:

- One bounded request per import batch where practical.
- Compact normalized payloads.
- Batched database writes.
- Idempotent reconciliation.
- Bounded recent-history lookback.
- Explicit historical import workflows.

Avoid:

- Sending every historical activity during every sync.
- One HTTP request per health measurement.
- Repeated full-history scans.
- Continuous polling.
- Unnecessary realtime subscriptions.
- Per-second server timer updates.

### 19.3 Efficient activity retrieval

Use:

- Owner and date-bounded queries.
- Appropriate database indexes.
- Pagination.
- Shared summary calculations.
- Selective detail retrieval.
- Optimized illustration assets.

Potential indexes should support actual query patterns involving:

- Owner.
- Activity date.
- Activity type.
- External source identity.
- Pairing relationships.

Do not create numerous speculative indexes without understanding their query benefit and write overhead.

### 19.4 Candidate matching efficiency

Restrict candidate matching to relevant eligible records within a reasonable temporal scope.

Do not compare every imported activity against every historical MyGymFlow workout.

Do not introduce a dedicated search cluster, vector database or background matching service.

The expected personal-use workload should be supportable through ordinary indexed PostgreSQL queries and straightforward application logic.

### 19.5 Client performance

Do not load all activity illustrations, historical details and import records on every Train page visit.

Use appropriately sized assets and bounded data retrieval.

Keep interaction feedback immediate where practical.

Avoid large client bundles for functionality that can be implemented through existing components and simple utilities.

---

## 20. Disaster recovery integration

The existing PC1 scheduled encrypted database backup system must evolve alongside the new application schema.

When cardio, imported activity or pairing tables are introduced:

- Update the explicit backup inventory.
- Update dedicated backup-role permissions.
- Update migration-aware backup validation.
- Update restore ordering and relationship requirements.
- Include relevant synthetic records in recovery verification.
- Verify that owner relationships and confirmed associations survive restoration.

Relevant persisted information may include:

- Manual cardio records.
- Cardio routine targets.
- Imported activity records.
- User notes.
- Confirmed associations.
- Necessary import reconciliation metadata.
- Necessary candidate decision state.

Do not assume that newly created tables are automatically covered by the existing backup implementation.

The backup pipeline must remain migration-aware and fail safely when its supported inventory is inconsistent.

Credential-related recovery requirements should be reviewed separately.

Revocable ingestion credentials may be better reissued after recovery rather than treated as permanently reusable secrets.

Do not include raw Apple Health exports or plaintext credentials in backups merely for convenience.

Locally pending cardio drafts are not protected by the PostgreSQL backup until successfully synchronized.

The existing PC1-only backup storage limitation remains unchanged.

---

## 21. Accessibility and physical-device behavior

Preserve the approved visual direction while supporting:

- Practical minimum 44 × 44 CSS pixel touch targets.
- Readable contrast.
- Accessible metric labels.
- Keyboard navigation where applicable.
- VoiceOver.
- Reduced-motion preferences.
- Semantic buttons and links.
- Accessible segmented controls.
- Accessible loading and error announcements.
- Proper focus management in modal sheets.
- Safe-area-aware bottom actions.
- Responsive text wrapping.
- Narrow mobile viewports.
- Browser zoom.

Do not rely solely on pink or grey color differences to communicate pairing state.

Use accompanying text and recognizable icons.

The Pair Activity sheet must:

- Trap focus appropriately while open.
- Prevent unintended interaction with the background.
- Support accessible dismissal.
- Restore focus to the initiating control.
- Allow scrolling when content exceeds the available height.
- Keep confirmation actions accessible.

The decorative route illustration must not be announced as a real map.

The heart-rate visualization must have a meaningful text alternative.

---

## 22. Error, empty and edge-case states

The approved references show populated successful states.

Implementation must additionally support the following cases without requiring separate generated mockups.

| Scenario | Required behavior |
|---|---|
| No cardio routines | Useful empty state and routine creation path |
| No recent cardio | Honest empty state |
| Apple Health not configured | Setup-oriented status |
| Shortcut unavailable | Explain limitation and provide supported alternative |
| Import permission denied | Show actionable failure state |
| Import failed | Preserve existing records and previous successful freshness |
| Partial import | Report partial outcome accurately |
| Duplicate import | Avoid duplicate activity creation |
| Missing heart rate | Omit or mark unavailable |
| Missing distance | Do not invent zero or pace |
| Unknown source device | Do not assume Apple Watch |
| No matching candidate | Keep activity standalone |
| Multiple candidates | Allow deliberate selection |
| Candidate rejected | Suppress repeated identical suggestion |
| Pairing request fails | Preserve selection and allow retry |
| Pairing conflict | Refresh authoritative association state |
| Already paired activity | Prevent duplicate association |
| Unpairing | Preserve both original records |
| Historical correction | Recalculate affected summaries |
| Temporary network loss | Preserve applicable local active-session draft |
| Active strength workout exists | Prevent competing cardio session creation |
| Browser refresh | Restore supported persisted session state |
| Overnight activity | Use consistent timezone and date rules |
| Different source durations | Preserve both values |

Do not substitute fictional data for missing measurements.

---

## 23. Testing requirements

### 23.1 Unit testing

Include representative tests for:

- Unit conversions.
- Pace calculations.
- Speed calculations.
- Missing and zero measurements.
- Weekly date boundaries.
- Timezone handling.
- Daylight saving transitions where relevant.
- Candidate interval overlap.
- Compatible activity classification.
- Candidate rejection behavior.
- Paired activity counting.
- Source measurement selection.
- Imported versus manual duration handling.
- Active-energy double-counting prevention.
- Import normalization.
- Idempotency-related domain behavior.

### 23.2 Database and integration testing

Verify:

- Owner-scoped cardio access.
- Owner-scoped imported activity access.
- Anonymous denial.
- Foreign-owner denial.
- Owner-safe associations.
- Pairing uniqueness.
- Concurrent pairing protection.
- Repeated import deduplication.
- Source correction behavior.
- Transactional failure behavior.
- Unpairing without source-record deletion.
- Appropriate backup and recovery coverage.

Use synthetic records.

Do not use personal production health data for routine automated testing.

### 23.3 Browser testing

Use the existing Playwright conventions.

Representative workflows:

- Open Cardio Hub.
- Open a cardio routine.
- Start and minimize cardio.
- Resume the active session.
- Log a historical cardio activity.
- View activity details.
- Search imported activities.
- Change pairing filters.
- Review a suggested match.
- Choose another workout.
- Confirm pairing.
- Reject a suggested match.
- Dismiss the pairing sheet without deciding.
- Unpair an activity.
- Recover from failed pairing.
- Verify canonical navigation.
- Verify safe-area and scrolling behavior.

### 23.4 Physical iPhone testing

Verify:

- Real Shortcuts capability.
- Supported health measurements.
- Import permissions.
- Shortcut invocation.
- Return to MyGymFlow after shortcut execution.
- Repeated import behavior.
- Historical XML fallback.
- Temporary connectivity loss during active cardio.
- Safari refresh and suspension recovery.
- Touch targets.
- Bottom-sheet scrolling.
- Keyboard behavior.
- VoiceOver.
- Both supported visual themes.

Synthetic browser tests cannot establish actual Apple Health or Shortcuts capabilities.

Physical-device feasibility testing remains necessary.

---

## 24. Implementation sequencing

Do not expand Phase 4A application-shell work into full cardio or Apple Health implementation.

Retain the existing phased development direction.

### Early feasibility work

During the planned Phase 4A.5 investigation:

- Establish supported Shortcuts capabilities.
- Identify available workout and metric information.
- Verify practical authentication and request behavior.
- Identify limitations requiring XML fallback.

Do not implement the entire Apple Health interface during the feasibility investigation.

### Active workout development

Introduce the minimum required local session persistence during the existing active-workout development phase.

Design it so that cardio can reuse the same lifecycle and persistence mechanisms later.

### Cardio and Apple Health implementation

During the corresponding Phase 4H work:

1. Establish the required cardio and imported activity data model.
2. Extend the existing workout/session architecture.
3. Implement manual cardio recording.
4. Implement cardio routine and history integration.
5. Implement Cardio Hub and Activity Details.
6. Implement supported authenticated ingestion.
7. Implement historical XML fallback.
8. Implement imported activity management.
9. Implement candidate matching.
10. Implement explicit pairing and unpairing.
11. Integrate combined summaries.
12. Update backup and recovery coverage.
13. Complete relevant automated and physical-device testing.

This sequence is an implementation recommendation.

Individual deliverables may be split into manageable feature branches.

Do not introduce every proposed component, database field or abstraction before it is needed.

---

## 25. Mockup corrections and accepted interpretations

| Reference issue | Required implementation behavior |
|---|---|
| Weekly summary combines activities from different Monday-start weeks | Calculate actual local-week totals |
| Last successful import predates a displayed imported activity | Use actual coherent ingestion timestamps |
| Inactive navigation icons become filled | Reuse canonical shared navigation |
| Artificial black outer margins in Images 3 and 4 | Use normal responsive application width |
| Heart-rate scale has no explicit domain | Use an honest data-driven scale or omit it |
| Imported via Apple Health | Distinguish source platform from import method |
| Apple Watch shown as recording device | Display only verified available provenance |
| Import History may be ambiguous | Interpret as historical import; expose execution history separately |
| Plus and Log Activity both create activities | Reuse one manual logging workflow |
| Decorative route resembles actual GPS data | Use reusable decorative SVG only |
| Pair Activity sheet is tall | Support scrollable content and accessible actions |
| Match reasons are all shown as true | Calculate actual candidate reasons |
| After Pairing promises energy and HR | Adapt explanation to available imported measurements |
| All example values appear populated | Support missing and unavailable measurements |
| Cardio routine cards show example targets | Never treat targets as completed performance |

These corrections do not require regenerated mockups.

---

## 26. Acceptance criteria

Batch 6 implementation should be considered complete when:

- Cardio Hub closely matches the approved visual reference.
- Weekly cardio statistics use accurate local-week boundaries.
- Start Cardio and Log Activity have distinct correct semantics.
- Manual cardio recording works without Apple Health.
- Cardio routines reuse the existing routine architecture.
- Active cardio reuses the existing session lifecycle.
- Applicable local draft recovery works.
- Activity Details adapts to different cardio types.
- Derived measurements are calculated correctly.
- Missing measurements are handled honestly.
- Imported source information is accurately labeled.
- Heart-rate summaries do not fabricate time-series data.
- Imported activity management supports search and filtering.
- Standalone imported activities remain valid.
- Pending matching counts are accurate.
- Supported imports are idempotent.
- Historical XML fallback works within verified constraints.
- Candidate matching uses actual compatible activity information.
- Pairing requires explicit confirmation.
- Pairing preserves both original records.
- Unpairing is reversible and non-destructive.
- Rejected suggestions do not repeatedly reappear without justification.
- Paired workouts are not counted twice.
- Manual and imported durations remain distinguishable.
- Imported measurements do not overwrite recorded lifting performance.
- Today, Train, Calendar and Progress use consistent activity semantics.
- Canonical navigation and shared assets are preserved.
- Relevant dark and light theme behavior is supported.
- Mobile layouts remain readable and accessible.
- Owner isolation is enforced.
- Import credentials and health information are handled securely.
- Backup and recovery coverage includes new persisted records.
- Relevant automated tests pass.
- Required physical-device integration behavior is verified.
- Infrastructure remains consistent with the existing Free/Hobby direction.

---

## 27. Deferred functionality

The following are not required for the initial MyGymFlow release solely because cardio and Apple Health designs are approved:

- Native iOS companion application.
- Direct HealthKit integration.
- Native Apple Watch application.
- Remote control of Apple Watch workouts.
- Continuous live heart-rate streaming.
- GPS tracking.
- Recorded route maps.
- Location permissions.
- Live treadmill hardware integration.
- Bluetooth fitness-device integration.
- Detailed running splits without supported source data.
- Heart-rate zone analytics.
- Advanced physiological analysis.
- Automatic AI-based workout matching.
- Multi-part workout pairing.
- Comprehensive offline historical editing.
- Offline authoritative pairing mutations.
- Social activity sharing.
- Paid health-data aggregation services.
- Additional persistent synchronization infrastructure.

These may be reconsidered in future versions when a demonstrated requirement justifies their cost and complexity.

---

## 28. Final Batch 6 status

The four supplied Batch 6 references establish the accepted visual direction for:

1. Cardio Hub.
2. Cardio Activity Details.
3. Apple Health Activities.
4. Pair Activity.

No additional Batch 6 mockup generation is required at this time.

Secondary forms and edge states should follow the existing shared design system.

The approved visual references do not establish that every illustrated Apple Health measurement is technically available through Shortcuts.

Actual import capabilities remain subject to physical-device feasibility testing.

The architectural direction remains deliberately lightweight, understandable and compatible with the existing MyGymFlow stack.

---

# Train — Primary design phase completion

All six primary Train design batches have now been reviewed.

| Batch | Design area | Status |
|---|---|---|
| 1 | Train landing page | Visually approved |
| 2 | Exercise Library | Visually approved |
| 3 | Routine management and scheduling | Visually approved |
| 4 | Active workout logging | Visually approved |
| 5 | Workout completion and history | Visually approved |
| 6 | Cardio and Apple Health pairing | Visually approved |

Visual approval does not imply completed implementation, finalized database migrations or verified external integration capabilities.

The Train design document should remain the primary consolidated reference for subsequent Train implementation.

Where earlier provisional proposals conflict with later approved batch requirements, use the later approved requirements and shared architectural decisions.

Do not regenerate already approved Train screens without a specific identified need.

The next primary application design area is Nutrition.

---
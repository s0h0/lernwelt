# Architecture decisions

## Navigation
Portal → grade → subject → topic/exam module. Catalog is the source of truth. Module IDs are immutable and paths are relative to the portal. More than one module per subject is supported. Unpublished modules are excluded.

## Persistence
One versioned localStorage document (`lernwelt.platform.v1`) holds local profiles and per-module statistics. Profile IDs are independent of nicknames. Existing HSU keys `lernwelt-hsu-heimat-v1` and `lernwelt-hsu-heimat-profile` are read on first initialization; legacy player entries become editable profiles when data or an active player exists. Guest retains its statistics. Old keys are not deleted. Backups use the versioned schema and import validates it before replacing data. No automatic cloud sync. Concurrent editing of the same profile/module across browser tabs is last-write-wins; avoid parallel sessions for the same learner.

## Gamification
Module XP are summed for platform XP; a level is 250 XP. Shared badges derive from recorded activity. Shared modules derive topic and perfect-exam awards from local results. Heimat-Expedition also preserves its original six badges. No public leaderboard or fabricated progress percentage.

## Offline
Service worker precaches portal files and published catalog entry pages and every declared dependency, resolving asset URLs against the entry page. It uses network-first retrieval, with cached fallback when offline. First online visit and successful service-worker installation are required. Browser storage eviction is possible. External reference links require connectivity. PWA installation availability varies by browser.

## Cloud synchronization (future option)
GitHub Pages is static. Cloud accounts require a separately selected backend, consent/privacy assessment for minors, authorization isolating each family, secure authentication, account deletion/export and conflict resolution. No backend has been provisioned and no personal data leaves the browser through the profile API. The versioned data model and stable IDs are the foundation for a future storage adapter. Manual JSON transfer works now.

## Release safety
Keep the public portal URL stable. Add modules instead of overwriting existing topics. Preserve original HSU content and source attribution. Release via main branch GitHub Pages deployment; smoke test on actual target devices.

## Optional usage analytics

Consent-gated Umami adapter with aggregate events and foreground activity estimates. See the embedded production configuration and operator checklist. It is not part of local learner persistence. See [analytics.md](analytics.md).

## Shared framework

Native ES modules in core/learning separate pure session and scheduling rules from UI and topic definitions. A quiz records each locked answer once. Exams keep answers in page memory, commit one batch at the end and discard unfinished attempts. Events pass only existing allowlisted completion names to the consent adapter. Production analytics is enabled in the current configuration subject to consent and privacy signals.

Statistics can include learning version 1. Skills track levels 1–3 and up to four recent booleans. Each group of five raises the level for 4–5 successes or lowers it for 0–2. Review steps schedule 1, 3, 7, 14 and 30 days after success. Errors are due immediately. Old v1 data initializes lazily. Old clients can read new backups but discard scheduling metadata on save. Keep current backups when downgrading.

## Failure modes and regression checks

Invalid stored documents remain untouched until a valid explicit restore. Quota errors retain a page-local in-memory copy and show a warning. A new service worker completes precaching before taking control. Only Lernwelt cache versions are removed. Tests cover activation with an old cache present and a disconnected server under the Pages prefix.

## Heimat-Expedition adapter

The original URL loads the shared engines with a dedicated view for the atlas, typed place names and historical workflows. Explicit q0 through q129 IDs preserve associations across reordering. Map targets retain m:area:kind:name. Existing easy, mixed and typed modes remain available alongside automatic practice. The 220ea3a fixture is independent of runtime assets. Preserve it as the compatibility reference.

## Missions and interactive exercises

All seven entry screens use the same illustrated dashboard and progress metrics from `core/learning/missions.mjs`. The [design standard](module-design.md) maps Heimat navigation to the common six missions. Its map renderer and historical IDs remain in its adapter.

The six learning modules supply their own `activities.mjs`. At mount time `workshop.mjs` registers interactive tasks under stable `werkstatt.<station>.<slug>` IDs in a copy of the module index. Topic IDs link them to the same skill levels and curriculum sources as conventional questions. Guided rounds follow an authored progression. The separate question pool keeps ordinary quizzes, exams and word puzzles compatible.

Free play has no submit callback. Guided play and due reviews use the same renderer and session lock, so a correct attempt earns 10 XP once. State such as selected map buildings or coins stays in page memory. Only the existing progress data and scheduling metadata enter backups. The catalog caches the activity files alongside module content. Shared scripts and styles are explicit service worker dependencies.

## Separate preschool journey

The catalog entry of type `preschool` is published independently of grade and subject filters. The portal displays it above the primary school grid. Its stable ID `vorschule.entdeckerreise` works with guest and named profiles, including existing version 1 backups. No new profile grade or storage fields are introduced.

The adapter uses the shared record and review functions. Each lesson starts at level 1. Its four-task round selects one due item when possible, then prioritizes unseen tasks and the current level. The first submitted result counts once, including a skip. A correction after a miss gives practice feedback and leaves the original error for a later independent attempt. The free-play option never calls the recorder. Stars, album and chapter animals are derived from successful IDs. The garden display and sound preferences reset when the page is left.

Spoken instructions use Web Audio with a local binary clip bank. The browser requests one common file regardless of task, then decodes individual segments in memory. All module files are declared in the catalog. Only a completion signal for a scored round uses the existing consent adapter. No profile, answer, audio input or individual task identifier is sent.

## Germany and Bavaria in the Heimat adapter

The optional hash `#entdeckertour` enters a local view. The catalog still publishes a single Heimat module. Its original 130-question bank remains the source of the classic random rounds and the 75 map targets retain their keys. The combined index in `journey.mjs` registers the additional `reise.*` tasks for learning cards, sessions, skill selection, review and scoring. Fixed papers and quick rounds reference these same tasks. A repeated task retains its ID across modes.

`tour.mjs` renders discovery and launches shared sessions. `boards.mjs` renders model-specific controls and provides a selection to the existing answer lock. A free preview uses a local reveal callback. The exam engine holds attempts in memory until final advance. The existing analytics adapter receives only its existing completion and review events. The audio context is created by a user gesture and closed when leaving a task. Print PDFs are static assets with no personalized information.

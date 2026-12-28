# Implementation status

All five phases are implemented. The branch is for review only. No deployment or merge is part of this change.

Branch feature/adaptive-learning-platform. Baseline 220ea3a, 14 December 2026.

- Inventory of all 28 tracked files. Static catalog and one inline HSU module. Existing validation reconstructs v1 statistics and discards unknown fields. Preserve optional metadata explicitly. Freeze index-derived HSU IDs before extracting content.
- Baseline Node tests passed (9 analytics, 3 profiles). In-memory browser checks of the pinned archive passed with intercepted SDK, offline cold module visit, card, map skip, deferred exam and retry.

## Validation history

Checkout baseline passed 12 Node tests, the real SDK interception test, and offline Chromium and Firefox HSU regression at 360 px. Review confirmed the legacy exam delays scoring through the last submission. Fixture includes prompts, distractors, explanations, notes and map keys.

Phase 1 complete. 17 Node checks passed. Chromium, Firefox and WebKit ran the offline template and HSU regression. Review caught a template import depth mismatch, now covered. Local WebKit requires user-local Debian libraries, independently checked with ctypes and linked into its bundle. Playwright host discovery checks the system cache only, so local runs use PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1. All tests run. WebKit offline uses a disconnected HTTP server because its emulated offline mode blocked navigation before the worker. CI installs system dependencies. Next: Größenlabor.

Phase 2 complete. 19 Node checks passed including independent calculations over all 456 generated items from 38 families. 35 cards and 15 additional questions. Chromium, Firefox and WebKit passed offline learning, all games, exam, reload and HSU regression. Review fixed sorting retries to retain the original interaction. Next: architecture validation.

Phase 3 complete. 20 Node checks passed. Chromium axe WCAG A/AA checks, 320 px layout, keyboard, interrupted exam, cache transition, profile isolation, offline activities and intercepted SDK passed. Review fixed low locked-badge contrast, wrapping and an overwrite risk after corrupt storage reads. Next: HSU migration.

Phase 4 complete. All 22 Node checks passed. The snapshot matches 130 questions, choices, notes and 75 targets. Legacy-to-current backup tests preserved XP, map errors and exam data. Three browsers passed offline card, map keyboard correction, paired matching, automatic quiz, exam, retry and reload. Shared theme extraction rechecked in Chromium including axe. Review retained typed-answer aliases and original category caps. Next: five new modules.

Phase 5a. Zahlenmeister includes 24 cards and 72 exercises. 23 Node checks and focused Chromium offline games, training, exam and reload passed. Review checked the carry, rounding and remainder examples. Next: Geometrie-Werkstatt.

Phase 5b. 24 Node checks and focused Chromium offline activities passed for Geometrie-Werkstatt. Review checked both the drawing and folding activities and the 60 scored tasks. Next: Rechtschreibdetektive.

Phase 5c. 25 Node checks and focused Chromium offline run passed. Reviewed spelling strategies against D3/4 4.4. Typed spelling distinguishes case, ß, ss and umlauts. Next: Grammatik-Abenteuer.

Phase 5d. 26 Node checks and focused Chromium offline run passed. Reviewed D3/4 4.3 activities and removed an explanation that depended on choice order. Next: Rathaus-Expedition.

Phase 5e. 27 Node checks and focused Chromium offline run passed. All seven home screens and the portal passed accessibility and 320 px width checks after fixing title overflow. Reviewed fictional examples and marked simplified votes as extensions. Next: release review and PR.

Release review. 28 Node checks passed. Chromium, Firefox and WebKit completed all seven modules offline, including the correct-answer retry and deferred scoring. Chromium axe and actual SDK interception passed with a synthetic spelling quiz. Review added practice tips, local awards, portal reminders, shared controls and accurate privacy copy. Initial GitHub runner setup failed on Ubuntu 26.04, so the matrix pins supported Ubuntu 24.04. A WebKit template reload timed out before rerunning successfully with explicit cache readiness. Reproduce using the README, inspect the latest GitHub checks and fix any failures before merging. Automated scans do not certify accessibility, and curriculum alignment does not constitute official exam approval.

Design follow-up. Common illustrated mission cards and progress measures now serve all seven modules. Added a design standard, authoring template and twelve subject-specific stations with 64 guided tasks. Reviewed the original atlas adapter, corrected number-line wrapping and small controls, fixed an accessible-name mismatch and kept the fictional vote marked Vertiefung. All 35 Node checks passed. Chromium solved all 64 tasks at 320 px and passed axe scans on the home pages and free stations, interrupted-exam, cache, backup and intercepted SDK checks. Chromium, Firefox and WebKit passed the disconnected seven-module suite with keyboard error correction and reload for each station. Next, check PR #10 CI and the private preview. Leave merge and production deployment to the maintainer. Real-device and classroom review remain advisable.

Preschool 1. Preserved the unfinished grade 1 draft in a separate local stash. Main baseline passed all six Node test files. Verified six chapters and 31 distinct lesson keys. Reviewed AVBayKiBiG sections 5 and 6. Letter practice is supplementary. Next, implement and validate the exercise bank before rendering games.

Preschool 2. Reviewed the four topic groups and stable bank IDs before implementing the games. 38 Node tests passed, including German speech segment coverage, exercises and path progression. Model weights stay outside the site. Next, render and test the interactive journey. Synthetic speech still needs human listening review.

Preschool 3. Implemented the separate portal entry, six-location journey, guided and free practice, stars, stickers, garden, chapter animals and parent view. 38 Node checks passed. Browser checks exercised 542 rendered task variants and their hints at 320 px. Fixed album accessible names, apple selection, picture hints and small-screen layout. Chromium axe and intercepted Umami checks passed. The full offline suite passed in Chromium, Firefox and WebKit including all seven primary school modules and preschool error review. Staged touch emulation exercised a profile/backup round trip, offline Web Audio scheduling and tracing. The browser test uses the bank to drive interactions and does not establish pedagogical correctness. Remaining review before release includes a human listening check of the 198 synthetic clips, especially isolated sounds, and a supervised trial with children. Review the CI jobs and private preview before merging.

Preschool CI follow-up. The push run on Firefox read an empty grade before catalog rendering, while the paired PR run passed. The test now waits for the preschool entry and asserts the grade is valid and matches the active profile before and after navigation. All Node test files and focused disconnected Chromium, Firefox and WebKit checks passed locally. Recheck both GitHub runs on the updated PR.

Preschool audio follow-up. Reviewed all six slower word pairs and changed Wind to Wiese for clarity. Kept all 12 Lautdetektiv question IDs and picture choices. Each cue has two examples outside the answers, a pause and an independent replay button. Fixed the button name after an axe finding. All 39 Node checks, Chromium analytics and offline regression, 542 task interactions, narrow layout and axe passed. Focused offline preschool checks passed in Chromium, Firefox and WebKit. At 320 px the staged preview played all 12 expected audio sequences offline and tapping the ear replayed the pair. The bank now holds 199 clips. Review the new examples with children on the target device before release.

HSU expansion, bank. Reviewed 23 distinct pages by topic. The new bank has 222 additional stable questions and tasks including two 20-item papers, four quick groups and a mixed selection. Fixed a duplicated key before wiring the views. Verified 40 Node checks, including original question and map identity, catalog coverage, paper keys and all 20 mixed references. Next, connect interactive views and validate offline. Private source pages and handwritten responses stay outside the repository.

HSU expansion, integration. Added ten illustrated stations, three preset exams, four quick groups, local instrumental playback, warm-up prompts and separate print sheets. Existing navigation, feedback, adaptive selection, achievements and review use the same local profile. Reviewed risks around map pin placement and exam spoilers. Aligned maps independently of their grid row and added geometry checks. All 42 Node checks passed. The 320 px Chromium validation exercised 222 added tasks and all three complete exams, checked delayed scoring, backup round trips and axe for the tour and ten station views. The analytics interception and the full disconnected suite passed locally in Chromium, Firefox and WebKit, including PDF fetch, music controls, interrupted exams, keyboard correction and legacy modules. A staged 375 px touch check also verified offline direct entry, Europe selection, crest assembly and discarded partial results. The validation driver uses authored solutions and cannot establish educational correctness. Next, review the PR checks, the melodies and the content on target devices before merging. Recheck dated facts at each release.

HSU usability review. Reviewed the ten stations, four short groups and three exams against the 222 additional tasks. The 49 map questions now support direct selection and keyboard alternatives. Replaced ambiguous river clues, added named feedback and kept exam solutions hidden until the end. Split detective tasks into a judgement and a follow-up with separate corrections and a temporary free-play word. Added single-step undo, one gap per song line, interactive flashcards and clearer feedback in the word grid. The original 130 questions, stable IDs, paper keys, profile schema and consent adapter remain in place. Cache v32 refreshes offline assets.

Local evidence includes 43 Node checks, the intercepted analytics suite, full offline regressions in Chromium, Firefox and WebKit, and 320 px validation covering all 222 tasks, delayed grading, keyboard controls, axe and backup round trips. A separate Chromium touch run uses screen coordinates on all seven maps, exercises both detective steps, undo and learning cards, and checks that practice leaves saved stats unchanged. The staged offline view kept the map at the same document position after a tap at 320, 375 and 1100 px. Landscape bands are schematic. Automated solution runs cannot establish classroom comprehension. Next, check CI and try the two revised stations with children on a target device before release.

## Schachabenteuer · planning only

Baseline a7e817f. The [implementation plan](SCHACH-PLAN.md) covers the four-task prototype, 26 foundation lessons and 30 movement lessons. No module, portal, profile or cache changes. Review identified the portal's single preschool lookup and the browser suite's type-based routing as integration work. The proposed second entry needs ID-specific coverage while preserving the original journey.

Existing site checks passed locally with Node 24 and Chromium. Ran node --test tests/*.test.cjs, analytics-browser with intercepted collection, learning-browser offline and validation-browser including 542 preschool interactions. These checks cover the baseline only. Next step is P1, followed by device and comprehension checks before producing the remaining assets.

## Schachabenteuer · feature/schachabenteuer

The [six-world course](SCHACH.md) implements stages A and B on top of a7e817f and the planning commit f513e9e. It includes a 13-task rook preview, 56 lessons with eight variants each, local speech, family cards and an interactive album. Cache v33 includes a separate 5,552,499-byte voice bank. The portal renders both published preschool entries. No migration or external chess service is needed.

Local checks passed with Node 24, intercepted analytics, Chromium, Firefox and WebKit offline runs, and Chromium validation at 320 px. WebKit used workspace-local Debian libraries. The exercise suite drives all 448 variants and 13 preview tasks. A second movement calculation checks every waypoint and ambiguous board choice. A 375 px emulated touch run checked a star, switching synthetic profiles, a knight move, the two-step rook mission and free setup.

Review caught repeated positions, a mismatched sort solution, an inaccessible tray count and a suspended Firefox audio context. The app now queues clips independently of audio activation and shows a fallback if the device remains silent. Automated tests verify buffer scheduling. They cannot assess pronunciation or comprehension. Listen on target devices and try the first rounds with children before release. Later work includes full legal positions for check and mate. No merge or deployment in this branch.

## Schachabenteuer · feature/schach-abwechslung

At 0c5d38c, 45 of 56 lessons used a single spoken prompt for all four opening tasks. Each lesson now selects one variant per activity slot. The [rook example](SCHACH.md#so-wechselt-die-aufgabe) shows the four opening prompts and contexts. Other rounds include board repair, gem counting, matching and route comparisons. Cache v34 adds the round selector and updates the narration to 322 clips (10,434,601 bytes).

Local checks passed with Node 24, intercepted analytics, offline Chromium, Firefox and WebKit, plus Chromium keyboard, axe and width checks at 320 px. Chromium solved 448 variants and 13 demo tasks. Tests cover all 16 combinations in each lesson for distinct spoken prompts and changes of interaction. Compared every ID, answer, starting position, skill and level to 0c5d38c. A 375 px emulated touch run solved both rook rounds in succession, retained one star and checked profile isolation, the album and the two-step mission.

Review found that a chest could reveal the correct key and free play sometimes started with a comparison instead of the movement board. Both are now covered by tests. The same German speaker reads the new instructions. Try the transitions with children on a target device, particularly the detail and pair tasks. Automated voice checks cover clip availability and playback, not understanding. Check the pull request runs and leave merging to the maintainer.

## Schachabenteuer · feature/schach-sofortfeedback

Based on c3e93aa. Selection checks answers immediately. Paired choices, successive moves, inventories and setup distinguish intermediate actions from completed solutions. The icon-only help control has an accessible name. An assisted solution schedules review, and resetting a board cannot clear a recorded error. Existing exercise IDs and correct answers remain in place. Sixteen capture comparisons now put opponents on both candidate squares.

The first four cards introduce and move the rook, then practise blocking and capturing. Eight chapters lead through 40 core lessons, nine transfer challenges within those lessons and nine mini-games. Sixteen lessons remain available as extra practice. Milestones, assisted counts and game wins use optional validated local profile data. Cache v35 includes the new modules and 63 additional German voice clips. The printable award uses the active profile name or a blank line for guests.

All 50 Node tests, the intercepted analytics suite, offline Chromium, Firefox and WebKit suites, and Chromium axe and width checks at 320 px passed locally. The exercise renderer checked 448 variants and 13 preview activities. The offline suites include hint scoring, resets, the pawn race and free play. During rapid reloads Firefox and WebKit logged cancelled in-flight requests. Voice scheduling and the subsequent offline interactions passed. A separate Chromium run completed 50 four-task rounds plus nine games and produced one A4 certificate page. Measured initial task layouts at 360×640, 375×667, 390×844, 412×915, 768×1024 and 1366×768.

Self-review caught an unwinnable pawn race, an inaccessible rotation choice and cramped short-screen layouts. The tests now include winning move sequences and automatic-check counts. The games use simplified win conditions, as described in SCHACH.md. Physical device testing, listening with children and maintainer review remain before publication.

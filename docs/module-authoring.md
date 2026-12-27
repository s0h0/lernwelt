# Learning module authoring contract

A module represents a coherent topic or an exam preparation unit, not an entire subject. Keep existing modules and their links when adding new exams.

1. Choose grade, subject and stable slug, e.g. `klasse-4.hsu.wasserkreislauf`.
2. Copy the entire [template directory](../templates/module/) into `modules/klasse-4/hsu/wasserkreislauf/`. Use the correct relative path to the root (four levels for this convention).
3. Add a catalog record following Größenlabor in `core/catalog.json`. Status must be `published` to display; use `draft` during development.
4. The template loads `core/profiles.js` and mounts the common UI. Only custom adapters need to call `Lernwelt.active()`, `Lernwelt.stats(moduleId, profileId)`, and `Lernwelt.save(moduleId, profileId, stats)`. Use stable question IDs; never use display names as storage keys. Route profile management through the portal.
5. The standard stats shape is {xp,correct,total,seen,wrong,best,exams}; seen/wrong map question IDs to nonnegative integers. Exams contain date (string), correct and total. Increment XP only for recorded learning events, not rendering; keep changes scoped to the module and profile. Save immediately after each event.
6. Include a clear home link and module progress, feedback, retry/incorrect-answer practice, and meaningful exam simulations. Ensure keyboard accessibility and mobile layout. Use German child-friendly language, no external scripts, tracking or learner uploads. Keep map/media attribution and use locally embedded or bundled assets. Add additional static asset paths to service worker precache if required.
7. Test a new profile, two siblings, guest, reload, module return, incorrect answers, practice exams, backup/restore and offline use. Increase cache version in sw.js for each offline release.

## AI authoring brief

Use the shared module template to create a learning module for the supplied grade, subject, curriculum scope and exam topics. Use the existing HSU module as the UX reference and the starter as the integration reference. Include learning cards, differentiated quizzes, varied learning games, immediate constructive feedback, targeted repetition and a practice exam. Use the shared profile API, stable IDs, accessible controls, responsive layout and offline assets. Do not invent exam requirements, use private learner data, or modify other modules. Add a catalog record and document sources and any uncertainty. Deliver a reviewable change with functional tests.

## Optional platform analytics

Load the shared analytics adapter with the module ID in `data-module` and call its allowlisted event API at genuine completion boundaries. See [analytics.md](analytics.md). Never pass names, profile IDs, scores, answers or custom payloads. No third-party tracking code directly in modules.

## Shared module template

Replace the two-level root prefix with four levels in HTML and all three ES modules. Set the same ID in analytics, the lesson and the catalog. List start.mjs, content.mjs, activities.mjs, cover.svg and any further dependencies in the catalog assets array relative to the entry page.

Use topic(id, title, source, cards, rows) and defineModule(id, topics, exams). Cards use one title|answer pair per line. Exercise lines use key|level|prompt|answer|distractor|distractor|explanation|kind|tag. The last two default to choice and Lehrplanbezug. Use number for unit-free decimal fields, exact for spelling and word for case-insensitive input. Use immutable topic and question keys, distinct plausible choices and explicit units. Set a source such as M3/4 3.1 and classify extensions as Vertiefung or Zusatzwissen. Never copy official assessment materials.


### Worked contract

- Import the shared `topic` and `defineModule` functions in the lesson content file. Export a default object spreading the definition and including German `title`, `subject` and `intro` strings. The starter handles registration, navigation, scoring and review.
- Keep topic IDs short and ASCII. Question IDs combine the topic and row key. For generators append a permanent seed. Never repurpose a seed or reorder an index used as an ID. Check all variants for ambiguity and compute expected answers independently.
- For a full module, supply at least 24 cards and 60 distinct prompts, three levels in every topic and two exam variants. The first variant favors level 1, the second level 3 and an optional third level 2. A session falls back to neighboring levels if a pool runs short. Ensure six distinct answers for matching and at least six answers of 2–15 characters for puzzles.
- Keep all assets local. Review the curriculum mapping, set the module type to `learning`, set the catalog status to `published` when ready, bump the worker version and run the complete README test sequence. The template is intentionally small and excluded from the deployed site.

## Interactive stations

Follow the [module design standard](module-design.md). The starter shows a single minimal example. For a published learning module export at least two different stations in the default array in `activities.mjs`, with five or more tasks per station. The entry point passes them to `mount({ ...lesson, stations })`.

- Call `station(key, title, skill, guide, render, examples, tag)`. Use a permanent lowercase ASCII key, an existing topic ID for skill and an explicit tag for extensions. Each example is `[slug, prompt, answer, explanation, model]`. Keep the slug stable within its station. The solution is a string. The optional model holds the initial state, such as minutes on a clock. Order examples by increasing difficulty.
- Implement `render(stage, model, show, free)` with local state. Append controls to stage, report each change with `show(text)` and return a function reading the current solution as a string. Return an empty string for a missing selection. The shared board handles reset and submission. Supply equivalent text and keyboard controls for illustrations. Only use trusted bundled SVG markup in `drawing`.
- Give each station its own illustration in `core/learning/missions.mjs`. Reuse the shared workshop styles. Add an independent solution path per task and a keyboard path per station to the browser checks. Run offline tests with synthetic profiles.

## Preschool activities

Use the [preschool guide](VORSCHULE.md) for early childhood learning. Extend the ordered lesson definitions and task factories inside the existing preschool module. Match the lesson key, skill and catalog asset declarations. Never recycle a saved task ID. Add visual examples and spoken instructions, test the renderer with all variants in the preschool browser suite, and regenerate and review the local voice bank after changing prompts. The grade-based template and 20-question exams apply to primary school modules.

For a separate preschool journey such as [Schachabenteuer](SCHACH.md), register a distinct ID and asset list under type `preschool`. The portal displays every published entry of this type and accepts an optional `age` range. Keep a local fox.svg for the card. Target the module by ID in browser tests and keep speech and learning progress independent.

## Heimat-Expedition

Extend the German station definitions in `journey.mjs` and preserve existing identifiers. Do not shift numeric suffixes, reorder fixed source lists or reuse a key for another solution. Keep the two paper sequences, map letters, PDFs and solution checks synchronized. The optional board model controls a map, painting, sequence, picture, symbol, song, fact or grid. Provide a solvable keyboard alternative, use explicit submission, and add renderer coverage in `tests/expedition-browser.cjs`. Verify feedback and offline error replay. Check the [teaching notes](HSU-ENTDECKERTOUR.md) for time-dependent facts. Keep original textbook pages, personal answers, photos and names out of the repository.

# Lernwelt

A modular, German-language learning platform for preschool and primary school in Bavaria. Free static hosting on GitHub Pages; no server or account required.

**Live portal:** https://s0h0.github.io/lernwelt/

## Vorschule · Meine erste Entdeckerreise

[Enter preschool](modules/vorschule/entdeckerreise/index.html) directly from the portal at any grade. Fini guides children aged 5–6 through six illustrated locations with 31 lessons on speech sounds, letters, numbers and quantities. A round has four tasks. Three distinct successes earn one star. Choose **Frei spielen** to experiment without recording progress. Select **Eltern** to control audio and see suggestions.

The first visit prepares local German voice clips for offline use. The clips require sound and a browser with Web Audio. No microphone or online speech provider is used. See the [German guide, educational scope and voice generation notes](docs/VORSCHULE.md).

## Vorschule · Mein erstes Schachabenteuer

[Explore chess with Fini](modules/vorschule/schachabenteuer/index.html) from any grade. Eight illustrated worlds introduce children aged 5–7 to the pieces, board setup, relative values and first moves. Answers are checked on selection. Nine mini-games lead to a printable chess certificate. The figure album, rook adventure, free practice and family challenges are unscored. Guided rounds use the same local profiles with separate progress. See the [German guide and offline speech instructions](docs/SCHACH.md).

## Primary school modules

| Grade | Subject | Module |
|---|---|---|
| 4 | HSU | [Heimat-Expedition](https://s0h0.github.io/lernwelt/modules/klasse-4/hsu/heimat-expedition/index.html) — Bavaria, Germany, rivers, cities, maps |
| 4 | Mathematik | [Größenlabor](modules/klasse-4/mathematik/groessenlabor/index.html) — Größen und Messen |
| 4 | Mathematik | [Zahlenmeister](modules/klasse-4/mathematik/zahlenmeister/index.html) — Zahlen und Operationen |
| 4 | Mathematik | [Geometrie-Werkstatt](modules/klasse-4/mathematik/geometrie-werkstatt/index.html) — Raum und Form |
| 4 | Deutsch | [Rechtschreibdetektive](modules/klasse-4/deutsch/rechtschreibdetektive/index.html) — Richtig schreiben |
| 4 | Deutsch | [Grammatik-Abenteuer](modules/klasse-4/deutsch/grammatik-abenteuer/index.html) — Sprache untersuchen |
| 4 | HSU | [Rathaus-Expedition](modules/klasse-4/hsu/rathaus-expedition/index.html) — Demokratie und Gesellschaft |

The catalog supports grades 1–4 and multiple modules per subject. Empty subjects are displayed as upcoming, not as available lessons.

## HSU · Deutschland & Bayern

Open **Heimat-Expedition → Entdeckertour** or append `#entdeckertour` to the existing module URL. Ten illustrated stations include offline melody playback, maps, word searches, timelines and a coat-of-arms puzzle. Free exploration leaves scores unchanged. The two practice papers and the mixed interactive exam each have 20 tasks. The original quiz, atlas and exam are still available. See the [German guide and sources](docs/HSU-ENTDECKERTOUR.md).

## Interactive learning

All seven primary school modules share illustrated mission cards and progress indicators. Choose **Karten-Abenteuer** in Heimat-Expedition or **Entdecken** in the other modules. You can experiment freely, then choose **Aufträge starten** for guided practice with feedback and targeted review. The six new modules include 12 stations with 64 additional tasks, from setting a clock and building cube towers to arranging sentences and exploring a town map.

See the [shared design standard and station list](docs/module-design.md) and [authoring guide](docs/module-authoring.md).

## Adaptive practice

Choose **Automatisch** for locally adjusted difficulty or select a specific level. The portal shows pending exercises. **Wiederholen** opens incorrect and scheduled questions. Practice offers hints and immediate feedback. Exams show solutions after the last task. Leaving an unfinished exam discards that attempt.

The [LehrplanPLUS coverage matrix](docs/curriculum.md) links to the official joint grade 3/4 competencies. Grade 4 placement, exercises and assessment formats are editorial choices. See the [roadmap](docs/IMPLEMENTATION_PLAN.md) and [validation record](docs/IMPLEMENTATION_STATUS.md).

## Features

- Named local profiles, avatars, grade selection, guest access, editing and deletion.
- Shared XP, levels and achievements; module-specific progress, errors and practice exams.
- Parent overview; JSON export/import of all local profiles and results.
- Migration of legacy HSU profiles and progress (original keys retained).
- Offline service worker and web app manifest; online first visit required. Installation depends on browser support.
- No account server, central student database, or public leaderboard.

## Structure

```
index.html                  Portal
assets/                     Portal design and icon
core/profiles.js            Versioned profile, progress and backup API
core/portal.js              Portal UI
core/learning/              Shared UI, content validation, sessions and review rules
core/catalog.json           Learning module registry
modules/klasse-4/hsu/heimat-expedition/index.html
docs/module-authoring.md    Module contract and AI authoring instructions
docs/architecture.md        Persistence, deployment and extension decisions
templates/module/index.html Starter template (not in catalog)
tests/profiles.test.cjs     Dependency-free core smoke tests
sw.js                       Offline caching
manifest.webmanifest        PWA metadata
```

## Add a topic or exam

Create `modules/klasse-<grade>/<subject>/<topic-slug>/index.html` and register its stable ID, grade, subject, title, description, topic and path in `core/catalog.json`. The portal automatically groups all published modules by grade and subject. Multiple exams can coexist; never reuse IDs for unrelated question banks. See [module authoring](docs/module-authoring.md).

## Development and deployment

Serve the repository over HTTP locally (e.g. `python -m http.server 3000`), then open the root URL. Do not rely on file:// for shared storage or service workers. Run `node --test tests/*.test.cjs`. GitHub Pages deployment is defined in .github/workflows/pages.yml. Set Settings → Pages → Source to GitHub Actions once. The workflow tests and publishes the static site on main pushes; it can also be started manually. To reopen the consent dialog use https://s0h0.github.io/lernwelt/?privacy=1 . Update the service-worker cache version when releasing changed offline assets or catalog entries. Test the portal and modules on desktop and mobile before publishing.

### Reproduce CI

Use Node 22 on Ubuntu 24.04. The packages below are for tests only. Browser tests start an ephemeral HTTP server at the Pages prefix. The SDK test retrieves the official script, intercepts collection and checks consent and payloads against synthetic inputs.

```sh
node --test tests/*.test.cjs
npm install --no-save --no-package-lock playwright@1.58.2 axe-core@4.14.1
npx playwright install --with-deps chromium firefox webkit
node tests/analytics-browser.cjs
BROWSERS=chromium,firefox,webkit node tests/learning-browser.cjs
node tests/validation-browser.cjs
```

## Privacy and limitations

Use nicknames; do not enter sensitive personal data. Profiles are browser-local, not authenticated accounts. Anyone with access to the browser can see them. Clearing site data removes local progress; export backups regularly. Import replaces all existing local data after confirmation. Devices do not synchronize automatically. GitHub hosts public static files; never commit learner data. Optional Umami usage analytics is available after a one-time voluntary parent opt-in; the local SDK may fall back to the official remote script after consent if its local copy is verifiably missing. Statistics are transmitted only after consent. The decision can be changed at any time. See [architecture](docs/architecture.md) for cloud synchronization considerations.

HSU content is an unofficial learning aid; original map attribution is preserved inside the module. Validate new content against teacher-provided scope and relevant curriculum. 

## Optional analytics and licensing

See [analytics concept](docs/analytics.md) and [privacy information](privacy.html). Usage analytics is opt-in. The operator confirmed EU region and DPA. The first-visit dialog is intended for adults in the known parent group. No personal learning data is transmitted. See [operator checklist](docs/analytics-operator-checklist.md) for the remaining legal/account checks and browser testing.

## License

Free non-commercial educational use of the hosted application. Original teaching content is licensed under [CC BY-NC 4.0](LICENSE-CONTENT.md), to the extent rights are available. Original software, design and branding are rights-reserved; no general software reuse license is granted. Commercial reuse of protected original materials is not authorized. See [LICENSE](LICENSE), [third-party notices](THIRD_PARTY_NOTICES.md) and the [public license page](https://s0h0.github.io/lernwelt/license.html). Third-party licenses and statutory exceptions remain unaffected.

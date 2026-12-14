# Lernwelt implementation roadmap

Base 220ea3a. Each stage requires passing applicable unit, integration, browser, regression and offline checks, a self-review and updated docs. Keep existing APIs and static GitHub Pages deployment.

1. Shared CSS, question schema, bank, sessions, games, adaptive and spaced practice, compatible local statistics, offline assets, template.
2. Größenlabor with seven topics, 35 cards, at least 30 generators, four games and three 20-item exam configurations.
3. Stress generators and exercise framework boundaries, device layouts, accessibility, interrupted sessions, storage and cache updates. Fix findings before migration.
4. Migrate Heimat-Expedition. Compare 130 prompts and their answers, 75 map IDs, notes, features, scores and saved state with baseline.
5. Zahlenmeister, Geometrie-Werkstatt, Rechtschreibdetektive, Grammatik-Abenteuer, Rathaus-Expedition. At least 24 cards, 60 exercises, three games and two exams each.
6. Run full suite and review curriculum coverage, privacy, documentation and release artifact. Open a PR against main. Keep incomplete work in draft.

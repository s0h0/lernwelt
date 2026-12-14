# Working on Lernwelt

- Work on feature branches and keep the shipped site static under /lernwelt/. Read docs/architecture.md, docs/module-authoring.md and docs/module-design.md first.
- Keep German learner copy, accessible controls, stable IDs, old URLs, backup compatibility and map attribution. Never commit learner data. Keep learner state local and analytics limited to the consent adapter.
- Record milestone evidence, self-review and continuation in docs/IMPLEMENTATION_STATUS.md. Run node --test tests/*.test.cjs, node tests/analytics-browser.cjs, node tests/learning-browser.cjs and node tests/validation-browser.cjs. Use synthetic profiles and intercepted statistics. Never weaken a test to release.
- Check every published dependency offline. Update the service worker cache on releases. Review curriculum references and mark supplementary material. Commit each verified milestone. Leave merging to the maintainer.

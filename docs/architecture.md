# Architecture decisions

## Navigation
Portal → grade → subject → topic/exam module. Catalog is the source of truth. Module IDs are immutable and paths are relative to the portal. More than one module per subject is supported. Unpublished modules are excluded.

## Persistence
One versioned localStorage document (`lernwelt.platform.v1`) holds local profiles and per-module statistics. Profile IDs are independent of nicknames. Existing HSU keys `lernwelt-hsu-heimat-v1` and `lernwelt-hsu-heimat-profile` are read on first initialization; legacy player entries become editable profiles when data or an active player exists. Guest retains its statistics. Old keys are not deleted. Backups use the versioned schema and import validates it before replacing data. No automatic cloud sync. Concurrent editing of the same profile/module across browser tabs is last-write-wins; avoid parallel sessions for the same learner.

## Gamification
Module XP are summed for platform XP; a level is 250 XP. Shared badges derive from recorded activity. Existing module-specific achievements and error repetition remain within the HSU application. No public leaderboard or fabricated progress percentage.

## Offline
Service worker precaches portal files and published catalog entry pages. It uses network-first retrieval, with cached fallback when offline. First online visit and successful service-worker installation are required. Browser storage eviction is possible. External reference links require connectivity. PWA installation availability varies by browser.

## Cloud synchronization (future option)
GitHub Pages is static. Cloud accounts require a separately selected backend, consent/privacy assessment for minors, authorization isolating each family, secure authentication, account deletion/export and conflict resolution. No backend has been provisioned and no personal data leaves the browser through the profile API. The versioned data model and stable IDs are the foundation for a future storage adapter. Manual JSON transfer works now.

## Release safety
Keep the public portal URL stable. Add modules instead of overwriting existing topics. Preserve original HSU content and source attribution. Release via main branch GitHub Pages deployment; smoke test on actual target devices.

## Optional usage analytics

Consent-gated Umami adapter with aggregate events and foreground activity estimates. Configuration is disabled until operator setup and privacy review. It is not part of local learner persistence. See [analytics.md](analytics.md).

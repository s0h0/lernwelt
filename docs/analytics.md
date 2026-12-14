# Optional analytics — simple parental opt-in

One dialog on first use of the portal or any module; both choices are equally available. No tracker before opt-in. A versioned choice and timestamp are stored in localStorage. Existing pilot tokens and old consent versions are ignored. Settings on each page allow withdrawal, synchronized across tabs. DNT/GPC, offline and non-production origins suppress analytics. No server, PIN, issuer, or keys.

Events: portal_opened, module_started, quiz_completed, exam_completed, map_exercise_completed, match_completed, profile_created, error_training_started, learning_time (seconds), analytics_consent (version). No profile details, IDs, answers, scores, free text, referrer, URL queries or hashes. No recording, identify, error or performance capture. Umami may derive pseudonymous sessions, device details and approximate region from network/browser data. Active minutes are approximate, no replay of offline events.

Use private dashboard only: https://cloud.umami.is/. No central statistics for rejected visits on this static host; GitHub's necessary hosting/security logs are separate and are not an operator analytics dashboard. Do not circumvent refusal with pixels, fingerprinting or alternate trackers.

The link is intended for a known class parent group; public GitHub Pages is not access-controlled. Inform parents that they must decide before children use it; confirm parental responsibility and consent using proportionate means in that known group where required. A browser self-attestation is not independently verified evidence. Keep any necessary verification records privately. GDPR Art. 7–8 and §25 TDDDG apply as appropriate. Confirm actual retention, subprocessors/transfers and DPIA screening; see operator checklist. No claim of guaranteed compliance.

References: https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/ ; https://www.gesetze-im-internet.de/ttdsg/__25.html ; https://docs.umami.is/docs/tracker-configuration ; https://docs.umami.is/docs/cloud/faq ; https://umami.is/dpa .

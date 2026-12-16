# GlowTV production QA report

Reviewed baseline b11d16487a78ed717a328f893d71b6b2b897f8b3. Work is on codex/glowtv-production-qa-b11d164. Main and published downloads were not changed.

## Executive summary

18 grouped defects have focused fixes, plus TV stale-launch guards, guide profile remounting and timeline alignment. Production readiness is not established. Additional inspection findings and the missing native verification are listed in RELEASE_READINESS.md. No native device results are claimed.

## Results

Fresh baseline passed 192 app tests, TypeScript and 28 Python tooling tests. Final regression suite passes 200/200. Grid and protected playback scope checks pass. Shared-phone, Android-themed and TV web exports pass. Native binaries were not built. Existing Node typeless-package and experimental SQLite warnings remain. No dependency upgrades, app identifiers, signing, engine patches or persisted formats changed.

Eight behavioral tests were added across six test files. They cover all reported URL failures, 1k/10k/50k/100k playlists, parental restrictions, guide health, cleared recents, malformed artwork, backup account separation and SQLite initialization retry. The provider-deletion, Undo and VLC changes still need UI/native failure-injection regression coverage.

Browser captures cover 22 viewport/theme cases and each case opens the provider form, for 44 screenshots. These checks cover onboarding and provider forms, not every loaded library screen. See verification/glowtv/production-qa/visual.json for timings, errors and overflow checks. These are reduced-motion cold loads on a Cloud host, without a before/after device comparison. Screenshots were visually spot-checked at 320px. Full large-text and all-screen audits remain outstanding.

## Area summary

| Area | Issues found | Fixed | Verified | Remaining | Status |
| --- | --- | --- | --- | --- | --- |
| M3U | Classification | Yes | Regression tests through 100k | Real-provider integration | Fixed locally |
| Data/privacy | Queue deadlock, restrictions, profile loss, backup identity, recents | Focused fixes | Pure logic tests, typecheck | Profile failure injection, backup list merge | Partial |
| Playback | Paused startup, stale URL resolution | Guards and visible controls | Typecheck, protected-scope check | Native codec, lifecycle, network, rapid-switch tests | Partial |
| Startup/performance | Font/data serialization, blank frame, guide grouping | Yes | Exports, synthetic benchmark | Device cold/warm timing and memory | Partial |
| Guide | Stale mapping, quadratic grouping, zero offset/profile lifetime | Yes | Mapping test, exports | Save transaction, query cap, duplicate schedules | Partial |
| UI/TV | Profile/form and focus paths inspected | Limited state fixes | Onboarding/form browser capture | All screens, D-pad, Fire TV and accessibility | Partial |
| Builds | Web configurations | Pass | Three exports | Native builds/simulators | Partial |

Detailed causes and files are in BUG_FIXES.md. Measurements are in PERFORMANCE_REPORT.md. Device status is in DEVICE_TEST_MATRIX.md. The mobile-agent preparation is in verification/glowtv/mobile-agent-testers/README.md. No paid model testing was started.

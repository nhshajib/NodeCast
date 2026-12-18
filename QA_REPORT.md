# GlowTV 1.0.5 production QA

Build 10007 ships 26 groups of fixes: the 18 findings in the severity table, seven follow-up groups, and one regression discovered during native testing. The baseline was b11d164. Installers were compiled from 423b37020cdd0ebdfd9b97e90df40aaa81f600d1. [Root causes, affected files and regression coverage](BUG_FIXES.md).

| Area | Issues found | Fixed | Verified | Remaining | Status |
| --- | --- | --- | --- | --- | --- |
| M3U and provider privacy | Wrong media classification, malformed artwork, credential preview | Path-only detection, safe decoding and redaction | Signed, relative, mixed and malformed inputs through 100k entries | Private providers | Passed fixtures |
| Catalogue, profiles and backups | Fallback write deadlock, retry, identity, data loss and restrictions | Ordered saves, guarded writes, isolated state and validated merges | Failure injection, backup and policy tests | Power loss during native writes and physical upgrades | Passed scoped tests |
| Playback and search | Stale launches, paused VLC startup, obsolete recents and stale episode snapshots | Guard async launches, rearm watchdog and refresh affected state | Native fixture playback, transport and simulator UI checks | Full codec, track, network and hardware matrix | Passed CI |
| Guide | False matches, duplicate slots, slow grouping, incomplete windows and unreachable catch-up | Validate before saving, deduplicate, index and initialize shared timeline once | DST regression, sparse guide, native remote full suite | Individual provider corrections | Passed CI |
| Startup and layout | Serialized hydration and blank feedback before first frame | Load data alongside fonts and show feedback during handoff | Simulator cold starts/resume, 22 browser viewport/theme cases | Physical startup timings and largest accessibility settings | Passed scoped tests |
| Distribution | Superseded build 10006 failed native TV full suite | Rebuilt all editions with corrected timeline | Stable public assets match local SHA-256, companion digests and sizes | Hardware QA | CI gate passed |

## Test evidence

Baseline passed 192 app tests and 28 Python tests. The final build passed 205 app tests, 28 Python tests, TypeScript, UI-grid and protected-scope guards. Shared, Android-themed and TV web exports passed. Full browser walkthroughs covered Home, library, guide, settings and playback. See [browser screenshots](verification/glowtv/production-qa-1.0.5/default/), [corrected TV guide](verification/glowtv/production-qa-1.0.5/10007/), [responsive cases](verification/glowtv/production-qa/visual.json) and [32 native captures](verification/glowtv/native/).

[Android build](https://github.com/nhshajib/NodeCast/actions/runs/49695729589) · [iPhone and iPad build and UI tests](https://github.com/nhshajib/NodeCast/actions/runs/49695733045) · [phone design](https://github.com/nhshajib/NodeCast/actions/runs/49699023442) · [phone full](https://github.com/nhshajib/NodeCast/actions/runs/49699026814) · [TV design](https://github.com/nhshajib/NodeCast/actions/runs/49701718899) · [TV full](https://github.com/nhshajib/NodeCast/actions/runs/49698914570) · [TV API 30 core](https://github.com/nhshajib/NodeCast/actions/runs/49702919169).

The final TV capture focuses the top Home control to keep the heading in view. The Android frame importer samples the dark scene immediately above the decoded green band. Its original RGB and area thresholds remain in force. [Measurements](PERFORMANCE_REPORT.md) and [device coverage](DEVICE_TEST_MATRIX.md) record the test boundaries.

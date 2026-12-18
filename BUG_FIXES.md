# GlowTV production QA fixes

Baseline b11d16487a78ed717a328f893d71b6b2b897f8b3. Changes are on codex/glowtv-production-qa-b11d164. Released as 1.0.5 build 10007.

18 grouped code defects addressed. Additional changes guard TV saved-title launches against stale requests, remount guide state per profile, align zero-offset guide rows and use indexed channel matching in guide searches. Native integration confirmation remains required.

| Severity | Finding | Root cause and change | Files under apps/player/src unless stated |
| --- | --- | --- | --- |
| Critical | Catalogue write deadlock | SQLite failure queued legacy write behind its own unresolved promise | libraryStore.ts |
| High | Episode parental restriction bypass | Exact comparison missed semicolon-separated access groups | familyPolicy.ts, catalogQuery.ts, organization.ts, playbackAssist.ts |
| High | Profile settings loss | Reselect reconstructed a partial profile, dropping lists and other settings | navigation/NodeCastProvider.tsx |
| High | Profile replacement destroys old cache before save | Save replacement under a new ID before cleanup | navigation/NodeCastProvider.tsx, android-tv/TVApp.tsx |
| High | Local playlist edit retains unrelated data | Include localText in source comparison | navigation/NodeCastProvider.tsx, android-tv/TVApp.tsx |
| High | History Undo crosses profile boundary | Remount Home per owner and guard history writes | navigation/NodeCastProvider.tsx |
| High | M3U backup account collision | Include full URL and credentials privately in identity comparison | backupModel.ts |
| High | M3U classification | Inspect URL pathname, preserve playback URL | provider.ts |
| High | Stale saved-title launch | Generation check on asynchronous resolution and defer stop until URL validation | navigation/NodeCastProvider.tsx |
| Medium | Font-loading startup serialization | Mount data provider while fonts load | navigation/AppShell.tsx, android-tv/TVApp.tsx |
| Medium | Blank launch loading frame | Show loading indicator before decoded frame | StartupSplash.tsx |
| Medium | Paused VLC startup hides play | Paused state exposes controls and resume rearms stall timer | CompatibilityPlayer.tsx |
| Medium | SQLite failures permanent | Reset failed initialization/open promises for retry | catalogRepository.ts, libraryStore.ts |
| Medium | Cleared recent channels reappear | Exclude hiddenFromRecents in both player pickers | playbackAssist.ts |
| Medium | Malformed percent-encoded logos abort refresh | Safely discard un-decodable artwork | logoCache.ts |
| Medium | Missing manual guide ID counted matched | Require mapping target in guide index | guideMatching.ts |
| Medium | Quadratic guide grouping | Append into existing buckets without copying each time | guideMatching.ts |
| Medium | Provider preview leaks credentials | Remove URL userinfo/hash and redact signature/session keys | providerPaste.ts |

Regression coverage added for M3U signed URLs, fragments, query suffixes, uppercase and encoded names, relative paths, extensionless streams, malformed/duplicate/mixed playlists at 1k–100k, multi-category restrictions, removed recents, invalid logo encodings, stale mappings, distinct M3U backup accounts and retried schema initialization. Profile and player UI changes need additional native integration tests.

## Additional fixes for 1.0.5

- FullGuide now validates a downloaded guide before saving a new source and stays in settings when validation fails. Cancelled guide work clears its busy state.
- Guide storage returns full non-search timeline windows, uses a Set for channel membership, and retries later writes after failure through the existing queue.
- XMLTV and Xtream parsing collapse repeated slots while preserving distinct channels and both daylight-saving repeated hours.
- Backup Update unions same-list items, preserves absent optional settings and restrictions, rejects list-limit overflow instead of truncating and rejects unrelated target profiles.
- Saved lists cause the required library sections to load on phone and TV. Explicit episode refresh drops the in-memory episode snapshot.
- TV search loads all required sections, and the player channel picker uses the same channel scope as zapping.
- Pausing VLC clears the first-frame watchdog until playback resumes.

The final suite has 205 tests. New tests verify list-union preservation and limits, unrelated backup targets and XMLTV duplicates with DST repeated hours. UI callback changes additionally have full browser walkthrough coverage and a passing native CI release gate. See QA_REPORT.md for the limits of that evidence.

- **High, TV guide.** The remote could not reach catch-up in a sparse Earlier window on build 10006. Initialize the shared scroll position only after programmes arrive and preserve a user-selected zero. See GuideTimeline.tsx, timelineOffset.ts and the passing full remote suite on build 10007.

# Android TV version history

## GlowTV 1.0.6 · build 10008 · 2026-12-20

- Before you connect a playlist, Home puts Add your playlist first.
- TV shelves show bundled artwork or provider images when available. Live channels follow your logo preference.
- Long titles in Home shelves can wrap onto a second line.

[Stable release](https://github.com/nhshajib/NodeCast/releases/tag/glowtv-v1.0.6) · [Download details](DOWNLOADS.md)

## GlowTV 1.0.5 · build 10007 · December 18, 2026

- M3U movie detection handles signed links and fragments while preserving the original playback URL. Refresh an existing playlist to apply the corrected grouping.
- Profile edits retain lists and settings. Replacement profiles save before the old cache is removed.
- Backup updates combine saved list items and reject profiles from a different provider.
- Guide sources are checked before saving, repeated schedules are collapsed, and complete timeline windows remain visible.
- Parental restrictions include multi-category series; cleared recent channels stay out of the player picker.
- Saved channel launches ignore older requests, the player channel list follows the current channel scope, and search loads the required libraries.

[Stable release](https://github.com/nhshajib/NodeCast/releases/tag/glowtv-v1.0.5) · [Download details](DOWNLOADS.md)

## 1.0.4 — November 26, 2026

- Clearer headings, consistent spacing and compact channel and Settings rows across phone, tablet and TV.
- Poster actions sit below artwork. Series pages have one title and visible option states; larger phone text uses readable library rows.
- Previous and Next live-channel controls on native and VLC playback, with dark surfaces that keep controls readable over bright video.
- Aligned guide rows, clearer selected days and an explicit On now label.
- A shorter favorite-channel hero with aligned actions, more room around focus rings, and a guide that opens from the saved catalogue in Settings.
- The supplied launch film replaces the old splash mark; existing playlists, backups, signing and navigation animations are retained.

[Stable release](https://github.com/nhshajib/NodeCast/releases/tag/glowtv-android-v1.0.4) · [Download details](DOWNLOADS.md)

## 1.0.2 · 2026-11-25 · Stable release

- Animated loading placeholders respect reduced motion; refresh stays available through the remote toolbar.
- Favorite Live TV categories stay at the start of the category list, separately for each playlist, and transfer with encrypted backups.
- Home features an available favorite live channel; without one, it shows a greeting.
- Centered playback controls, a bottom timeline and quieter actions preserve the existing player engines.
- Public-IP/connection screens and lookups removed; older settings and backups remain readable.
- Four-second portrait and landscape launch films, with decoded-frame handoff and still-image fallbacks.

[Verified release and checksums](https://github.com/nhshajib/NodeCast/releases/tag/glowtv-v1.0.2)


## 0.7.3 — November 19, 2026 · Accessibility and navigation

- Fixed native startup on Hermes runtimes without Intl.PluralRules.
- Fixed native header spacing and programme-sheet title overlap on iOS.
- TV preserves grid layout when the rail expands and restores focus when entering content; modern Android Back reaches app handlers.

- Responsive iPad layouts and tablet orientation policy, clearer guide text and accessible forms.
- Visible TV focus, restored channel position, consistent Back behavior and remote playback controls.
- Confirmations, undo for recent items, accessible status messages and clearer loading states.
- Mini-player placement measures native interface insets instead of assuming a fixed tab-bar height.
- Existing identifiers, signing identity, profiles, playback engines and transition settings are retained.
- Native build and device verification results are recorded separately; source changes alone do not verify physical hardware.


## 0.7.2 — November 19, 2026 · UI audit

- Consistent Lucide icons with clear saved/unsaved favorite states.
- An 8px layout grid, including player controls, track menus, TV switches, guide cells and floating labels, and three UI color families: primary green, neutral and semantic red.
- Removed generic icon backplates, passive information cards and duplicate navigation; playable items and actionable settings retain cards.
- Clearer Home hierarchy and less promotional/support clutter. Every existing destination and feature remains available.
- Correct dark/light appearance changes for retained movie cards and media rows.
- Existing transitions, animations, provider/storage models and JS player lifecycle effects retained.
- Android native VLC now ignores unchanged picture-in-picture props, preventing unnecessary decoder recreation during UI updates.
- Native release builds and screen audits passed. Physical-device/provider compatibility remains a separate check.

- TV row/grid measurements match the revised spacing; remote-only navigation retained.

[← TV download & installation](README.md) · [All editions](../../../CHANGELOG.md)

## 0.7.0 · November 18, 2026 · Public testing release

- GlowTV display name, launcher icons, Inter typography and leaf-green styling.
- Dedicated TV icon rail, featured Home, compact guide and remote-only focus.
- Duplicate VLC source/options updates retain the decoder during playback.
- Existing app IDs, signing certificates, local profiles and backups are retained.
- Verified release APK on Android API 35: eight screens, eight settings destinations and decoded video. D-pad, Select and Back passed without touch input. Physical-device/provider testing remains separate.
- [Direct download, requirements and checksum](DOWNLOADS.md).

## 0.6.7 · October 30, 2026 · All editions

- TV channels now default to a compact text list with Grid view and optional logos. Logos are off in the list to avoid artwork requests; movies and series retain their layout.
- TV Library organization separates preferences, categories and favorites; correct media-specific sort/search settings persist, fresh disk caches restore categories after restarting, and favorite/category writes use the latest profile.
- TV only loads catalogues that are needed, reuses numeric sorting, and avoids rebuilding the whole channel search index for a favorite toggle.
- Compact translucent playback settings stay over the video on iPhone, Android mobile and TV. Long panels scroll; short menus fit their contents.
- Playing controls fade out after four idle seconds. Tap the video or press a TV navigation/Select/Back key to reveal them without triggering an unintended action.
- Settings dismiss after eight idle seconds. Active touches, unsaved channel changes, saving, paused/loading/failed playback and screen readers keep controls available.
- Mobile portrait and landscape playback use the same custom overlay. Native fullscreen no longer covers the settings interface.
- TV media keys control playback directly. Video stays mounted and menus retain the existing live connection.
- Opacity transitions respect Reduce Motion. Local profiles and existing settings are retained.

## 0.6.6 · October 30, 2026

- Keeps the native live-video host stable through player settings and uses a TV side panel; avoids duplicate decoder initialization for unchanged source/options.
- Back closes live track settings before exiting playback.
- Remote-accessible connection/IP details replace the separate mobile modal window.
- Native focus indicators, initial panel focus repair and bounded view scans reduce navigation work; tile focus no longer updates the whole library.
- Bounded category, media, guide and episode rendering; searchable pages for large library organization lists.
- Preserves final progress, immediate watched marks and visible recents without rebuilding hidden lists during fullscreen playback.
- Dark appearance contrast fixes in the connection summary, selected categories and version badge.

## 0.6.5 · October 29, 2026

- TV-only native D-pad/Select navigation, visible focus, automatic scrolling, disabled-control skipping and focus restoration after Back.
- Active player, subtitle/audio, programme and PIN panels keep focus inside; covered mini-player controls stay out of the focus path.
- Remote-friendly switches and fields, Fire TV Menu / long Select context options and remote media controls.
- Compact TV guide rows place channel controls beside programmes, keep the first programme visible and align time ticks.
- Quick playlist switcher and Dark defaults for new TV installations; existing preferences stay intact.
- Standard and Leanback launcher entries, without requiring Leanback hardware, for Fire TV compatibility.
- Provider-supported Xtream catch-up from completed guide programmes, with archive-window validation and server-timezone conversion. Historical guide data is required; M3U archive templates, multiview and recording are not included.
- iPhone and Android mobile downloads remain 0.6.4.
- SHA-256 `0dc209a17cda06cc50918ba162bd7cdc439f5e86b8a0713216e399b5de5f9dd4`.

## 0.6.4 · October 29, 2026

- Clear recents without deleting resume progress or watched marks.
- Password-encrypted export/import of profiles, provider details, favorites, settings and optional history. Import previews changes and preserves existing profiles.
- Family protection transfers to a fresh device; interrupted imports recover before startup.
- Standalone native startup, guide persistence and family protection checks passed.
- SHA-256 `c9003b3949af6f59917e2627890edf8c0407fca55db52c51215b69ab69e50cee`.

## 0.6.1 · October 28, 2026

- Rebuilt the Android TV APK from the current source and replaced the 0.6.0 TV download.
- Version code 601 installs over 0.6.0 and keeps the compact guide layout.
- The Android phone download remains 0.6.0.

## 0.6.0 · October 28, 2026

- Full XMLTV/gzip guides with local schedules, mapping, programme search and synchronized TV timelines.
- Light, Dark and Follow device appearance.
- Six-digit local family PIN with protected categories, background relocking and reset-based recovery.
- Persistent mini-player, Fit/Fill, VOD speed and in-app sleep timer.
- Capability-gated native PiP; iPhone native playback also offers AirPlay. Physical-device confirmation is still needed.
- Local M3U import, advanced provider headers, sorting, refresh policy and separate cache/history controls.
- Fixed mobile PIN prompt layering and a TV second-playlist connection race; compact TV guide controls keep programmes visible.

[Feature details and limits](../../../verification/roadmap/README.md). Chromecast, multiview, QR/portal pairing, cloud sync, DVR and downloads remain future work.


## 0.5.0 · October 28, 2026

- Signed release validated and repeated native emulator cold starts passed.
- Native VLC and MP4 playback, cross-season Next episode, D-pad/Select and Back checks passed on the emulator.
- Explicit search scopes and category retention, with profile-specific browsing context.
- Per-channel player, engine and live-format choices; redacted player information.
- Seasons, watched marks and Continue series; Next episode on mobile and TV.
- Remembered VLC track choices and clearer unavailable-language feedback.
- Local profiles remain account-free. Install over the existing app with the same signing identity.


## 0.4.0 · October 27, 2026

- Dedicated landscape interface with a sidebar, three-column library and visible remote focus.
- Xtream Codes / M3U connections, local profiles, categories, search and favorites.
- Embedded VLC for live TV; fullscreen native movie/episode controls with play/pause, 10-second rewind, 30-second forward and audio/subtitles.
- Bottom-right **Next episode** follows the provider's actual ordered episode list, including season changes. It opens the following episode from the beginning and releases the previous stream first.
- Next is hidden for movies, live TV and the final available episode.
- Saved movie/episode language preferences, public IP/location, home-IP reference and version history.
- Fixed the Android VLC activity-initialization startup race.
- Native emulator checks passed for repeated cold starts, generated MPEG-TS / MP4 playback, remote Back and D-pad/Select next-episode activation.

[Download 0.4.0 TV APK](https://github.com/nhshajib/NodeCast/releases/download/android-v0.4.0/NodeCast-tv-0.4.0.apk) · [Build record](build.json)

Earlier 0.3.x TV builds were development/testing iterations. Use 0.4.0 as the published TV download.

[Shared source history](../src/releases.ts) · [Verification details](../../../verification/android/README.md)

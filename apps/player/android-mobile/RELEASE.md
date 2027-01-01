# GlowTV 1.0.7 · build 10009 · 2027-01-01

- Open the official APK and choose Update. The Android 15 emulator kept the active playlist when upgrading from 1.0.6.
- Home now announces newer stable phone releases. Use Settings → Check for updates to check manually.
- The welcome screen fits landscape and larger text. Demo content has clearer labels and larger controls.
- The separate V2 preview uses another app ID. Transfer your data using an encrypted backup before removing it.

[Stable release](https://github.com/nhshajib/NodeCast/releases/tag/android-v1.0.7) · [Download details](DOWNLOADS.md)

# GlowTV 1.0.6 · build 10008 · 2026-12-20

- Before a playlist is connected, Home focuses on setup. A connected Home without a favorite channel gives the greeting more prominence.
- Loading placeholders match the row or poster layout and adjust to the available width. They follow the reduced-motion setting.

[Stable release](https://github.com/nhshajib/NodeCast/releases/tag/glowtv-v1.0.6) · [Download details](DOWNLOADS.md)

# GlowTV 1.0.5 · build 10007 · December 18, 2026

- M3U movie detection handles signed links and fragments while preserving the original playback URL. Refresh an existing playlist to apply the corrected grouping.
- Profile edits retain lists and settings. Replacement profiles save before the old cache is removed.
- Backup updates combine saved list items and reject profiles from a different provider.
- Guide sources are checked before saving, repeated schedules are collapsed, and complete timeline windows remain visible.
- Parental restrictions include multi-category series; cleared recent channels stay out of the player picker.
- Saved-title playback ignores older requests, paused VLC starts show recovery controls, and Refresh episodes fetches an updated episode list.

[Stable release](https://github.com/nhshajib/NodeCast/releases/tag/glowtv-v1.0.5) · [Download details](DOWNLOADS.md)

# GlowTV 1.0.4 · Android mobile · build 10005

[Stable release](https://github.com/nhshajib/NodeCast/releases/tag/android-v1.0.4) · [Direct APK](https://github.com/nhshajib/NodeCast/releases/download/android-v1.0.4/GlowTV.apk)

- Clearer headings, consistent spacing and compact channel and Settings rows across phone, tablet and TV.
- Poster actions sit below artwork. Series pages have one title and visible option states; larger phone text uses readable library rows.
- Previous and Next live-channel controls on native and VLC playback, with dark surfaces that keep controls readable over bright video.
- Aligned guide rows, clearer selected days and an explicit On now label.
- Favorite-channel Home, pinned Live TV categories and pull to refresh with loading placeholders.
- The supplied launch film replaces the old splash mark; existing playlists, backups, signing and navigation animations are retained.

242,149,257 bytes. SHA-256: `3432888a9766def774f799f81ecace9349e4684ded17014c98d9b6d982475d52`.

Native design audit: https://github.com/nhshajib/NodeCast/actions/runs/45832187315

Full edition job: https://github.com/nhshajib/NodeCast/actions/runs/45832193493/job/139951557566

Publication: https://github.com/nhshajib/NodeCast/actions/runs/45835227262

Physical-device checks were skipped by owner decision. Existing installation instructions are unchanged.

## Earlier notes

# GlowTV 1.0.3 · Android mobile · build 10004

[Stable mobile release](https://github.com/nhshajib/NodeCast/releases/tag/android-v1.0.3) · [Direct APK](https://github.com/nhshajib/NodeCast/releases/download/android-v1.0.3/GlowTV.apk)

- Removed the old native splash logo; the supplied film starts after handoff while fonts load alongside it.
- Visible Previous/Next channel controls on native and VLC playback, a quiet header and bottom player actions.
- Prepared search data and a single recent-channel lookup reduce repeated catalogue work.
- Android API 24 or later; identifiers, private signing identity, profiles and backups retained.

242,149,257 bytes. SHA-256: `2ef3ca5349b84c4b4a69676ac3e7a1add0121fc2ddc119e8579e98ce257bee49`.

Verified [native screens/playback](https://github.com/nhshajib/NodeCast/actions/runs/45723583990), [full features/backup](https://github.com/nhshajib/NodeCast/actions/runs/45722739853) and [publication](https://github.com/nhshajib/NodeCast/actions/runs/45725139671). Physical-device checks were skipped by owner decision. TV and Apple downloads will be updated separately after their own checks.

## Earlier 1.0.2 notes

GlowTV 1.0.2 · build 10003, for Android phones/tablets and Android TV, Google TV and Fire TV.

- Pull to refresh Home and library lists on phones and tablets, with animated loading placeholders that respect reduced motion.
- Pin Live TV categories separately for each playlist. On TV, use Library organization or hold OK / press Menu on a category.
- Home features an available favorite live channel; without one, it greets you. Continue watching and the rest of your library remain available.
- Clearer player controls: centered transport, a bottom timeline where supported, and video shading that disappears with the controls.
- Four-second portrait and landscape launch films, with still-image and reduced-motion fallbacks.
- Removed the connection/IP screens and lookups. Older saved settings and encrypted backups remain readable; backups also carry category pins.
- Fixed TV category management when opened from Settings.

Files:
- `GlowTV.apk`: Android phone/tablet touch interface.
- `GlowTV-TV.apk`: universal TV interface for remote control.
- `GlowTV-TV-armeabi-v7a.apk`: smaller TV package for 32-bit devices.

App identifiers, private Android signing identity and existing player engines are retained. SHA-256 companion files and `release-metadata.json` describe the exact attached packages.

Verification: [Android build](https://github.com/nhshajib/NodeCast/actions/runs/45614594754), [native design checks](https://github.com/nhshajib/NodeCast/actions/runs/45618141434), and [full phone/TV checks](https://github.com/nhshajib/NodeCast/actions/runs/45618145461). TV interactions were D-pad/Select/Back/Menu driven. Physical-device checks were skipped by owner decision; the release is gated on CI.

Existing installation guides: [Android](https://glowtv.app/install/android/) · [Android TV](https://glowtv.app/install/android-tv/) · [Fire TV](https://glowtv.app/install/fire-tv/).

GlowTV is a free media player only. It provides no channels, subscriptions or content. Add your own legally obtained playlist or provider account.

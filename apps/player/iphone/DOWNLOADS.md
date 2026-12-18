# iPhone IPA downloads

[← Edition guide](README.md) · [All version history](CHANGELOG.md)

## Current published version: 1.0.5

- [**Direct GitHub download — GlowTV-1.0.5-unsigned.ipa**](https://github.com/nhshajib/NodeCast/releases/download/ios-v1.0.5/GlowTV-1.0.5-unsigned.ipa)
- [Release page and version-specific changelog](https://github.com/nhshajib/NodeCast/releases/tag/ios-v1.0.5)
- [Checksum file](https://github.com/nhshajib/NodeCast/releases/download/ios-v1.0.5/SHA256SUMS.txt)
- Published: 2026-12-18
- Status: Stable release
- Size: 33,036,492 bytes (31.5 MiB)
- Minimum OS: iOS 16.4 or later
- SHA-256: `81de6b59e08969fc086a044f8ea1d7088a2a3f8589250382963ebd2ecc15311d`

This is a published GlowTV binary.

## Features

- **Your playlists, together:** Paste your provider’s details to fill the form, or connect with Xtream Codes, an M3U link or a local playlist file. Keep multiple profiles on your device. Pull to refresh Home or a library without leaving the screen.
- **A full TV guide:** Load XMLTV schedules, fix unmatched channels, shift a guide that runs early or late, and use catch-up when your provider supports it.
- **Movies and series:** Browse your provider’s library, choose seasons and continue with the next episode.
- **Your favorites first:** Keep a favorite live channel on Home, pin Live TV categories, build lists and resume recent viewing.
- **Built for iPhone and iPad:** Watch in portrait or landscape. Compatible native playback supports AirPlay and picture-in-picture; availability depends on the stream and engine.
- **Take your settings with you:** Export and import an encrypted backup of profiles and preferences. Use family controls for protected categories.

## What changed in 1.0.5

- M3U movie detection handles signed links and fragments while preserving the original playback URL. Refresh an existing playlist to apply the corrected grouping.
- Profile edits retain lists and settings. Replacement profiles save before the old cache is removed.
- Backup updates combine saved list items and reject profiles from a different provider.
- Guide sources are checked before saving, repeated schedules are collapsed, and complete timeline windows remain visible.
- Parental restrictions include multi-category series; cleared recent channels stay out of the player picker.
- Saved-title playback ignores older requests, paused VLC starts show recovery controls, and Refresh episodes fetches an updated episode list.

The IPA is unsigned. Sign it with Impactor and your own Apple account. Free Apple signing normally needs renewal every seven days. Keep the app installed when updating to retain profiles.

Download metadata comes from public GitHub release assets. Refresh the website metadata, then run `node scripts/sync-download-folders.mjs` from the repository root to update these records. GlowTV is a player only and provides no channels or subscriptions.

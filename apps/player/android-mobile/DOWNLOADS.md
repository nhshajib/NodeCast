# Android phone APK downloads

[← Edition guide](README.md) · [All version history](CHANGELOG.md)

## Current published version: 1.0.5

- [**Direct GitHub download — GlowTV.apk**](https://github.com/nhshajib/NodeCast/releases/download/glowtv-v1.0.5/GlowTV.apk)
- [Release page and version-specific changelog](https://github.com/nhshajib/NodeCast/releases/tag/glowtv-v1.0.5)
- [Checksum file](https://github.com/nhshajib/NodeCast/releases/download/glowtv-v1.0.5/GlowTV.apk.sha256)
- Published: 2026-12-18
- Status: Stable release
- Size: 242,153,353 bytes (230.9 MiB)
- Minimum OS: Android API 24 or later
- SHA-256: `a4f311ba36c3d4013915a682f82537b8b9c51b1946a430604cad55250d779c4a`

This is a published GlowTV binary.

## Features

- **Your playlists, together:** Paste your provider’s details to fill the form, or connect with Xtream Codes, an M3U link or a local playlist file. Keep multiple profiles on your device. Pull to refresh Home or a library without leaving the screen.
- **A full TV guide:** Load XMLTV schedules, fix unmatched channels, shift a guide that runs early or late, and use catch-up when your provider supports it.
- **Movies and series:** Browse your provider’s library, choose seasons and continue with the next episode.
- **Your favorites first:** Keep a favorite live channel on Home, pin Live TV categories, build lists and resume recent viewing.
- **Playback, in focus:** Centered transport controls and a bottom timeline keep the picture clear. Audio, subtitles and supported player options stay close.
- **Take your settings with you:** Export and import an encrypted backup of profiles and preferences. Use family controls for protected categories.

## What changed in 1.0.5

- M3U movie detection handles signed links and fragments while preserving the original playback URL. Refresh an existing playlist to apply the corrected grouping.
- Profile edits retain lists and settings. Replacement profiles save before the old cache is removed.
- Backup updates combine saved list items and reject profiles from a different provider.
- Guide sources are checked before saving, repeated schedules are collapsed, and complete timeline windows remain visible.
- Parental restrictions include multi-category series; cleared recent channels stay out of the player picker.
- Saved-title playback ignores older requests, paused VLC starts show recovery controls, and Refresh episodes fetches an updated episode list.

Install the correct edition over your existing app to retain local profiles. Android does not require weekly signing renewal.

Download metadata comes from public GitHub release assets. Refresh the website metadata, then run `node scripts/sync-download-folders.mjs` from the repository root to update these records. GlowTV is a player only and provides no channels or subscriptions.

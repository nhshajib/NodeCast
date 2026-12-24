# iPhone IPA downloads

[← Edition guide](README.md) · [All version history](CHANGELOG.md)

## Current published version: 1.0.6

- [**Direct GitHub download — GlowTV-1.0.6-unsigned.ipa**](https://github.com/nhshajib/NodeCast/releases/download/ios-v1.0.6/GlowTV-1.0.6-unsigned.ipa)
- [Release page and version-specific changelog](https://github.com/nhshajib/NodeCast/releases/tag/ios-v1.0.6)
- [Checksum file](https://github.com/nhshajib/NodeCast/releases/download/ios-v1.0.6/SHA256SUMS.txt)
- Published: 2026-12-24
- Status: Stable release
- Size: 33,037,020 bytes (31.5 MiB)
- Minimum OS: iOS 16.4 or later
- SHA-256: `4e9dbc60a6fc053cbea1743d256386df6d28146eb96f6baa440908eed2264c13`

This is a published GlowTV binary.

## Features

- **Your playlists, together:** Paste your provider’s details to fill the form, or connect with Xtream Codes, an M3U link or a local playlist file. Keep multiple profiles on your device. Pull to refresh Home or a library without leaving the screen.
- **A full TV guide:** Load XMLTV schedules, fix unmatched channels, shift a guide that runs early or late, and use catch-up when your provider supports it.
- **Movies and series:** Browse your provider’s library, choose seasons and continue with the next episode.
- **Your favorites first:** Keep a favorite live channel on Home, pin Live TV categories, build lists and resume recent viewing.
- **Built for iPhone and iPad:** Watch in portrait or landscape. Compatible native playback supports AirPlay and picture-in-picture; availability depends on the stream and engine.
- **Take your settings with you:** Export and import an encrypted backup of profiles and preferences. Use family controls for protected categories.

## What changed in 1.0.6

- Before a playlist is connected, Home focuses on setup. A connected Home without a favorite channel gives the greeting more prominence.
- Home shortcuts open individual categories, including channels that belong to more than one.
- Loading placeholders match the row or poster layout and adjust to the available width. They follow the reduced-motion setting.

The IPA is unsigned. Sign it with Impactor and your own Apple account. Free Apple signing normally needs renewal every seven days. Keep the app installed when updating to retain profiles.

Download metadata comes from public GitHub release assets. Refresh the website metadata, then run `node scripts/sync-download-folders.mjs` from the repository root to update these records. GlowTV is a player only and provides no channels or subscriptions.

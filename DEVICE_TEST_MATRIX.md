# Device verification matrix

Browser evidence is a layout preview only. No physical device or native simulator testing occurred during this task.

| Target | Available verification | Required native follow-up |
| --- | --- | --- |
| iPhone | Web export and responsive Chromium captures | Codec playback, rotation, AirPlay, PiP, background/resume, VoiceOver |
| iPad | Portrait/landscape browser layouts | Multitasking, native sheets, rotation, Dynamic Type |
| Android phone/tablet | Android-themed web export | VLC decode, audio/subtitles, lifecycle, TalkBack, permission denial |
| Android TV | TV export and 720p/1080p/4K browser captures | D-pad, focus restoration, media/CH/INFO keys, lifecycle |
| Fire TV | Shared TV code and static review | Hisense physical remote and sleep/resume |
| Web | Chromium loading and provider-form captures | Real CORS providers, browser codec restrictions and all playback formats |

Requested 320×568, 375×667, 390×844, 430×932, 1032×1376, 1376×1032, 412×915, 800×1280 and TV sizes are configured in verification/glowtv/production-qa/capture.py. Exact completed cases are in visual.json when present. Large accessibility text, all loaded screens, native network transitions and full format matrix remain outstanding.

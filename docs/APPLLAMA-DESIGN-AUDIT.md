# GlowTV design audit

Reviewed the 1.0.5 native captures for Home, Guide, playback, Movies, series detail, playlist setup, Search and Settings on iPhone, iPad, Android and TV. Compared those 32 frames with the rendering paths for disconnected, loading, connected and fallback states. The project installation of [Appllama App Design Skill](../.agents/skills/appllama-app-design-skill/SKILL.md) is pinned in [skills-lock.json](../skills-lock.json).

| Screen and state | Finding | Implemented change |
| --- | --- | --- |
| Home, before setup | iOS offered an “All” shortcut into an empty library. TV promoted Guide and Browse alongside setup. | Home exposes category shortcuts when channels exist. The TV setup hero has one action, “Add your playlist”. Guide and browsing remain accessible through normal navigation. |
| Home, connected | A greeting used caption styling. Some category shortcuts exposed compound provider labels such as “News;Public”. | The greeting uses heading styling and semantics. Home uses the same category splitter as the library and presents a distinct “All channels” action. |
| Library, loading | Full-width slabs stood in for a multicolumn poster grid. Row placeholders gave no indication of the artwork or title position. | Poster placeholders follow the current window’s actual column count and poster ratio. Row placeholders reserve thumbnail and text space. The existing reduced-motion preference controls pulsing. |
| TV Home shelves | A title with bundled artwork but no remote logo showed initials. Long names were limited to one line. | Shelves resolve bundled artwork and provider image URLs, then fall back to initials. Live items honor the logo preference. Titles can use two lines. |

## Verification boundaries

The pre-change frames came from native runs. Post-change walkthroughs use Chromium and Expo web platform variants. The checks exercise the actual playlist form, saved favorite and linked destinations. The small-phone empty state was also checked at 320 × 568. Native full-motion recordings, physical-remote focus, frame pacing and VoiceOver/TalkBack need a native pass. No Appllama MCP screen catalog was available during the review.

[Small iPhone empty Home](../verification/glowtv/appllama-audit/ios-empty.png) · [Android empty Home](../verification/glowtv/appllama-audit/android-empty.png) · [TV empty Home](../verification/glowtv/appllama-audit/tv-empty.png) · [iPad landscape Home](../verification/glowtv/appllama-audit/ipad-landscape-home.png).

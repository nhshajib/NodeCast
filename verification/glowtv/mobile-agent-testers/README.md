# GlowTV mobile-agent pilot

Preparation only. No tester repository, model credentials, paid runs or external resources were created.
Follow https://github.com/pierridotite/mobile-agent-testers/blob/main/skills/mobile-agent-testers/SKILL.md for the owner-provisioned encrypted runner. Public CI logs are public. Model use consumes quota. Start with two personas.

Use source_repo=nhshajib/NodeCast, app_dir=apps/player, framework=expo, app_id=com.nhshajib.nodecast, ref equal to the reviewed commit, android_personas=grace, ios_personas=clara, web_personas=none, record_video=false. Select a model only after owner authorization. Match GlowTV's Node 24 and JDK 21. Never enter customer credentials.

| Persona | Scenario |
| --- | --- |
| First-time viewer | Explore demo, play Evening studio, return, save favorite |
| Experienced viewer | Rapid channel switches, guide, resume |
| Small iPhone | Provider sheet, last input reachable above keyboard |
| Large Android | Search Tidewater, scrub and reopen |
| iPad | Portrait/landscape, details beside player |
| Large accessibility text | 200% text, guide and all player controls |
| Slow network | Authorized slow fixture, failed refresh preserves favorites |
| Large playlist | 100k synthetic entries, rapid query replacement |
| Denied permissions | Deny optional permission, demo remains usable |
| Multilingual | Arabic and accented fixture names, RTL layout |
| Android TV | Remote only, guide, play, Back restores row |
| Fire TV | Hisense sleep/resume, Menu, channel keys and focus restoration |

Stock mobile-agent-testers does not supply TV remote tests. Use GlowTV's existing remote-only native suite with com.nhshajib.nodecast.tv, NODECAST_TARGET=tv and EXPO_PUBLIC_APP_VARIANT=tv. Capture screenshots after interactions. Report missing fixtures as blocked. Do not treat browser keyboard testing as native remote verification.

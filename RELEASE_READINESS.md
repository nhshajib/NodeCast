# GlowTV 1.0.5 release decision

Build 10007 passed the emulator/simulator release gate. Both stable releases were published on December 18, 2026. Each public installer matched its local package size and SHA-256. Android uses the established GlowTV release certificate. The iPhone/iPad IPA requires personal signing.

[Android release](https://github.com/nhshajib/NodeCast/releases/tag/glowtv-v1.0.5) · [iPhone and iPad release](https://github.com/nhshajib/NodeCast/releases/tag/ios-v1.0.5) · [Android publication checks](https://github.com/nhshajib/NodeCast/actions/runs/50205647918) · [Apple publication checks](https://github.com/nhshajib/NodeCast/actions/runs/50205757607).

Build 10006 was superseded after a failing TV remote catch-up test. Build 10007 passed the same full suite. Physical hardware, comprehensive accessibility testing, real provider compatibility, interruption recovery across every engine, memory and frame-rate measurements remain outside the verified scope. [QA results](QA_REPORT.md) · [Device matrix](DEVICE_TEST_MATRIX.md) · [Performance measurements](PERFORMANCE_REPORT.md).

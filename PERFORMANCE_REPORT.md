# Performance evidence

Measured with Node v24.22.3 on this Cloud host. Synthetic CPU timings are not phone startup, memory, frame-rate or networking measurements.

| Entries | Before ms | After ms | Correctly classified after |
| --- | --- | --- | --- |
| 1000 | 12.22 | 15.46 | 1000 |
| 10000 | 66.16 | 65.94 | 10000 |
| 50000 | 336.41 | 230.97 | 50000 |
| 100000 | 360.57 | 398.65 | 100000 |

100k parser timing increased slightly in this sample in exchange for correct classification. No speedup claim is made. 10k same-name guide index median fell from 125.15 ms to 2.30 ms by eliminating repeated bucket copies. Three parser samples and seven guide samples, median reported.

Raw results are in verification/glowtv/production-qa/performance.json. Warm/cold startup, large-playlist scrolling, memory and Wi-Fi/cellular measurements remain unverified on hardware. The supplied launch film duration was preserved. Data hydration now runs in parallel with fonts.

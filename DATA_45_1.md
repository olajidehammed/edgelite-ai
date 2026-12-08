# Data45.1 — export compatibility patch
Founder reported working grouped analysis but unresponsive export on device. Exact cause unconfirmed. Original detached anchor and short-lived Blob URL replaced with visible JSON panel, attached download link, clipboard action and manual selection fallback. Invalidation clears export and revokes old URL. Statistics engine and CSP restrictions preserved, no network dependencies.

9/9 Chromium simulated-offline mobile viewport checks passed: visible panel, correct grouped results, downloaded JSON equals preview, simulated clipboard success and denial, simulated Blob failure, report invalidation and clearing, zero HTTP requests and script errors. Local-file navigation unavailable in sandbox; unchanged HTML injected instead. Actual Android export retest pending. No production deployment change.

Imoveyra_Data_45_1.html: 19,353 bytes. Handover ZIP: 19,151 bytes, SHA256 e130875e2ed974dcd2adb824e8d32ac3445e543bfa2582f8d36342a3875a8792. Contains old/new HTML, build script, demo CSV, browser test and results, handover, checksums. Founder must upload ZIP separately; this record does not back up the actual artifact.

Retest: participant_id ignore, group categorical missing ["NA"], score numeric missing ["999"], group by group and outcome score. Click Export JSON report, then Download JSON file or Copy JSON; manual selection remains available. Next: categorical cross-tabulation after successful export retest.

# Release candidate 21 — 2026-12-06

Current beta is unchanged from Readiness 18 / Beta 20. Recovery bundle: EdgeLite_Release_Candidate_21.zip, 2,180,783 bytes, SHA-256 8c77e8d752c981e6b59fcaa02f1bd10c5f9e644bb284488311930cd664a25695. This commit is the release record, not the ZIP or full source upload. Archive contains engine, beta, founder materials, historical master and Neural 15 archives, evidence logs and a checksum verifier. 186 payload files verified.

Fresh regression: 326 JS + 44 engine Python + 11 preview tests passed. A clean rebuild reproduced all five web app assets byte for byte, matching the beta website. Web workspace 78,355 bytes excluding browser runtime and optional dependencies.

Release gates: founder physical Android offline smoke test, persistent storage, install/relaunch on trusted origin, independent user task and buyer validation, name/licence/privacy/security/accessibility review, controlled hosting. Actual ONNX inference is pending; optional semantic service is not part of the hosted beta. No public deployment, incorporation, paying customers, or actual Android validation claimed.

Owner action: download the immutable release bundle, save outside ChatGPT and upload to private v0.4-pilot branch. Do not replace main or publish the full ZIP. See README.md and RELEASE_GATES.md inside the bundle for exact commands. Freeze feature work until device evidence and independent tasks identify the next priority.
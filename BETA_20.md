# Beta 20 — local deployment preflight

2026-12-06. New loopback-only, allowlisted Python preview server; 11 HTTP test methods pass. All seven website assets unchanged from Founder 19. Preview archive EdgeLite_Beta_20_preview.zip SHA-256 a7c5daf9133f82ebddf09482f9e4a49096ddbe29e86ab86606db5503428b6838; 11 payload checksums verified. Archive is a separate conversation download, not stored in GitHub.

Extract archive, run python3 -m unittest test_preview.py, then python3 preview_beta.py; open http://127.0.0.1:8766/ on same computer. Python 3.9+. Do not expose server on internet. Browser environment returned ERR_BLOCKED_BY_ADMINISTRATOR on localhost; actual service worker installation and offline relaunch unverified. The local preview is not accessible from a different phone on Wi-Fi. App bytes unchanged, so prior 370 regression checks were not repeated.

Release gate: physical-device test, independent users and authorized content, name/licence/security/privacy review, access-controlled hosting, and real neural validation before neural performance claims. No public deployment or customer validation. Main unchanged; latest full application source still requires upload.
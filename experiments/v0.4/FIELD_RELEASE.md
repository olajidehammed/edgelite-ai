# Frozen UI field-test release — ui-field-01

The seven build and test source files in this directory match the local field-test snapshot byte for byte (verified via Git blob SHA). No algorithm or knowledge content has been changed during this preservation step. The generated browser application is 17,365 bytes and its SHA-256 is a5b02db9a4d17bdeef4f1e268714adf19c837fa1c4103355bee66b9fb2bc7af4.

## Reproduce (Python 3 and Node.js 22)
From this directory:
```sh
python3 make_pack.py
python3 build.py
node --test field-test.js
node benchmark.js
```
Expected: 12 focused checks pass, 30/30 previously seen benchmark decisions correct (20/20 supported source selection, 10/10 unsupported rejection). These are regression metrics, not independent task accuracy. Runtime latency varies; hashes for generated HTML are expected to match with UTF-8 and LF line endings. Open EdgeLite_Field_Test.html in a local browser; no account or external assets required.

Raw local reports, browser test and full checksum manifest remain in the separate frozen source archive. Physical Android opening, real-user task accuracy, customer demand and institutional review have not yet been demonstrated. UI guidance is a dated unofficial summary; no endorsement or permission for institutional deployment claimed. Do not publish student identifiers or participant logs on GitHub.

Next release gate: complete founder device smoke test and first independent student/staff interviews. Freeze question wording and labels before evaluation. No additional tuning on known cases until evaluation is completed.

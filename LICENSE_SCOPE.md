# License scope and provenance

The maintainer makes the original first-party baseline software and associated documentation on `main` available under the [MIT License](LICENSE), to the extent the maintainer holds the necessary rights. This is a permissive license: reuse, modification and commercial redistribution are permitted subject to the MIT notice requirements.

## Covered baseline

- `engine.js`, `template.html`, `index.html`, `build.js`, `ask.js`, `local-model.js`
- `benchmark.js`, `model-benchmark.js`, `sample-pack.json`, `benchmark-results.json`, `test-results.txt`
- `tests/*.test.js`, root test duplicates, first-party CI configuration and project documentation

The baseline uses browser and Node.js built-in APIs. A source/header and dependency spot check found no bundled third-party runtime in these files. This is not a full legal, security or code-provenance audit. AI assistance was used in development.

## Exclusions and separate terms

The MIT grant does not grant rights in third-party code, runtimes, model weights, trademarks, datasets, or material for which the maintainer does not hold rights. Historical ZIP archives and newer pilot/recovery artifacts are outside this initial reviewed license scope until their contents and notices are reviewed. The `v0.4-pilot` branch and hosted demo are not declared fully MIT-licensed by this change. External dependencies retain their upstream licenses; see [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

## Contributions

Submit only work you have the right to contribute under MIT. Identify borrowed material, preserve notices and disclose applicable third-party terms. Report suspected provenance or licensing issues to the maintainer. No contributor license agreement or copyright assignment is imposed by this document.

# Contributing and feedback

Imoveyra is an early-stage, publicly viewable engineering project. Project-wide open-source licensing is not yet settled; do not assume permission to redistribute the repository or submit code contributions under an unspecified license. Bug reports, documentation feedback and reproducibility observations are welcome through [GitHub Issues](https://github.com/olajidehammed/edgelite-ai/issues). Coordinate code contributions with the maintainer after licensing is clarified.

## Useful reports

Include branch/commit, operating system and browser, online/offline state, minimal synthetic input, steps to reproduce, expected behavior and actual behavior. Do not include personal information, credentials, private documents or restricted data.

For baseline reproduction, use Node.js 22 and run:

```sh
node --test tests/*.test.js
node build.js
node benchmark.js
```

Pilot experiments may have separate requirements; consult their accompanying reports. See [MAINTAINERS.md](MAINTAINERS.md) for review and release expectations. Report security-sensitive findings privately using [SECURITY.md](SECURITY.md).

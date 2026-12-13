# Contributing and feedback

Imoveyra is an early-stage project. The first-party baseline is available under [MIT](LICENSE); review [license scope](LICENSE_SCOPE.md) before using archives or pilot artifacts. Bug reports, documentation feedback and reproducibility observations are welcome through [GitHub Issues](https://github.com/olajidehammed/edgelite-ai/issues). Baseline pull requests must contain only material the contributor has permission to submit under MIT, with third-party notices preserved. Coordinate pilot contributions with the maintainer while pilot licensing is reviewed.

## Useful reports

Include branch/commit, operating system and browser, online/offline state, minimal synthetic input, steps to reproduce, expected behavior and actual behavior. Do not include personal information, credentials, private documents or restricted data.

For baseline reproduction, use Node.js 22 and run:

```sh
node --test tests/*.test.js
node build.js
node benchmark.js
```

Pilot experiments may have separate requirements; consult their accompanying reports. See [MAINTAINERS.md](MAINTAINERS.md) for review and release expectations. Report security-sensitive findings privately using [SECURITY.md](SECURITY.md).

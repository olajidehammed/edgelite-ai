# Maintainer guide

Primary maintainer: [Olajide Hammed Abolade (@olajidehammed)](https://github.com/olajidehammed).

The maintainer is responsible for technical direction, triage, code review, test evidence, dependency provenance, release preparation and documentation. This is an early-stage project, not an established multi-maintainer community.

## Repository layout and release boundaries

- `main`: reproducible historical retrieval baseline.
- [`v0.4-pilot`](https://github.com/olajidehammed/edgelite-ai/tree/v0.4-pilot): experiments and development evidence. Not all recovery artifacts are committed.
- The technical beta is a separate deployment; a branch commit alone is not a deployment or release.

## Proposed maintenance workflow

1. Reproduce an issue using synthetic or authorized data and record device, browser, branch and steps.
2. Develop changes on a branch; include a regression test and document limitations.
3. Run `node --test tests/*.test.js` for the baseline and component-specific tests for touched experiments.
4. Review correctness, privacy, dependencies, licensing, offline behavior and resource footprint before merging.
5. Record exact source revision, artifact checksum, test environment and known failures before publishing a release.

Do not treat local, simulated browser or synthetic results as independent field validation. Never commit credentials, private documents or restricted datasets.

## Maintenance backlog

- Inventory exact pilot source and recovery assets; extend the baseline license review and verify upstream notices.
- Make pilot builds reproducible from versioned source and pinned dependencies.
- Extend CI to cover pilot components, service-worker offline behavior and regression cases.
- Introduce dependency and security review; verify safe document handling and cache boundaries.
- Publish versioned release notes and checksums after validation.
- Seek independent evaluation on representative low-resource devices and real workflows.

Automation and AI-assisted code review may help these tasks, but do not replace maintainer verification.

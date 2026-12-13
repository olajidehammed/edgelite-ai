# Security policy

Imoveyra is experimental software; no production support or security certification is claimed. There is no maintained stable release line at present.

## Reporting a vulnerability

Use [GitHub private vulnerability reporting](https://github.com/olajidehammed/edgelite-ai/security) if enabled. If private reporting is unavailable, contact the [maintainer](https://github.com/olajidehammed) privately through a published contact channel to arrange disclosure. Do not publish exploit details, credentials or sensitive sample data in a public issue. No fixed response-time guarantee is offered.

Include the affected branch or revision, environment, minimal reproduction using synthetic data, potential impact and suggested mitigation if known.

## Security boundaries

- Do not use the prototype for safety-critical decisions or confidential documents.
- Treat imported text and model outputs as untrusted; verify results against the source.
- Review document parsers, network requests, service-worker caching, dependency versions and optional model assets before release.
- Never commit private keys, tokens, personal datasets or restricted research data.
- Offline operation does not by itself guarantee security or privacy.

Security review and independent testing remain ongoing engineering priorities.

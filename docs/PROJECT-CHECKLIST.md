# Upgrade checklist

The original five controls, drawing code, galleries, packages, and v1.0.0 stay intact. Both source file lists apply by purpose; use canonical docs where a plan item has an existing equivalent. Do not add a historical notice, backend, or unrelated dependency.

| Gate | Evidence location |
| --- | --- |
| Project entry and visual identity | [README](../README.md), original gallery and [documentation plate](visuals/cinderfolio-plate.svg) |
| Reader paths | [Quickstart](../QUICKSTART.md), [docs index](README.md), [integration](INTEGRATION.md), [working example](../examples/cel-notes/index.html) |
| Correct motion and artwork | [Architecture](ARCHITECTURE.md), [Choreography](CHOREOGRAPHY.md), [Design](DESIGN_SYSTEM.md), [Asset pipeline](ASSET_PIPELINE.md) |
| Community and licensing | [MIT](../LICENSE), [NOTICE](../NOTICE.md), [Contributing](../CONTRIBUTING.md), [Support](../SUPPORT.md), [Code of Conduct](../CODE_OF_CONDUCT.md), GitHub issue and PR templates |
| Quality and security | [Verification](VERIFICATION.md), [Security](../SECURITY.md), native GitHub security alerts, confirmed issue/PR and branch state |
| Distribution | [Release](RELEASING.md), exact Pages artifact, original release asset hashes; no public npm or new tag |

Use the exact candidate SHA, local and hosted outcomes, and actual artifact availability before marking a gate complete. No new release is implied by a Pages update.

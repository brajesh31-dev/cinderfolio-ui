# Dependency and workflow policy

Cinderfolio intentionally ships no runtime dependencies. A new package in one element could undermine isolated installation, so require specific evidence before expanding any runtime footprint. The browser verification uses Chromium and Node; they are not bundled in release archives.

Use the exact source revision and verified actions. Review dependency automation and alert panels separately rather than treating a green scan as proof that no alert needs attention. The history secret scan redacts results, while the malware scan checks tracked content using official signatures. Confirm native CodeQL, Secret Scanning, Malware and Dependabot dashboards in addition to workflow jobs and note unavailable evidence.

For any approved update, verify browser interaction, six offline package installs, and the live output. Preserve the original v1.0.0 artifacts and tag; do not dispatch a publish job merely to test CI. Credentials belong in approved secret stores, not issues or package config. See [Security](../SECURITY.md) and [Release](RELEASING.md).

# Security policy

Use [private GitHub vulnerability reporting](https://github.com/brajesh31-dev/cinderfolio-ui/security/advisories/new) if available. Otherwise use an explicitly listed private maintainer contact and do not publish sensitive details in Issues. Revoke or rotate exposed credentials promptly.

Include affected path, version or source commit, browser/registry channel, impact, and a minimal, redacted description. Assume hosts can observe component events; the Shadow DOM is not a trust boundary. The package does not require network or runtime libraries, but a host application still has its own permissions and state responsibilities.

Verify CodeQL, dependency findings, redacted history scanning, and the malware scan on tracked source. The GitHub native Dependabot, code, secret and malware views are distinct from repository Actions. Keep permissions minimal and only use authorized package credentials. Never disclose raw secret values to demonstrate recovery. See [Dependency policy](docs/DEPENDENCY_POLICY.md) and [Release](docs/RELEASING.md).

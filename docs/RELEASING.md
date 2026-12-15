# Release and verify Cinderfolio

1. Run `npm test` and the Chromium suite on a clean checkout. In the gallery, check that the registration pins align at zero and the matte edge disappears at both endpoints. Verify the isolated package modules register only their own tags.
2. Confirm all five standalone versions and the umbrella version match the proposed tag. Check the exact candidate commit's Actions and Pages, Dependabot, open issues and pull requests, and branch inventory. Do not create or retarget a tag to work around failing checks.
3. On the live Pages deployment, open the gallery and one isolated demo using the project-relative URLs. Verify the deployment marker identifies the candidate commit.
4. Publish the stable GitHub Release for the exact accepted commit. Attach tested downloads and checksums, if prepared. Keep the GitHub Packages release separate in your verification notes; run the **Publish scoped GitHub Packages** workflow manually with the verified stable tag into the GitHub registry only.
5. Confirm the six registry version integrities and test a clean install from GitHub Packages. Only advertise versioned CDN paths after fetching the tagged files and comparing them against the release source.
6. Record the exact SHA, release link, Actions links, and completed channels in the release notes. npmjs.com is not managed by these workflows.

The gallery and packages need separate verification. A successful deploy means the browser demo is available; it does not show that an npm client can install a release.


## Existing stable artifact and maintenance boundary

The published v1.0.0 release has six tarballs plus one source ZIP and `SHA256SUMS`. Verify downloaded bytes without regenerating or replacing that tag. An ordinary docs/Pages update must not publish a new version, change a package's integrity, or dispatch public npm publication. An authorized future release needs CI/Pages, CodeQL, redacted secret and tracked-content malware checks on the same candidate. Inspect native alert state and preserve unique branch work before requiring main only.

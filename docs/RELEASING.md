# Release and verify Cinderfolio

1. Run `npm test` and the Chromium suite on a clean checkout. In the gallery, check that the registration pins align at zero and the matte edge disappears at both endpoints. Verify the isolated package modules register only their own tags.
2. Confirm all five standalone versions and the umbrella version match the proposed tag. Check the exact candidate commit's Actions and Pages, Dependabot, open issues and pull requests, and branch inventory. Do not create or retarget a tag to work around failing checks.
3. On the live Pages deployment, open the gallery and one isolated demo using the project-relative URLs. Verify the deployment marker identifies the candidate commit.
4. Publish the stable GitHub Release for the exact accepted commit. Attach tested downloads and checksums, if prepared. Keep the GitHub Packages release separate in your verification notes; use the existing **Publish scoped GitHub Packages** workflow if no publish run started from the stable GitHub release.
5. Confirm the six registry version integrities and test a clean install from GitHub Packages. Only advertise versioned CDN paths after fetching the tagged files and comparing them against the release source.
6. Record the exact SHA, release link, Actions links, and completed channels in the release notes. npmjs.com is not managed by these workflows.

The gallery and packages need separate verification. A successful deploy means the browser demo is available; it does not show that an npm client can install a release.

# Verification

Use Node with native `WebSocket` support and a compatible installed Chromium. GitHub CI uses Node 24 and Google Chrome; the commands below assume a checkout and a known browser executable. No library dependency install is required.

```sh
npm test
GITHUB_SHA="$(git rev-parse HEAD)" node tools/build.mjs
CHROMIUM_BIN=google-chrome CINDER_SITE=site npm run test:browser
```

The package tests verify six offline imports (one umbrella plus five leaf packages). Test using actual native activation and assess each drawing separately. For Canvas motion, preserve the shutter's staged phases and the matte endpoint behavior. Verify desktop, narrow touch, reduced motion and the host example when changes are relevant. Do not claim a screenshot proves keyboard access or an event.

For Pages, require the exact commit marker in `site/version.json` and compare deployed entries with the validated static build. Native security alerts and CodeQL/content workflows provide distinct evidence. See [Release](RELEASING.md) for stable tag/archives and [Accessibility](ACCESSIBILITY.md) for manual assistive-technology work.

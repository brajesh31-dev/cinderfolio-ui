# Contributing to Cinderfolio

Cinderfolio draws animation cels that double as working controls. Changes should make a real input easier to understand or use, not merely add an effect. Start by opening the full gallery and the relevant standalone page. Check the current keyboard, touch, and reduced-motion behavior before changing the artwork.

## Make and test a change

1. Use Node 24 and a Chromium browser. Run `npm test` from the root.
2. Serve the gallery with `python3 -m http.server 8080`. Start with the affected demo, then check it in the umbrella gallery next to the other controls.
3. Run `npm run test:browser`. Set `CHROMIUM_BIN` to the Chromium executable if it is not available as `chromium`.
4. Document public value ranges, native semantics, or changed install commands alongside the source. Preserve animation cancellation, stable endpoint frames, and the no-runtime-import contract of standalone packages.
5. Keep commits reviewable, with one changed file per commit. Include the exact tests run and any unverified platform in the pull request.

Keep artwork procedural or supply independently verifiable authorship and licensing before adding assets. Do not use screenshots, fonts, tracks, or other creators' samples as runtime content without redistribution rights. Avoid new runtime dependencies for decorative effects. For a performance change, state the device or test viewport and distinguish visual inspection from measured behavior.

## Report a problem

Use the issue form for ordinary bugs. Include the route, tested browser, an input sequence, expected and actual state, and whether reduced motion changes the result. Send security reports privately via [Security](SECURITY.md); don't attach credentials, private source, or personal data to an issue.

# Cinderfolio UI

Three standalone animated Web Components, with warm cel shading, layered silhouettes, printed grain, and stepped motion. Everything is drawn in Canvas at runtime from repository code; no external media, fonts, or framework.

[Component gallery](https://brajesh31-dev.github.io/cinderfolio-ui/) · [API](docs/API.md) · [Release phases](PHASES.md)

| Component | Native interaction | Independent install after registry publication |
| --- | --- | --- |
| Lantern Exposure | Range, arrows and Home/End | `npm install @brajesh31-dev/cinderfolio-ui-lantern` |
| Ink Shutter | Toggle, Space or Enter | `npm install @brajesh31-dev/cinderfolio-ui-shutter` |
| Cel Sequencer | Four-option select | `npm install @brajesh31-dev/cinderfolio-ui-storyboard` |

To try without a registry, serve this folder over HTTP (`python3 -m http.server 8080`) and open `http://localhost:8080/`. All standalone pages work at relative URLs, including on project Pages.

```js
import "@brajesh31-dev/cinderfolio-ui-lantern";
```

```html
<cinder-lantern></cinder-lantern>
```

Motion steps end on stable frames and stop when idle. With reduced motion enabled, controls draw their final frames without scheduling animation.

Checks: `npm test` (isolated installation and file contracts); `npm run test:browser` (system Chromium or `CHROMIUM_BIN`).
License: MIT, copyright (c) 2026 Brajesh Kumar. No third-party artwork, audio, or fonts.

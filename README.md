# Cinderfolio UI

Five standalone animated Web Components, with warm cel shading, layered silhouettes, printed grain, and stepped motion. Everything is drawn in Canvas at runtime from repository code; no external media, fonts, or framework.

[Architecture](docs/ARCHITECTURE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Integration](docs/INTEGRATION.md)

[Component gallery](https://brajesh31-dev.github.io/cinderfolio-ui/) · [API](docs/API.md) · [Release phases](PHASES.md) · [Release verification](docs/RELEASING.md)

## Contents

- [Controls](#controls)
- [Run and integrate](#run-and-integrate)
- [Verification](#verification)
- [License](#license)

## Controls

| Component | Native interaction | Independent install after registry publication |
| --- | --- | --- |
| Lantern Exposure · paper and brass | Range, arrows and Home/End | `npm install @brajesh31-dev/cinderfolio-ui-lantern` |
| Ink Shutter · lacquer crane gate | Toggle, Space or Enter | `npm install @brajesh31-dev/cinderfolio-ui-shutter` |
| Cel Sequencer · four footbridge cels | Four-option select | `npm install @brajesh31-dev/cinderfolio-ui-storyboard` |
| Registration Table · two-ink moth print | Range, arrows and Home/End | `npm install @brajesh31-dev/cinderfolio-ui-registration` |
| Matte Wipe · observatory color grades | Range, arrows and Home/End | `npm install @brajesh31-dev/cinderfolio-ui-matte-wipe` |

## Run and integrate

To try without a registry, serve this folder over HTTP (`python3 -m http.server 8080`) and open `http://localhost:8080/`. All standalone pages work at relative URLs, including on project Pages.

```js
import "@brajesh31-dev/cinderfolio-ui-lantern";
```

```html
<cinder-lantern></cinder-lantern>
```

Motion steps end on stable frames and stop when idle. With reduced motion enabled, controls draw their final frames without scheduling animation.

## Verification

Run `npm test` for isolated installation and file contracts, and `npm run test:browser` for Chromium interactions (system Chromium or `CHROMIUM_BIN`). See [contributing](CONTRIBUTING.md), [security](SECURITY.md), and the [changelog](CHANGELOG.md).

## License
[MIT](LICENSE), copyright (c) 2026 Brajesh Kumar. See the [artwork notice](NOTICE.md) for redistribution details.

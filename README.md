# Cinderfolio UI

![An ink-and-ember studio plate showing a lantern, shutter seam, registration pins and warm matte edge](docs/visuals/cinderfolio-plate.svg)

**Five standalone Canvas controls with the feel of a printed animation cel.** Brass ribs catch lamp light. Lacquer leaves meet around a latch. One ink plate slides over two fixed printing pins. Every moving drawing follows a named native control, without a framework, downloaded media, or idle animation loop.

[![Live studio](https://img.shields.io/badge/GitHub%20Pages-live%20studio-884932)](https://brajesh31-dev.github.io/cinderfolio-ui/) [![GitHub release](https://img.shields.io/github/v/release/brajesh31-dev/cinderfolio-ui)](https://github.com/brajesh31-dev/cinderfolio-ui/releases) [![MIT](https://img.shields.io/badge/license-MIT-d9a36a)](LICENSE)

## Contents

- [🎞️ Controls](#controls)
- [⚡ Run and integrate](#run-and-integrate)
- [🖌️ Motion and artwork](#motion-and-artwork)
- [📦 Installation and distribution](#installation-and-distribution)
- [✅ Verification](#verification)
- [License and support](#license-and-support)

## Controls

| Control | Native action | What the original drawing does | Standalone |
| --- | --- | --- | --- |
| Lantern Exposure | Range | Opens the light through layered brass ribs and backlit paper | [Lantern](lantern/index.html) |
| Ink Shutter | Toggle | Unlatches before paired lacquer leaves travel; closes before reseating | [Shutter](shutter/index.html) |
| Cel Sequencer | Select | Carries four exposures through the same footbridge registration | [Storyboard](storyboard/index.html) |
| Registration Table | Signed range | Slides an ink plate while brass pins and targets stay fixed | [Registration](registration/index.html) |
| Matte Wipe | Range | Reveals a warm grade over a cool observatory exposure with a moving matte edge | [Matte Wipe](matte-wipe/index.html) |

## Run and integrate

Serve a checkout over HTTP and open http://localhost:8080/:

```sh
python3 -m http.server 8080
```

Open the [quickstart](QUICKSTART.md) for a five-control tour. To install into a bundler, import only the registration subpath then add its tag:

```js
import '@brajesh31-dev/cinderfolio-ui/registration';
```

```html
<cinder-registration></cinder-registration>
```

Browser-only pages can serve a local script module instead. The [live cel notes example](examples/cel-notes/index.html) shows a host rendering committed values and resetting the controls without turning a property assignment into a user action.

## Motion and artwork

The studio plate above is a documentation illustration, not a screenshot or a replacement for the existing scenes. The original components draw their art procedurally in Canvas. Native values change first; the drawing can step through distinct intermediate poses and then settle. Under reduced motion the final pose draws without decorative movement. See [Choreography](docs/CHOREOGRAPHY.md), [Architecture](docs/ARCHITECTURE.md), and [Accessibility](docs/ACCESSIBILITY.md).

## Installation and distribution

- **Live Pages:** runs the current browser workbench and five standalone routes; `version.json` identifies the deployment.
- **GitHub Release v1.0.0:** source ZIP and six package tarballs with a SHA-256 manifest.
- **GitHub Packages:** six scoped packages, with a version-pinned, authenticated install. The umbrella and leaf names use the same version.
- **Offline:** unpack the release or locally pack any directory; verify its archive separately. Pages and an authenticated registry are different evidence. No public npm release is claimed.

See [Integration](docs/INTEGRATION.md) and [Release verification](docs/RELEASING.md) for exact paths, credentials and artifact boundaries.

## Verification

Run `npm test` for package registration and link checks. Follow [Verification](docs/VERIFICATION.md) to build the exact site and run its Chromium suite. Read the [docs index](docs/README.md), [API](docs/API.md), and [Compatibility](COMPATIBILITY.md). Desktop and narrow-width checks don't replace screen-reader or real-device testing for your host.

## License and support

The original art and code are by [Brajesh Kumar](AUTHORS.md) under [MIT](LICENSE); see the [artwork notice](NOTICE.md). Read [Privacy](PRIVACY.md) and [Limitations](DISCLAIMER.md) before embedding. Use [Support](SUPPORT.md) for bugs and accessibility feedback, [Security](SECURITY.md) for vulnerabilities, and [Contributing](CONTRIBUTING.md) with the [Code of Conduct](CODE_OF_CONDUCT.md) for changes.

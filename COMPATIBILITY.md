# Compatibility

Cinderfolio uses standard custom elements, Shadow DOM, browser ES modules, Canvas 2D and native controls. Serve HTTPS or HTTP with correct MIME types, not a file URL. Client-side custom-element definitions must run in an actual browser; wait for registration before setting a value in an SSR integration.

| Surface | Verification |
| --- | --- |
| Desktop | Chromium keyboard, output, drawing stages, exact registration |
| Narrow/touch | Chromium emulation with actual interaction and small viewport layout |
| Reduced motion | Final drawn state and same accepted value, without decorative scheduling |
| Maintainer tooling | CI Node 24 and Google Chrome; a local equivalent is supported with `CHROMIUM_BIN` |
| Other engines and assistive technology | Test supported browser and screen-reader combinations separately; not certified by Chromium smoke tests |

Keep usable Canvas alternatives in the same view. Input and numeric meaning should not rely on the visual edge or color. Follow [Accessibility](docs/ACCESSIBILITY.md) and [Verification](docs/VERIFICATION.md).

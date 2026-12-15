# Install and integrate

## Open the source locally

From the repository root, run `python3 -m http.server 8080` and open [the local gallery](http://localhost:8080/). Open `/registration/` or another component directory to inspect it in isolation. Use HTTP rather than a `file:` URL so the browser can load ES modules.

To embed a self-hosted copy, place the selected JavaScript file on your site and import it once:

```html
<script type="module" src="./vendor/registration.js"></script>
<cinder-registration></cinder-registration>
```

## Use GitHub Packages

The existing v1.0.0 GitHub Packages release has separately verified scoped packages. Choose the umbrella or a leaf and pin that version. Route only the `@brajesh31-dev` scope to the GitHub npm registry; do not replace your entire default registry. Configure authorized read access using GitHub's package settings and your local credential store. Do not commit a token.

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```

Import one independent package when you need only one registered element. The umbrella can import all five, and exposes subpaths when you already depend on it. These instructions do not imply publication on npmjs.com.

## Connect a control to application state

```js
import "@brajesh31-dev/cinderfolio-ui-registration";

await customElements.whenDefined("cinder-registration");
const control = document.querySelector("cinder-registration");
control.value = 0;
control.addEventListener("cinder-change", ({detail}) => {
  document.querySelector("#alignment").textContent =
    detail.value === 0 ? "Aligned" : String(detail.value);
});
```

In SSR, keep custom-element module imports on the browser side because registration requires browser DOM globals. These components are not form-associated: if a form needs the selected value, mirror it to a named form control. See the [API inventory](API.md) for ranges and default values.


## Pinned and offline installs

Use `npm install @brajesh31-dev/cinderfolio-ui-registration@1.0.0` against the authenticated GitHub Packages registry to choose the leaf, or import the matching subpath from the pinned umbrella. For offline use verify the relevant GitHub Release archive against `SHA256SUMS` before installing it in a disposable project. You can also pack the root or a named leaf locally. A Pages URL is convenient for demos but follows the current deployment; it is not the immutable tag.

The [cel notes integration](../examples/cel-notes/index.html) serves just two local modules and mirrors native events in text. To restore default application state, assign properties silently, then refresh the host summary. Do not fake user action on every assignment. See [Troubleshooting](TROUBLESHOOTING.md) and [Compatibility](../COMPATIBILITY.md).

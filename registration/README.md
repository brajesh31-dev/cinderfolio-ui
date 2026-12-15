# Registration Table

A signed two-ink printing adjustment with fixed brass pins.

## Try it

[Open the standalone control](https://brajesh31-dev.github.io/cinderfolio-ui/registration/)

Use the native range from −16 to +16, default 9. Zero aligns the inks with both pins. The drawing enlarges displacement; the signed numeric value is authoritative.

## Integrate

Place the module beside your HTML and serve it over HTTP:

~~~html
<script type="module" src="./registration.js"></script>
<cinder-registration></cinder-registration>
~~~

For a bundler choose the leaf package `@brajesh31-dev/cinderfolio-ui-registration@1.0.0` through the scoped GitHub Packages registry, or use the umbrella's `/registration` subpath. See [install and integration](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/INTEGRATION.md) for authentication and verified archives.

Assigning `value` is silent and clamps the numeric state. Native actions emit a bubbling, composed `cinder-change` event with `detail.value`; do not sample the canvas for application state. See [API](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/API.md) and [Accessibility](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/ACCESSIBILITY.md). Original art and code by Brajesh Kumar; retain the [MIT license](LICENSE).

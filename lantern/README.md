# Lantern Exposure

An ink-and-brass lamp that changes the exposure without moving its fixed ribs.

## Try it

[Open the standalone control](https://brajesh31-dev.github.io/cinderfolio-ui/lantern/)

Focus the range and use Arrow keys, Home, and End. The numeric value moves from 0 to 100 and defaults to 62. Watch the light and paper as separate layers. The same brightness selection is available when motion is reduced.

## Integrate

Place the module beside your HTML and serve it over HTTP:

~~~html
<script type="module" src="./lantern.js"></script>
<cinder-lantern></cinder-lantern>
~~~

For a bundler choose the leaf package `@brajesh31-dev/cinderfolio-ui-lantern@1.0.0` through the scoped GitHub Packages registry, or use the umbrella's `/lantern` subpath. See [install and integration](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/INTEGRATION.md) for authentication and verified archives.

Assigning `value` is silent and clamps the numeric state. Native actions emit a bubbling, composed `cinder-change` event with `detail.value`; do not sample the canvas for application state. See [API](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/API.md) and [Accessibility](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/ACCESSIBILITY.md). Original art and code by Brajesh Kumar; retain the [MIT license](LICENSE).

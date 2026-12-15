# Ink Shutter

A paired lacquer shutter with a mechanical latch.

## Try it

[Open the standalone control](https://brajesh31-dev.github.io/cinderfolio-ui/shutter/)

Use Space or Enter to change between closed (0) and open (1). Closing reverses travel and reseats the latch after the leaves meet. Under reduced motion, the final open or closed state still applies.

## Integrate

Place the module beside your HTML and serve it over HTTP:

~~~html
<script type="module" src="./shutter.js"></script>
<cinder-shutter></cinder-shutter>
~~~

For a bundler choose the leaf package `@brajesh31-dev/cinderfolio-ui-shutter@1.0.0` through the scoped GitHub Packages registry, or use the umbrella's `/shutter` subpath. See [install and integration](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/INTEGRATION.md) for authentication and verified archives.

Assigning `value` is silent and clamps the numeric state. Native actions emit a bubbling, composed `cinder-change` event with `detail.value`; do not sample the canvas for application state. See [API](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/API.md) and [Accessibility](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/ACCESSIBILITY.md). Original art and code by Brajesh Kumar; retain the [MIT license](LICENSE).

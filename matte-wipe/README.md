# Matte Wipe

A movable seam between cool and warm grades of one observatory drawing.

## Try it

[Open the standalone control](https://brajesh31-dev.github.io/cinderfolio-ui/matte-wipe/)

Move the range from 0 to 100, default 30. At either endpoint the seam is deliberately hidden. For screen readers use the value rather than reading artwork colors.

## Integrate

Place the module beside your HTML and serve it over HTTP:

~~~html
<script type="module" src="./matte-wipe.js"></script>
<cinder-matte-wipe></cinder-matte-wipe>
~~~

For a bundler choose the leaf package `@brajesh31-dev/cinderfolio-ui-matte-wipe@1.0.0` through the scoped GitHub Packages registry, or use the umbrella's `/matte-wipe` subpath. See [install and integration](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/INTEGRATION.md) for authentication and verified archives.

Assigning `value` is silent and clamps the numeric state. Native actions emit a bubbling, composed `cinder-change` event with `detail.value`; do not sample the canvas for application state. See [API](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/API.md) and [Accessibility](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/ACCESSIBILITY.md). Original art and code by Brajesh Kumar; retain the [MIT license](LICENSE).

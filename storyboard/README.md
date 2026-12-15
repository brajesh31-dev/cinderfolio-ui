# Cel Sequencer

Four hand-authored footbridge exposures through a fixed registration.

## Try it

[Open the standalone control](https://brajesh31-dev.github.io/cinderfolio-ui/storyboard/)

Choose Dawn, Dusk, Rain, or Dream. Their values are 0 through 3. In normal motion the film transport and exposure cut can be distinguished; the native selection remains valid before the canvas settles.

## Integrate

Place the module beside your HTML and serve it over HTTP:

~~~html
<script type="module" src="./storyboard.js"></script>
<cinder-storyboard></cinder-storyboard>
~~~

For a bundler choose the leaf package `@brajesh31-dev/cinderfolio-ui-storyboard@1.0.0` through the scoped GitHub Packages registry, or use the umbrella's `/storyboard` subpath. See [install and integration](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/INTEGRATION.md) for authentication and verified archives.

Assigning `value` is silent and clamps the numeric state. Native actions emit a bubbling, composed `cinder-change` event with `detail.value`; do not sample the canvas for application state. See [API](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/API.md) and [Accessibility](https://github.com/brajesh31-dev/cinderfolio-ui/blob/main/docs/ACCESSIBILITY.md). Original art and code by Brajesh Kumar; retain the [MIT license](LICENSE).

# Ink Shutter

A binary disclosure control with a lacquer optical gate. When opening, the latch lifts before the two leaves slide apart and the crane projection comes into focus. Closing reverses the action: the light disappears behind the leaves, then the latch seats. Rapid changes start from the visible position instead of restarting the whole animation.

## Use it

Load `shutter.js` as a browser module and add the element:

```html
<script type="module" src="./shutter/shutter.js"></script>
<cinder-shutter></cinder-shutter>
```

After the registry package is published, you can also import `@brajesh31-dev/cinderfolio-ui-shutter` in a bundler.

The `.value` property is `0` when closed and `1` when open. Listen for the bubbling, composed `cinder-change` event to get user changes via `event.detail.value`. Assigning the property updates the control without dispatching that event. For other integration examples, see the [API reference](../docs/API.md).

## Input and motion

Focus the native button with Tab and use Space or Enter to toggle. Pointer and touch use that same button. The button's pressed state exposes the setting; the projection is decorative. Reduced motion renders the requested position immediately. The canvas stops drawing when the gate settles and cancels pending frames when removed.

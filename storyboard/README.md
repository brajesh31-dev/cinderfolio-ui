# Cel Sequencer

A four-preset selector built around hand-drawn lighting cels. The footbridge stays registered to the same film position while dawn, dusk, rain, and dream change the light and foreground marks. The strip pulls the outgoing cel through the gate, briefly darkens at the frame cut, then lands on the selected cel. Reversing which preset you select reverses the travel direction.

## Use it

```html
<script type="module" src="./storyboard/storyboard.js"></script>
<cinder-storyboard></cinder-storyboard>
```

Set `.value` to a preset index, from `0` (Dawn) to `3` (Dream). A user selection dispatches one bubbling, composed `cinder-change` event with the index in `event.detail.value`. Assigning the property selects a preset without emitting an event. See the [API reference](../docs/API.md) for package and integration examples.

The native select works with keyboard, touch, and assistive technology. The illustration is decorative. Reduced-motion users see the selected cel immediately, without the exposure change or travel. The canvas sleeps after the frame lands.

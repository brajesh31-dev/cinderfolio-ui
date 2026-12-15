# Component API

Import only the package you need, or use the umbrella for all five. Each browser module registers its own tag, with no runtime imports or network dependencies.

- `cinder-lantern.value`: integer from 0 to 100, defaults to 62.
- `cinder-shutter.value`: 0 (closed, default) or 1 (open).
- `cinder-storyboard.value`: 0–3; Dawn, Dusk, Rain, or Dream respectively.
- `cinder-registration.value`: integer from −16 to +16, defaults to 9; zero is on both brass pins. The displayed film displacement is enlarged for clarity.
- `cinder-matte-wipe.value`: integer from 0 to 100, defaults to 30; percent of the frame showing the warm exposure. At either endpoint the optical edge is not rendered.

Setting the property clamps to the component range, updates the visible value, and does not emit an event. A user change emits a bubbling and composed `cinder-change` event with `detail.value`. The native controls expose names, keyboard operation, and state; decorative Canvas is hidden from assistive technology. Controls render without motion if the device requests reduced motion. Every component uses its own shadow root and can appear more than once.


## Host boundaries and state reset

Import the leaf if your page uses one element, or use a documented subpath from the umbrella. After definition, setting a property is deliberately silent: the host can hydrate a view without writing another record. Listen only to `cinder-change` events within the host's controls, and check the event source if multiple instances share a tag. The [cel notes example](../examples/cel-notes/index.html) shows a silent reset and distinct native feedback. The components do not participate in a form directly; validate and mirror the accepted value in a named host field if submitting it.

These values describe the native state. They are not Canvas coordinates, elapsed animation time, or calibrated physical measurements.

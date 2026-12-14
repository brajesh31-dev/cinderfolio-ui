# Component API

Import only the package you need, or use the umbrella for all five. Each browser module registers its own tag, with no runtime imports or network dependencies.

- `cinder-lantern.value`: integer from 0 to 100, defaults to 62.
- `cinder-shutter.value`: 0 (closed, default) or 1 (open).
- `cinder-storyboard.value`: 0–3; Dawn, Dusk, Rain, or Dream respectively.
- `cinder-registration.value`: integer from −16 to +16, defaults to 9; zero is on both brass pins. The displayed film displacement is enlarged for clarity.
- `cinder-matte-wipe.value`: integer from 0 to 100, defaults to 30; percent of the frame showing the warm exposure. At either endpoint the optical edge is not rendered.

Setting the property clamps to the component range, updates the visible value, and does not emit an event. A user change emits a bubbling and composed `cinder-change` event with `detail.value`. The native controls expose names, keyboard operation, and state; decorative Canvas is hidden from assistive technology. Controls render without motion if the device requests reduced motion. Every component uses its own shadow root and can appear more than once.

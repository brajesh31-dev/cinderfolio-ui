# Registration Table

Align a translucent ink plate over a moth print. The slider moves only the blue layer; the brass pins and rust print stay fixed. At zero, the print contours and corner crosses coincide and the readout says **ON THE PINS**. A small highlight on the pins marks the end of the alignment.

Use `<cinder-registration></cinder-registration>` after importing `registration.js`. The `.value` property is a whole-number offset between `-16` and `16`, initially `9`. User input emits a bubbling, composed `cinder-change` event with that offset in `event.detail.value`. The visual plate movement is amplified to make small offsets easier to see. See the [API reference](../docs/API.md) for package and event details.

The native range supports touch, pointer, arrows, Home, and End. Its spoken value includes the signed offset or **ON THE PINS**. Reduced motion updates the alignment directly.

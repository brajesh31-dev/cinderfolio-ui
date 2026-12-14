# Matte Wipe

Compare warm and cool grades of the same observatory print. The slider moves a matte edge across the composition without moving the image. At either endpoint the edge disappears, leaving one uninterrupted exposure.

Use `<cinder-matte-wipe></cinder-matte-wipe>` after importing `matte-wipe.js`. The `.value` property is an integer from `0` (all cool) through `100` (all warm), initially `30`. User input dispatches a bubbling, composed `cinder-change` event. The percentage is in `event.detail.value`. See the [API reference](../docs/API.md) for other integration details.

The native range supports touch, pointer, arrows, Home, and End. It announces the warm percentage without requiring users to distinguish the color grades. The slider updates immediately with reduced motion, without the moving edge highlight.

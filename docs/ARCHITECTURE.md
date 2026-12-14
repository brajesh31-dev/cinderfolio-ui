# Architecture: from a control to an animation cel

The gallery imports the umbrella ES module. That module imports five hand-authored custom elements. A standalone route imports just its own module. No framework, stylesheet loader, external font, bitmap, or track is needed to render a component.

```mermaid
flowchart TD
    Gallery[Gallery] --> Umbrella[Umbrella module]
    Umbrella --> Element[Custom element]
    Standalone[Standalone demo] --> Element
    Native[Native range, button or select] --> State[Clamp and store requested value]
    Element --> Native
    State --> Event[Emit cinder-change for native input only]
    State --> Motion{Reduced motion?}
    Motion -- Yes --> Final[Draw final cel]
    Motion -- No --> Loop[Draw stepped frames while moving]
    Loop --> Final
    Detach[Disconnect] --> Cancel[Cancel frame and detach media listener]
```

## Painting and state

The native input is the source of a user edit, not the canvas. Each component owns its input, animation frame, target value, and 2D context in its shadow root. The public value changes as soon as it is accepted; the drawn frame may take longer to settle. Consumers should synchronize state from the event or property, not sample the canvas. Assigning the public value never emits a second event.

The lantern, shutter, and sequencer stage the same mountain-pass idea in three ways. Registration offsets a cyan layer against the ember plate; zero aligns the artwork on the brass pins. Matte Wipe clips two exposures against a movable edge and omits the edge at its endpoints. Grain and the layered scenery are authored in the component drawing routines, not fetched assets.

Animation stops when it reaches its target. Disconnect removes the animation and its media listener; reconnect synchronizes the current value. Each standalone file is intentionally sufficient to register its own element. If a behavior changes in more than one file, test the umbrella and each standalone build rather than making one package silently depend on another.

## Deployment boundary

GitHub Pages hosts browser modules and demos. The root package exposes all five controls and named subpaths; each component directory is also packable alone. Pages and package contents are intentionally different: the browser site contains demos and documentation, while the package contains runtime JavaScript and the MIT license.
